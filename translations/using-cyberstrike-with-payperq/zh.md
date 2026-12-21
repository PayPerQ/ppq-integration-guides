## 什么是 CyberStrike？

CyberStrike 是来自 [cyberstrike.io](https://cyberstrike.io) 的开源、AI 增强型攻击性安全工具套件。你在终端界面（TUI）中描述目标，它的代理就会执行评估：侦察、漏洞测试和生成报告。源代码位于 [github.com/CyberStrikeus/CyberStrike](https://github.com/CyberStrikeus/CyberStrike)，文档位于 [docs.cyberstrike.io](https://docs.cyberstrike.io)。

CyberStrike 支持多种模型提供商，其文档介绍了如何在配置文件的 `provider` 下定义与 OpenAI 兼容的端点。本指南正是以这种方式把它连接到 PayPerQ。

## 分步设置

### 1. 前提条件

- 一个 PayPerQ 账户和 API 密钥。打开 [ppq.ai/api-docs](https://ppq.ai/api-docs)，从“Your API Key”框中复制密钥。
- Node.js 18.0 或更高版本。CyberStrike 文档将其列为最低要求（推荐 20.0 及以上）。
- macOS 12+、Ubuntu 20.04+ 或 Windows 10+，即 CyberStrike 文档列出的操作系统。

### 2. 安装 CyberStrike

在终端中运行以下命令：

```bash
npm install -g @cyberstrike-io/cyberstrike@latest
```

然后检查安装是否成功：

```bash
cyberstrike --version
```

它会输出版本号，例如 `2.0.0`。

> **注意：** 如果安装因 `EACCES` 和 `mkdir /usr/local/lib/node_modules` 而中断，请参阅本指南末尾的“故障排除”。

### 3. 将 PayPerQ 添加为提供商

CyberStrike 没有用于生成配置文件的初始化命令，因此需要你自己创建该文件。首先运行一条命令来创建文件夹：

```bash
mkdir -p ~/.config/cyberstrike
```

然后创建文件 `~/.config/cyberstrike/cyberstrike.json`，内容如下：

```json
{
  "provider": {
    "payperq": {
      "name": "PayPerQ",
      "api": "https://api.ppq.ai",
      "models": {
        "moonshotai/kimi-k3.1-pro": { "name": "Kimi K3.1 Pro" }
      }
    }
  },
  "model": "payperq/moonshotai/kimi-k3.1-pro"
}
```

> **Windows：** `~` 是你的用户文件夹，因此该文件位于 `%USERPROFILE%\.config\cyberstrike\cyberstrike.json`。

`api` 字段是基础 URL，它会让 CyberStrike 把 `payperq` 作为提供商加载。`payperq` 是提供商 ID，你将在第 4 步中再次输入它。`models` 下的键是目录中的模型 ID，而 `"model"` 以 `provider-id/model-id` 的形式将其选为默认模型。

> **注意：** 撰写本文时，`moonshotai/kimi-k3.1-pro` 的价格为每 100 万输入 token $2.11，每 100 万输出 token $10.55。价格可能变动；当前价格请查看 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)。

> **注意：** 模型列表只是示例。完整目录位于 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)，其格式与 CyberStrike 的不同：目录中的 `id` 就是你要放在 `models` 下的键（也是 `provider-id/model-id` 的值）。

### 4. 保存你的 PayPerQ API 密钥

在终端中运行以下命令：

```bash
cyberstrike auth login
```

CyberStrike 会依次提出一系列问题：

1. **Select provider。** 输入 `Other` 并按 Enter。
2. **Enter provider id。** 输入 `payperq` 并按 Enter。它必须与第 3 步配置文件中 `provider` 下的提供商 ID 一致（此处为 `payperq`）。
   ![提供商 ID 输入提示](/blog-images/using-cyberstrike-with-payperq/07-auth-login-key-prompt.png)
3. **警告。** CyberStrike 会提示该提供商还必须在 `cyberstrike.json` 中配置。你已在第 3 步完成了这一点，请继续。
4. **Enter your API key。** 粘贴 `<your PayPerQ API key>` 并按 Enter。输入框会以遮蔽的方块显示密钥。
   ![API 密钥输入框（已遮蔽）](/blog-images/using-cyberstrike-with-payperq/08-auth-login-key-entered.png)
