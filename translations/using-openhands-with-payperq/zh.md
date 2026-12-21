## 什么是 OpenHands?

OpenHands 是一个开放平台,可让 AI 编程智能体投入真实的工程工作。根据其[文档](https://docs.openhands.dev/overview/introduction.md),你可以在对话中运行智能体,通过计划任务和事件实现自动化,借助技能、插件和 MCP 服务器扩展其能力,并使用任意 LLM。

Agent Canvas 是免费、开源的 OpenHands 工作区,运行在你自己的机器上。你在浏览器中打开它,选择一个文件夹作为工作区,然后与 OpenHands 智能体对话,智能体可以读取和编辑该文件夹中的文件。本指南使用 npm 安装 Agent Canvas,并将其智能体连接到 PayPerQ。

## 分步设置

### 1. 检查前提条件

你需要:

- 一个 PayPerQ 账户和 API 密钥。请从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 复制密钥。
- Node.js 24 或更高版本,以及 [`uv`](https://docs.astral.sh/uv/getting-started/installation/)。OpenHands 文档指出,本地智能体服务器运行时使用 `uv`。
- macOS、Linux,或带有 PowerShell 或 WSL2 的 Windows,这些是 OpenHands 文档中为 npm 安装列出的环境。

运行以下命令检查 Node.js:

```bash
node --version
```

打印出的版本号以 `v24` 或更高版本开头。

运行以下命令检查 `uv`:

```bash
uv --version
```

它会打印类似 `uv 0.13.15` 的版本号。

### 2. 安装 Agent Canvas

运行以下命令全局安装该软件包:

```bash
npm install -g @openhands/agent-canvas
```

npm 的输出以类似 `added 468 packages` 的一行结束。

> **注意:** npm 可能会在软件包数量之后打印 `install-scripts` 警告。软件包已经安装完成。

### 3. 启动 Agent Canvas

运行以下命令启动完整的本地服务栈:

```bash
agent-canvas
```

终端会打印一个标题为 `Agent Canvas + Automation Stack` 的方框,其中包含 `Main UI: http://localhost:8000/`。首次启动会下载一些依赖项,因此可能需要一分钟。

![显示 Main UI 地址的 Agent Canvas 启动横幅](/blog-images/using-openhands-with-payperq/02-agent-canvas-start.png)

使用 Agent Canvas 期间请保持此终端打开。在浏览器中打开 `http://localhost:8000`。

### 4. 为测试创建文件夹

在你的主目录中创建一个名为 `project` 的文件夹,并在其中创建一个名为 `hello.txt` 的文本文件,内容为以下单独一行:

```text
The PayPerQ test file says: pineapple-42
```

你将在第 6 步中选择此文件夹作为工作区,第 8 步的测试提示会要求智能体读取该文件。

### 5. 在首次运行设置中添加 PayPerQ

首次打开 Agent Canvas 时会出现设置向导。请按顺序回答其中的提示:

1. **Help improve OpenHands。** 该界面询问是否发送匿名使用数据,复选框默认已勾选。保留或取消勾选该复选框,然后点击 **Confirm preferences**。
2. **Choose your agent。** 已选中 **OpenHands**。点击 **Next**。
3. **Set up your LLM。** 表单默认打开 **Basic** 标签页。点击 **Advanced** 标签页。
   ![已选中 Advanced 标签页的 Set up your LLM 界面](/blog-images/using-openhands-with-payperq/05-set-up-llm-advanced-empty.png)
4. **Authentication。** 保持 **API key** 不变。
5. **Custom Model。** 将文本替换为 `openai/moonshotai/kimi-k3.1-pro`。
6. **Base URL。** 输入 `https://api.ppq.ai/v1`。
7. **API Key。** 粘贴 `<your PayPerQ API key>`。该字段显示的是圆点,而不是密钥。
   ![已填写 PayPerQ 模型、Base URL 和已遮蔽 API 密钥的 Advanced 标签页](/blog-images/using-openhands-with-payperq/06-set-up-llm-advanced-filled.png)
8. 点击 **Next**。
9. **Say hello。** 最后一个界面提供了第一条消息和工作流模板。点击 **Close**。你将在第 8 步发送第一条消息。

主屏幕会出现,并显示文字“What do you want to work on?”。

![Agent Canvas 主屏幕](/blog-images/using-openhands-with-payperq/08-home-screen.png)

> **注意:** 模型 ID 由两部分组成。`openai/` 告诉 Agent Canvas 与兼容 OpenAI 的端点通信。`moonshotai/kimi-k3.1-pro` 是该模型在 PayPerQ 目录 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) 中的 `id`。

> **注意:** 在目录 JSON 中,`id` 字段是 `openai/` 之后的部分;请查看 `pricing` 和 `supported_parameters` 字段。`kimi-k3.1-pro` 只是一个示例;目录中任何在 `supported_parameters` 中列出 `tools` 的模型,都可以用同样的方式使用。

> **注意:** 在撰写本文时,`moonshotai/kimi-k3.1-pro` 的价格为每 100 万输入 token $2.11,每 100 万输出 token $10.55。当前价格请参见 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)。

