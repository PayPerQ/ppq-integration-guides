---
title: Using Open Interpreter with PayPerQ
slug: using-open-interpreter-with-payperq
date: 2026-12-15
updated: 2026-12-21
image: /blog-images/using-open-interpreter-with-payperq/cover.jpg
ogImage: /blog-images/using-open-interpreter-with-payperq/cover.jpg
intro: Run the Open Interpreter terminal coding agent on pay-per-use PayPerQ models instead of a subscription, with one provider block in its config file.
author: PayPerQ
tags:
  - Third Party Integrations
---

## What is Open Interpreter?

Open Interpreter is an open-source terminal coding agent. It can inspect your repository, edit files, run commands, review diffs and resume work later.

It works with many model providers. You choose the provider and model in its config file or with the `/model` command, and it asks before actions that need more access than the workspace. This guide adds PayPerQ as a custom OpenAI-compatible provider, so you pay per request instead of through a plan.

## Step by Step Set Up

### 1. Prerequisites

- A PayPerQ account and API key. Copy the key from [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux or Windows. The docs list macOS, a recent 64-bit Linux distribution, and Windows with PowerShell (WSL is also supported).

### 2. Install Open Interpreter

Run the installer in a terminal:

```bash
curl -fsSL https://www.openinterpreter.com/install | sh
```

The installer downloads the release for your platform and adds `~/.local/bin` to your PATH through your shell profile.

> **Shell profile:** on macOS the default shell is zsh and the profile is `~/.zshrc`; on most Linux distributions it is bash and `~/.bashrc`; on Windows, PowerShell loads the file named by `$PROFILE`. Open a new terminal after editing it.

> **Windows:** the official docs install from PowerShell with `irm https://www.openinterpreter.com/install.ps1 | iex`.

Open a new terminal, then run a command to check the install:

```bash
interpreter --version
```

You should see `interpreter 0.0.71` (or a newer version).

![Version printed by interpreter --version](/blog-images/using-open-interpreter-with-payperq/01-install-version.png)

### 3. Add PayPerQ as a provider

Open Interpreter reads its settings from `~/.openinterpreter/config.toml`. Edit this file (create it if it does not exist) and add the lines below at the very top, above any `[section]` header already in the file:

```toml
model_provider = "ppq"
model = "moonshotai/kimi-k3.1-pro"

[model_providers.ppq]
name = "PayPerQ"
base_url = "https://api.ppq.ai"
env_key = "PPQ_API_KEY"
wire_api = "chat"
```

> **Windows:** `~` is your user folder, so this file is `%USERPROFILE%\.openinterpreter\config.toml`.

> **Note:** `moonshotai/kimi-k3.1-pro` is an example. The `model` value is the `id` field of an entry in the full catalog at [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). The catalog's format is different from Open Interpreter's: you copy just its `id` into `model`. At the time of writing this model costs $0.03165 per 1M input tokens and $0.13715 per 1M output tokens; see the catalog for current prices.

`env_key` names the environment variable Open Interpreter reads the key from, and `wire_api = "chat"` is the setting the docs give for OpenAI-compatible chat-completions providers.

### 4. Set your PayPerQ API key

Run a command that stores your key in the `PPQ_API_KEY` variable named by `env_key`. Run it in the same terminal window that starts Open Interpreter in the next step:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

The variable is now set in this terminal window, and Open Interpreter reads it through `env_key` when you start it in the next step.

> **Windows:** in PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` sets the variable for the current window only. To keep it for new windows, run `setx PPQ_API_KEY "<your PayPerQ API key>"` and open a new terminal.

### 5. Start Open Interpreter in a project folder

Run a command to go to a folder with a file you can safely read, then start the agent:

```bash
cd /path/to/your/project
```

```bash
interpreter
```

Answer the prompts in order:

1. **Trust this folder?** Choose **1. Trust and continue** and press Enter.

You should reach the main screen, whose header reads `model:     ppq moonshotai/kimi-k3.1-pro`.

![Open Interpreter main screen showing the ppq provider and model](/blog-images/using-open-interpreter-with-payperq/06-main-screen.png)

> **Note:** a footer line such as `2 warnings · f2 to view` can appear under the prompt; press F2 to read the warnings.

### 6. Check the provider and model

Type this in the prompt and press Enter:

```text
/status
```

The status box must show `Model: moonshotai/kimi-k3.1-pro` and `Model provider: ppq`.

![The /status output with model and provider](/blog-images/using-open-interpreter-with-payperq/09-status.png)

### 7. Send a test prompt

Type a request that makes the agent read a file in the folder. This example assumes a `hello.txt` file in the project folder:

```text
Read hello.txt and tell me the secret word
```

If Open Interpreter asks `Would you like to run the following command?` for reading the file, choose **1. Yes, proceed (y)**.

The agent reads the file and answers from the PayPerQ model, for example `The secret word is pineapple.` when `hello.txt` contains that sentence.

![Open Interpreter reading hello.txt and answering](/blog-images/using-open-interpreter-with-payperq/12-answer.png)

Your setup is complete. Run `/status` again to see the token usage of the session, and open [ppq.ai/account-activity](https://ppq.ai/account-activity) to see the cost of each request. Change `model` in `~/.openinterpreter/config.toml` to use another model from the catalog.

### Troubleshooting

**`interpreter: command not found` after the install.** What happened: the terminal does not have `~/.local/bin` on its PATH yet. Likely cause: the terminal was opened before the installer edited your shell profile. Fix: open a new terminal and run `interpreter --version` again.

**A sign-in screen ("Sign in with ChatGPT" / "Provide your own API key") appears instead of the main screen.** What happened: the PayPerQ provider was not picked up. Fix: open `~/.openinterpreter/config.toml` and check that it contains the provider block from step 3. In TOML a key written below a `[section]` header belongs to that section, so the `model_provider` and `model` lines must be at the top of the file, above every `[section]`. Then start `interpreter` again.

## Problems?

Please contact us through the customer communication chatbot in the bottom right of the PayPerQ site, in our [Telegram channel](https://t.me/+ZjJDTazIrV0zNDFh) or on [Discord](https://discord.gg/BmMntEShYg).

This guide is open source. If a step no longer works, open [the guide on GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-open-interpreter-with-payperq.md) and use the pencil icon to propose a fix, or [open an issue](https://github.com/PayPerQ/ppq-integration-guides/issues); changes go live after a PayPerQ maintainer reviews them.