5. **完成。** 命令会输出 `Done` 并返回你的 shell。
   ![auth login 已完成](/blog-images/using-cyberstrike-with-payperq/09-auth-login-done.png)

密钥保存在 `~/.local/share/cyberstrike/auth.json` 中，而不是配置文件里。

> **Windows：** `~` 是你的用户文件夹，因此该文件位于 `%USERPROFILE%\.local\share\cyberstrike\auth.json`。

> **注意：** CyberStrike 文档列出了三种添加凭据的方式，“按优先级排序：1. 环境变量 2. TUI 登录 …… 3. 配置文件”。如果你还通过环境变量或配置文件为该提供商设置了密钥，当请求被拒绝时，请先检查那一处。

### 5. 启动 CyberStrike 并检查模型

运行一条命令来启动 TUI：

```bash
cyberstrike
```

输入框会打开，其下方的一行显示 `Cyberstrike  Kimi K3.1 Pro PayPerQ`。这表示 CyberStrike 已从你的配置中加载了默认模型。

输入 `/models` 并按 Enter。“Select model”对话框会打开，并在 `PayPerQ` 分组下列出 `Kimi K3.1 Pro`。按 Esc 关闭它。

![带有 PayPerQ 分组的 Select model 对话框](/blog-images/using-cyberstrike-with-payperq/12-models.png)

### 6. 发送测试提示词

在输入框中输入以下提示词并按 Enter：

```text
Reply with the word OK
```

模型回答 `OK`，回答下方的一行显示 `Cyberstrike · moonshotai/kimi-k3.1-pro`。

![CyberStrike 通过 PayPerQ 回答 OK](/blog-images/using-cyberstrike-with-payperq/13-test-prompt.png)

设置完成。你可以在 [ppq.ai/account-activity](https://ppq.ai/account-activity) 查看每次请求的费用。若要使用其他模型，请在 `cyberstrike.json` 的 `models` 下添加该模型及其在目录中的 ID，然后用 `/models` 选择它。

### 故障排除

**安装时出现 `npm ERR! code: 'EACCES'` 和 `mkdir /usr/local/lib/node_modules`。** 发生了什么：npm 试图写入你的用户没有写权限的系统文件夹。可能原因：Node.js 是以系统级方式安装的，例如通过 Linux 包管理器。解决方法：使用 `sudo` 运行安装命令，或者把 Node.js 安装到你的用户文件夹后重新运行。

**在 `/connect` 中搜索 PayPerQ 时显示“No results found”。** 发生了什么：`/connect` 对话框搜索了 CyberStrike 的提供商列表，没有找到 PayPerQ 条目。解决方法：PayPerQ 是自定义提供商，因此请在 `cyberstrike.json` 中添加它（第 3 步），并用 `cyberstrike auth login` 保存密钥（第 4 步）。

**发送提示词后出现 `401 Unauthorized`。** 发生了什么：提供商拒绝了该密钥。可能原因：粘贴密钥时少了字符，或者环境变量或配置文件提供了另一个不同的密钥（见第 4 步的注意事项）。解决方法：使用来自 [ppq.ai/api-docs](https://ppq.ai/api-docs) 的密钥再次运行 `cyberstrike auth login`。CyberStrike 文档还建议检查“API 密钥环境变量，以及它是否通过 `{env:VAR}` 引用”。

**`Model not found`。** 发生了什么：模型 ID 未被接受。可能原因：根据 CyberStrike 文档，“模型 ID 必须符合提供商的格式，并列在 `models` 下”。解决方法：从 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) 中原样复制该 ID，并把它列在 `cyberstrike.json` 的 `models` 下。

**某个模型的回答怪异或不完整。** 发生了什么：CyberStrike 文档指出，“该端点可能并非完全兼容 OpenAI；工具调用和流式传输因提供商而异”。解决方法：使用 `/models` 选择另一个模型。

## 遇到问题？

请通过 PayPerQ 网站右下角的客户沟通聊天机器人、我们的 [Telegram 频道](https://t.me/+ZjJDTazIrV0zNDFh)或 [Discord](https://discord.gg/BmMntEShYg) 联系我们。

本指南是开源的。如果某个步骤不再适用，请打开 [GitHub 上的指南](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-cyberstrike-with-payperq.md)并使用铅笔图标提出修改建议，或者[提交 issue](https://github.com/PayPerQ/ppq-integration-guides/issues)；修改会在 PayPerQ 维护人员审核后上线。
