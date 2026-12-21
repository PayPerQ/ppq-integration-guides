## 什么是 Codewhale？

[Codewhale](https://codewhale.net) 是一款用 Rust 编写的开源编程智能体，可在桌面和终端中使用。其官网称它可以搭配任意模型：你可以使用内置的服务商、任何兼容 OpenAI 的端点，或本机上的模型，并且可以在不同轮次之间切换模型。它直接在你的代码仓库中运行，无需 Codewhale 账号。

PayPerQ 提供兼容 OpenAI 的 API，因此 Codewhale 可以把它用作模型服务商。本指南使用终端应用及其内置的 `openai` 服务商，并将其指向 `https://api.ppq.ai/v1`。

## 分步设置

### 1. 前提条件

- 一个 PayPerQ 账号和 API 密钥。打开 [ppq.ai/api-docs](https://ppq.ai/api-docs)，从“Your API Key”框中复制密钥。
- 根据 Codewhale 的[安装页面](https://codewhale.net/en/install)，需要 macOS 13 或更高版本、Linux x64，或 Windows（终端应用）。

### 2. 安装 Codewhale

在终端中运行以下命令：

```bash
curl -fsSL https://codewhale.net/install.sh | sh
```

安装程序会把 `codewhale` 命令放到 `~/.local/bin` 中。如果之后提示找不到该命令，请参阅“故障排除”。

> **Shell 配置文件：** 在 macOS 上，默认 shell 是 zsh，配置文件为 `~/.zshrc`；在大多数 Linux 发行版上是 bash 和 `~/.bashrc`；在 Windows 上，PowerShell 会加载 `$PROFILE` 所指定的文件。编辑后请打开一个新的终端。

> **Windows：** Codewhale 安装页面为 PowerShell 给出的命令是：`winget install --id HunterBown.CodeWhale --exact --source winget`。关闭窗口，重新打开 PowerShell，然后继续执行下一条命令。

打开一个新的终端，然后运行以下命令检查安装是否成功：

```bash
codewhale --version
```

它会输出 `codewhale 0.10.5`，后面括号中跟着一个简短的提交 ID（版本号可能更新）。

### 3. 将 Codewhale 连接到 PayPerQ

依次运行下面这些命令。每条命令都会向 Codewhale 的配置文件写入一项设置，并输出 `set <key>`。

运行以下命令，使用内置的兼容 OpenAI 的服务商：

```bash
codewhale config set provider openai
```

运行以下命令，设置 PayPerQ 端点：

```bash
codewhale config set providers.openai.base_url https://api.ppq.ai/v1
```

运行以下命令，设置模型：

```bash
codewhale config set default_text_model moonshotai/kimi-k3.1-pro
```

> **注意：** 撰写本文时，`moonshotai/kimi-k3.1-pro` 的价格为每 100 万输入 token $2.11，每 100 万输出 token $10.55。当前价格请查看 [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)。

> **注意：** 这只是一个示例模型。[https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) 上的目录在其 `id` 字段中列出了你可以使用的所有模型 ID；Codewhale 将该 ID 作为模型名称。请选择 `supported_parameters` 中包含 `tools` 的模型，因为 Codewhale 的智能体会调用工具。

运行以下命令，把你的密钥存入 Codewhale 的配置文件。请将占位符替换为你的密钥：

```bash
codewhale config set providers.openai.api_key "<your PayPerQ API key>"
```

它会输出 `set providers.openai.api_key`，但不会显示密钥。

> **注意：** Codewhale 按以下顺序查找密钥，先匹配到的优先：命令行上的 `--api-key`、`api_key` 在 `~/.codewhale/config.toml` 中的设置、由 `codewhale auth set` 写入的密钥存储，最后是该服务商的环境变量（`OPENAI_API_KEY`）。根据文档，导出新的环境变量不会替换之前已保存的密钥。

### 4. 检查当前的服务商和模型

运行以下命令，查看 Codewhale 使用哪个来源的密钥：

```bash
codewhale auth status --provider openai
```

你应当看到 `route: https://api.ppq.ai/v1`、`model: moonshotai/kimi-k3.1-pro` 和 `active source: config`，后面跟着你的密钥的最后四个字符。

### 5. 启动 Codewhale 并发送测试提示

进入一个项目文件夹（不要求是 git 仓库），运行以下命令启动 Codewhale：

```bash
codewhale
```

Codewhale 启动后，请按顺序执行以下步骤：

1. **Trust this workspace?** 如果 Codewhale 询问是否应使用该文件夹中的指令和文件，请按 **1**（信任并继续）。
   ![Codewhale 询问是否信任工作区](/blog-images/using-codewhale-with-payperq/19-trust-workspace.png)
2. 输入框打开，其下方的页脚显示 `OpenAI-compatible · moonshotai/kimi-k3.1-pro`。在输入框中输入以下命令并按 Enter：

   ```text
   /status
   ```

   `Route:` 这一行必须显示为 `openai · moonshotai/kimi-k3.1-pro`。

   ![Codewhale /status 显示路由](/blog-images/using-codewhale-with-payperq/21-status.png)
3. 在输入框中输入以下提示并按 Enter，将 `calc.py` 替换为你文件夹中的一个小文件：

   ```text
   Read calc.py and tell me in one sentence what it does. Do not edit anything.
   ```

   Codewhale 会读取该文件，并在聊天中用一句话描述它。

   ![Codewhale 通过 PayPerQ 作答](/blog-images/using-codewhale-with-payperq/22-test-prompt-answer.png)

设置完成。你可以在 [ppq.ai/account-activity](https://ppq.ai/account-activity) 查看每次请求的用量和费用。要选择其他模型，请使用目录中的 ID 运行 `codewhale config set default_text_model <model ID>`，或在 Codewhale 中输入 `/model`（Codewhale 文档中提到，在会话中选择模型可使用 `/model`）。

### 故障排除

**安装后出现 `codewhale: command not found`。** 发生了什么：你用来安装的 shell 尚未读取 PATH 那一行。可能原因：安装程序把 `~/.local/bin` 添加到了 shell 的启动文件中，而已打开的 shell 不会重新读取该文件。解决办法：打开一个新的终端，或如安装页面所述，在同一个 shell 中运行 `export PATH="$HOME/.local/bin:$PATH"; hash -r`。

**页脚显示 `model not connected`，且消息被排入队列。** 发生了什么：Codewhale 没有当前路由所需的密钥。可能原因：密钥是用 `codewhale auth set` 存储的，而 `openai` 服务商上的自定义端点不会使用它。解决办法：用 `codewhale config set providers.openai.api_key "<your PayPerQ API key>"` 把密钥存入配置文件，然后重启 Codewhale。

**发送提示后出现 `401 Invalid API key`。** 发生了什么：PayPerQ 拒绝了该密钥。可能原因：密钥输入有误，或者在优先级更高的来源中保存了另一个密钥（见第 3 步中的注意事项）。解决办法：运行 `codewhale auth status --provider openai` 查看当前生效的来源，然后重新保存正确的密钥，或用 `codewhale auth clear --provider openai` 清除已存储的密钥。

## 遇到问题？

请通过 PayPerQ 网站右下角的客户沟通聊天机器人、我们的 [Telegram 频道](https://t.me/+ZjJDTazIrV0zNDFh)或 [Discord](https://discord.gg/BmMntEShYg) 联系我们。

本指南是开源的。如果某个步骤不再适用，请打开 [GitHub 上的指南](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-codewhale-with-payperq.md)并使用铅笔图标提出修改建议，或[提交 issue](https://github.com/PayPerQ/ppq-integration-guides/issues)；更改会在 PayPerQ 维护人员审核后上线。
