---
title: Using Buzz with PayPerQ
slug: using-buzz-with-payperq
date: 2026-12-21
updated: 2026-12-21
image: /blog-images/using-buzz-with-payperq/cover.jpg
ogImage: /blog-images/using-buzz-with-payperq/cover.jpg
intro: Run the AI agents in the Buzz team workspace on pay-per-use PayPerQ models, using Buzz's bundled Goose agent and its OpenAI provider settings. This guide is for readers who already have a Buzz community invite or address and an identity key.
author: PayPerQ
tags:
  - Third Party Integrations
---

## What is Buzz?

Buzz is a workspace from Block where people and AI agents share the same channels, direct messages and projects. Its desktop app lets you join a community, chat in channels, and run agents such as Claude, Codex, Goose or Pi on your own computer that answer you right in the conversation.

Buzz includes the Goose agent harness. In its settings you choose a model provider and enter its key, which is how this guide connects Buzz to PayPerQ. The Buzz code is open source at [github.com/block/buzz](https://github.com/block/buzz) and [github.com/block/buzz-app](https://github.com/block/buzz-app).

## Step by Step Set Up

### 1. Prerequisites

- A PayPerQ account and API key. Copy the key from [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux or Windows. The Goose agent works on all three.
- A Buzz community to join: an invite link or the community's address, and an existing private key (`nsec1…`). The steps below use that key to join.

### 2. Install Buzz

Run a command: download the `.deb` package from the [Buzz releases page](https://github.com/block/buzz-app/releases) (the file is named `Buzz_<version>_amd64.deb`), then install it from the folder you downloaded it to:

```bash
sudo apt install ./Buzz_<version>_amd64.deb
```

The package installs a `Buzz` command. Start it:

```bash
Buzz
```

The Buzz window opens on a yellow welcome screen with three options: **I'm new to Buzz**, **I've used Buzz before** and **Join with an invite link**.

![Buzz first launch screen](/blog-images/using-buzz-with-payperq/01-first-launch.png)

> **macOS:** download the `.dmg` for your Mac from [buzz.xyz](https://buzz.xyz) or the releases page and open it.

> **Windows:** download `Buzz_<version>_x64_unsigned.exe` from the releases page and run it. The Buzz README says the Windows installer is unsigned.

> **Alternative:** Linux releases also include an AppImage (`Buzz_<version>_x86_64.AppImage`).

### 3. Join a community

Answer the prompts in order:

1. **Welcome screen.** Click **Join with an invite link**.
2. **Join a community.** Paste your community's invite link or address into **Community address or invite link** and click **Continue**.
3. **Connect to your community.** Click **Use an existing key** to continue with a private key.
   ![Connect to your community with an existing key](/blog-images/using-buzz-with-payperq/05-connect-community-options.png)
4. **Enter your private key.** Paste your `nsec1…` key into **Private key (nsec)** and click **Continue with this key**.
   ![Private key entry screen](/blog-images/using-buzz-with-payperq/06-private-key-field.png)
5. **Join Community.** The card shows the community's name and address. Click **Join**.
6. **Set up your profile.** Type a **Display name** and click **Continue**.
7. **Main window.** If a "Meet the new sidebar" tour opens, close it with the **×** button. The sidebar now lists **Activity**, **Agents** and **Create an agent**.

> **Note:** The Buzz README says a community Buzz hosts takes you to sign-in, and that any other community also lets you skip the account with **Use an existing key**. **Sign in with Builderlab** signs in with an email account instead. **I'm new to Buzz** on the welcome screen is the route for creating that account.

### 4. Add PayPerQ as the Goose provider

Buzz's Goose agent takes its model provider and key from **Settings → Agent setup → Harness defaults → Goose**. Answer the prompts in order:

1. Click your avatar in the top right corner, then **Settings**, then **Agent setup** in the left list.
   ![Agent setup page with the Goose row](/blog-images/using-buzz-with-payperq/12-agent-setup-harness-defaults.png)
2. In the **Goose** row, click **Set up Goose**.
3. Open the **Provider** list, type `openai` in its search box and choose **OpenAI**.
4. **API key.** Paste `<your PayPerQ API key>`. The field shows dots, not the key.
   ![API key field masked](/blog-images/using-buzz-with-payperq/19-key-masked.png)
5. **Host.** Type `https://api.ppq.ai`. Leave **Base URL** and the other optional fields empty.
   ![OpenAI provider fields](/blog-images/using-buzz-with-payperq/16-openai-provider-fields.png)
6. Click **Save defaults**. The dialog closes and the **Goose** row now shows a **Default model**.
   ![Goose defaults saved](/blog-images/using-buzz-with-payperq/20-goose-defaults-saved.png)

> **Note:** The **Host** field is the provider's address, `https://api.openai.com` by default. Replacing it with `https://api.ppq.ai` sends the agent's requests to PayPerQ.

### 5. Create an agent

1. Close **Settings**, open **Agents** in the sidebar and click **Create your first agent**. The **Create agent** dialog opens.
   ![Create agent dialog](/blog-images/using-buzz-with-payperq/26-create-agent-dialog.png)
2. **Name.** Type `PPQ Goose`.
3. **Harness.** The dialog starts with **Builderlab** selected. Open the **Harness** menu and choose **Goose** under **Local**. The **Model** row shows a default model.
   ![Goose selected as the harness](/blog-images/using-buzz-with-payperq/29-goose-harness-selected.png)
4. Click **Create agent**. The agent's profile opens on the right.

### 6. Pick a model

On the agent's profile, under the **Identity** tab:

1. Open the **Model** menu and choose **Custom model**.
2. Type the model ID `moonshotai/kimi-k3.1-pro` and click **Use model**.
3. Click **Save**, which appears at the bottom of the profile.

> **Note:** `moonshotai/kimi-k3.1-pro` costs $2.11 per 1M input tokens and $10.55 per 1M output tokens at the time of writing. See [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) for current prices.

> **Note:** The IDs in the **Model** menu come from PayPerQ's catalog at [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models); the `id` field of a catalog entry is the model ID you type. A Goose agent posts its reply in the chat by calling Buzz's `send` tool, so pick a model whose catalog entry lists `tools` in `supported_parameters`.

### 7. Check the agent's provider and model

On the agent's profile, read the **Identity** tab. It must show **Harness: Goose**, **Provider: OpenAI** and **Model: moonshotai/kimi-k3.1-pro**.

![Agent profile showing Goose, OpenAI and the model](/blog-images/using-buzz-with-payperq/54-profile-gpt-5.4-mini-saved.png)

### 8. Send a test prompt

1. Click **+** at the bottom of the left sidebar and choose **New chat**. **PPQ Goose** is tagged in the message box.
2. Type the prompt, then press Enter:

```text
Reply with the word OK
```

3. Wait for the answer. **PPQ Goose** replies **OK** in the chat.

![Chat answer from the PPQ Goose agent](/blog-images/using-buzz-with-payperq/55-new-chat-answer-ok.png)

The setup is complete: Buzz's Goose agent now runs on PayPerQ. Check what each request cost at [ppq.ai/account-activity](https://ppq.ai/account-activity). To use another model, change **Model** on the agent's profile, click **Save** and start a **New chat**.

### Troubleshooting

**`Couldn't sign in. Sign-in did not finish. Try again.` after clicking I'm new to Buzz.** What happened: the sign-in for a new account did not complete. Likely cause: the sign-in runs in a browser and no browser finished it. Fix: go back, finish the sign-in in a browser, or use **Join with an invite link** and **Use an existing key** as in step 3.

**The chat shows your message but no agent reply appears.** What happened: the model returned plain text without calling Buzz's `send` tool, so nothing was posted to the chat. Likely cause: the selected model does not reliably call tools. Fix: set **Model** to `moonshotai/kimi-k3.1-pro` on the agent's profile, click **Save** and start a **New chat**. A conversation that already exists may keep using the model it started with.

**`Goose's provider rejected its API key or sign-in.` appears in the conversation, or Buzz says Goose is missing an API key.** What happened: Goose could not authenticate with the provider. Likely cause: the key in **Settings → Agent setup → Goose** is missing or has a typo. Fix: open that dialog again, paste `<your PayPerQ API key>` from [ppq.ai/api-docs](https://ppq.ai/api-docs) into **API key** and click **Save defaults**.

## Problems?

Please contact us through the customer communication chatbot in the bottom right of the PayPerQ site, in our [Telegram channel](https://t.me/+ZjJDTazIrV0zNDFh) or on [Discord](https://discord.gg/BmMntEShYg).

This guide is open source. If a step no longer works, open [the guide on GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-buzz-with-payperq.md) and use the pencil icon to propose a fix, or [open an issue](https://github.com/PayPerQ/ppq-integration-guides/issues); changes go live after a PayPerQ maintainer reviews them.
