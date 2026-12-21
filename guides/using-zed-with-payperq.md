---
title: Using Zed with PayPerQ
slug: using-zed-with-payperq
date: 2026-12-15
updated: 2026-12-21
image: /blog-images/using-zed-with-payperq/cover.jpg
ogImage: /blog-images/using-zed-with-payperq/cover.jpg
intro: "Run Zed's Agent Panel on pay-per-use PayPerQ models: add PayPerQ as an OpenAI-compatible provider from Zed's settings and pay only for what you send."
author: PayPerQ
tags:
  - Third Party Integrations
---

## What is Zed?

[Zed](https://zed.dev) is a code editor from Zed Industries, built for speed and multiplayer collaboration. It has a built-in Agent Panel where an AI agent can read and edit the files of your open project.

Zed lets you add your own model provider: any OpenAI-compatible endpoint with a base URL, a model ID and an API key. This guide adds PayPerQ that way, so the Agent Panel runs on PayPerQ models.

## Step by Step Set Up

### Prerequisites

- A PayPerQ account and API key, from [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Zed's official docs list macOS 12.0 or later, Windows 10 (1903+) or 11, and Linux as supported platforms. On Linux the docs require a Vulkan-compatible GPU and a Secret desktop portal (the system keychain Zed stores the key in).

### 1. Install Zed

Run a command in a terminal:

```
curl -f https://zed.dev/install.sh | sh
```

The installer downloads Zed and prints `To run Zed from your terminal, you must add ~/.local/bin to your PATH`. The next steps start Zed by its full path, so you can ignore that line.

> **macOS:** Zed's docs offer a download from [zed.dev/download](https://zed.dev/download) or `brew install --cask zed`.

> **Windows:** Zed's docs offer a download from [zed.dev/download](https://zed.dev/download) or `winget install -e --id ZedIndustries.Zed`.

Check the install by running a command:

```
~/.local/bin/zed --version
```

It prints a line starting with `Zed` and the version number.

### 2. Open a project in Zed

Create a folder named `demo` in your home folder, and in it a text file `notes.txt` containing the line `The secret word is pineapple.` You use it for the test prompt in step 6.

> **Windows:** `~` is your user folder, so this file is `%USERPROFILE%\demo\notes.txt`.

Run a command to open the folder in Zed:

```
~/.local/bin/zed ~/demo
```

> **macOS / Windows:** start Zed from the installed app and choose **Open Project** on the welcome screen, then pick the `demo` folder.

Answer the prompts that appear:

1. **Welcome to Zed (first launch only).** Pick a theme and keymap, or leave the defaults, then click **Finish Setup**.
2. **Unrecognized Project / Restricted Mode.** Click **Trust and Continue**.
   ![Restricted Mode prompt for the demo folder](/blog-images/using-zed-with-payperq/evidence-10-restricted-mode-prompt.png)

Zed opens the `demo` project with `notes.txt` in the file list.

### 3. Add PayPerQ as a provider

Open the command palette, run **`agent: open settings`**, and fill the screens in order:

1. **Settings → AI.** Next to **LLM Providers**, click **Configure**.
   ![Settings AI page with the LLM Providers row](/blog-images/using-zed-with-payperq/01-settings-ai-page.png)
2. **LLM Providers.** Click **Add Provider** at the top right and choose **OpenAI** under *Compatible APIs*.
   ![Add Provider menu listing OpenAI and Anthropic](/blog-images/using-zed-with-payperq/03-add-provider-menu.png)
3. **Add OpenAI-Compatible Provider.** Fill in the fields:
   - **Provider Name:** `PayPerQ`
   - **API URL:** `https://api.ppq.ai/v1`
   - **API Key:** `<your PayPerQ API key>`. The field is masked, and the form notes the key is stored in the system keychain, not in `settings.json`.
   - **Model Name:** `moonshotai/kimi-k3.1-pro`
   ![Add provider form filled in, key masked](/blog-images/using-zed-with-payperq/05-add-provider-form-filled.png)
4. **Leave the other fields as they are.** Scroll down: the form's defaults include **Supports tools** and **Supports /chat/completions** checked.
5. **Click Save Provider.** PayPerQ now appears in the LLM Providers list.
   ![LLM Providers list showing PayPerQ](/blog-images/using-zed-with-payperq/07-provider-saved.png)

> **Note:** `moonshotai/kimi-k3.1-pro` is an example. PayPerQ's catalog at [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) lists every model, in a different format from Zed's: the catalog `id` is Zed's **Model Name**. Its price is $2.11 per 1M input tokens and $10.55 per 1M output tokens at the time of writing; see the catalog for current prices.

> **Note:** Zed's docs say that "Non-empty environment variables take precedence over keychain values", and that for OpenAI-compatible providers the variable is the provider ID in uppercase plus `_API_KEY`. If a `PAYPERQ_API_KEY` variable is set, Zed uses it instead of the key you entered.

### 4. Open the Agent Panel and check the model

Open the Agent Panel: click **Open Agent Panel** on the welcome screen. Click the model name at the bottom right of the panel.

The picker lists **PayPerQ** with `moonshotai/kimi-k3.1-pro` and a check mark next to it. If another model is selected, click `moonshotai/kimi-k3.1-pro`.

![Model picker with PayPerQ and deepseek/deepseek-v4-flash selected](/blog-images/using-zed-with-payperq/08-model-picker.png)

### 5. Send a test prompt

Click the message box in the Agent Panel, type this prompt and press Enter:

```
Read notes.txt and tell me the secret word.
```

The thread shows tool rows (a search for `notes.txt`, then **Read file** `notes.txt`) and ends with the answer **The secret word is pineapple.**

![Agent Panel answering "The secret word is pineapple."](/blog-images/using-zed-with-payperq/09-test-answer.png)

The setup is complete: Zed's Agent Panel now runs on PayPerQ. Check what each request cost on [ppq.ai/account-activity](https://ppq.ai/account-activity). Models and their prices are in the catalog at [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

### Troubleshooting

**An "Unsupported GPU" dialog appears when Zed starts.** What happened: Zed reports "Zed uses Vulkan for rendering and requires a compatible GPU" and that you are using a software emulated GPU. Likely cause: the machine has no Vulkan-capable GPU or driver (Zed's Linux docs list a Vulkan-compatible GPU as a requirement). Fix: install a Vulkan driver for your GPU; the dialog's **Skip** button continues with software rendering, which it warns will be slow.

**The Agent Panel shows "Thinking" and a tool row and stops after a tool row.** What happened: the model started the turn, called a tool, and the thread ended without a reply. Likely cause: the selected model does not complete the tool-calling turn in Zed (seen with `qwen/qwen3.7-flash`). Fix: click the stop button, then pick another model that lists `tools` in `supported_parameters` in the catalog, such as `deepseek/deepseek-v4-flash`.

**A 401 "Invalid API key" error after sending a prompt.** What happened: PayPerQ rejected the key. Likely cause: the key was mistyped in the form, or a `PAYPERQ_API_KEY` environment variable is overriding the saved key. Fix: copy the key again from [ppq.ai/api-docs](https://ppq.ai/api-docs), re-enter it in **Settings → AI → LLM Providers → PayPerQ**, and unset the variable if you set one.

## Problems?

Please contact us through the customer communication chatbot in the bottom right of the PayPerQ site, in our [Telegram channel](https://t.me/+ZjJDTazIrV0zNDFh) or on [Discord](https://discord.gg/BmMntEShYg).

This guide is open source. If a step no longer works, open [the guide on GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-zed-with-payperq.md) and use the pencil icon to propose a fix, or [open an issue](https://github.com/PayPerQ/ppq-integration-guides/issues); changes go live after a PayPerQ maintainer reviews them.
