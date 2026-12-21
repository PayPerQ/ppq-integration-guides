## 什么是 T3 Code？

[T3 Code](https://t3.codes) 是由 T3 Tools, Inc. 开发的开源编码智能体控制平台。它运行你机器上已安装的智能体（Claude Code、Codex、OpenCode、Pi 等），并为它们提供统一的界面：桌面应用、网页应用和移动应用。源代码以 MIT 许可证发布在 [GitHub](https://github.com/pingdotgg/t3code) 上。

T3 Code 本身不是智能体，它驱动的是你已安装的智能体。本指南会在 T3 Code 中添加第二个 Claude Code 提供方实例，将其指向 PayPerQ 兼容 Anthropic 的端点，并把你的 PayPerQ API 密钥保存在该实例的环境变量中，这样该实例下的对话线程将由 PayPerQ 按使用量计费。

## 分步设置

### 1. 前提条件

- 一个 PayPerQ 账户和 API 密钥。打开 [ppq.ai/api-docs](https://ppq.ai/api-docs)，从 "Your API Key" 框中复制密钥。
- macOS、Windows 或 Linux：T3 Code 的文档列出了这三种系统。

### 2. 安装 T3 Code

**在终端中运行以下命令：**

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

输出的末尾是 `Installed T3 Code <version>`，并且 `t3` 命令会被放置在 `~/.local/bin` 中。

> **Windows：** T3 Code 的文档为 PowerShell 给出的命令是：`irm https://t3.codes/install.ps1 | iex`。

> **替代方式：** T3 Code 也提供桌面应用：可从 [t3.codes/download](https://t3.codes/download) 下载，或在 macOS 上运行 `brew install --cask t3-code`，在 Windows 上运行 `winget install T3Tools.T3Code`。后续步骤中的提供方设置在桌面应用中是相同的。

如果之后终端提示找不到 `t3`，请在你的 shell 配置文件中将 `~/.local/bin` 添加到 PATH，然后打开一个新的终端。

> **Shell 配置文件：** 在 macOS 上默认 shell 是 zsh，配置文件为 `~/.zshrc`；在大多数 Linux 发行版上是 bash，配置文件为 `~/.bashrc`；在 Windows 上，PowerShell 会加载 `$PROFILE` 所指定的文件。编辑后请打开一个新的终端。

### 3. 启动 T3 Code 并打开网页应用

**运行以下命令**启动服务器：

```bash
t3 serve
```

终端会打印 `T3 Code server is ready.`，后面跟着一个 `Pairing URL`。请在浏览器中**打开该 Pairing URL**。打开的页面是欢迎页，标题为 "Set up your agents"。让终端保持运行。

> **提示：** 运行 `t3` 时如果不带 `serve`，会启动服务器并自动在浏览器中打开网页应用。

### 4. 在欢迎页安装 Claude Code

T3 Code 需要一个已安装的智能体。请在欢迎页按以下提示操作：

1. **设置 Claude。** 点击 **Claude** 旁边的 **Set up**。T3 Code 会安装 Claude Code，并显示带有版本号的 `Installed`。如果已安装 Claude Code，则会跳过安装步骤。
2. **登录 Claude。** 下一步会要求你在 claude.com 登录。点击 **Cancel**：你在接下来的步骤中添加的 PayPerQ 密钥将取代此登录。
   ![已安装 Claude 并显示登录步骤的欢迎页](/blog-images/using-t3-code-with-payperq/05-claude-installed.png)
3. **进入应用。** 点击 **Start without an agent**。应用会打开 "What should we work on?" 页面。

> **注意：** 欢迎页可能还会安装 Codex 和 Antigravity 命令行工具。本指南不需要它们。

### 5. 将 PayPerQ 添加为提供方

点击侧边栏底部的齿轮图标打开 **Settings**，然后选择 **Providers**。在标题 **Providers** 旁边，或在提供方列表下方，点击 **Add provider**。会打开一个三步对话框：

1. **Provider。** 选择 **Claude** 并点击 **Next**。
   ![已选择 Claude 的添加提供方对话框](/blog-images/using-t3-code-with-payperq/10-add-provider-claude-selected.png)
2. **Identity。** 在 **Label** 中输入 `PayPerQ`。保持 **Instance ID** 为自动填入的内容（`claudeAgent_payperq`），然后点击 **Next**。
   ![标签为 PayPerQ 的 Identity 步骤](/blog-images/using-t3-code-with-payperq/12-identity-label.png)
3. **Config。** 在 **CLAUDE_CONFIG_DIR path** 中输入 `~/.claude_payperq`。其他字段留空，然后点击 **Add instance**。
   ![已填写 CLAUDE_CONFIG_DIR path 的 Config 步骤](/blog-images/using-t3-code-with-payperq/14-config-dir-filled.png)

会出现 `Provider instance added` 消息，**PayPerQ** 会显示在提供方列表中，在你于下一步添加密钥之前，其状态为 `Not authenticated`。

> **注意：** 单独的配置目录可以让该实例的登录信息和设置与其他 Claude Code 实例分开，这也是 T3 Code 文档针对独立账户和端点所推荐的做法。

### 6. 输入 PayPerQ 端点和 API 密钥

在提供方列表中选择 **PayPerQ**，滚动到 **Environment** → **Variables**，输入两个变量。每点击一次 **Add variable**，就会添加一行，包含名称字段和值字段。

1. **第一个变量。** 点击 **Add variable**。将名称设为 `ANTHROPIC_BASE_URL`，值设为：

   ```text
   https://api.ppq.ai
   ```

2. **第二个变量。** 再次点击 **Add variable**。将名称设为 `ANTHROPIC_AUTH_TOKEN`，并粘贴 `<your PayPerQ API key>` 作为值。输入时该值会被遮盖。
3. **保存该值。** 点击值字段之外的位置（或按 Tab），使其被存储。
   ![API 密钥已被遮盖的环境变量](/blog-images/using-t3-code-with-payperq/17-env-vars-filled.png)

现在两行都显示 `Stored secret, enter a new value to replace`，**PayPerQ** 卡片会变为 `Authenticated · Custom API endpoint`。

![两个变量均已存储，PayPerQ 显示为已认证](/blog-images/using-t3-code-with-payperq/21-env-vars-saved.png)

> **注意：** T3 Code 默认将新变量标记为敏感变量，并将敏感值与其设置分开存储。请对两个变量都保持该默认设置。

### 7. 检查提供方并选择模型

关闭 **Settings**。在主页上点击 **Start without a project** 打开一个新线程。点击消息框中的模型按钮（新线程默认使用 `Opus 5.5`）。

选择器会列出 PayPerQ 实例的 Claude 模型，每个都带有 `PayPerQ` 标签，例如 `Claude Sonnet 5.5`。**选择 `Claude Sonnet 5.5`**；此时模型按钮显示为 `Sonnet 5.5`。

![列出 PayPerQ 实例模型的模型选择器](/blog-images/using-t3-code-with-payperq/24-model-picker.png)

> **注意：** 撰写本文时，`Claude Sonnet 5.5` 的价格为每 100 万输入 token $2.11、每 100 万输出 token $10.55。当前价格请参见 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)。

> **注意：** 选择器中的模型列表是 T3 Code 自己的 Claude 模型名称列表，此处仅作示例。[api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) 上的 PayPerQ 目录格式不同：每个条目的 `id`（例如 `anthropic/claude-sonnet-5.5`）是模型名称，`pricing` 中包含价格。若要使用选择器中未列出的目录模型，请打开 **Settings** → **Providers** → **PayPerQ**，在 **Models** 下点击 **Add custom model**，输入目录中的 `id` 并点击 **Add**；之后它会带着 `PayPerQ` 标签出现在选择器中。

### 8. 发送测试提示词

在消息框中**输入以下提示词**并按 Enter：

```text
Reply with the word OK
```

回答 `OK` 会出现在线程中，T3 Code 会自动为线程命名。

![显示 PayPerQ 模型回答 OK 的线程](/blog-images/using-t3-code-with-payperq/26-test-answer.png)

设置完成。你可以在 [ppq.ai/account-activity](https://ppq.ai/account-activity) 查看这些请求的用量和费用。若要使用其他模型，请在任意新线程的模型按钮中选择它。

### 故障排除

**PayPerQ 卡片显示 `Not authenticated · Claude could not authenticate`。** 发生了什么：该实例没有存储的密钥。可能原因：已输入 `ANTHROPIC_AUTH_TOKEN` 的值，但没有点击字段之外的位置，因此未被存储。解决方法：打开 **Settings** → **Providers** → **PayPerQ**，检查两个变量，在 `ANTHROPIC_AUTH_TOKEN` 行中重新输入密钥，点击字段之外的位置，并确认该行显示 `Stored secret`。

**安装后出现 `t3: command not found`。** 发生了什么：终端找不到 `t3` 命令。可能原因：`~/.local/bin`（安装程序放置 `t3` 的目录）不在你的 PATH 中。解决方法：在 shell 配置文件中将 `~/.local/bin` 添加到 PATH，并打开一个新的终端。

**某个提供方没有显示，或提示缺少其 CLI。** 发生了什么：T3 Code 在运行服务器的机器上找不到该智能体的命令。可能原因：CLI 未安装，或不在该机器的 `PATH` 中。解决方法：安装它，或按照 T3 Code 文档的说明，在 **Settings** → **Providers** 下该提供方的设置中设置 **Binary path**。

**正常工作的提供方在 T3 Code 的就绪检查中超时。** 发生了什么：检查超时了。可能原因：较慢的机器需要比默认探测超时时间更长的时间。解决方法：停止服务器，并使用更长的探测超时时间重新启动，如 T3 Code 文档中针对 Claude 所述：

```bash
T3CODE_CLAUDE_PROBE_TIMEOUT_MS=60000 t3 serve
```

## 遇到问题？

请通过 PayPerQ 网站右下角的客户沟通聊天机器人、我们的 [Telegram 频道](https://t.me/+ZjJDTazIrV0zNDFh)或 [Discord](https://discord.gg/BmMntEShYg) 联系我们。

本指南是开源的。如果某个步骤不再适用，请打开 [GitHub 上的指南](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-t3-code-with-payperq.md)并使用铅笔图标提出修改建议，或者[提交 issue](https://github.com/PayPerQ/ppq-integration-guides/issues)；修改会在 PayPerQ 维护者审核后上线。
