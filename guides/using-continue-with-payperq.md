---
title: Using Continue with PayPerQ
slug: using-continue-with-payperq
date: 2026-12-15
updated: 2026-12-21
image: /blog-images/using-continue-with-payperq/cover.jpg
ogImage: /blog-images/using-continue-with-payperq/cover.jpg
intro: Run the Continue CLI coding agent on pay-per-use PayPerQ models instead of a subscription, with the key stored in Continue's own config files.
author: PayPerQ
tags:
  - Third Party Integrations
---

## What is Continue?

Continue is an open-source coding agent from Continue Dev, Inc. It is available as a CLI (`cn`), a VS Code extension and a JetBrains plugin, and the CLI is the same agent that powers the IDE extensions, running in your terminal. It can edit files, run commands and work through multi-step tasks.

This guide uses the Continue CLI. You add PayPerQ as an OpenAI-compatible model provider in `~/.continue/config.yaml`, so every request is billed to your PayPerQ balance.

## Step by Step Set Up

### 1. Prerequisites

- A PayPerQ account and API key. Copy the key from [ppq.ai/api-docs](https://ppq.ai/api-docs) (you can create more keys at [ppq.ai/api-keys](https://ppq.ai/api-keys)).
- macOS, Linux or Windows. Continue's docs give an install command for each.
- Node.js 20 or newer is needed for the npm install route. The shell installer in the next step installs Node.js itself when it is missing.

### 2. Install the Continue CLI

Run this command in a terminal:

```bash
curl -fsSL https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.sh | bash
```

When it finishes you see `==> Continue CLI installation complete!` and `==> Ready! Run: cn --help`.

![Continue CLI installer finished](/blog-images/using-continue-with-payperq/01-install-script.png)

> **Shell profile:** on macOS the default shell is zsh and the profile is `~/.zshrc`; on most Linux distributions it is bash and `~/.bashrc`; on Windows, PowerShell loads the file named by `$PROFILE`. Open a new terminal after editing it.

> **Windows:** Continue's docs give this PowerShell command instead: `irm https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.ps1 | iex`

> **Alternative:** if you already have Node.js 20 or newer, `npm i -g @continuedev/cli` installs the same CLI on any platform.

Open a new terminal, then check the install by running:

```bash
cn --version
```

It prints a version number, for example `1.5.47`.

![cn --version output](/blog-images/using-continue-with-payperq/02-cn-version.png)

### 3. Store your PayPerQ API key

Continue reads `${{ secrets.NAME }}` references from a `.env` file, so the key stays out of the config file. First create the folder by running:

```bash
mkdir -p ~/.continue
```

Then create the file `~/.continue/.env` with this content:

```
PPQ_API_KEY=<your PayPerQ API key>
```

> **Windows:** `~` is your user folder, so this file is `%USERPROFILE%\.continue\.env`.

> **Note:** Continue's docs say it resolves `${{ secrets.X }}` from these sources in order: the workspace `.env`, the workspace `.continue/.env`, the global `~/.continue/.env`, then process environment variables. A `PPQ_API_KEY` defined in an earlier source wins over this file.

### 4. Add PayPerQ as a model provider

Create the file `~/.continue/config.yaml` with this content:

```yaml
name: PayPerQ
version: 0.0.1
schema: v1

models:
  - name: Kimi K3.1 Pro
    provider: openai
    model: moonshotai/kimi-k3.1-pro
    apiBase: https://api.ppq.ai/v1
    apiKey: ${{ secrets.PPQ_API_KEY }}
```

> **Windows:** Continue's docs give the Windows location as `%USERPROFILE%\.continue\config.yaml`.

`provider: openai` with `apiBase` is Continue's documented way to use an OpenAI API compatible provider. `model` is the model ID from the PayPerQ catalog and `name` is the label Continue shows.

> **Note:** `moonshotai/kimi-k3.1-pro` costs $2.11 per 1M input tokens and $10.55 per 1M output tokens at the time of writing. See [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) for current prices.

### 5. Pick a model

The `model` line in step 4 is the model Continue uses. This is an example entry; the full list of models is the catalog at [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). The catalog's format is different from Continue's: copy a catalog entry's `id` into `model` and its `name` (or any label you like) into `name`. Add one more `- name:` block under `models:` for each extra model.

### 6. Start Continue with your config

Go to a project folder and run:

```bash
cd /path/to/your/project
```

Then start Continue with your config file:

```bash
cn --config ~/.continue/config.yaml
```

The Continue banner opens and shows `Config: PayPerQ` and `Model: Kimi K3.1 Pro`.

![Continue CLI started with the PayPerQ config](/blog-images/using-continue-with-payperq/06-cn-mistral-nemo.png)

> **Note:** start `cn` with `--config ~/.continue/config.yaml` to load this PayPerQ setup. Plain `cn` asks for an Anthropic API key instead (see Troubleshooting).

### 7. Check the active model

In the Continue prompt, type **/model** and press Enter. The list shows `Kimi K3.1 Pro ✔`. Press Esc to close it.

![The /model list showing Mistral Nemo](/blog-images/using-continue-with-payperq/08-slash-model.png)

### 8. Send a test prompt

Type this prompt and press Enter:

```
Reply with the word OK
```

The model answers `OK` in the chat.

![Mistral Nemo answering the test prompt](/blog-images/using-continue-with-payperq/10-test-answer.png)

The setup is complete: Continue now sends your prompts to PayPerQ. Check what each request cost at [ppq.ai/account-activity](https://ppq.ai/account-activity). To use another model, change `model` in `~/.continue/config.yaml` and start `cn` again. Type `/exit` to leave Continue.

### Troubleshooting

**`Missing required dependencies: unzip. Please install them first.` while installing.** What happened: the install script needs `unzip` and stopped. Likely cause: `unzip` is not installed on this Linux machine. Fix: install `unzip` with your package manager and run the install command again.

**`To get started, enter your Anthropic API key.` when starting `cn`.** What happened: `cn` started its first-run prompt instead of loading your PayPerQ config. Likely cause: you ran plain `cn`. Fix: press Ctrl+C, then start it with `cn --config ~/.continue/config.yaml`.

**`Model Capability Warning` ("not recommended for use with cn") under the banner.** What happened: `cn` flags the model in `config.yaml` as not recommended because of limited reasoning and tool calling. Likely cause: a small model was chosen (this appeared for `upstage/solar-mini-4-5`). Fix: pick another model in `config.yaml`, such as `moonshotai/kimi-k3.1-pro`.

**A request fails with a 401 or "Invalid API key" error.** What happened: PayPerQ rejected the key. Likely cause: the key in `~/.continue/.env` has a typo or extra characters, or a `PPQ_API_KEY` defined in a source Continue reads first (a workspace `.env`, a workspace `.continue/.env` or your process environment) overrides it. Fix: re-copy the key from [ppq.ai/api-docs](https://ppq.ai/api-docs), and remove or correct any other `PPQ_API_KEY`.

## Problems?

Please contact us through the customer communication chatbot in the bottom right of the PayPerQ site, in our [Telegram channel](https://t.me/+ZjJDTazIrV0zNDFh) or on [Discord](https://discord.gg/BmMntEShYg).

This guide is open source. If a step no longer works, open [the guide on GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-continue-with-payperq.md) and use the pencil icon to propose a fix, or [open an issue](https://github.com/PayPerQ/ppq-integration-guides/issues); changes go live after a PayPerQ maintainer reviews them.
