## 什么是 DeepSeek Harness？

DeepSeek Harness（`dsh`）是由 DeepSeek AI 开发的开源智能体 Harness。它基于由 Cordis 驱动的“一切皆插件”架构，既可以作为桌面应用运行，也可以作为通过命令行启动的 Web UI 运行。

在会话中，智能体可以读取和编辑你所选工作区中的文件、运行命令、委派任务并维护计划。该项目处于开发者预览阶段，其 README 警告称可能会出现破坏兼容性的变更。

本指南使用 `npx` 启动 Web UI，并将 PayPerQ 添加为自定义模型提供商，使智能体使用 PayPerQ 的模型运行。

## 分步设置

### 1. 前提条件

- 一个 PayPerQ 账户和 API 密钥。登录 [ppq.ai](https://ppq.ai)，打开 [ppq.ai/api-docs](https://ppq.ai/api-docs)，从“Your API Key”框中复制密钥。你也可以在 [ppq.ai/api-keys](https://ppq.ai/api-keys) 创建更多密钥。
- Node.js 24.22.3 或更高版本，或 26.13.1 或更高版本。这些是 `@deepseek-ai/dsh` 包在 npm 上的 `engines` 字段中列出的版本。

在终端中运行以下命令来检查你的 Node.js 版本：

```bash
node -v
```

输出应为 `v24.22.3` 或更高（或 `v26.13.1` 或更高）。

> **注意：** DeepSeek Harness 的安全提示称，它可能会运行由模型生成的命令，并建议使用一次性虚拟机、容器或专用环境，且仅授予所需的最小权限。

### 2. 启动 DeepSeek Harness

在你希望智能体工作的项目文件夹中打开终端，然后运行以下命令：

```bash
npx @deepseek-ai/dsh web --no-open
```

1. **Ok to proceed? (y)** npx 会提示安装 `@deepseek-ai/dsh`。输入 `y` 并按 Enter。
   ![npx 询问是否安装 @deepseek-ai/dsh](/blog-images/using-deepseek-harness-with-payperq/01-npx-proceed-prompt.png)
2. 服务器启动后会打印类似 `dsh web: http://127.0.0.1:3080/?token=...` 的一行。请保持此终端打开。
   ![dsh 打印 Web UI 地址](/blog-images/using-deepseek-harness-with-payperq/02-server-started.png)

在浏览器中打开打印出的地址。

> **提示：** 如果不带 `--no-open`，README 称该命令在本地启动时会在你的默认浏览器中打开 Web UI。

### 3. 关闭欢迎对话框

1. **Preview Notice。** 点击 **Continue**。
   ![Preview Notice 对话框](/blog-images/using-deepseek-harness-with-payperq/04-preview-notice.png)
2. **Get started。** 该对话框提供 **Add API Key**，或使用 DeepSeek 账户 **Sign in**。点击 **Add API Key**，然后在下一个对话框中点击 **Configure later**。你将在下一步中添加 PayPerQ。
   ![Get started 对话框](/blog-images/using-deepseek-harness-with-payperq/05-get-started-dialog.png)

> **注意：** 如果出现提示“Unable to create default workspace. Use Choose workspace to select a folder.”，请忽略：你将在第 5 步中选择工作区。

### 4. 将 PayPerQ 添加为模型提供商

在这一步中，请使用 Web UI。你输入的密钥由 DeepSeek Harness 存储（其文档称密钥为只写，并保存在 `$DSH_HOME/.credentials.yaml` 中），因此不需要设置环境变量。

1. 点击左侧边栏底部的 **More**，然后点击 **Settings**。
   ![带有 Settings 的 More 菜单](/blog-images/using-deepseek-harness-with-payperq/07-settings-menu.png)
2. 打开 **Models**，然后点击 **Add model provider**。
3. 将卡片切换到 **Custom model API** 标签页，并填写以下字段：
   - **Provider ID：** `payperq`
   - **Display name：** `PayPerQ`
   - **API protocol：** **OpenAI Chat Completions**
   - **Base URL：** `https://api.ppq.ai/v1`
   - **API key：** `<your PayPerQ API key>`（该字段会被遮蔽显示）
   ![已填写的 Custom model API 表单](/blog-images/using-deepseek-harness-with-payperq/09-custom-form-filled.png)
4. 在 **Models** 下，点击 **Fetch available models**。此时会打开一个可搜索的 PayPerQ 目录列表，所有模型均已勾选。
5. 点击 **Deselect all**，在搜索框中输入 `deepseek-v4-flash`，并勾选 `deepseek/deepseek-v4-flash`。
   ![已勾选 deepseek/deepseek-v4-flash 的 Choose models 列表](/blog-images/using-deepseek-harness-with-payperq/10-choose-models.png)
6. 点击 **Update list**。表单中现在列出了模型 `deepseek/deepseek-v4-flash`（“DeepSeek V4 Flash 0423”）。
7. 点击 **Create provider**。Models 页面会在 DeepSeek API 卡片旁列出带有 **Custom** 标签的 **PayPerQ**。
   ![Models 页面中列出的 PayPerQ](/blog-images/using-deepseek-harness-with-payperq/12-provider-created.png)

> **注意：** 截至撰写时，`deepseek/deepseek-v4-flash` 的价格为每 100 万输入 token $0.09495，每 100 万输出 token $0.1899。当前价格请参见 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)。

