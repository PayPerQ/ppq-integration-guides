## 什么是 Vercel AI SDK？

AI SDK 是 [Vercel](https://vercel.com) 推出的开源 TypeScript 工具包，用于基于语言模型构建应用。它的 `ai` 包提供一组统一的函数，例如 `generateText` 和 `streamText`，在不同的模型提供方之间用法一致。

提供方是独立的包。`@ai-sdk/openai-compatible` 包可将 SDK 连接到任何支持 OpenAI 聊天格式的服务，PayPerQ 就是通过它接入的。

## 分步设置

你需要一个较新版本的 Node.js（含 `npm`）、一个终端，以及一个有可用额度的 PayPerQ 账户。

### 1. 创建项目文件夹

运行以下命令：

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

文件夹中现在有一个 `package.json` 文件。

### 2. 安装软件包

运行：

```bash
npm install ai @ai-sdk/openai-compatible
```

输出中会有一行以 `added` 开头，后面跟着软件包数量。

### 3. 保存你的 PayPerQ API 密钥

从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 复制你的 API 密钥，然后运行下面的命令，并用你的密钥替换占位符：

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

该命令不会输出任何内容。此后，从这个终端启动的程序都可以使用该密钥。

> **Windows：** 在 PowerShell 中，`$env:PPQ_API_KEY = "<your PayPerQ API key>"` 只会为当前窗口设置该变量。若要让新窗口也保留该变量，请运行 `setx PPQ_API_KEY "<your PayPerQ API key>"`，然后打开一个新的终端。

### 4. 生成文本

在项目文件夹中创建名为 `hello.mjs` 的文件，内容如下：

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

运行它：

```bash
node hello.mjs
```

程序会输出模型给出的一句问候，例如 `Hello, it's nice to meet you!`。

### 5. 流式输出回答

创建名为 `stream.mjs` 的文件，内容如下：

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

运行它：

```bash
node stream.mjs
```

数字 1 到 5 会在模型生成的同时逐行显示出来。

设置完成。`payperq` 提供方接受[模型列表](https://ppq.ai/models)中的任意聊天模型 ID，因此切换模型只需改动一个词；通过 SDK 的 `tools` 选项进行工具调用，其用法也与其他提供方相同。你的请求及其费用会列在 [ppq.ai/account-activity](https://ppq.ai/account-activity) 上。

### 故障排除

**`AI_APICallError: Unauthorized`，状态码为 401。** 发生了什么：PayPerQ 无法识别该密钥。可能的原因：粘贴密钥时漏掉了字符，或者当前终端中没有设置 `PPQ_API_KEY`。解决方法：从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 重新复制密钥，并重复第 3 步。

**`AI_APICallError`，附带 `is not a valid model ID`，状态码为 400。** 发生了什么：PayPerQ 没有这个名称的模型。可能的原因：拼写错误，或使用了其他提供方的模型 ID。解决方法：使用与[模型列表](https://ppq.ai/models)中完全一致的 ID。

**`SyntaxError: Cannot use import statement outside a module`。** 发生了什么：Node.js 将该文件当作旧版脚本格式处理。可能的原因：文件名不是以 `.mjs` 结尾，并且跳过了第 1 步中的 `npm pkg set type=module` 命令。解决方法：在项目文件夹中运行该命令，或将文件重命名为以 `.mjs` 结尾。

## 遇到问题？

请通过 PayPerQ 网站右下角的客服聊天机器人、我们的 [Telegram 频道](https://t.me/+ZjJDTazIrV0zNDFh)或 [Discord](https://discord.gg/BmMntEShYg) 联系我们。

本指南是开源的。如果某个步骤已不再适用，请打开 [GitHub 上的本指南](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vercel-ai-sdk-with-payperq.md)，使用铅笔图标提出修改建议，或者[提交 issue](https://github.com/PayPerQ/ppq-integration-guides/issues)；修改会在 PayPerQ 维护人员审核后上线。
