---
title: Using LangChain with PayPerQ
slug: using-langchain-with-payperq
date: 2026-12-15
image: /blog-images/using-langchain-with-payperq/cover.jpg
ogImage: /blog-images/using-langchain-with-payperq/cover.jpg
intro: Run LangChain chains and agents on PayPerQ by pointing its OpenAI chat model at the PayPerQ API, paying per request with one key for every model.
author: PayPerQ
tags:
  - Third Party Integrations
---

## What is LangChain?

[LangChain](https://www.langchain.com) is an open-source framework for building applications on language models. It provides common building blocks, such as prompts, chat models, tools and output parsers, that you connect into chains and agents, and it is available for Python and for JavaScript.

LangChain talks to model providers through integration packages. Its OpenAI integration, `langchain-openai`, accepts a custom base URL, which is how it connects to PayPerQ. This guide uses Python.

## Step by Step Set Up

You need Python 3 with `pip`, a terminal, and a PayPerQ account with credits.

### 1. Create a project folder

Run these commands to create a folder and a virtual environment in it:

```bash
mkdir payperq-langchain
```

```bash
cd payperq-langchain
```

```bash
python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

Your prompt now starts with `(.venv)`.

> **Windows:** in PowerShell, activate the environment with `.venv\Scripts\Activate.ps1` instead of the `source` command.

### 2. Install LangChain's OpenAI integration

Run:

```bash
pip install langchain-openai
```

The output includes a line that starts with `Successfully installed` and lists `langchain-openai`.

### 3. Store your PayPerQ API key

Copy your API key from [ppq.ai/api-docs](https://ppq.ai/api-docs), then run this command with the key in place of the placeholder:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

The command prints nothing. The key is now available to programs started from this terminal.

> **Windows:** in PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` sets the variable for the current window only. To keep it for new windows, run `setx PPQ_API_KEY "<your PayPerQ API key>"` and open a new terminal.

### 4. Call a model

Create a file named `hello.py` in the project folder with this content:

```python
import os
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="claude-sonnet-5.5",
    base_url="https://api.ppq.ai/v1",
    api_key=os.environ["PPQ_API_KEY"],
)

response = llm.invoke("Say hello in one short sentence.")
print(response.content)
```

Run it:

```bash
python hello.py
```

The program prints a one-sentence greeting from the model, such as `Hello, it's nice to meet you!`.

> **Note:** `ChatOpenAI` is the right class for every chat model on PayPerQ, including Claude and open models, because PayPerQ serves them all in the OpenAI chat format.

> **Tip:** an existing program that creates `ChatOpenAI` without a base URL needs no code change. Set `OPENAI_BASE_URL` to `https://api.ppq.ai/v1` and `OPENAI_API_KEY` to your PayPerQ key in the environment that starts it.

> **Alternative:** in LangChain for JavaScript, pass the address as `configuration: { baseURL: 'https://api.ppq.ai/v1' }` when you create `ChatOpenAI` from `@langchain/openai`.

### 5. Build a streaming chain

Create a file named `chain.py` with this content:

```python
import os
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-6-luna",
    base_url="https://api.ppq.ai/v1",
    api_key=os.environ["PPQ_API_KEY"],
)

prompt = ChatPromptTemplate.from_template("Translate to {language}: {text}")
chain = prompt | llm | StrOutputParser()

for chunk in chain.stream({"language": "Spanish", "text": "Good morning, friend."}):
    print(chunk, end="", flush=True)
print()
```

Run it:

```bash
python chain.py
```

The program prints the Spanish translation, `Buenos días, amigo.`, as the model writes it.

The setup is complete. The same `llm` object works with LangChain's tools and agents, and any chat model ID from the [model list](https://ppq.ai/models) can replace the one in the code. Your requests and their cost are listed on [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Troubleshooting

**An authentication error with `Error code: 401`.** What happened: PayPerQ did not recognize the key. Likely cause: the key was pasted with a missing character, or `PPQ_API_KEY` is not set in this terminal. Fix: copy the key again from [ppq.ai/api-docs](https://ppq.ai/api-docs) and repeat step 3.

**`Error code: 400` with `is not a valid model ID`.** What happened: PayPerQ has no model with that name. Likely cause: a typo, or a model ID from another provider. Fix: use an ID exactly as it appears in the [model list](https://ppq.ai/models).

**`KeyError: 'PPQ_API_KEY'`.** What happened: the program could not find the key in the environment. Likely cause: the program runs in a new terminal that does not have the variable. Fix: repeat step 3 in the terminal where you run the program.

## Problems?

Please contact us through the customer communication chatbot in the bottom right of the PayPerQ site, in our [Telegram channel](https://t.me/+ZjJDTazIrV0zNDFh) or on [Discord](https://discord.gg/BmMntEShYg).

This guide is open source. If a step no longer works, open [the guide on GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-langchain-with-payperq.md) and use the pencil icon to propose a fix, or [open an issue](https://github.com/PayPerQ/ppq-integration-guides/issues); changes go live after a PayPerQ maintainer reviews them.