> **注意：** 该模型仅为示例。PayPerQ 的完整模型列表见 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)。DeepSeek Harness 通过 **Fetch available models** 读取该目录；在其列表中，模型 `id` 是你勾选的模型名称，目录中的 `name` 是模型选择器中显示的标签。你也可以通过 **Add model** 手动添加模型 ID。

### 5. 选择工作区

在选择工作区之前，会话输入框将保持不可用。

1. 关闭 Settings，然后点击消息框上方的 **Choose workspace**。
2. 在 **Select Workspace Directory** 中，点击你的项目文件夹，然后点击 **Open**。
   ![Select Workspace Directory 对话框](/blog-images/using-deepseek-harness-with-payperq/13-select-workspace.png)

### 6. 选择 PayPerQ 模型

点击消息框右下角的 **Select model**。列表中会显示 **PayPerQ** 分组，其中包含 **DeepSeek V4 Flash 0423**。点击它。

![显示 PayPerQ 和 DeepSeek V4 Flash 0423 的模型选择器](/blog-images/using-deepseek-harness-with-payperq/14-model-picker.png)

按钮现在显示为 **DeepSeek V4 Flash 0423**。选择一个模型后，它也会成为新会话的默认模型。

### 7. 发送测试提示

在你的工作区文件夹中创建一个名为 `hello.txt` 的文件，其中写入一行文字。然后在消息框中输入以下提示并按 Enter：

```text
Read hello.txt and tell me what it says.
```

智能体会读取该文件，回答中会引用其文本，上方显示“Completed”。

![智能体读取 hello.txt 并回答](/blog-images/using-deepseek-harness-with-payperq/15-test-answer.png)

设置完成。你可以在 [PayPerQ 账户活动页面](https://ppq.ai/account-activity)查看每次请求的费用。若要使用其他模型，请在 **Settings → Models** 中编辑 PayPerQ 提供商来添加，然后在模型选择器中选择它。

### 故障排除

**发送提示后出现 `Cannot find module '.../node_modules/openai/index.mjs'` 和 `PI_AI_ERROR`。** 发生了什么：该轮请求在任何请求离开 DeepSeek Harness 之前就失败了。可能的原因：被中断的 `npx` 安装在 npm 缓存中留下了不完整的包。解决方法：按 Ctrl+C 停止服务器，删除 npm 缓存目录中的 `_npx` 文件夹，再次运行 `npx @deepseek-ai/dsh web --no-open`，并打开新的地址。

**Fetch available models 返回 401。** 发生了什么：该端点拒绝了密钥。可能的原因：密钥输入有误或已被撤销。解决方法：从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 重新粘贴密钥。DeepSeek Harness 的文档称，模型发现会使用 bearer 密钥发送 `GET {baseURL}/models`；如果列表仍为空，请通过 **Add model** 手动添加模型 ID。

**`UNKNOWN_MODEL`。** 发生了什么：所选模型尚未配置。解决方法：在选择器中选择一个已配置的模型，或将缺少的模型添加到 PayPerQ 提供商中（DeepSeek Harness 文档）。

**消息框显示“Select model”且无法输入。** 发生了什么：未设置默认模型，或其提供商已被删除（DeepSeek Harness 文档）。解决方法：在模型选择器中选择一个模型。

## 遇到问题？

请通过 PayPerQ 网站右下角的客户沟通聊天机器人、我们的 [Telegram 频道](https://t.me/+ZjJDTazIrV0zNDFh)或 [Discord](https://discord.gg/BmMntEShYg) 联系我们。

本指南是开源的。如果某个步骤已不再有效，请打开 [GitHub 上的指南](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-deepseek-harness-with-payperq.md)并使用铅笔图标提出修改建议，或[提交 issue](https://github.com/PayPerQ/ppq-integration-guides/issues)；修改将在 PayPerQ 维护者审核后上线。
