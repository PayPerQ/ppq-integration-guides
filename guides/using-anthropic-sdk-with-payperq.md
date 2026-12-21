---
title: Using the Anthropic SDK with PayPerQ
slug: using-anthropic-sdk-with-payperq
date: 2026-12-15
updated: 2026-12-21
image: /blog-images/using-anthropic-sdk-with-payperq/cover.jpg
ogImage: /blog-images/using-anthropic-sdk-with-payperq/cover.jpg
intro: Point Anthropic's official Python or TypeScript SDK at PayPerQ with two settings and pay per request for Claude models, with no subscription.
author: PayPerQ
tags:
  - Third Party Integrations
---

## What is the Anthropic SDK?

The Anthropic SDK is the official client library from [Anthropic](https://www.anthropic.com) for its Messages API. It is published for Python as `anthropic` and for TypeScript and JavaScript as `@anthropic-ai/sdk`, and it handles requests, streaming, retries and typed responses for you.

PayPerQ serves the same Messages API at `https://api.ppq.ai`, so code written for the SDK runs on PayPerQ once the base URL and the API key are changed. This guide uses Python.

## Step by Step Set Up

You need Python 3 with `pip`, a terminal, and a PayPerQ account with credits.

### 1. Create a project folder

Run these commands to create a folder and a virtual environment in it:

```bash
mkdir payperq-anthropic
```

```bash
cd payperq-anthropic
```

```bash
python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

Your prompt now starts with `(.venv)`.

> **Windows:** in PowerShell, activate the environment with `.venv\Scripts\Activate.ps1` instead of the `source` command.

### 2. Install the SDK

Run:

```bash
pip install anthropic
```

The output includes a line that starts with `Successfully installed` and lists `anthropic`.

### 3. Store your PayPerQ API key

Copy your API key from [ppq.ai/api-docs](https://ppq.ai/api-docs), then run this command with the key in place of the placeholder:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

The command prints nothing. The key is now available to programs started from this terminal.

> **Windows:** in PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` sets the variable for the current window only. To keep it for new windows, run `setx PPQ_API_KEY "<your PayPerQ API key>"` and open a new terminal.

### 4. Send a message

Create a file named `hello.py` in the project folder with this content:

```python
import os
from anthropic import Anthropic

client = Anthropic(
    base_url="https://api.ppq.ai",
    api_key=os.environ["PPQ_API_KEY"],
)

message = client.messages.create(
    model="claude-sonnet-5.5",
    max_tokens=200,
    messages=[{"role": "user", "content": "Say hello in one short sentence."}],
)
print(message.content[0].text)
```

Run it:

```bash
python hello.py
```

The program prints a one-sentence greeting from the model, such as `Hello, nice to meet you!`.

> **Note:** the base URL has no `/v1` at the end. The SDK adds `/v1/messages` itself.

> **Alternative:** the TypeScript SDK takes the same two settings: `new Anthropic({ baseURL: 'https://api.ppq.ai', apiKey: process.env.PPQ_API_KEY })`.

> **Tip:** an existing program that creates the client with `Anthropic()` needs no code change. Set `ANTHROPIC_BASE_URL` to `https://api.ppq.ai` and `ANTHROPIC_API_KEY` to your PayPerQ key in the environment that starts it.

### 5. Stream the answer

Create a file named `stream.py` with this content:

```python
import os
from anthropic import Anthropic

client = Anthropic(
    base_url="https://api.ppq.ai",
    api_key=os.environ["PPQ_API_KEY"],
)

with client.messages.stream(
    model="claude-sonnet-5.5",
    max_tokens=300,
    messages=[{"role": "user", "content": "Count from 1 to 5, one number per line."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
print()
```

Run it:

```bash
python stream.py
```

The numbers 1 to 5 appear one line at a time as the model writes them.

The setup is complete. To use another Claude model, replace `claude-sonnet-5.5` with an ID from the [model list](https://ppq.ai/models), for example `claude-opus-5.5`. Your requests and their cost are listed on [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Troubleshooting

**`NotFoundError: 404` with `Cannot POST /v1/v1/messages`.** What happened: the request went to a path that does not exist. Likely cause: the base URL ends in `/v1`. Fix: set the base URL to `https://api.ppq.ai` with nothing after it.

**`AuthenticationError: 401 API key not found or has been revoked`.** What happened: PayPerQ did not recognize the key. Likely cause: the key was pasted with a missing character, or `PPQ_API_KEY` is not set in this terminal. Fix: copy the key again from [ppq.ai/api-docs](https://ppq.ai/api-docs) and repeat step 3.

**`BadRequestError: 400` with `is not a valid model ID`.** What happened: PayPerQ has no model with that name. Likely cause: a typo, or a model ID from another provider. Fix: use an ID exactly as it appears in the [model list](https://ppq.ai/models).

**`KeyError: 'PPQ_API_KEY'`.** What happened: the program could not find the key in the environment. Likely cause: the program runs in a new terminal that does not have the variable. Fix: repeat step 3 in the terminal where you run the program.

## Problems?

Please contact us through the customer communication chatbot in the bottom right of the PayPerQ site, in our [Telegram channel](https://t.me/+ZjJDTazIrV0zNDFh) or on [Discord](https://discord.gg/BmMntEShYg).

This guide is open source. If a step no longer works, open [the guide on GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-anthropic-sdk-with-payperq.md) and use the pencil icon to propose a fix, or [open an issue](https://github.com/PayPerQ/ppq-integration-guides/issues); changes go live after a PayPerQ maintainer reviews them.
