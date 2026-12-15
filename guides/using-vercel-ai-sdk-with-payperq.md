---
title: Using the Vercel AI SDK with PayPerQ
slug: using-vercel-ai-sdk-with-payperq
date: 2026-12-15
image: /blog-images/using-vercel-ai-sdk-with-payperq/cover.jpg
ogImage: /blog-images/using-vercel-ai-sdk-with-payperq/cover.jpg
intro: Use the Vercel AI SDK with PayPerQ as an OpenAI-compatible provider and reach Claude, GPT and open models from one API key, paid per request.
author: PayPerQ
tags:
  - Third Party Integrations
---

## What is the Vercel AI SDK?

The AI SDK is an open-source TypeScript toolkit from [Vercel](https://vercel.com) for building applications on language models. Its `ai` package gives you one set of functions, such as `generateText` and `streamText`, that work the same way across model providers.

Providers are separate packages. The `@ai-sdk/openai-compatible` package connects the SDK to any service that speaks the OpenAI chat format, which is how it connects to PayPerQ.

## Step by Step Set Up

You need a current Node.js release with `npm`, a terminal, and a PayPerQ account with credits.

### 1. Create a project folder

Run these commands:

```bash
mkdir payperq-ai-sdk
```

```bash
cd payperq-ai-sdk
```

```bash
npm init -y
```

```bash
npm pkg set type=module
```

The folder now contains a `package.json` file.

### 2. Install the packages

Run:

```bash
npm install ai @ai-sdk/openai-compatible
```

The output includes a line that starts with `added` followed by a package count.

### 3. Store your PayPerQ API key

Copy your API key from [ppq.ai/api-docs](https://ppq.ai/api-docs), then run this command with the key in place of the placeholder:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

The command prints nothing. The key is now available to programs started from this terminal.

> **Windows:** in PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` sets the variable for the current window only. To keep it for new windows, run `setx PPQ_API_KEY "<your PayPerQ API key>"` and open a new terminal.

### 4. Generate text

Create a file named `hello.mjs` in the project folder with this content:

```javascript
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { generateText } from 'ai';

const payperq = createOpenAICompatible({
  name: 'payperq',
  baseURL: 'https://api.ppq.ai/v1',
  apiKey: process.env.PPQ_API_KEY,
});

const { text } = await generateText({
  model: payperq('claude-sonnet-5.5'),
  prompt: 'Say hello in one short sentence.',
});
console.log(text);
```

Run it:

```bash
node hello.mjs
```

The program prints a one-sentence greeting from the model, such as `Hello, it's nice to meet you!`.

### 5. Stream the answer

Create a file named `stream.mjs` with this content:

```javascript
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { streamText } from 'ai';

const payperq = createOpenAICompatible({
  name: 'payperq',
  baseURL: 'https://api.ppq.ai/v1',
  apiKey: process.env.PPQ_API_KEY,
});

const result = streamText({
  model: payperq('gpt-6-luna'),
  prompt: 'Count from 1 to 5, one number per line.',
});
for await (const chunk of result.textStream) {
  process.stdout.write(chunk);
}
console.log();
```

Run it:

```bash
node stream.mjs
```

The numbers 1 to 5 appear one line at a time as the model writes them.

The setup is complete. The `payperq` provider accepts any chat model ID from the [model list](https://ppq.ai/models), so switching models is a one-word change, and tool calling through the SDK's `tools` option works the same way as with other providers. Your requests and their cost are listed on [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Troubleshooting

**`AI_APICallError: Unauthorized` with status code 401.** What happened: PayPerQ did not recognize the key. Likely cause: the key was pasted with a missing character, or `PPQ_API_KEY` is not set in this terminal. Fix: copy the key again from [ppq.ai/api-docs](https://ppq.ai/api-docs) and repeat step 3.

**`AI_APICallError` with `is not a valid model ID` and status code 400.** What happened: PayPerQ has no model with that name. Likely cause: a typo, or a model ID from another provider. Fix: use an ID exactly as it appears in the [model list](https://ppq.ai/models).

**`SyntaxError: Cannot use import statement outside a module`.** What happened: Node.js treated the file as an older script format. Likely cause: the file does not end in `.mjs` and the `npm pkg set type=module` command from step 1 was skipped. Fix: run that command in the project folder, or rename the file to end in `.mjs`.

## Problems?

Please contact us through the customer communication chatbot in the bottom right of the PayPerQ site, in our [Telegram channel](https://t.me/+ZjJDTazIrV0zNDFh) or on [Discord](https://discord.gg/BmMntEShYg).

This guide is open source. If a step no longer works, open [the guide on GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vercel-ai-sdk-with-payperq.md) and use the pencil icon to propose a fix, or [open an issue](https://github.com/PayPerQ/ppq-integration-guides/issues); changes go live after a PayPerQ maintainer reviews them.
