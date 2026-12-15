## 什么是 Zed？

[Zed](https://zed.dev) 是 Zed Industries 推出的代码编辑器，注重速度和多人协作。它内置 Agent Panel，AI 智能体可以读取并编辑你打开的项目中的文件。

Zed 允许你添加自己的模型提供商：任何带有基础 URL、模型 ID 和 API 密钥的 OpenAI 兼容端点。本指南就用这种方式添加 PayPerQ，让 Agent Panel 运行在 PayPerQ 模型上。

## 分步设置

### 前提条件

- 一个 PayPerQ 账户和 API 密钥，可从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 获取。
- Zed 官方文档列出的受支持平台为 macOS 12.0 或更高版本、Windows 10（1903+）或 11，以及 Linux。在 Linux 上，文档要求有兼容 Vulkan 的 GPU 和 Secret 桌面门户（即 Zed 用来存放密钥的系统钥匙串）。

### 1. 安装 Zed

在终端中运行以下命令：

```
curl -f https://zed.dev/install.sh | sh
```

安装程序会下载 Zed 并输出 `To run Zed from your terminal, you must add ~/.local/bin to your PATH`。后续步骤会通过完整路径启动 Zed，因此可以忽略这一行。

> **macOS：** Zed 文档提供了从 [zed.dev/download](https://zed.dev/download) 下载或使用 `brew install --cask zed` 的方式。

> **Windows：** Zed 文档提供了从 [zed.dev/download](https://zed.dev/download) 下载或使用 `winget install -e --id ZedIndustries.Zed` 的方式。

运行以下命令检查安装：

```
~/.local/bin/zed --version
```

它会输出一行以 `Zed` 开头并带有版本号的内容。

### 2. 在 Zed 中打开项目

在主目录下创建一个名为 `demo` 的文件夹，并在其中创建一个文本文件 `notes.txt`，文件内容为这一行：`The secret word is pineapple.` 你将在第 6 步的测试提示词中用到它。

> **Windows：** `~` 是你的用户文件夹，因此该文件为 `%USERPROFILE%\demo\notes.txt`。

运行以下命令，在 Zed 中打开该文件夹：

```
~/.local/bin/zed ~/demo
```

> **macOS / Windows：** 从已安装的应用启动 Zed，在欢迎界面选择 **Open Project**，然后选取 `demo` 文件夹。

回答随后出现的提示：

1. **Welcome to Zed（仅首次启动）。** 选择主题和键位映射，或保持默认设置，然后点击 **Finish Setup**。
2. **Unrecognized Project / Restricted Mode。** 点击 **Trust and Continue**。
   ![演示文件夹的 Restricted Mode 提示](/blog-images/using-zed-with-payperq/evidence-10-restricted-mode-prompt.png)

Zed 会打开 `demo` 项目，文件列表中可以看到 `notes.txt`。

### 3. 将 PayPerQ 添加为提供商

打开命令面板，运行 **`agent: open settings`**，然后按顺序填写各个界面：

1. **Settings → AI。** 在 **LLM Providers** 旁点击 **Configure**。
   ![带有 LLM Providers 行的 Settings AI 页面](/blog-images/using-zed-with-payperq/01-settings-ai-page.png)
2. **LLM Providers。** 点击右上角的 **Add Provider**，在 *Compatible APIs* 下选择 **OpenAI**。
   ![列出 OpenAI 和 Anthropic 的 Add Provider 菜单](/blog-images/using-zed-with-payperq/03-add-provider-menu.png)
3. **Add OpenAI-Compatible Provider。** 填写各字段：
   - **Provider Name：** `PayPerQ`
   - **API URL：** `https://api.ppq.ai/v1`
   - **API Key：** `<your PayPerQ API key>`。该字段以掩码显示，表单会提示密钥存储在系统钥匙串中，而不是 `settings.json` 里。
   - **Model Name：** `deepseek/deepseek-v4-flash`
   ![已填写的添加提供商表单，密钥已被遮蔽](/blog-images/using-zed-with-payperq/05-add-provider-form-filled.png)
4. **其他字段保持不变。** 向下滚动：表单默认勾选 **Supports tools** 和 **Supports /chat/completions**。
5. **点击 Save Provider。** PayPerQ 现在会出现在 LLM Providers 列表中。
   ![显示 PayPerQ 的 LLM Providers 列表](/blog-images/using-zed-with-payperq/07-provider-saved.png)

> **注意：** `deepseek/deepseek-v4-flash` 只是一个示例。PayPerQ 的目录 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) 列出了所有模型，其格式与 Zed 的不同：目录中的 `id` 就是 Zed 的 **Model Name**。撰写本文时，其价格为每 100 万输入 token $0.09495，每 100 万输出 token $0.1899；当前价格请查看目录。

> **注意：** Zed 的文档指出，“非空的环境变量优先于钥匙串中的值”，并且对于 OpenAI 兼容提供商，该变量为大写的提供商 ID 加上 `_API_KEY`。如果设置了 `PAYPERQ_API_KEY` 变量，Zed 会使用它，而不是你输入的密钥。

### 4. 打开 Agent Panel 并检查模型

打开 Agent Panel：在欢迎界面点击 **Open Agent Panel**。点击面板右下角的模型名称。

选择器中会列出 **PayPerQ** 及 `deepseek/deepseek-v4-flash`，旁边带有对勾。如果选中的是其他模型，请点击 `deepseek/deepseek-v4-flash`。

![已选中 PayPerQ 和 deepseek/deepseek-v4-flash 的模型选择器](/blog-images/using-zed-with-payperq/08-model-picker.png)

### 5. 发送测试提示词

点击 Agent Panel 中的消息框，输入以下提示词并按 Enter：

```
Read notes.txt and tell me the secret word.
```

对话线程会显示工具调用行（先是对 `notes.txt` 的搜索，然后是 **Read file** `notes.txt`），最后给出答案 **The secret word is pineapple.**

![Agent Panel 回答“The secret word is pineapple.”](/blog-images/using-zed-with-payperq/09-test-answer.png)

设置完成：Zed 的 Agent Panel 现在运行在 PayPerQ 上。你可以在 [ppq.ai/account-activity](https://ppq.ai/account-activity) 查看每次请求的费用。模型及其价格见目录 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)。

### 故障排除

**Zed 启动时出现“Unsupported GPU”对话框。** 发生了什么：Zed 提示“Zed uses Vulkan for rendering and requires a compatible GPU”，并说明你正在使用软件模拟的 GPU。可能原因：机器没有支持 Vulkan 的 GPU 或驱动（Zed 的 Linux 文档将兼容 Vulkan 的 GPU 列为要求）。解决方法：为你的 GPU 安装 Vulkan 驱动；对话框中的 **Skip** 按钮会继续使用软件渲染，但对话框警告这会很慢。

**Agent Panel 显示“Thinking”和一个工具行，并在工具行之后停止。** 发生了什么：模型开始了这一轮，调用了工具，但对话线程在没有回复的情况下结束。可能原因：所选模型在 Zed 中无法完成工具调用这一轮（在 `qwen/qwen3.7-flash` 上出现过）。解决方法：点击停止按钮，然后选择另一个在目录的 `supported_parameters` 中列出 `tools` 的模型，例如 `deepseek/deepseek-v4-flash`。

**发送提示词后出现 401 “Invalid API key” 错误。** 发生了什么：PayPerQ 拒绝了该密钥。可能原因：表单中的密钥输入有误，或者 `PAYPERQ_API_KEY` 环境变量覆盖了已保存的密钥。解决方法：从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 重新复制密钥，在 **Settings → AI → LLM Providers → PayPerQ** 中重新输入，如果设置过该变量，请取消设置。

## 遇到问题？

请通过 PayPerQ 网站右下角的客户沟通聊天机器人、我们的 [Telegram 频道](https://t.me/+ZjJDTazIrV0zNDFh)或 [Discord](https://discord.gg/BmMntEShYg) 联系我们。

本指南是开源的。如果某个步骤不再有效，请打开 [GitHub 上的指南](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-zed-with-payperq.md)，使用铅笔图标提出修改建议，或者[提交 issue](https://github.com/PayPerQ/ppq-integration-guides/issues)；更改会在 PayPerQ 维护者审核后上线。
