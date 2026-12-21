## 什么是 Open Interpreter？

Open Interpreter 是一个开源的终端编码智能体。它可以查看你的代码仓库、编辑文件、运行命令、审阅 diff，并在之后继续未完成的工作。

它支持多种模型提供商。你可以在配置文件中，或通过 `/model` 命令选择提供商和模型；当某个操作需要超出工作区范围的权限时，它会先征求你的同意。本指南将 PayPerQ 添加为自定义的 OpenAI 兼容提供商，这样你就可以按请求付费，而不必购买套餐。

## 分步设置

### 1. 前提条件

- 一个 PayPerQ 账户和 API 密钥。请从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 复制密钥。
- macOS、Linux 或 Windows。官方文档列出的支持环境为 macOS、较新的 64 位 Linux 发行版，以及使用 PowerShell 的 Windows（同时也支持 WSL）。

### 2. 安装 Open Interpreter

在终端中运行安装程序：

```bash
curl -fsSL https://www.openinterpreter.com/install | sh
```

安装程序会下载适用于你所用平台的版本，并通过你的 shell 配置文件将 `~/.local/bin` 添加到 PATH 中。

> **Shell 配置文件：** 在 macOS 上，默认 shell 是 zsh，配置文件为 `~/.zshrc`；在大多数 Linux 发行版上是 bash，配置文件为 `~/.bashrc`；在 Windows 上，PowerShell 会加载 `$PROFILE` 所指定的文件。编辑该文件后请打开一个新的终端。

> **Windows：** 官方文档在 PowerShell 中通过 `irm https://www.openinterpreter.com/install.ps1 | iex` 进行安装。

打开一个新的终端，然后运行一条命令来检查安装是否成功：

```bash
interpreter --version
```

你应当看到 `interpreter 0.0.71`（或更新的版本）。

![interpreter --version 输出的版本号](/blog-images/using-open-interpreter-with-payperq/01-install-version.png)

### 3. 将 PayPerQ 添加为提供商

Open Interpreter 从 `~/.openinterpreter/config.toml` 读取设置。编辑该文件（如果不存在就新建），并将下面的内容添加到文件最顶部，位于文件中已有的任何 `[section]` 标题之前：

```toml
model_provider = "ppq"
model = "moonshotai/kimi-k3.1-pro"

[model_providers.ppq]
name = "PayPerQ"
base_url = "https://api.ppq.ai"
env_key = "PPQ_API_KEY"
wire_api = "chat"
```

> **Windows：** `~` 即你的用户文件夹，因此该文件位于 `%USERPROFILE%\.openinterpreter\config.toml`。

> **注意：** `moonshotai/kimi-k3.1-pro` 只是一个示例。`model` 的值是完整目录 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) 中某个条目的 `id` 字段。该目录的格式与 Open Interpreter 的不同：你只需把其中的 `id` 复制到 `model` 中。撰写本文时，该模型每百万输入 token 的价格为 $0.03165，每百万输出 token 的价格为 $0.13715；当前价格请以目录为准。

`env_key` 指定了 Open Interpreter 从哪个环境变量读取密钥，而 `wire_api = "chat"` 是文档中针对 OpenAI 兼容的 chat-completions 提供商给出的设置。

### 4. 设置你的 PayPerQ API 密钥

运行一条命令，将你的密钥存入 `env_key` 所指定的 `PPQ_API_KEY` 变量。请在下一步启动 Open Interpreter 的同一个终端窗口中运行它：

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

该变量现已在此终端窗口中设置完成，下一步启动 Open Interpreter 时，它会通过 `env_key` 读取该变量。

> **Windows：** 在 PowerShell 中，`$env:PPQ_API_KEY = "<your PayPerQ API key>"` 只会为当前窗口设置该变量。若要让新窗口也保留它，请运行 `setx PPQ_API_KEY "<your PayPerQ API key>"` 并打开一个新的终端。

### 5. 在项目文件夹中启动 Open Interpreter

运行一条命令进入一个包含可安全读取的文件的文件夹，然后启动智能体：

```bash
cd /path/to/your/project
```

```bash
interpreter
```

请按顺序回答提示：

1. **Trust this folder?** 选择 **1. Trust and continue** 并按 Enter。

你应当进入主界面，其标题栏显示 `model:     ppq moonshotai/kimi-k3.1-pro`。

![显示 ppq 提供商和模型的 Open Interpreter 主界面](/blog-images/using-open-interpreter-with-payperq/06-main-screen.png)

> **注意：** 提示符下方可能会出现类似 `2 warnings · f2 to view` 的页脚行；按 F2 可查看警告信息。

### 6. 检查提供商和模型

在提示符中输入以下内容并按 Enter：

```text
/status
```

状态框中必须显示 `Model: moonshotai/kimi-k3.1-pro` 和 `Model provider: ppq`。

![显示模型和提供商的 /status 输出](/blog-images/using-open-interpreter-with-payperq/09-status.png)

### 7. 发送测试提示

输入一个会让智能体读取文件夹中某个文件的请求。本示例假设项目文件夹中有一个 `hello.txt` 文件：

```text
Read hello.txt and tell me the secret word
```

如果 Open Interpreter 因读取该文件而询问 `Would you like to run the following command?`，请选择 **1. Yes, proceed (y)**。

智能体会读取该文件，并由 PayPerQ 模型作出回答；例如当 `hello.txt` 包含该句子时，回答为 `The secret word is pineapple.`。

![Open Interpreter 读取 hello.txt 并作出回答](/blog-images/using-open-interpreter-with-payperq/12-answer.png)

你的设置已经完成。再次运行 `/status` 可查看本次会话的 token 用量，并打开 [ppq.ai/account-activity](https://ppq.ai/account-activity) 查看每个请求的费用。若要使用目录中的其他模型，请修改 `~/.openinterpreter/config.toml` 中的 `model`。

### 故障排查

**安装后出现 `interpreter: command not found`。** 发生了什么：终端的 PATH 中还没有 `~/.local/bin`。可能原因：该终端是在安装程序修改你的 shell 配置文件之前打开的。解决方法：打开一个新的终端，再次运行 `interpreter --version`。

**出现登录界面（"Sign in with ChatGPT" / "Provide your own API key"），而不是主界面。** 发生了什么：PayPerQ 提供商没有被识别。解决方法：打开 `~/.openinterpreter/config.toml`，检查其中是否包含第 3 步中的提供商配置块。在 TOML 中，写在 `[section]` 标题下方的键属于该节，因此 `model_provider` 和 `model` 这两行必须位于文件顶部，处于所有 `[section]` 之前。然后再次启动 `interpreter`。

## 遇到问题？

请通过 PayPerQ 网站右下角的客户沟通聊天机器人、我们的 [Telegram 频道](https://t.me/+ZjJDTazIrV0zNDFh)或 [Discord](https://discord.gg/BmMntEShYg) 联系我们。

本指南是开源的。如果某个步骤不再适用，请打开 [GitHub 上的本指南](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-open-interpreter-with-payperq.md)，点击铅笔图标提出修改建议，或者[提交一个 issue](https://github.com/PayPerQ/ppq-integration-guides/issues)；修改会在 PayPerQ 维护人员审核后上线。
