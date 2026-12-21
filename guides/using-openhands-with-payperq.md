---
title: Using OpenHands with PayPerQ
slug: using-openhands-with-payperq
date: 2026-12-15
updated: 2026-12-21
image: /blog-images/using-openhands-with-payperq/cover.jpg
ogImage: /blog-images/using-openhands-with-payperq/cover.jpg
intro: Run the OpenHands coding agent in Agent Canvas on pay-per-use PayPerQ models instead of a subscription.
author: PayPerQ
tags:
  - Third Party Integrations
---

## What is OpenHands?

OpenHands is an open platform for running AI coding agents across real engineering work. According to its [documentation](https://docs.openhands.dev/overview/introduction.md), you run agents in conversations, automate them with schedules and events, extend them with skills, plugins and MCP servers, and use any LLM.

Agent Canvas is the free, open-source OpenHands workspace you run on your own machine. You open it in the browser, pick a folder as the workspace and chat with the OpenHands agent, which can read and edit the files in that folder. This guide installs Agent Canvas with npm and connects its agent to PayPerQ.

## Step by Step Set Up

### 1. Check the prerequisites

You need:

- A PayPerQ account and API key. Copy the key from [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Node.js 24 or later and [`uv`](https://docs.astral.sh/uv/getting-started/installation/). The OpenHands docs say the local agent server runtime uses `uv`.
- macOS, Linux, or Windows with PowerShell or WSL2, the setups the OpenHands docs name for the npm install.

Run a command to check Node.js:

```bash
node --version
```

The version printed starts with `v24` or higher.

Run a command to check `uv`:

```bash
uv --version
```

It prints a version such as `uv 0.13.15`.

### 2. Install Agent Canvas

Run a command to install the package globally:

```bash
npm install -g @openhands/agent-canvas
```

npm ends with a line such as `added 468 packages`.

> **Note:** npm may print `install-scripts` warnings after the package count. The package is installed.

### 3. Start Agent Canvas

Run a command to start the full local stack:

```bash
agent-canvas
```

The terminal prints a box titled `Agent Canvas + Automation Stack` with `Main UI: http://localhost:8000/`. The first start downloads some dependencies, so it can take a minute.

![Agent Canvas startup banner with the Main UI address](/blog-images/using-openhands-with-payperq/02-agent-canvas-start.png)

Keep this terminal open while you use Agent Canvas. Open `http://localhost:8000` in your browser.

### 4. Create a folder for the test

Create a folder named `project` in your home folder, and inside it a text file named `hello.txt` with this single line:

```text
The PayPerQ test file says: pineapple-42
```

You select this folder as the workspace in step 6, and the test prompt in step 8 asks the agent to read the file.

### 5. Add PayPerQ in the first-run setup

The first time you open Agent Canvas, a setup wizard appears. Answer its prompts in order:

1. **Help improve OpenHands.** The screen asks whether to send anonymous usage data and has the checkbox ticked. Keep or clear the checkbox, then click **Confirm preferences**.
2. **Choose your agent.** **OpenHands** is selected. Click **Next**.
3. **Set up your LLM.** The form opens on the **Basic** tab. Click the **Advanced** tab.
   ![Set up your LLM screen with the Advanced tab selected](/blog-images/using-openhands-with-payperq/05-set-up-llm-advanced-empty.png)
4. **Authentication.** Leave **API key**.
5. **Custom Model.** Replace the text with `openai/moonshotai/kimi-k3.1-pro`.
6. **Base URL.** Type `https://api.ppq.ai/v1`.
7. **API Key.** Paste `<your PayPerQ API key>`. The field shows dots, not the key.
   ![Advanced tab filled in with the PayPerQ model, base URL and a masked API key](/blog-images/using-openhands-with-payperq/06-set-up-llm-advanced-filled.png)
8. Click **Next**.
9. **Say hello.** The last screen offers a first message and workflow templates. Click **Close**. You send your first message in step 8.

The home screen appears with the text "What do you want to work on?".

![Agent Canvas home screen](/blog-images/using-openhands-with-payperq/08-home-screen.png)

> **Note:** The model ID has two parts. `openai/` tells Agent Canvas to talk to an OpenAI-compatible endpoint. `moonshotai/kimi-k3.1-pro` is the `id` of the model in the PayPerQ catalog at [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Note:** In the catalog JSON, the `id` field is the part after `openai/`; check the `pricing` and `supported_parameters` fields. `kimi-k3.1-pro` is an example; any catalog model that lists `tools` in `supported_parameters` can be used the same way.

> **Note:** At the time of writing, `moonshotai/kimi-k3.1-pro` costs $2.11 per 1M input tokens and $10.55 per 1M output tokens. See [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) for current prices.

### 6. Select the workspace

The agent works in the folder you open as its workspace. Choose a menu item and answer the dialogs in order:

1. Under the message box on the home screen, click **Open Workspace**.
2. In the **Open Workspace** dialog, open the **Select a workspace** list and choose **+ Add Workspace**.
3. In the **Add workspaces** dialog, double-click the `project` folder from step 4 to open it.
   ![Add workspaces dialog listing the folders in the home folder](/blog-images/using-openhands-with-payperq/09-add-workspace-dialog.png)
4. Click **Add this directory**.
5. Back in **Open Workspace**, the list now shows `project`. Select it and click **Confirm**.

A `project` chip appears under the message box.

![Home screen with the project workspace selected](/blog-images/using-openhands-with-payperq/10-workspace-selected.png)

### 7. Check the active model

Click the model name inside the message box (`kimi-k3.1-pro`). A menu opens with **LLM PROFILE** on the right. It must list `kimi-k3.1-pro` with `openai/moonshotai/kimi-k3.1-pro` under it and a check mark.

![Model menu listing the solar-mini-4-5 profile with openai/upstage/solar-mini-4-5](/blog-images/using-openhands-with-payperq/11-llm-profile-check.png)

Press Escape to close the menu.

### 8. Send a test prompt

Click the message box, type this prompt and press the arrow button to send it:

```text
Read the file hello.txt and tell me exactly what it says.
```

A conversation opens. The agent shows a `Read hello.txt` action and answers with the line `The PayPerQ test file says: pineapple-42`.

![Conversation where the agent read hello.txt and answered with its content](/blog-images/using-openhands-with-payperq/13-test-answer.png)

The setup is complete: OpenHands is answering through PayPerQ. Check what the requests cost at [ppq.ai/account-activity](https://ppq.ai/account-activity).

> **Tip:** To use a different PayPerQ model, open **Agents**, click **Edit** on the `default` profile, click the pencil next to the LLM profile and change **Custom Model** on the **Advanced** tab. The OpenHands docs advise using "the strongest model you can afford for long-running or high-stakes tasks".

### Troubleshooting

**`agent-canvas: command not found` after the install.** What happened: the shell does not find the command npm installed. Likely cause: the terminal was opened before the install, or npm's global `bin` directory is not on your `PATH`. Fix: open a new terminal and run `agent-canvas` again.

**Startup fails and mentions `uv` or `uvx`.** What happened: Agent Canvas uses `uv` to run its local agent server. Likely cause: `uv` is not installed. Fix: install it from the [uv installation guide](https://docs.astral.sh/uv/getting-started/installation/), open a new terminal, check `uv --version` and run `agent-canvas` again.

**Startup says port 8000 is already in use.** What happened: another program uses the port. Fix: run `agent-canvas --port 3000` and open `http://localhost:3000`.

**A conversation fails before the agent answers, with an authentication or model error.** What happened: the LLM profile sent a request PayPerQ or Agent Canvas rejected. Likely cause: the API key is missing or mistyped, the model ID does not start with `openai/`, or the Base URL is wrong. Fix: open **Agents**, click **Edit** on the `default` profile, click the pencil next to the LLM profile and check **Custom Model** (`openai/moonshotai/kimi-k3.1-pro`), **Base URL** (`https://api.ppq.ai/v1`) and the key from [ppq.ai/api-docs](https://ppq.ai/api-docs). Start a new conversation after saving.

**`LLM Provider NOT provided`.** What happened: the model name has no provider information. Likely cause: **Custom Model** is missing the `openai/` prefix. Fix: set it to `openai/` followed by the PayPerQ model ID, for example `openai/moonshotai/kimi-k3.1-pro`.

## Problems?

Please contact us through the customer communication chatbot in the bottom right of the PayPerQ site, in our [Telegram channel](https://t.me/+ZjJDTazIrV0zNDFh) or on [Discord](https://discord.gg/BmMntEShYg).

This guide is open source. If a step no longer works, open [the guide on GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-openhands-with-payperq.md) and use the pencil icon to propose a fix, or [open an issue](https://github.com/PayPerQ/ppq-integration-guides/issues); changes go live after a PayPerQ maintainer reviews them.
