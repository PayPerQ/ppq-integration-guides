## 什么是 Continue？

Continue 是 Continue Dev, Inc. 推出的开源编程智能体。它提供 CLI（`cn`）、VS Code 扩展和 JetBrains 插件。CLI 与驱动 IDE 扩展的是同一个智能体，只是运行在你的终端里。它可以编辑文件、运行命令，并完成多步骤任务。

本指南使用 Continue CLI。你需要在 `~/.continue/config.yaml` 中把 PayPerQ 添加为 OpenAI 兼容的模型提供商，这样每次请求都会从你的 PayPerQ 余额中扣费。

## 分步设置

### 1. 前提条件

- 一个 PayPerQ 账户和 API 密钥。请从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 复制密钥（你也可以在 [ppq.ai/api-keys](https://ppq.ai/api-keys) 创建更多密钥）。
- macOS、Linux 或 Windows。Continue 的文档为每个系统都提供了安装命令。
- 通过 npm 安装需要 Node.js 20 或更新版本。下一步中的 shell 安装脚本会在缺少 Node.js 时自动安装它。

### 2. 安装 Continue CLI

在终端中运行以下命令：

```bash
curl -fsSL https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.sh | bash
```

完成后，你会看到 `==> Continue CLI installation complete!` 和 `==> Ready! Run: cn --help`。

![Continue CLI 安装完成](/blog-images/using-continue-with-payperq/01-install-script.png)

> **Shell 配置文件：** 在 macOS 上，默认 shell 是 zsh，配置文件为 `~/.zshrc`；在大多数 Linux 发行版上是 bash，配置文件为 `~/.bashrc`；在 Windows 上，PowerShell 会加载 `$PROFILE` 所指向的文件。编辑完成后请打开一个新的终端。

> **Windows：** Continue 的文档在 Windows 上给出的是以下 PowerShell 命令：`irm https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.ps1 | iex`

> **替代方案：** 如果你已经安装了 Node.js 20 或更新版本，运行 `npm i -g @continuedev/cli` 即可在任何平台上安装同一个 CLI。

打开一个新的终端，然后运行以下命令检查安装是否成功：

```bash
cn --version
```

它会输出一个版本号，例如 `1.5.47`。

![cn --version 的输出](/blog-images/using-continue-with-payperq/02-cn-version.png)

### 3. 保存你的 PayPerQ API 密钥

Continue 会从 `.env` 文件中读取 `${{ secrets.NAME }}` 引用，这样密钥就不会出现在配置文件里。先运行以下命令创建文件夹：

```bash
mkdir -p ~/.continue
```

然后创建文件 `~/.continue/.env`，内容如下：

```
PPQ_API_KEY=<your PayPerQ API key>
```

> **Windows：** `~` 是你的用户文件夹，因此该文件位于 `%USERPROFILE%\.continue\.env`。

> **注意：** Continue 的文档说明，它会按以下顺序从这些来源解析 `${{ secrets.X }}`：工作区的 `.env`、工作区的 `.continue/.env`、全局的 `~/.continue/.env`，最后是进程环境变量。在更靠前的来源中定义的 `PPQ_API_KEY` 会优先于此文件。

### 4. 将 PayPerQ 添加为模型提供商

创建文件 `~/.continue/config.yaml`，内容如下：

```yaml
name: PayPerQ
version: 0.0.1
schema: v1

models:
  - name: Kimi K3.1 Pro
    provider: openai
    model: moonshotai/kimi-k3.1-pro
    apiBase: https://api.ppq.ai/v1
    apiKey: ${{ secrets.PPQ_API_KEY }}
```

> **Windows：** Continue 的文档给出的 Windows 位置是 `%USERPROFILE%\.continue\config.yaml`。

`provider: openai` 配合 `apiBase` 是 Continue 文档中说明的使用 OpenAI API 兼容提供商的方式。`model` 是 PayPerQ 目录中的模型 ID，`name` 是 Continue 显示的名称。

> **注意：** 截至撰写本文时，`moonshotai/kimi-k3.1-pro` 的价格为每 100 万输入 token $2.11，每 100 万输出 token $10.55。当前价格请查看 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)。

