## 什么是 VS Code 与 GitHub Copilot？

Visual Studio Code 是微软推出的免费代码编辑器（https://code.visualstudio.com），支持 Linux、macOS 和 Windows。它的 Chat 视图由 GitHub Copilot 提供支持，可让你在编辑器中询问代码相关问题并运行智能体（agent）。

除了 GitHub Copilot 自带的模型，VS Code 还可以把聊天请求发送到你自行配置的模型提供商。其文档介绍了适用于任何 OpenAI 兼容 API 的“Custom Endpoint”（自定义端点）提供商，本指南就是用它来连接 PayPerQ。

## 分步设置

### 1. 前提条件

- 一个 PayPerQ 账户和 API 密钥，可从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 获取。
- 在 Linux、macOS 或 Windows 上安装 Visual Studio Code。

### 2. 安装 VS Code

从 [code.visualstudio.com](https://code.visualstudio.com) 下载 VS Code 并安装。

> **Linux：** 官方文档提供 Debian、RPM 和 Snap 软件包。在 Debian 或 Ubuntu 上，请下载 `.deb` 文件并运行以下命令：

```bash
sudo apt install ./<file>.deb
```

> **macOS / Windows：** 使用 [code.visualstudio.com/download](https://code.visualstudio.com/download) 上的安装程序。

启动 VS Code 并打开 Chat 视图。

### 3. 处理首次运行的对话框

首次启动时，VS Code 可能会显示两个欢迎对话框。使用 PayPerQ 不需要 GitHub 账户。

1. **Welcome to VS Code** 会要求你登录以使用 GitHub Copilot。点击 **Continue without Signing In**。
   ![提供登录选项的欢迎对话框](/blog-images/using-vscode-copilot-with-payperq/01-first-run-welcome-dialog.png)
2. **Make It Yours** 会要求你选择颜色主题。选择一个主题（或保留高亮的默认主题），然后点击 **Get Started**。

此时 Chat 视图会显示“Choose how you want to use Copilot”，并带有 **Add Models** 和 **Sign In** 按钮。

![带有 Add Models 按钮的 Chat 视图](/blog-images/using-vscode-copilot-with-payperq/02-welcome-chat-add-models.png)

### 4. 将 PayPerQ 添加为自定义端点

在 Chat 视图中点击 **Add Models**（或在命令面板中运行 **Chat: Manage Language Models**）。Language Models 编辑器会打开，内容为空。

在该编辑器中点击 **Add Models**，然后选择 **Custom Endpoint**。VS Code 会依次询问四项内容：

1. **Group Name**：输入 `PayPerQ` 并按 Enter。这是模型选择器中显示的名称。
   ![Group Name 提示](/blog-images/using-vscode-copilot-with-payperq/06-group-name-typed.png)
2. **API Key**（“PayPerQ: API Key”）：粘贴 `<your PayPerQ API key>` 并按 Enter。VS Code 会为你保存密钥，并在配置文件中写入对它的引用，因此密钥本身不会写入配置文件。
   ![API Key 提示](/blog-images/using-vscode-copilot-with-payperq/07-api-key-prompt-empty.png)
3. **API Type**：选择 **Chat Completions**（高亮显示的第一项）。
   ![API Type 提示](/blog-images/using-vscode-copilot-with-payperq/08-api-type-prompt.png)
4. VS Code 会打开 `chatLanguageModels.json`，其中包含一个模型模板，接下来你需要填写它。

### 5. 填写模型信息

在刚刚打开的 `chatLanguageModels.json` 文件中，填写模型条目里三个空白的值：`id`、`name` 和 `url`。其他字段保持生成时的内容不变。填写后的文件如下所示（`apiKey` 引用由 VS Code 生成，在你的机器上会有所不同）：

```json
[
	{
		"name": "PayPerQ",
		"vendor": "customendpoint",
		"apiKey": "${input:chat.lm.secret.<generated>}",
		"apiType": "chat-completions",
		"models": [
			{
				"id": "anthropic/claude-haiku-5.5",
				"name": "Claude Haiku 5.5",
				"url": "https://api.ppq.ai/v1/chat/completions",
				"toolCalling": true,
				"vision": true,
				"maxInputTokens": 128000,
				"maxOutputTokens": 16000
			}
		]
	}
]
```

使用 Ctrl+S（macOS 上为 Cmd+S）保存文件。

![包含 PayPerQ 模型的 chatLanguageModels.json](/blog-images/using-vscode-copilot-with-payperq/10-chatLanguageModels-json-filled.png)

> **注意：** `anthropic/claude-haiku-5.5` 只是一个示例。撰写本文时，其价格为每 100 万输入 token $0.1055，每 100 万输出 token $0.5275；最新价格请查看 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)。

> **注意：** 完整目录 https://api.ppq.ai/v1/models 使用的是另一种格式。若要使用其他模型，请将其 `id` 复制到条目的 `id` 中，并将 `name` 设置为任意标签。`url` 保持不变。VS Code 文档指出，智能体需要支持工具调用（tool calling）的模型，因此请选择 `supported_parameters` 中列有 `tools` 的模型，并将 `toolCalling` 设置为 `true`。

> **注意：** VS Code 默认发送 `Authorization: Bearer <apiKey>`，并且文档说明必须提供包含 API 路径在内的完整端点 URL。

> **提示：** 你可以随时在命令面板中通过 **Chat: Open Language Models (JSON)** 重新打开此文件，因此无需记住它的位置。

### 6. 检查模型是否已列出

在命令面板中运行 **Chat: Manage Language Models**（Ctrl+Shift+P，macOS 上为 Cmd+Shift+P）。列表中必须显示带有 **Tools** 和 **Vision** 标签的 **Claude Haiku 5.5**。

![显示 Claude Haiku 5.5 的 Language Models 列表](/blog-images/using-vscode-copilot-with-payperq/11-language-models-list.png)

### 7. 选择模型并发送测试提示

1. 点击 Chat 输入框中的模型选择器（**Agent** 右侧的图标）。在 **PayPerQ** 标签下，**Claude Haiku 5.5** 处于选中状态。
   ![带有 PayPerQ 分组的模型选择器](/blog-images/using-vscode-copilot-with-payperq/12-model-picker-payperq.png)
2. 点击 Chat 输入框，输入下面的提示并按 Enter：

```text
Reply with the word OK
```

Chat 视图会回复 `OK`。

![Chat 回复 OK](/blog-images/using-vscode-copilot-with-payperq/13-test-prompt-answer.png)

设置完成。你可以在 [ppq.ai/account-activity](https://ppq.ai/account-activity) 查看每次请求的费用。若要使用其他模型，请按照第 5 步的方法在 `models` 列表中添加一个条目，然后在模型选择器中选择它。

### 故障排除

**模型没有出现在选择器中。** 发生了什么：VS Code 尚未加载新的配置。可能原因：文件没有保存。解决方法：保存 `chatLanguageModels.json`；如果模型仍未出现，请按照 VS Code 文档的建议重启 VS Code。

**发送提示后出现身份验证错误（401）。** 发生了什么：PayPerQ 拒绝了该密钥（“API key not found or has been revoked”）。可能原因：密钥粘贴有误，或者密钥无效或已被撤销。解决方法：从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 复制当前密钥，然后运行 **Chat: Manage Language Models** 并重新输入，或者重新添加该提供商。

**智能体报告模型/工具调用问题。** 发生了什么：VS Code 文档指出，智能体需要支持工具调用的模型。解决方法：在目录中选择 `supported_parameters` 包含 `tools` 的模型，并保持 `toolCalling` 设置为 `true`。

## 遇到问题？

请通过 PayPerQ 网站右下角的客户沟通聊天机器人、我们的 [Telegram 频道](https://t.me/+ZjJDTazIrV0zNDFh)或 [Discord](https://discord.gg/BmMntEShYg) 联系我们。

本指南是开源的。如果某个步骤不再适用，请打开 [GitHub 上的本指南](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vscode-copilot-with-payperq.md)并使用铅笔图标提出修改建议，或者[提交 issue](https://github.com/PayPerQ/ppq-integration-guides/issues)；修改会在 PayPerQ 维护人员审核后上线。
