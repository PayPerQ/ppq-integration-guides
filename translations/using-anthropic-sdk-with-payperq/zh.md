## 什么是 Anthropic SDK？

Anthropic SDK 是 [Anthropic](https://www.anthropic.com) 为其 Messages API 提供的官方客户端库。Python 版本以 `anthropic` 发布，TypeScript 和 JavaScript 版本以 `@anthropic-ai/sdk` 发布，它会为你处理请求、流式传输、重试以及带类型的响应。

PayPerQ 在 `https://api.ppq.ai` 提供相同的 Messages API，因此只要更改基础 URL 和 API 密钥，为该 SDK 编写的代码就可以在 PayPerQ 上运行。本指南使用 Python。

## 分步设置

你需要安装了 `pip` 的 Python 3、一个终端，以及一个有余额的 PayPerQ 账户。

### 1. 创建项目文件夹

运行以下命令，创建一个文件夹并在其中创建虚拟环境：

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

此时你的命令行提示符会以 `(.venv)` 开头。

> **Windows：** 在 PowerShell 中，请使用 `.venv\Scripts\Activate.ps1` 来激活环境，而不是 `source` 命令。

### 2. 安装 SDK

运行：

```bash
pip install anthropic
```

输出中会包含一行以 `Successfully installed` 开头的内容，其中列出了 `anthropic`。

### 3. 保存你的 PayPerQ API 密钥

从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 复制你的 API 密钥，然后运行以下命令，并将占位符替换为你的密钥：

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

该命令不会输出任何内容。从此终端启动的程序现在即可使用该密钥。

> **Windows：** 在 PowerShell 中，`$env:PPQ_API_KEY = "<your PayPerQ API key>"` 只会为当前窗口设置该变量。若要在新窗口中也保留该变量，请运行 `setx PPQ_API_KEY "<your PayPerQ API key>"`，然后打开一个新的终端。

### 4. 发送消息

在项目文件夹中创建一个名为 `hello.py` 的文件，内容如下：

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

运行它：

```bash
python hello.py
```

程序会打印出模型的一句问候语，例如 `Hello, nice to meet you!`。

> **注意：** 基础 URL 末尾没有 `/v1`。SDK 会自行添加 `/v1/messages`。

> **其他选择：** TypeScript SDK 使用同样的两项设置：`new Anthropic({ baseURL: 'https://api.ppq.ai', apiKey: process.env.PPQ_API_KEY })`。

> **提示：** 如果现有程序使用 `Anthropic()` 创建客户端，则无需修改代码。只需在启动该程序的环境中，将 `ANTHROPIC_BASE_URL` 设置为 `https://api.ppq.ai`，并将 `ANTHROPIC_API_KEY` 设置为你的 PayPerQ 密钥。

### 5. 流式输出回答

创建一个名为 `stream.py` 的文件，内容如下：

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

运行它：

```bash
python stream.py
```

数字 1 到 5 会随着模型的生成逐行显示。

设置完成。若要使用其他 Claude 模型，请将 `claude-sonnet-5.5` 替换为[模型列表](https://ppq.ai/models)中的某个 ID，例如 `claude-opus-5.5`。你的请求及其费用会列在 [ppq.ai/account-activity](https://ppq.ai/account-activity) 上。

### 故障排除

**`NotFoundError: 404`，并伴有 `Cannot POST /v1/v1/messages`。** 发生了什么：请求被发送到了一个不存在的路径。可能原因：基础 URL 以 `/v1` 结尾。解决方法：将基础 URL 设置为 `https://api.ppq.ai`，后面不要再加任何内容。

**`AuthenticationError: 401 API key not found or has been revoked`。** 发生了什么：PayPerQ 无法识别该密钥。可能原因：粘贴密钥时漏掉了字符，或者此终端中没有设置 `PPQ_API_KEY`。解决方法：从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 重新复制密钥，并重复第 3 步。

**`BadRequestError: 400`，并伴有 `is not a valid model ID`。** 发生了什么：PayPerQ 没有该名称的模型。可能原因：拼写错误，或使用了其他提供商的模型 ID。解决方法：使用与[模型列表](https://ppq.ai/models)中完全一致的 ID。

**`KeyError: 'PPQ_API_KEY'`。** 发生了什么：程序在环境中找不到密钥。可能原因：程序运行在一个没有该变量的新终端中。解决方法：在你运行程序的终端中重复第 3 步。

## 遇到问题？

请通过 PayPerQ 网站右下角的客户沟通聊天机器人、我们的 [Telegram 频道](https://t.me/+ZjJDTazIrV0zNDFh)或 [Discord](https://discord.gg/BmMntEShYg) 联系我们。

本指南是开源的。如果某个步骤不再有效，请打开 [GitHub 上的指南](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-anthropic-sdk-with-payperq.md)，使用铅笔图标提出修改建议，或者[提交 issue](https://github.com/PayPerQ/ppq-integration-guides/issues)；更改会在 PayPerQ 维护人员审核后上线。
