---
title: Using Pi with PayPerQ
slug: using-pi-with-payperq
date: 2026-12-15
updated: 2026-12-21
image: /blog-images/using-pi-with-payperq/cover.jpg
ogImage: /blog-images/using-pi-with-payperq/cover.jpg
intro: Run the Pi terminal coding agent on pay-per-use PayPerQ models instead of a subscription, with the key stored in Pi's own credential file.
author: PayPerQ
tags:
  - Third Party Integrations
---

## What is Pi?

Pi is a terminal-based coding agent from Earendil Inc. (https://pi.dev). You start it in a project folder, type a task, and it reads files, searches, runs commands and edits files while showing each action.

Pi connects to models through providers. Besides its built-in providers, it can use any endpoint that speaks an API it already supports, such as an OpenAI-compatible one, which is how this guide connects it to PayPerQ.

## Step by Step Set Up

### 1. Prerequisites

- A PayPerQ account and API key: copy the key from [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Node.js 22.19 or newer. Pi's docs list it as a requirement, and the installer in the next step can install it if it is missing.
- macOS, Linux or Windows: Pi's docs give an installer for each.

### 2. Install Pi

Run the installer in a terminal:

```bash
curl -fsSL https://pi.dev/install.sh | sh
```

The installer asks a few questions:

1. **Install Node.js?** If Node.js 22.19 or newer is missing, the installer offers to install it. Press Enter to accept.
2. **Install Pi?** Shows `Pi will install to ~/.pi/agent/bin/pi` (with your home folder spelled out). Press Enter to accept the default `y`.
3. **Add Pi to your PATH?** The installer offers to add `~/.pi/agent/bin` to your shell profile. Press Enter to accept.
   ![Installer asking to add Pi to PATH](/blog-images/using-pi-with-payperq/05-installer-path-prompt.png)
4. **Start pi now?** Type **n** and press Enter; you configure PayPerQ first.

> **Shell profile:** on macOS the default shell is zsh and the profile is `~/.zshrc`; on most Linux distributions it is bash and `~/.bashrc`; on Windows, PowerShell loads the file named by `$PROFILE`. Open a new terminal after editing it.

> **Windows:** Pi's docs give this installer for Windows: `powershell -c "irm https://pi.dev/install.ps1 | iex"`.

Open a new terminal, then run the version check:

```bash
pi --version
```

It prints a version number, for example `1.10.0`.

> **Alternative:** with Node.js 22.19 or newer you can install from npm instead: `npm install -g --ignore-scripts @earendil-works/pi-coding-agent`.

### 3. Add PayPerQ as a provider

Create the file `~/.pi/agent/models.json` (create the `~/.pi/agent` folder if it does not exist) with this content:

```json
{
  "providers": {
    "ppq": {
      "name": "PayPerQ",
      "baseUrl": "https://api.ppq.ai/v1",
      "api": "openai-completions",
      "models": [
        { "id": "moonshotai/kimi-k3.1-pro", "name": "Kimi K3.1 Pro" },
        { "id": "z-ai/glm-5.4", "name": "GLM 5.4" }
      ]
    }
  }
}
```

> **Windows:** `~` is your user folder, so this file is `%USERPROFILE%\.pi\agent\models.json`.

> **Note:** `moonshotai/kimi-k3.1-pro` costs $2.11 per 1M input tokens and $10.55 per 1M output tokens at the time of writing. See [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) for current prices.

> **Note:** the two models are examples. Pi's `models.json` format is different from PayPerQ's catalog at [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models): copy a model's `id` from the catalog into `id`, and choose any `name` you like. Pick models whose `supported_parameters` include `tools`, because Pi's agent uses tool calls.

`ppq` is the provider ID you use in the next step. `api` tells Pi to send OpenAI-style chat completion requests to `baseUrl`.

### 4. Store your PayPerQ API key

Run a command that saves the key for the `ppq` provider:

```bash
pi auth login ppq --api-key
```

1. **Enter API key:** paste `<your PayPerQ API key>` and press Enter. Nothing is echoed while you type or paste.
   ![Pi asking for the API key, input hidden](/blog-images/using-pi-with-payperq/09-auth-login-key-entered.png)

Pi confirms with `Saved API key for PayPerQ. Credentials saved to ~/.pi/agent/auth.json`, with your home folder spelled out.

![Pi confirming the key was saved](/blog-images/using-pi-with-payperq/10-auth-login-saved.png)

> **Note:** Pi's docs say that when several credential sources are configured, Pi uses a runtime `--api-key` first, then a stored `auth.json` credential, an `apiKey` from `models.json`, and finally the provider's environment variables. A key saved here is used before an `apiKey` in `models.json` or an environment variable.

### 5. Check that Pi sees the models

Run the model list, filtered to the `ppq` provider:

```bash
pi --list-models ppq
```

Both models appear in a table with `ppq` in the `provider` column: `moonshotai/kimi-k3.1-pro` and `z-ai/glm-5.4`.

![pi --list-models showing the two PayPerQ models](/blog-images/using-pi-with-payperq/17-list-models-final.png)

### 6. Start Pi and pick a model

Create or go to a project folder and start Pi:

```bash
cd /path/to/your/project
```

Then start Pi:

```bash
pi
```

Pi opens its terminal interface with an input editor and a footer showing the folder and the active model. Pi may download its `fd` and `ripgrep` helper tools on the first start.

Then type `/model` and press Enter. The picker lists both PayPerQ models with `[ppq]` after the name.

1. **Select a model:** type `kimi` to filter the list, then press Enter on `moonshotai/kimi-k3.1-pro [ppq]`. The footer's right side now shows `moonshotai/kimi-k3.1-pro`.
   ![Model picker filtered to Solar Mini](/blog-images/using-pi-with-payperq/15-model-picker-solar.png)

> **Tip:** press `Ctrl+S` on a model in the picker to save it as the default for new sessions.

### 7. Send a test prompt

In the Pi input editor, with a file `note.txt` in your project folder, type this prompt and press Enter:

```text
Read note.txt and tell me the secret word.
```

Pi shows a `read note.txt` action and then answers with the contents of the file. If the file does not exist, use any file in the folder.

![Pi reading a file and answering using a PayPerQ model](/blog-images/using-pi-with-payperq/16-solar-read-file.png)

The setup is complete: Pi answers using a PayPerQ model. Check your spend at [ppq.ai/account-activity](https://ppq.ai/account-activity). To use another model, add its catalog `id` to `models.json` and select it with `/model`.

### Troubleshooting

**The installer stops at `installing xz-utils` and waits.** What happened: the Node.js install needs the `xz-utils` package and the installer runs `sudo apt-get`, which can wait for a password. Likely cause: `xz-utils` is missing and `sudo` is asking for a password or is not available to your user. Fix: press `Ctrl+C`, install `xz-utils` with an account that has administrator rights (or install Node.js 22.19 or newer yourself), then run the installer again.

**`pi: command not found` after the installer.** What happened: the terminal does not have `~/.pi/agent/bin` on its PATH yet. Likely cause: the terminal was opened before the installer changed your shell profile. Fix: open a new terminal.

**PayPerQ models do not appear in `/model` or `pi --list-models ppq`.** What happened: Pi lists models whose provider has usable credentials. Pi's docs say a custom model "remains unavailable in `/model` until Pi can resolve credentials". Likely cause: the key step was skipped, or `models.json` has a JSON error. Fix: run `pi auth login ppq --api-key` again and check the file against step 3.

**A request fails with `401 Invalid API key`.** What happened: PayPerQ rejected the key. Likely cause: the key was pasted incompletely, or another credential source holds an older key. Fix: run `pi auth login ppq --api-key` again with the key from [ppq.ai/api-docs](https://ppq.ai/api-docs), and check for an `apiKey` in `models.json` or a provider environment variable.

## Problems?

Please contact us through the customer communication chatbot in the bottom right of the PayPerQ site, in our [Telegram channel](https://t.me/+ZjJDTazIrV0zNDFh) or on [Discord](https://discord.gg/BmMntEShYg).

This guide is open source. If a step no longer works, open [the guide on GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-pi-with-payperq.md) and use the pencil icon to propose a fix, or [open an issue](https://github.com/PayPerQ/ppq-integration-guides/issues); changes go live after a PayPerQ maintainer reviews them.
