## 什么是 LangChain?

[LangChain](https://www.langchain.com) 是一个用于构建语言模型应用的开源框架。它提供了提示词、聊天模型、工具和输出解析器等通用构建模块,你可以将它们连接成链和智能体,并且它同时支持 Python 和 JavaScript。

LangChain 通过集成包与模型提供商通信。它的 OpenAI 集成 `langchain-openai` 接受自定义的基础 URL(base URL),这正是它连接 PayPerQ 的方式。本指南使用 Python。

## 分步设置

你需要安装了 `pip` 的 Python 3、一个终端,以及一个有额度的 PayPerQ 账户。

### 1. 创建项目文件夹

运行以下命令,创建一个文件夹并在其中创建虚拟环境:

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

此时你的命令提示符会以 `(.venv)` 开头。

> **Windows:** 在 PowerShell 中,请使用 `.venv\Scripts\Activate.ps1` 来激活环境,而不是 `source` 命令。

### 2. 安装 LangChain 的 OpenAI 集成

运行:

```bash
pip install langchain-openai
```

输出中会有一行以 `Successfully installed` 开头,并列出 `langchain-openai`。

### 3. 保存你的 PayPerQ API 密钥

从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 复制你的 API 密钥,然后运行以下命令,并用你的密钥替换占位符:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

该命令不会输出任何内容。现在,从此终端启动的程序都可以使用这个密钥。

> **Windows:** 在 PowerShell 中,`$env:PPQ_API_KEY = "<your PayPerQ API key>"` 只会为当前窗口设置该变量。若要在新窗口中也保留它,请运行 `setx PPQ_API_KEY "<your PayPerQ API key>"`,然后打开一个新的终端。

### 4. 调用模型

在项目文件夹中创建名为 `hello.py` 的文件,内容如下:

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

运行它:

```bash
python hello.py
```

程序会输出模型给出的一句问候语,例如 `Hello, it's nice to meet you!`。

> **注意:** `ChatOpenAI` 适用于 PayPerQ 上的所有聊天模型,包括 Claude 和开放模型,因为 PayPerQ 以 OpenAI 聊天格式提供所有这些模型。

> **提示:** 如果现有程序创建 `ChatOpenAI` 时没有指定基础 URL,则无需修改代码。只需在启动该程序的环境中,将 `OPENAI_BASE_URL` 设置为 `https://api.ppq.ai/v1`,并将 `OPENAI_API_KEY` 设置为你的 PayPerQ 密钥。

> **替代方案:** 在 JavaScript 版 LangChain 中,从 `@langchain/openai` 创建 `ChatOpenAI` 时,将该地址作为 `configuration: { baseURL: 'https://api.ppq.ai/v1' }` 传入。

### 5. 构建流式输出的链

创建名为 `chain.py` 的文件,内容如下:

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

运行它:

```bash
python chain.py
```

程序会在模型生成的同时输出西班牙语译文 `Buenos días, amigo.`。

设置到此完成。同一个 `llm` 对象可以配合 LangChain 的工具和智能体使用,并且[模型列表](https://ppq.ai/models)中的任何聊天模型 ID 都可以替换代码中的模型 ID。你的请求及其费用会列在 [ppq.ai/account-activity](https://ppq.ai/account-activity) 上。

### 故障排除

**出现 `Error code: 401` 的身份验证错误。** 发生了什么:PayPerQ 无法识别该密钥。可能原因:粘贴密钥时漏掉了字符,或者此终端中未设置 `PPQ_API_KEY`。解决方法:从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 重新复制密钥,并重复第 3 步。

**`Error code: 400`,附带 `is not a valid model ID`。** 发生了什么:PayPerQ 没有该名称的模型。可能原因:拼写错误,或使用了其他提供商的模型 ID。解决方法:使用与[模型列表](https://ppq.ai/models)中完全一致的 ID。

**`KeyError: 'PPQ_API_KEY'`。** 发生了什么:程序在环境中找不到密钥。可能原因:程序在一个没有该变量的新终端中运行。解决方法:在运行程序的终端中重复第 3 步。

## 遇到问题?

请通过 PayPerQ 网站右下角的客户沟通聊天机器人、我们的 [Telegram 频道](https://t.me/+ZjJDTazIrV0zNDFh)或 [Discord](https://discord.gg/BmMntEShYg) 联系我们。

本指南是开源的。如果某个步骤不再适用,请打开 [GitHub 上的指南](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-langchain-with-payperq.md),使用铅笔图标提出修改建议,或者[提交一个 issue](https://github.com/PayPerQ/ppq-integration-guides/issues);修改会在 PayPerQ 维护者审核后上线。
