---
title: Using DeepSeek Harness with PayPerQ
slug: using-deepseek-harness-with-payperq
date: 2026-12-15
updated: 2026-12-21
image: /blog-images/using-deepseek-harness-with-payperq/cover.jpg
ogImage: /blog-images/using-deepseek-harness-with-payperq/cover.jpg
intro: Run DeepSeek Harness's agent Web UI on pay-per-use PayPerQ models by adding PayPerQ as a custom model provider in Settings → Models.
author: PayPerQ
tags:
  - Third Party Integrations
---

## What is DeepSeek Harness?

DeepSeek Harness (`dsh`) is an open-source agent harness developed by DeepSeek AI. It is built on an "everything-is-a-plugin" architecture powered by Cordis, and runs as a desktop app or as a Web UI you start from the command line.

In a session, the agent can read and edit files in a workspace you choose, run commands, delegate work and maintain a plan. The project is in developer preview, and its README warns of compatibility-breaking changes.

This guide starts the Web UI with `npx` and adds PayPerQ as a custom model provider, so the agent runs on PayPerQ models.

## Step by Step Set Up

### 1. Prerequisites

- A PayPerQ account and API key. Sign in at [ppq.ai](https://ppq.ai), open [ppq.ai/api-docs](https://ppq.ai/api-docs) and copy the key from the "Your API Key" box. You can create more keys at [ppq.ai/api-keys](https://ppq.ai/api-keys).
- Node.js 24.22.3 or newer, or 26.13.1 or newer. These are the versions the `@deepseek-ai/dsh` package lists in its `engines` field on npm.

Check your Node.js version by running this command in a terminal:

```bash
node -v
```

The output is `v24.22.3` or higher (or `v26.13.1` or higher).

> **Note:** DeepSeek Harness's safety notice says it can run model-generated commands and recommends a disposable virtual machine, container or dedicated environment, with the least privileges needed.

### 2. Start DeepSeek Harness

Open a terminal in the folder of the project you want the agent to work in, then run a command:

```bash
npx @deepseek-ai/dsh web --no-open
```

1. **Ok to proceed? (y)** npx offers to install `@deepseek-ai/dsh`. Type `y` and press Enter.
   ![npx asking to install @deepseek-ai/dsh](/blog-images/using-deepseek-harness-with-payperq/01-npx-proceed-prompt.png)
2. The server starts and prints a line like `dsh web: http://127.0.0.1:3080/?token=...`. Leave this terminal open.
   ![dsh printing the Web UI address](/blog-images/using-deepseek-harness-with-payperq/02-server-started.png)

Open the printed address in your browser.

> **Tip:** without `--no-open`, the README says the command opens the Web UI in your default browser for a local launch.

### 3. Dismiss the welcome dialogs

1. **Preview Notice.** Click **Continue**.
   ![Preview Notice dialog](/blog-images/using-deepseek-harness-with-payperq/04-preview-notice.png)
2. **Get started.** The dialog offers **Add API Key** or **Sign in** for a DeepSeek account. Click **Add API Key**, then click **Configure later** on the next dialog. You add PayPerQ in the next step.
   ![Get started dialog](/blog-images/using-deepseek-harness-with-payperq/05-get-started-dialog.png)

> **Note:** if a toast says "Unable to create default workspace. Use Choose workspace to select a folder.", ignore it: you choose the workspace in step 5.

### 4. Add PayPerQ as a model provider

In this step, use the Web UI. The key you enter is stored by DeepSeek Harness (its docs say keys are write-only and kept in `$DSH_HOME/.credentials.yaml`), so you do not need an environment variable.

1. Click **More** at the bottom of the left sidebar, then **Settings**.
   ![More menu with Settings](/blog-images/using-deepseek-harness-with-payperq/07-settings-menu.png)
2. Open **Models**, then click **Add model provider**.
3. Switch the card to the **Custom model API** tab and fill in the fields:
   - **Provider ID:** `payperq`
   - **Display name:** `PayPerQ`
   - **API protocol:** **OpenAI Chat Completions**
   - **Base URL:** `https://api.ppq.ai/v1`
   - **API key:** `<your PayPerQ API key>` (the field is masked)
   ![Custom model API form filled in](/blog-images/using-deepseek-harness-with-payperq/09-custom-form-filled.png)
4. Under **Models**, click **Fetch available models**. A searchable list of the PayPerQ catalog opens with every model ticked.
5. Click **Deselect all**, type `deepseek-v4-pro` in the search box and tick `deepseek/deepseek-v4-pro`.
   ![Choose models list with deepseek/deepseek-v4-flash ticked](/blog-images/using-deepseek-harness-with-payperq/10-choose-models.png)
6. Click **Update list**. The form now lists the model `deepseek/deepseek-v4-pro` ("DeepSeek V4 Pro 0423").
7. Click **Create provider**. The Models page lists **PayPerQ** with a **Custom** label next to the DeepSeek API card.
   ![PayPerQ listed on the Models page](/blog-images/using-deepseek-harness-with-payperq/12-provider-created.png)

> **Note:** `deepseek/deepseek-v4-pro` costs $0.93703834 per 1M input tokens and $1.591151 per 1M output tokens at the time of writing. See [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) for current prices.

> **Note:** the model is an example. The full list of PayPerQ models is at [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). DeepSeek Harness reads that catalog through **Fetch available models**; in its list the model `id` is the model name you tick and the catalog `name` is the label shown in the model picker. You can also add a model ID by hand with **Add model**.

### 5. Choose a workspace

The session box stays unavailable until a workspace is selected.

1. Close Settings, then click **Choose workspace** above the message box.
2. In **Select Workspace Directory**, click your project folder, then click **Open**.
   ![Select Workspace Directory dialog](/blog-images/using-deepseek-harness-with-payperq/13-select-workspace.png)

### 6. Pick the PayPerQ model

Click **Select model** at the bottom right of the message box. The list shows a **PayPerQ** group with **DeepSeek V4 Pro 0423**. Click it.

![Model picker showing PayPerQ and DeepSeek V4 Flash 0423](/blog-images/using-deepseek-harness-with-payperq/14-model-picker.png)

The button now reads **DeepSeek V4 Pro 0423**. Selecting a model also makes it the default for new sessions.

### 7. Send a test prompt

Create a file named `hello.txt` in your workspace folder with one line of text. Then type this prompt in the message box and press Enter:

```text
Read hello.txt and tell me what it says.
```

The agent reads the file and the answer quotes its text, with "Completed" above it.

![The agent reads hello.txt and answers](/blog-images/using-deepseek-harness-with-payperq/15-test-answer.png)

The setup is complete. Check what each request cost on your [PayPerQ account activity page](https://ppq.ai/account-activity). To use another model, add it under **Settings → Models** by editing the PayPerQ provider and pick it in the model picker.

### Troubleshooting

**`Cannot find module '.../node_modules/openai/index.mjs'` with `PI_AI_ERROR` after sending a prompt.** What happened: the turn failed before any request left DeepSeek Harness. Likely cause: an interrupted `npx` install left an incomplete package in npm's cache. Fix: stop the server with Ctrl+C, delete the `_npx` folder in your npm cache directory, run `npx @deepseek-ai/dsh web --no-open` again and open the new address.

**Fetch available models returns 401.** What happened: the endpoint rejected the key. Likely cause: the key was mistyped or revoked. Fix: paste the key again from [ppq.ai/api-docs](https://ppq.ai/api-docs). DeepSeek Harness's docs say discovery sends `GET {baseURL}/models` with a bearer key; if the list stays empty, add the model ID by hand with **Add model**.

**`UNKNOWN_MODEL`.** What happened: the selected model is not configured. Fix: select a configured model in the picker, or add the missing model to the PayPerQ provider (DeepSeek Harness docs).

**The message box shows "Select model" and will not accept input.** What happened: no default model is set, or its provider was deleted (DeepSeek Harness docs). Fix: pick a model in the model picker.

## Problems?

Please contact us through the customer communication chatbot in the bottom right of the PayPerQ site, in our [Telegram channel](https://t.me/+ZjJDTazIrV0zNDFh) or on [Discord](https://discord.gg/BmMntEShYg).

This guide is open source. If a step no longer works, open [the guide on GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-deepseek-harness-with-payperq.md) and use the pencil icon to propose a fix, or [open an issue](https://github.com/PayPerQ/ppq-integration-guides/issues); changes go live after a PayPerQ maintainer reviews them.
