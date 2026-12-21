## 什么是 Buzz？

Buzz 是 Block 推出的一款工作区，人和 AI 代理在其中共享相同的频道、私信和项目。它的桌面应用让你可以加入社区、在频道里聊天，并在自己的电脑上运行 Claude、Codex、Goose 或 Pi 等代理，这些代理会直接在对话中回答你。

Buzz 内置了 Goose 代理运行框架（agent harness）。在它的设置中选择模型提供商并填入密钥，本指南正是通过这一步把 Buzz 连接到 PayPerQ。Buzz 的代码是开源的，位于 [github.com/block/buzz](https://github.com/block/buzz) 和 [github.com/block/buzz-app](https://github.com/block/buzz-app)。

## 分步设置

### 1. 准备工作

- 一个 PayPerQ 账户和 API 密钥。从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 复制密钥。
- macOS、Linux 或 Windows。Goose 代理在三个平台上都能运行。
- 一个要加入的 Buzz 社区：一条邀请链接或该社区的地址，以及一个已有的私钥（`nsec1…`）。下面的步骤会用这个密钥来加入。

### 2. 安装 Buzz

运行一条命令：下载 `.deb` 安装包（见 [Buzz 发布页面](https://github.com/block/buzz-app/releases)；文件名为 `Buzz_<version>_amd64.deb`），然后在下载到的文件夹中安装：

```bash
sudo apt install ./Buzz_<version>_amd64.deb
```

该软件包会安装一个 `Buzz` 命令。启动它：

```bash
Buzz
```

Buzz 窗口会打开一个黄色的欢迎界面，其中有三个选项：**I'm new to Buzz**、**I've used Buzz before** 和 **Join with an invite link**。

![Buzz 首次启动界面](/blog-images/using-buzz-with-payperq/01-first-launch.png)

> **macOS：** 下载适用于你的 Mac 的 `.dmg`（可从 [buzz.xyz](https://buzz.xyz) 或发布页面获取）并打开。

> **Windows：** 从发布页面下载 `Buzz_<version>_x64_unsigned.exe` 并运行它。Buzz 的 README 指出 Windows 安装程序未签名。

> **备选方案：** Linux 版本还包含 AppImage（`Buzz_<version>_x86_64.AppImage`）。

### 3. 加入社区

按顺序完成以下提示：

1. **Welcome screen**。点击 **Join with an invite link**。
2. **Join a community**。把社区的邀请链接或地址粘贴到 **Community address or invite link** 中，然后点击 **Continue**。
3. **Connect to your community**。点击 **Use an existing key**，用已有的私钥继续。
   ![使用已有密钥连接到社区](/blog-images/using-buzz-with-payperq/05-connect-community-options.png)
4. **Enter your private key**。把你的 `nsec1…` 密钥粘贴到 **Private key (nsec)** 中，然后点击 **Continue with this key**。
   ![私钥输入界面](/blog-images/using-buzz-with-payperq/06-private-key-field.png)
5. **Join Community**。卡片会显示社区的名称和地址。点击 **Join**。
6. **Set up your profile**。填写 **Display name**，然后点击 **Continue**。
7. **Main window**。如果打开了“Meet the new sidebar”导览，用 **×** 按钮关闭它。侧边栏现在会列出 **Activity**、**Agents** 和 **Create an agent**。

> **注意：** Buzz 的 README 指出，由 Buzz 托管的社区会引导你登录，而其他任何社区也都可以用 **Use an existing key** 跳过账户登录。**Sign in with Builderlab** 则会改用电子邮箱账户登录。欢迎界面上的 **I'm new to Buzz** 是创建该账户的入口。

### 4. 将 PayPerQ 添加为 Goose 提供商

Buzz 的 Goose 代理从 **Settings → Agent setup → Harness defaults → Goose** 获取模型提供商和密钥。按顺序完成以下提示：

1. 点击右上角的头像，然后依次点击 **Settings** 和左侧列表中的 **Agent setup**。
   ![显示 Goose 一行的 Agent setup 页面](/blog-images/using-buzz-with-payperq/12-agent-setup-harness-defaults.png)
2. 在 **Goose** 一行中点击 **Set up Goose**。
3. 打开 **Provider** 列表，在它的搜索框中输入 `openai`，然后选择 **OpenAI**。
4. **API key**：粘贴 `<your PayPerQ API key>`。该字段显示为圆点，不显示密钥本身。
   ![已遮蔽的 API key 字段](/blog-images/using-buzz-with-payperq/19-key-masked.png)
5. **Host**：输入 `https://api.ppq.ai`。**Base URL** 和其他可选字段留空。
   ![OpenAI 提供商字段](/blog-images/using-buzz-with-payperq/16-openai-provider-fields.png)
6. 点击 **Save defaults**。对话框关闭后，**Goose** 一行会显示一个 **Default model**。
   ![Goose 默认值已保存](/blog-images/using-buzz-with-payperq/20-goose-defaults-saved.png)

> **注意：** **Host** 字段是提供商的地址，默认值为 `https://api.openai.com`。将它替换为 `https://api.ppq.ai` 后，代理的请求就会发送到 PayPerQ。

### 5. 创建代理

1. 关闭 **Settings**，在侧边栏打开 **Agents**，然后点击 **Create your first agent**。会打开 **Create agent** 对话框。
   ![Create agent 对话框](/blog-images/using-buzz-with-payperq/26-create-agent-dialog.png)
2. **Name**：输入 `PPQ Goose`。
3. **Harness**：对话框一开始选中的是 **Builderlab**。打开 **Harness** 菜单，在 **Local** 下选择 **Goose**。**Model** 一行会显示一个默认模型。
   ![已选择 Goose 作为 harness](/blog-images/using-buzz-with-payperq/29-goose-harness-selected.png)
4. 点击 **Create agent**。代理的资料页会在右侧打开。

### 6. 选择模型

在代理的资料页上，**Identity** 标签页下：

1. 打开 **Model** 菜单，选择 **Custom model**。
2. 输入模型 ID `moonshotai/kimi-k3.1-pro`，然后点击 **Use model**。
3. 点击 **Save**，该按钮位于资料页底部。

> **注意：** 撰写本文时，`moonshotai/kimi-k3.1-pro` 每 100 万输入 token 的价格为 $2.11，每 100 万输出 token 的价格为 $10.55。当前价格请参见 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)。

> **注意：** **Model** 菜单中的 ID 来自 PayPerQ 的模型目录 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)；目录条目中的 `id` 字段就是你要输入的模型 ID。Goose 代理会调用 Buzz 的 `send` 工具把回复发到聊天中，因此请选择这样的模型：其目录条目里 `tools` 出现在 `supported_parameters` 中。

### 7. 检查代理的提供商和模型

在代理的资料页中查看 **Identity** 标签页。它必须显示 **Harness: Goose**、**Provider: OpenAI** 和 **Model: moonshotai/kimi-k3.1-pro**。

![显示 Goose、OpenAI 和模型的代理资料页](/blog-images/using-buzz-with-payperq/54-profile-gpt-5.4-mini-saved.png)

### 8. 发送测试提示词

1. 点击左侧边栏底部的 **+**，选择 **New chat**。消息框中已经标记了 **PPQ Goose**。
2. 输入提示词，然后按 Enter：

```text
Reply with the word OK
```

3. 等待回答。**PPQ Goose** 会在聊天中回复 **OK**。

![PPQ Goose 代理在聊天中的回答](/blog-images/using-buzz-with-payperq/55-new-chat-answer-ok.png)

设置完成：Buzz 的 Goose 代理现在运行在 PayPerQ 上。每次请求的费用可以在 [ppq.ai/account-activity](https://ppq.ai/account-activity) 查看。要换用其他模型，请在代理的资料页上修改 **Model**，点击 **Save**，然后新开一个 **New chat**。

### 故障排除

**点击 I'm new to Buzz 后出现 `Couldn't sign in. Sign-in did not finish. Try again.`。** 发生了什么：新账户的登录没有完成。可能原因：登录需要在浏览器中完成，但没有浏览器完成该流程。解决办法：返回上一步，在浏览器中完成登录，或者按第 3 步使用 **Join with an invite link** 和 **Use an existing key**。

**聊天中显示了你的消息，但没有出现代理的回复。** 发生了什么：模型返回了纯文本，没有调用 Buzz 的 `send` 工具，因此没有任何内容被发到聊天中。可能原因：所选模型不能稳定地调用工具。解决办法：在代理的资料页上把 **Model** 设为 `moonshotai/kimi-k3.1-pro`，点击 **Save**，然后新开一个 **New chat**。已经存在的对话可能会继续使用它开始时所用的模型。

**对话中出现 `Goose's provider rejected its API key or sign-in.`，或 Buzz 提示 Goose 缺少 API 密钥。** 发生了什么：Goose 无法通过提供商完成身份验证。可能原因：**Settings → Agent setup → Goose** 中的密钥缺失或存在拼写错误。解决办法：重新打开该对话框，将 `<your PayPerQ API key>`（可从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 获取）粘贴到 **API key** 中，然后点击 **Save defaults**。

## 遇到问题？

请通过 PayPerQ 网站右下角的客服聊天机器人、我们的 [Telegram 频道](https://t.me/+ZjJDTazIrV0zNDFh) 或 [Discord](https://discord.gg/BmMntEShYg) 与我们联系。

本指南是开源的。如果某个步骤不再有效，请打开 [GitHub 上的这份指南](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-buzz-with-payperq.md)，用铅笔图标提出修改，或 [提交 issue](https://github.com/PayPerQ/ppq-integration-guides/issues)；修改会在 PayPerQ 维护者审核后发布。
