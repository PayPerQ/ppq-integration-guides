---
title: Using T3 Code with PayPerQ
slug: using-t3-code-with-payperq
date: 2026-12-15
updated: 2026-12-21
image: /blog-images/using-t3-code-with-payperq/cover.jpg
ogImage: /blog-images/using-t3-code-with-payperq/cover.jpg
intro: Run T3 Code's Claude Code agent on pay-per-use PayPerQ models instead of a Claude subscription, using a provider instance in T3 Code's own settings.
author: PayPerQ
tags:
  - Third Party Integrations
---

## What is T3 Code?

[T3 Code](https://t3.codes) is an open-source control plane for coding agents, made by T3 Tools, Inc. It runs the agents installed on your machine (Claude Code, Codex, OpenCode, Pi and others) and gives them one interface: a desktop app, a web app and mobile apps. The source code is on [GitHub](https://github.com/pingdotgg/t3code) under the MIT license.

T3 Code is not an agent itself; it drives agents you have installed. This guide adds a second Claude Code provider instance to T3 Code, points it at PayPerQ's Anthropic-compatible endpoint, and stores your PayPerQ API key in the instance's environment variables, so threads on that instance are billed per use by PayPerQ.

## Step by Step Set Up

### 1. Prerequisites

- A PayPerQ account and API key. Open [ppq.ai/api-docs](https://ppq.ai/api-docs) and copy the key from the "Your API Key" box.
- macOS, Windows or Linux: T3 Code's docs list all three.

### 2. Install T3 Code

**Run this command** in a terminal:

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

The output ends with `Installed T3 Code <version>`, and the `t3` command is placed in `~/.local/bin`.

> **Windows:** T3 Code's docs give this command for PowerShell: `irm https://t3.codes/install.ps1 | iex`.

> **Alternative:** T3 Code also ships as a desktop app: download it from [t3.codes/download](https://t3.codes/download), or run `brew install --cask t3-code` on macOS or `winget install T3Tools.T3Code` on Windows. The provider settings in the later steps are the same in the desktop app.

If your terminal later reports that `t3` is not found, add `~/.local/bin` to your PATH in your shell profile, then open a new terminal.

> **Shell profile:** on macOS the default shell is zsh and the profile is `~/.zshrc`; on most Linux distributions it is bash and `~/.bashrc`; on Windows, PowerShell loads the file named by `$PROFILE`. Open a new terminal after editing it.

### 3. Start T3 Code and open the web app

**Run this command** to start the server:

```bash
t3 serve
```

The terminal prints `T3 Code server is ready.` followed by a `Pairing URL`. **Open that Pairing URL** in your browser. The page that opens is the Welcome page, titled "Set up your agents". Leave the terminal running.

> **Tip:** running `t3` without `serve` starts the server and opens the web app in your browser for you.

### 4. Install Claude Code from the Welcome page

T3 Code needs an installed agent. Follow these prompts on the Welcome page:

1. **Set up Claude.** Click **Set up** next to **Claude**. T3 Code installs Claude Code and shows `Installed` with its version. If Claude Code is already installed, this install step is skipped.
2. **Sign in to Claude.** The next step asks you to sign in at claude.com. Click **Cancel**: the PayPerQ key you add in the next steps replaces this sign-in.
   ![Welcome page with Claude installed and the sign-in step showing](/blog-images/using-t3-code-with-payperq/05-claude-installed.png)
3. **Enter the app.** Click **Start without an agent**. The app opens on "What should we work on?".

> **Note:** the Welcome page may also install the Codex and Antigravity command-line tools. You do not need them for this guide.

### 5. Add PayPerQ as a provider

Open **Settings** with the gear icon at the bottom of the sidebar, then choose **Providers**. Next to the heading **Providers**, or under the provider list, click **Add provider**. A three-step dialog opens:

1. **Provider.** Select **Claude** and click **Next**.
   ![Add provider dialog with Claude selected](/blog-images/using-t3-code-with-payperq/10-add-provider-claude-selected.png)
2. **Identity.** In **Label**, type `PayPerQ`. Leave **Instance ID** as filled in (`claudeAgent_payperq`) and click **Next**.
   ![Identity step with the label PayPerQ](/blog-images/using-t3-code-with-payperq/12-identity-label.png)
3. **Config.** In **CLAUDE_CONFIG_DIR path**, type `~/.claude_payperq`. Leave the other fields empty and click **Add instance**.
   ![Config step with the CLAUDE_CONFIG_DIR path filled in](/blog-images/using-t3-code-with-payperq/14-config-dir-filled.png)

A `Provider instance added` message appears and **PayPerQ** shows in the provider list, with the status `Not authenticated` until you add the key in the next step.

> **Note:** a separate config directory keeps this instance's login and settings apart from any other Claude Code instance, as T3 Code's docs recommend for separate accounts and endpoints.

### 6. Enter the PayPerQ endpoint and API key

Select **PayPerQ** in the provider list, scroll to **Environment** → **Variables**, and enter two variables. Each **Add variable** click adds a row with a name field and a value field.

1. **First variable.** Click **Add variable**. Set the name to `ANTHROPIC_BASE_URL` and the value to:

   ```text
   https://api.ppq.ai
   ```

2. **Second variable.** Click **Add variable** again. Set the name to `ANTHROPIC_AUTH_TOKEN` and paste `<your PayPerQ API key>` as the value. The value is masked as you type.
3. **Save the value.** Click outside the value field (or press Tab) so it is stored.
   ![Environment variables with the API key masked](/blog-images/using-t3-code-with-payperq/17-env-vars-filled.png)

Both rows now show `Stored secret, enter a new value to replace`, and the **PayPerQ** card changes to `Authenticated · Custom API endpoint`.

![Both variables stored and PayPerQ shown as authenticated](/blog-images/using-t3-code-with-payperq/21-env-vars-saved.png)

> **Note:** T3 Code marks new variables as sensitive by default and stores sensitive values separately from its settings. Leave that default for both variables.

### 7. Check the provider and pick a model

Close **Settings**. On the home page click **Start without a project** to open a new thread. Click the model button in the message box (a new thread starts on `Opus 5.5`).

The picker lists the PayPerQ instance's Claude models, each labelled `PayPerQ`, for example `Claude Sonnet 5.5`. **Select `Claude Sonnet 5.5`**; the model button now reads `Sonnet 5.5`.

![Model picker listing the PayPerQ instance's models](/blog-images/using-t3-code-with-payperq/24-model-picker.png)

> **Note:** `Claude Sonnet 5.5` costs $2.11 per 1M input tokens and $10.55 per 1M output tokens at the time of writing. See [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) for current prices.

> **Note:** the model list in the picker is T3 Code's own list of Claude model names, shown here as an example. The PayPerQ catalog at [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) has a different format: each entry's `id` (for example `anthropic/claude-sonnet-5.5`) is the model name, and `pricing` holds the prices. To use a catalog model that the picker does not list, open **Settings** → **Providers** → **PayPerQ**, click **Add custom model** under **Models**, type the catalog `id` and click **Add**; it then appears in the picker with the `PayPerQ` label.

### 8. Send a test prompt

**Type this prompt** in the message box and press Enter:

```text
Reply with the word OK
```

The answer `OK` appears in the thread, and T3 Code titles the thread automatically.

![Thread with the answer OK from the PayPerQ model](/blog-images/using-t3-code-with-payperq/26-test-answer.png)

The setup is complete. Check usage and cost for these requests at [ppq.ai/account-activity](https://ppq.ai/account-activity). To use another model, pick it in the model button of any new thread.

### Troubleshooting

**The PayPerQ card shows `Not authenticated · Claude could not authenticate`.** What happened: the instance has no stored key. Likely cause: the `ANTHROPIC_AUTH_TOKEN` value was typed but you did not click outside the field, so it was not stored. Fix: open **Settings** → **Providers** → **PayPerQ**, check both variables, enter the key again in the `ANTHROPIC_AUTH_TOKEN` row, click outside the field and check that the row shows `Stored secret`.

**`t3: command not found` after installing.** What happened: the terminal cannot find the `t3` command. Likely cause: `~/.local/bin`, where the installer puts `t3`, is not on your PATH. Fix: add `~/.local/bin` to your PATH in your shell profile and open a new terminal.

**A provider does not show up or reports that its CLI is missing.** What happened: T3 Code could not find the agent's command on the machine that runs the server. Likely cause: the CLI is not installed or not on that machine's `PATH`. Fix: install it, or set **Binary path** in the provider's settings under **Settings** → **Providers**, as T3 Code's docs describe.

**A working provider times out during T3 Code's readiness check.** What happened: the check ran out of time. Likely cause: a slower machine needs more time than the default probe deadline. Fix: stop the server and start it again with a longer probe deadline, as T3 Code's docs describe for Claude:

```bash
T3CODE_CLAUDE_PROBE_TIMEOUT_MS=60000 t3 serve
```

## Problems?

Please contact us through the customer communication chatbot in the bottom right of the PayPerQ site, in our [Telegram channel](https://t.me/+ZjJDTazIrV0zNDFh) or on [Discord](https://discord.gg/BmMntEShYg).

This guide is open source. If a step no longer works, open [the guide on GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-t3-code-with-payperq.md) and use the pencil icon to propose a fix, or [open an issue](https://github.com/PayPerQ/ppq-integration-guides/issues); changes go live after a PayPerQ maintainer reviews them.
