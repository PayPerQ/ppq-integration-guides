---
title: Using Maki with PayPerQ
slug: using-maki-with-payperq
date: 2026-12-15
updated: 2026-12-21
image: /blog-images/using-maki-with-payperq/cover.jpg
ogImage: /blog-images/using-maki-with-payperq/cover.jpg
intro: Run the Maki terminal coding agent on pay-per-use PayPerQ models, added as a custom provider from Maki's own login command.
author: PayPerQ
tags:
  - Third Party Integrations
---

## What is Maki?

Maki is a terminal coding agent written in Rust, built to spend as few tokens as possible. It reads, searches, edits and runs code in your repository from a terminal UI, and ships as a single binary. It is developed in the open at [github.com/tontinton/maki](https://github.com/tontinton/maki), with documentation at [maki.sh](https://maki.sh).

Maki's README says anything that speaks the OpenAI or Anthropic API can be added as a custom provider. This guide adds PayPerQ that way, using your PayPerQ API key and the base URL `https://api.ppq.ai/v1`.

## Step by Step Set Up

### 1. Prerequisites

- A PayPerQ account and API key: sign in at [ppq.ai](https://ppq.ai) and copy the key from [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux or Windows: Maki's Quick Start has an installer for each.

### 2. Install Maki

Run this command in a terminal (macOS and Linux):

```bash
curl -fsSL https://maki.sh/install.sh | sh
```

The installer downloads Maki and prints `maki v<version> installed to` followed by the install folder (`~/.local/bin`).

> **Windows:** Maki's docs give this PowerShell command, which installs to `%LOCALAPPDATA%\maki` and adds it to your user PATH:
>
> `irm https://maki.sh/install.ps1 | iex`

Open a new terminal and run this command to check the install:

```bash
maki --version
```

Expected result: a line like `maki 0.7.4`.

![Terminal showing the maki version after installing](/blog-images/using-maki-with-payperq/01-install-check.png)

### 3. Add PayPerQ as a custom provider

Run this command in a terminal. It starts Maki's interactive login:

```bash
maki auth login
```

Maki prints a numbered list of providers. Answer the prompts in order:

1. **Select [1-N]:** the list ends with `Custom provider...`. Type its number (the last one in the list) and press Enter.
2. **Provider name:** type **payperq** and press Enter. This becomes the prefix of every model ID (`payperq/<model>`).
3. **Protocol:** type **1** (`openai`, OpenAI-compatible chat completions) and press Enter.
   ![Protocol prompt with three options](/blog-images/using-maki-with-payperq/05-custom-provider-protocol.png)
4. **Base URL:** type **https://api.ppq.ai/v1** and press Enter.
5. **API key (or Enter to skip):** paste `<your PayPerQ API key>` and press Enter.
   ![API key prompt](/blog-images/using-maki-with-payperq/06-custom-provider-baseurl.png)

Expected result: Maki prints `✓ Configured: payperq`, the endpoint `https://api.ppq.ai/v1`, the credentials file `~/.local/state/maki/auth/payperq.json` and `Use with: maki -m payperq/<model>`.

![Maki confirming the payperq provider is configured](/blog-images/using-maki-with-payperq/07-custom-provider-configured.png)

> **Note:** the key prompt shows what you paste in clear text, so enter it where nobody can see your screen.

> **Alternative:** the login writes the provider to `providers.toml` in Maki's config directory (`~/.config/maki/providers.toml` on Linux and macOS, `%APPDATA%\maki\providers.toml` on Windows, per the docs). You can write the same entry by hand with `protocol = "openai"` and `base_url = "https://api.ppq.ai/v1"`; the [Providers reference](https://maki.sh/docs/providers/#providerstoml) lists every field.

### 4. Start Maki with a PayPerQ model

Run this command in the folder you want to work in. `-m` takes `provider/model-id`:

```bash
maki -m payperq/moonshotai/kimi-k3.1-pro
```

Expected result: the Maki terminal UI opens and the status bar at the bottom ends with `payperq/moonshotai/kimi-k3.1-pro`.

> **Note:** `moonshotai/kimi-k3.1-pro` is an example. It costs $2.11 per 1M input tokens and $10.55 per 1M output tokens at the time of writing; see [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) for current prices and the full model catalog.

> **Note:** Maki spells a model as the provider name you chose plus the catalog `id` from [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models), so the catalog entry `moonshotai/kimi-k3.1-pro` becomes `payperq/moonshotai/kimi-k3.1-pro`. The login sets `discover_models = true`, so Maki lists the catalog's models in `/model` without a model list of your own.

### 5. Check the provider and model

Type this in the Maki prompt and press Enter. It opens the model picker:

```text
/model
```

Expected result: a list whose entries read `Custom (payperq)`, with a `●` next to `moonshotai/kimi-k3.1-pro`.

![Model picker with the active PayPerQ model marked](/blog-images/using-maki-with-payperq/22-model-list-with-flag.png)

Press Esc to close the picker.

> **Tip:** to switch models later, open `/model`, type part of a model ID to filter the list and press Enter on the one you want.

### 6. Send a test prompt

1. In the folder where you started Maki, create a text file named `hello.txt` that contains one word, for example `pineapple`, using any text editor.
2. In Maki, type this prompt and press Enter:

```text
Read hello.txt and reply with the word it contains
```

Expected result: Maki shows a `read>` line for `hello.txt`, then the model answers with the word in the file.

![Maki reading hello.txt and answering pineapple](/blog-images/using-maki-with-payperq/23-test-prompt-final.png)

The setup is complete: Maki is now answering through PayPerQ. Check what each request cost on your [PayPerQ account activity page](https://ppq.ai/account-activity); inside Maki, `/usage` shows tokens per model for the session.

### Troubleshooting

**`maki: command not found` after installing.** What happened: the install folder is not on your PATH in this terminal. The installer prints `note: /home/<you>/.local/bin is not in PATH` in that case. Likely cause: the terminal was opened before the install. Fix (macOS and Linux): open a new terminal; if it still fails, add `export PATH="$HOME/.local/bin:$PATH"` to your shell profile (the line the installer suggests) and open a new terminal.

> **Shell profile:** on macOS the default shell is zsh and the profile is `~/.zshrc`; on most Linux distributions it is bash and `~/.bashrc`; on Windows, PowerShell loads the file named by `$PROFILE`. Open a new terminal after editing it.

**A `Custom (payperq)` row in `/model` shows `no key` or `offline`.** What happened: Maki has no stored key for the provider, or the model list request failed. Fix: per the docs, press Enter on that row to open the login for it; it first shows the base URL (`https://api.ppq.ai/v1`), then asks for the key.

## Problems?

Please contact us through the customer communication chatbot in the bottom right of the PayPerQ site, in our [Telegram channel](https://t.me/+ZjJDTazIrV0zNDFh) or on [Discord](https://discord.gg/BmMntEShYg).

This guide is open source. If a step no longer works, open [the guide on GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-maki-with-payperq.md) and use the pencil icon to propose a fix, or [open an issue](https://github.com/PayPerQ/ppq-integration-guides/issues); changes go live after a PayPerQ maintainer reviews them.
