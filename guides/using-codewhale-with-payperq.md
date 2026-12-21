---
title: Using Codewhale with PayPerQ
slug: using-codewhale-with-payperq
date: 2026-12-15
updated: 2026-12-21
image: /blog-images/using-codewhale-with-payperq/cover.jpg
ogImage: /blog-images/using-codewhale-with-payperq/cover.jpg
intro: Run the Codewhale coding agent on pay-per-use PayPerQ models instead of a single provider subscription.
author: PayPerQ
tags:
  - Third Party Integrations
---

## What is Codewhale?

[Codewhale](https://codewhale.net) is an open-source coding agent, written in Rust, for your desktop and your terminal. Its site describes it as working with any model: you can use a built-in provider, any OpenAI-compatible endpoint or a model on your own machine, and change models between turns. It runs in your repository and needs no Codewhale account.

PayPerQ exposes an OpenAI-compatible API, so Codewhale can use it as its model provider. This guide uses the terminal app and its built-in `openai` provider pointed at `https://api.ppq.ai/v1`.

## Step by Step Set Up

### 1. Prerequisites

- A PayPerQ account and API key. Open [ppq.ai/api-docs](https://ppq.ai/api-docs) to copy the key from the "Your API Key" box.
- macOS 13 or later, Linux x64, or Windows (terminal app) for Codewhale, per its [install page](https://codewhale.net/en/install).

### 2. Install Codewhale

Run this command in a terminal:

```bash
curl -fsSL https://codewhale.net/install.sh | sh
```

The installer puts the `codewhale` command in `~/.local/bin`. If the command is not found afterwards, see Troubleshooting.

> **Shell profile:** on macOS the default shell is zsh and the profile is `~/.zshrc`; on most Linux distributions it is bash and `~/.bashrc`; on Windows, PowerShell loads the file named by `$PROFILE`. Open a new terminal after editing it.

> **Windows:** the Codewhale install page gives this command for PowerShell: `winget install --id HunterBown.CodeWhale --exact --source winget`. Close the window, open PowerShell again and continue with the next command.

Open a new terminal, then run this command to check the install:

```bash
codewhale --version
```

It prints `codewhale 0.10.5` followed by a short commit id in parentheses (the number may be newer).

### 3. Point Codewhale at PayPerQ

Run these commands one after another. Each one writes a setting to Codewhale's config file and prints `set <key>`.

Run a command to use the built-in OpenAI-compatible provider:

```bash
codewhale config set provider openai
```

Run a command to set the PayPerQ endpoint:

```bash
codewhale config set providers.openai.base_url https://api.ppq.ai/v1
```

Run a command to set the model:

```bash
codewhale config set default_text_model moonshotai/kimi-k3.1-pro
```

> **Note:** `moonshotai/kimi-k3.1-pro` costs $2.11 per 1M input tokens and $10.55 per 1M output tokens at the time of writing. Check [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) for current prices.

> **Note:** this is one example model. The catalog at [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) lists every model ID you can use in its `id` field; Codewhale takes that ID as the model name. Pick one whose `supported_parameters` include `tools`, because Codewhale's agent calls tools.

Run a command to store your key in Codewhale's config file. Replace the placeholder with your key:

```bash
codewhale config set providers.openai.api_key "<your PayPerQ API key>"
```

It prints `set providers.openai.api_key` without showing the key.

> **Note:** Codewhale looks for a key in this order and the first match wins: `--api-key` on the command line, `api_key` in `~/.codewhale/config.toml`, the secret store written by `codewhale auth set`, then the provider's environment variable (`OPENAI_API_KEY`). Per the docs, exporting a new environment variable does not replace a key saved earlier.

### 4. Check the active provider and model

Run a command to see which source Codewhale uses for the key:

```bash
codewhale auth status --provider openai
```

You must see `route: https://api.ppq.ai/v1`, `model: moonshotai/kimi-k3.1-pro` and `active source: config`, followed by the last four characters of your key.

### 5. Start Codewhale and send a test prompt

Go to a project folder (a git repository is not required) and run a command to start Codewhale:

```bash
codewhale
```

When Codewhale starts, follow these steps in order:

1. **Trust this workspace?** If Codewhale asks whether it should work with the instructions and files in the folder, press **1** (trust and continue).
   ![Codewhale asking to trust the workspace](/blog-images/using-codewhale-with-payperq/19-trust-workspace.png)
2. The input box opens, and the footer under it reads `OpenAI-compatible · moonshotai/kimi-k3.1-pro`. Type this command in the input box and press Enter:

   ```text
   /status
   ```

   The `Route:` line must read `openai · moonshotai/kimi-k3.1-pro`.

   ![Codewhale /status showing the route](/blog-images/using-codewhale-with-payperq/21-status.png)
3. Type this prompt in the input box and press Enter, replacing `calc.py` with a small file in your folder:

   ```text
   Read calc.py and tell me in one sentence what it does. Do not edit anything.
   ```

   Codewhale reads the file and answers in the chat with a one-sentence description of it.

   ![Codewhale answering through PayPerQ](/blog-images/using-codewhale-with-payperq/22-test-prompt-answer.png)

The setup is complete. Check the usage and cost of each request on [ppq.ai/account-activity](https://ppq.ai/account-activity). To pick another model, run `codewhale config set default_text_model <model ID>` with an ID from the catalog, or type `/model` inside Codewhale (the Codewhale docs name `/model` for choosing the model in a session).

### Troubleshooting

**`codewhale: command not found` after the install.** What happened: the shell you installed from has not picked up the PATH line. Likely cause: the installer added `~/.local/bin` to your shell's startup file, which open shells do not reread. Fix: open a new terminal, or run `export PATH="$HOME/.local/bin:$PATH"; hash -r` in the same shell, as the install page says.

**The footer shows `model not connected` and messages are queued.** What happened: Codewhale has no key for the active route. Likely cause: the key was stored with `codewhale auth set`, which a custom endpoint on the `openai` provider does not use. Fix: store the key in the config file with `codewhale config set providers.openai.api_key "<your PayPerQ API key>"`, then restart Codewhale.

**`401 Invalid API key` after sending a prompt.** What happened: PayPerQ rejected the key. Likely cause: a mistyped key, or a different key saved in a source that ranks higher (see the Note in step 3). Fix: run `codewhale auth status --provider openai` to see which source is active, then save the correct key again or clear the stored one with `codewhale auth clear --provider openai`.

## Problems?

Please contact us through the customer communication chatbot in the bottom right of the PayPerQ site, in our [Telegram channel](https://t.me/+ZjJDTazIrV0zNDFh) or on [Discord](https://discord.gg/BmMntEShYg).

This guide is open source. If a step no longer works, open [the guide on GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-codewhale-with-payperq.md) and use the pencil icon to propose a fix, or [open an issue](https://github.com/PayPerQ/ppq-integration-guides/issues); changes go live after a PayPerQ maintainer reviews them.
