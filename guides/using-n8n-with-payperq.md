---
title: Using n8n with PayPerQ
slug: using-n8n-with-payperq
date: 2026-12-03
updated: 2026-12-21
image: /blog-images/using-n8n-with-payperq/cover.jpg
ogImage: /blog-images/using-n8n-with-payperq/cover.jpg
intro: Run n8n's AI workflows on pay-per-use PayPerQ models instead of a subscription, by pointing n8n's Custom Endpoint Chat Model at the PayPerQ API.
author: PayPerQ
tags:
  - Third Party Integrations
---

## What is n8n?

n8n is a workflow automation platform from n8n GmbH. You build workflows on a visual canvas by connecting nodes: triggers, app integrations, and AI nodes such as the Basic LLM Chain and AI Agent.

n8n can be self-hosted, which is the route this guide follows, or used as n8n Cloud. Its Custom Endpoint Chat Model node talks to any OpenAI-compatible endpoint, which is how a workflow can use PayPerQ models.

## Step by Step Set Up

### 1. Prerequisites

- A PayPerQ account and API key. Copy the key from **Your API key** in the [API workspace](https://ppq.ai/chat?workspace=api&apiPage=overview) of the PayPerQ app.
- Docker with the `docker compose` v2 plugin installed and running. n8n's one-line setup requires the `docker compose` v2 plugin and checks that the Docker daemon is running.

> **Note:** on [n8n Cloud](https://n8n.io/pricing/) you don't need Docker. Skip to step 4 and open `/workflow/new` on your n8n Cloud address instead of `http://localhost:5678`.

### 2. Install and start n8n

Run this command in a terminal:

```bash
curl -fsSL https://get.n8n.io | sh
```

The script checks for Docker and Docker Compose, creates an `n8n` folder in the current directory with `compose.yml` and `.env`, pulls the images (a few minutes on the first run) and starts n8n. When it finishes it prints `n8n is running at: http://localhost:5678` and `All set! Open http://localhost:5678 in your browser to get started.`

![Installer output ending with n8n is running at http://localhost:5678](/blog-images/using-n8n-with-payperq/01-installer-output.png)

> **Note:** to stop n8n later, run `docker compose -f ./n8n/compose.yml down`; to start it again, run `docker compose -f ./n8n/compose.yml up -d`. The script prints both commands.

### 3. Create your owner account

Open `http://localhost:5678` in a browser. n8n shows the owner setup screen.

1. **Set up owner account.** Fill in **Email**, **First Name**, **Last Name** and **Password** (8+ characters, at least 1 number and 1 capital letter).
   ![n8n owner account form](/blog-images/using-n8n-with-payperq/02-owner-setup.png)
2. **Updates checkbox.** Leave **I want to receive security and product updates** as you prefer.
3. **Next.** Click **Next**. n8n opens its home screen with a **Customize n8n to you** dialog.
4. **Customize n8n to you.** Click **Get started**. The questions can stay unanswered.
5. **Get paid features for free (forever).** If this dialog appears, click **Skip**.

### 4. Create the workflow

You build a workflow with three nodes: a chat trigger, a Basic LLM Chain, and the Custom Endpoint Chat Model that sends the prompt to PayPerQ.

1. Open `http://localhost:5678/workflow/new`.
2. Click **Add first step…**. The panel **What triggers this workflow?** opens.
   ![Trigger panel](/blog-images/using-n8n-with-payperq/06a-panel.png)
3. Select **On chat message**. The node opens; close it with the **X** at the top right of the node window or by pressing Escape.
4. Click the **+** to the right of the **When chat message received** node, search for **Basic LLM Chain** and select it. Close its window the same way.
5. Click the **+** under the **Model** connector of the Basic LLM Chain, search for **Custom Endpoint** and select **Custom Endpoint Chat Model**. The node window opens with **Credential**, **Model** and **API Format** fields.
   ![Basic LLM Chain with its Model connector](/blog-images/using-n8n-with-payperq/21-clean-canvas-chain.png)

### 5. Add PayPerQ as the credential

In the **Custom Endpoint Chat Model** window, click **Connect to Custom Model Endpoint**. The **Custom Model Endpoint account** dialog opens.

1. **Base URL.** Type **`https://api.ppq.ai/v1`**.
2. **Authentication.** Leave **Bearer Token**.
3. **API Key.** Paste **`<your PayPerQ API key>`**. The field is masked.
   ![Credential dialog with Base URL and masked API key](/blog-images/using-n8n-with-payperq/16-credential-filled.png)
4. **Save.** Click **Save**, then close the dialog. The node's **Credential** field now shows **Custom Model Endpoint account**. n8n does not test this credential when you save it; a wrong key shows up when you send the test prompt in step 7.

> **Note:** n8n's documentation says to set the Base URL to "the root your gateway serves the OpenAI API from, including any version segment", which is why the URL ends in `/v1`.

### 6. Pick a model

In the same node window, leave **Model** on **By ID** and type this model ID in the field:

```
moonshotai/kimi-k3.1-pro
```

![Model ID entered in the Custom Endpoint Chat Model node](/blog-images/using-n8n-with-payperq/25-model-entered.png)

> **Note:** Kimi K3.1 Pro costs $2.11 per 1M input tokens and $10.55 per 1M output tokens at the time of writing. See [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) for current prices.

> **Note:** this is one example. Any ID from the full catalog at [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) can go in the **Model** field; type the catalog's `id` value exactly, including the part before the slash.

Close the node window and save the workflow with Ctrl+S.

### 7. Send a test prompt

1. Click **Open chat** at the bottom of the canvas.
2. In **Type message…**, enter **`Reply with the word OK`** and press Enter.
3. The chat shows **OK** as the reply, the **Logs** panel shows **Success**, and the Basic LLM Chain, the chat trigger and the Custom Endpoint Chat Model nodes get green check marks.

![Chat panel answering OK, with the three nodes marked successful](/blog-images/using-n8n-with-payperq/28-chat-answer.png)

The setup is complete: n8n sends prompts to PayPerQ through the Custom Endpoint Chat Model. To use another model, change the **Model** field. To give an **AI Agent** a PayPerQ model, click the **+** under the agent's **Chat Model** connector, add a **Custom Endpoint Chat Model** and pick the same credential. Check what each request cost at [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Troubleshooting

**"Authorization failed - please check your credentials" and "Invalid API key" when you send a prompt.** What happened: PayPerQ rejected the key n8n sent. Likely cause: the key was pasted with a missing character or belongs to a revoked key. Fix: open the node, click the pencil next to **Credential**, paste the key from the [API workspace](https://ppq.ai/chat?workspace=api&apiPage=overview) into **API Key** and save.

**"Bad request - please check your parameters" and "… is not a valid model ID".** What happened: PayPerQ does not know the ID in the **Model** field. Fix: copy the exact `id` from [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models), including the part before the slash.

**`The credential has no usable Base URL`.** What happened: n8n's docs list this when the Base URL is empty or not a valid HTTP/HTTPS URL. Fix: enter `https://api.ppq.ai/v1` in the credential.

**An "Editing in another tab" banner covers the workflow.** What happened: the workflow is open in another browser tab or session. Fix: click **Edit here** in the banner.

## Problems?

Please contact us through the customer communication chatbot in the bottom right of the PayPerQ site, in our [Telegram channel](https://t.me/+ZjJDTazIrV0zNDFh) or on [Discord](https://discord.gg/BmMntEShYg).

This guide is open source. If a step no longer works, open [the guide on GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-n8n-with-payperq.md) and use the pencil icon to propose a fix, or [open an issue](https://github.com/PayPerQ/ppq-integration-guides/issues); changes go live after a PayPerQ maintainer reviews them.