### 5. 选择模型

步骤 4 中的 `model` 一行就是 Continue 使用的模型。这只是一个示例条目；完整的模型列表见目录 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)。目录的格式与 Continue 的不同：请把目录条目中的 `id` 复制到 `model`，并把它的 `name`（或任何你喜欢的名称）复制到 `name`。每多一个模型，就在 `models:` 下再添加一个 `- name:` 块。

### 6. 使用你的配置启动 Continue

进入一个项目文件夹并运行：

```bash
cd /path/to/your/project
```

然后使用你的配置文件启动 Continue：

```bash
cn --config ~/.continue/config.yaml
```

Continue 的横幅会打开，并显示 `Config: PayPerQ` 和 `Model: Kimi K3.1 Pro`。

![使用 PayPerQ 配置启动的 Continue CLI](/blog-images/using-continue-with-payperq/06-cn-mistral-nemo.png)

> **注意：** 请使用 `--config ~/.continue/config.yaml` 启动 `cn`，以加载此 PayPerQ 设置。直接运行 `cn` 会转而要求输入 Anthropic API 密钥（见故障排除）。

### 7. 检查当前模型

在 Continue 提示符下输入 **/model** 并按 Enter。列表中会显示 `Kimi K3.1 Pro ✔`。按 Esc 关闭列表。

![显示 Mistral Nemo 的 /model 列表](/blog-images/using-continue-with-payperq/08-slash-model.png)

### 8. 发送测试提示

输入以下提示并按 Enter：

```
Reply with the word OK
```

模型会在聊天中回答 `OK`。

![Mistral Nemo 回答测试提示](/blog-images/using-continue-with-payperq/10-test-answer.png)

设置完成：Continue 现在会把你的提示发送到 PayPerQ。你可以在 [ppq.ai/account-activity](https://ppq.ai/account-activity) 查看每次请求的费用。要使用其他模型，请修改 `~/.continue/config.yaml` 中的 `model`，然后重新启动 `cn`。输入 `/exit` 即可退出 Continue。

### 故障排除

**安装时出现 `Missing required dependencies: unzip. Please install them first.`。** 发生了什么：安装脚本需要 `unzip`，因此停止了。可能原因：这台 Linux 机器上没有安装 `unzip`。解决方法：用你的包管理器安装 `unzip`，然后再次运行安装命令。

**启动 `cn` 时出现 `To get started, enter your Anthropic API key.`。** 发生了什么：`cn` 启动了首次运行的提示，而不是加载你的 PayPerQ 配置。可能原因：你直接运行了 `cn`，没有指定配置。解决方法：按 Ctrl+C，然后使用 `cn --config ~/.continue/config.yaml` 启动。

**横幅下方出现 `Model Capability Warning`（"not recommended for use with cn"）。** 发生了什么：`cn` 因推理和工具调用能力有限，把 `config.yaml` 中的模型标记为不推荐。可能原因：选择了小型模型（`upstage/solar-mini-4-5` 就出现了这种情况）。解决方法：在 `config.yaml` 中选择另一个模型，例如 `moonshotai/kimi-k3.1-pro`。

**请求失败，出现 401 或 "Invalid API key" 错误。** 发生了什么：PayPerQ 拒绝了该密钥。可能原因：`~/.continue/.env` 中的密钥有拼写错误或多余字符，或者在 Continue 优先读取的来源（工作区的 `.env`、工作区的 `.continue/.env` 或你的进程环境）中定义的 `PPQ_API_KEY` 覆盖了它。解决方法：从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 重新复制密钥，并删除或修正其他任何 `PPQ_API_KEY`。

## 遇到问题？

请通过 PayPerQ 网站右下角的客户沟通聊天机器人、我们的 [Telegram 频道](https://t.me/+ZjJDTazIrV0zNDFh)或 [Discord](https://discord.gg/BmMntEShYg) 联系我们。

本指南是开源的。如果某个步骤不再适用，请打开 [GitHub 上的指南](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-continue-with-payperq.md)并使用铅笔图标提交修改建议，或者[提交 issue](https://github.com/PayPerQ/ppq-integration-guides/issues)；修改会在 PayPerQ 维护者审核后上线。