### 6. 选择工作区

智能体在你作为工作区打开的文件夹中工作。请选择相应的菜单项,并依次完成各个对话框:

1. 在主屏幕的消息框下方,点击 **Open Workspace**。
2. 在 **Open Workspace** 对话框中,打开 **Select a workspace** 列表并选择 **+ Add Workspace**。
3. 在 **Add workspaces** 对话框中,双击第 4 步中创建的 `project` 文件夹将其打开。
   ![列出主目录中文件夹的 Add workspaces 对话框](/blog-images/using-openhands-with-payperq/09-add-workspace-dialog.png)
4. 点击 **Add this directory**。
5. 回到 **Open Workspace**,列表中现在显示 `project`。选择它并点击 **Confirm**。

消息框下方会出现一个 `project` 标签。

![已选择 project 工作区的主屏幕](/blog-images/using-openhands-with-payperq/10-workspace-selected.png)

### 7. 检查当前模型

点击消息框内的模型名称(`kimi-k3.1-pro`)。右侧会打开一个带有 **LLM PROFILE** 的菜单。其中必须列出 `kimi-k3.1-pro`,其下方显示 `openai/moonshotai/kimi-k3.1-pro`,并带有一个对勾标记。

![列出 solar-mini-4-5 配置文件及 openai/upstage/solar-mini-4-5 的模型菜单](/blog-images/using-openhands-with-payperq/11-llm-profile-check.png)

按 Escape 关闭菜单。

### 8. 发送测试提示

点击消息框,输入以下提示,然后点击箭头按钮发送:

```text
Read the file hello.txt and tell me exactly what it says.
```

会打开一个对话。智能体会显示 `Read hello.txt` 操作,并以 `The PayPerQ test file says: pineapple-42` 这一行作答。

![智能体读取 hello.txt 并以其内容作答的对话](/blog-images/using-openhands-with-payperq/13-test-answer.png)

设置完成:OpenHands 正在通过 PayPerQ 作答。请在 [ppq.ai/account-activity](https://ppq.ai/account-activity) 查看这些请求的费用。

> **提示:** 若要使用其他 PayPerQ 模型,请打开 **Agents**,在 `default` 配置文件上点击 **Edit**,点击 LLM 配置文件旁的铅笔图标,并在 **Advanced** 标签页上更改 **Custom Model**。OpenHands 文档建议:“对于长时间运行或高风险的任务,使用你能负担得起的最强模型”。

### 故障排查

**安装后出现 `agent-canvas: command not found`。** 发生了什么:shell 找不到 npm 安装的命令。可能原因:终端是在安装之前打开的,或者 npm 的全局 `bin` 目录不在你的 `PATH` 中。解决方法:打开新的终端并再次运行 `agent-canvas`。

**启动失败,并提到 `uv` 或 `uvx`。** 发生了什么:Agent Canvas 使用 `uv` 来运行其本地智能体服务器。可能原因:未安装 `uv`。解决方法:按照 [uv 安装指南](https://docs.astral.sh/uv/getting-started/installation/)安装它,打开新的终端,检查 `uv --version`,然后再次运行 `agent-canvas`。

**启动时提示端口 8000 已被占用。** 发生了什么:另一个程序正在使用该端口。解决方法:运行 `agent-canvas --port 3000` 并打开 `http://localhost:3000`。

**对话在智能体回答之前失败,并出现身份验证或模型错误。** 发生了什么:LLM 配置文件发送的请求被 PayPerQ 或 Agent Canvas 拒绝。可能原因:API 密钥缺失或输入错误,模型 ID 不是以 `openai/` 开头,或者 Base URL 错误。解决方法:打开 **Agents**,在 `default` 配置文件上点击 **Edit**,点击 LLM 配置文件旁的铅笔图标,检查 **Custom Model**(`openai/moonshotai/kimi-k3.1-pro`)、**Base URL**(`https://api.ppq.ai/v1`)以及来自 [ppq.ai/api-docs](https://ppq.ai/api-docs) 的密钥。保存后开始新的对话。

**`LLM Provider NOT provided`。** 发生了什么:模型名称不包含提供商信息。可能原因:**Custom Model** 缺少 `openai/` 前缀。解决方法:将其设置为 `openai/` 后跟 PayPerQ 模型 ID,例如 `openai/moonshotai/kimi-k3.1-pro`。

## 遇到问题?

请通过 PayPerQ 网站右下角的客户沟通聊天机器人、我们的 [Telegram 频道](https://t.me/+ZjJDTazIrV0zNDFh)或 [Discord](https://discord.gg/BmMntEShYg) 联系我们。

本指南是开源的。如果某个步骤不再有效,请打开 [GitHub 上的指南](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-openhands-with-payperq.md)并使用铅笔图标提出修改建议,或者[提交 issue](https://github.com/PayPerQ/ppq-integration-guides/issues);更改将在 PayPerQ 维护人员审核后上线。
