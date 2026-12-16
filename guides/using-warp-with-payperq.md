---
title: Using Warp with PayPerQ
slug: using-warp-with-payperq
date: 2026-12-15
image: /blog-images/using-warp-with-payperq/cover.jpg
ogImage: /blog-images/using-warp-with-payperq/cover.jpg
intro: Install Warp, the terminal with built-in AI agents, and sign in so you can point it at a PayPerQ endpoint.
author: PayPerQ
tags:
  - Third Party Integrations
---

## What is Warp?

Warp is a terminal with built-in agents, made by Warp (https://www.warp.dev). You run commands as in any terminal and talk to an agent in natural language from the same window.

Warp's documentation describes a custom inference endpoint: a setting that connects local Warp agent runs to any OpenAI-compatible endpoint. Requests are routed through Warp's servers, so the endpoint must be reachable at a public URL, which `https://api.ppq.ai` is.

## Step by Step Set Up

### 1. Prerequisites

- A PayPerQ account and API key from [ppq.ai/api-docs](https://ppq.ai/api-docs).
- A Warp account. Warp's docs list macOS (Intel and Apple silicon), Windows (x86_64 and ARM64) and Linux (x86_64 and ARM64) as supported.

### 2. Install Warp

Run a command to install the `.deb` package on Debian or Ubuntu. Download the x64 package from [app.warp.dev/download?package=deb](https://app.warp.dev/download?package=deb), then run, from the folder holding the file:

```
sudo apt install ./<file>.deb
```

Expected result: `warp-terminal` is installed and Warp is in your application menu.

> **macOS:** per Warp's docs, download Warp from [warp.dev/download](https://www.warp.dev/download) and drag it into Applications, or run `brew install --cask warp`.

> **Windows:** per Warp's docs, download the installer from [warp.dev/download](https://www.warp.dev/download), or run `winget install Warp.Warp` in PowerShell.

> **Linux:** for Fedora, Arch and other distributions, see the options on [Warp's installation page](https://docs.warp.dev/getting-started/quickstart/installation-and-setup/).

### 3. Start Warp and sign in

Start Warp from your application menu. Answer the first-run screens in order:

1. **Welcome to Warp:** click **Get started**.
2. **Customize your Warp:** shows tab styling, tools panel and code review. Click **Next** on each of the first two screens.
3. **Create an account:** click **Continue** and sign in with your Warp account.
   ![Warp's Create an account screen with Skip and Continue](/blog-images/using-warp-with-payperq/03-create-account.png)

> **Note:** choosing **Skip** shows "Continue without signing in? Without an account, you won't have access to Warp's AI features." Sign in to use agents.

![The dialog shown when you skip signing in](/blog-images/using-warp-with-payperq/04-continue-without-signing-in.png)

Expected result: the Warp window opens with a session. The next step, adding PayPerQ as a custom inference endpoint, is described in [Warp's custom inference endpoint documentation](https://docs.warp.dev/agents/inference/custom-inference-endpoint/). Once you use PayPerQ models, usage and costs are listed at [ppq.ai/account-activity](https://ppq.ai/account-activity).

## Troubleshooting

### Warp does not start and reports `libasound.so.2` is missing

Cause: the ALSA sound library is not installed, which can happen on minimal Ubuntu or Debian installs. Fix: run `sudo apt install libasound2t64` (on older releases the package is named `libasound2`), then start Warp again.

### Warp says "Without an account, you won't have access to Warp's AI features"

Cause: you skipped signing in. Fix: sign in with your Warp account; agents and other AI features need it.

## Problems?

Please contact us through the customer communication chatbot in the bottom right of the PayPerQ site, in our [Telegram channel](https://t.me/+ZjJDTazIrV0zNDFh) or on [Discord](https://discord.gg/BmMntEShYg).

This guide is open source. If a step no longer works, open [the guide on GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-warp-with-payperq.md) and use the pencil icon to propose a fix, or [open an issue](https://github.com/PayPerQ/ppq-integration-guides/issues); changes go live after a PayPerQ maintainer reviews them.
