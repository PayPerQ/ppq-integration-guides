---
title: Using CyberStrike with PayPerQ
slug: using-cyberstrike-with-payperq
date: 2026-12-15
updated: 2026-12-21
image: /blog-images/using-cyberstrike-with-payperq/cover.jpg
ogImage: /blog-images/using-cyberstrike-with-payperq/cover.jpg
intro: Run the CyberStrike terminal pentesting agent on pay-per-use PayPerQ models, with PayPerQ added as a custom provider in CyberStrike's own config.
author: PayPerQ
tags:
  - Third Party Integrations
---

## What is CyberStrike?

CyberStrike is an open-source, AI-augmented offensive security harness from [cyberstrike.io](https://cyberstrike.io). You describe a target in a terminal interface (TUI) and its agents run the assessment: reconnaissance, vulnerability testing and reporting. The source is at [github.com/CyberStrikeus/CyberStrike](https://github.com/CyberStrikeus/CyberStrike) and the docs are at [docs.cyberstrike.io](https://docs.cyberstrike.io).

CyberStrike works with many model providers, and its docs describe how to define an OpenAI-compatible endpoint under `provider` in its config file. That is how this guide connects it to PayPerQ.

## Step by Step Set Up

### 1. Prerequisites

- A PayPerQ account and API key. Open [ppq.ai/api-docs](https://ppq.ai/api-docs) and copy the key from the "Your API Key" box.
- Node.js 18.0 or newer. The CyberStrike docs list it as the minimum (20.0+ recommended).
- macOS 12+, Ubuntu 20.04+ or Windows 10+, the operating systems the CyberStrike docs list.

### 2. Install CyberStrike

Run this command in a terminal:

```bash
npm install -g @cyberstrike-io/cyberstrike@latest
```

Then check the install:

```bash
cyberstrike --version
```

It prints a version number such as `2.0.0`.

> **Note:** If the install stops with `EACCES` and `mkdir /usr/local/lib/node_modules`, see Troubleshooting at the end of this guide.

### 3. Add PayPerQ as a provider

CyberStrike has no init command for its config, so you create the file yourself. First run a command to create the folder:

```bash
mkdir -p ~/.config/cyberstrike
```

Then create the file `~/.config/cyberstrike/cyberstrike.json` with this content:

```json
{
  "provider": {
    "payperq": {
      "name": "PayPerQ",
      "api": "https://api.ppq.ai",
      "models": {
        "moonshotai/kimi-k3.1-pro": { "name": "Kimi K3.1 Pro" }
      }
    }
  },
  "model": "payperq/moonshotai/kimi-k3.1-pro"
}
```

> **Windows:** `~` is your user folder, so this file is `%USERPROFILE%\.config\cyberstrike\cyberstrike.json`.

The `api` field is the base URL and makes CyberStrike load `payperq` as a provider. `payperq` is the provider ID you will enter again in step 4. The key under `models` is the model ID from the catalog, and `"model"` selects it as the default in the form `provider-id/model-id`.

> **Note:** `moonshotai/kimi-k3.1-pro` costs $2.11 per 1M input tokens and $10.55 per 1M output tokens at the time of writing. Prices change; see [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) for current prices.

> **Note:** The models list is an example. The full catalog is at [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models), and its format is different from CyberStrike's: the catalog's `id` is the key you put under `models` (and the `provider-id/model-id` value).

### 4. Store your PayPerQ API key

Run a command in the terminal:

```bash
cyberstrike auth login
```

CyberStrike asks a series of questions:

1. **Select provider.** Type `Other` and press Enter.
2. **Enter provider id.** Type `payperq` and press Enter. It must match the provider ID in `provider` in the config file from step 3 (here `payperq`).
   ![Prompt for the provider id](/blog-images/using-cyberstrike-with-payperq/07-auth-login-key-prompt.png)
3. **Warning.** CyberStrike prints a notice that the provider must also be configured in `cyberstrike.json`. You did that in step 3, so continue.
4. **Enter your API key.** Paste `<your PayPerQ API key>` and press Enter. The field shows the key as masked squares.
   ![API key field, masked](/blog-images/using-cyberstrike-with-payperq/08-auth-login-key-entered.png)
5. **Done.** The command prints `Done` and returns to your shell.
   ![auth login finished](/blog-images/using-cyberstrike-with-payperq/09-auth-login-done.png)

The key is saved in `~/.local/share/cyberstrike/auth.json`, not in the config file.

> **Windows:** `~` is your user folder, so this file is `%USERPROFILE%\.local\share\cyberstrike\auth.json`.

> **Note:** The CyberStrike docs list three ways to add credentials "in priority order: 1. Environment Variables 2. TUI Login ... 3. Configuration File". If you have also set a key in an environment variable or in the config file for this provider, check that one first when requests are rejected.

### 5. Start CyberStrike and check the model

Run a command to start the TUI:

```bash
cyberstrike
```

The input box opens and the line under it reads `Cyberstrike  Kimi K3.1 Pro PayPerQ`. CyberStrike has loaded the default model from your config.

Type `/models` and press Enter. The "Select model" dialog opens and lists `Kimi K3.1 Pro` under the `PayPerQ` group. Press Esc to close it.

![Select model dialog with the PayPerQ group](/blog-images/using-cyberstrike-with-payperq/12-models.png)

### 6. Send a test prompt

In the input box, type this prompt and press Enter:

```text
Reply with the word OK
```

The model answers `OK`, and the line under the answer shows `Cyberstrike · moonshotai/kimi-k3.1-pro`.

![CyberStrike answering OK through PayPerQ](/blog-images/using-cyberstrike-with-payperq/13-test-prompt.png)

The setup is complete. Check what each request cost at [ppq.ai/account-activity](https://ppq.ai/account-activity). To use another model, add it under `models` in `cyberstrike.json` with its ID from the catalog and pick it with `/models`.

### Troubleshooting

**`npm ERR! code: 'EACCES'` with `mkdir /usr/local/lib/node_modules` during install.** What happened: npm tried to write to a system folder your user has no write access to. Likely cause: Node.js was installed system-wide, for example from the Linux package manager. Fix: run the install command with `sudo`, or install Node.js in your user folder and run it again.

**Searching for PayPerQ in `/connect` shows "No results found".** What happened: the `/connect` dialog searched CyberStrike's provider list and found no PayPerQ entry. Fix: PayPerQ is a custom provider, so add it in `cyberstrike.json` (step 3) and store the key with `cyberstrike auth login` (step 4).

**`401 Unauthorized` after sending a prompt.** What happened: the provider rejected the key. Likely cause: the key was pasted with a missing character, or a different key comes from an environment variable or the config file (see the note in step 4). Fix: run `cyberstrike auth login` again with the key from [ppq.ai/api-docs](https://ppq.ai/api-docs). The CyberStrike docs also say to check "the API key env var and that it's referenced with `{env:VAR}`".

**`Model not found`.** What happened: the model ID was not accepted. Likely cause: per the CyberStrike docs, "the model id must match the provider's format and be listed under `models`". Fix: copy the ID exactly from [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) and list it under `models` in `cyberstrike.json`.

**Odd or incomplete answers from a model.** What happened: the CyberStrike docs say "the endpoint may not be fully OpenAI-compatible; tool calling and streaming vary by provider". Fix: pick another model with `/models`.

## Problems?

Please contact us through the customer communication chatbot in the bottom right of the PayPerQ site, in our [Telegram channel](https://t.me/+ZjJDTazIrV0zNDFh) or on [Discord](https://discord.gg/BmMntEShYg).

This guide is open source. If a step no longer works, open [the guide on GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-cyberstrike-with-payperq.md) and use the pencil icon to propose a fix, or [open an issue](https://github.com/PayPerQ/ppq-integration-guides/issues); changes go live after a PayPerQ maintainer reviews them.
