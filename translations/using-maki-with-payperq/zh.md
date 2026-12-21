## 什么是 Maki？

Maki 是一款用 Rust 编写的终端编码智能体，设计目标是尽可能少地消耗 token。它在终端界面中读取、搜索、编辑并运行你代码仓库里的代码，并以单个二进制文件的形式发布。它在 [github.com/tontinton/maki](https://github.com/tontinton/maki) 上公开开发，文档位于 [maki.sh](https://maki.sh)。

Maki 的 README 指出，任何支持 OpenAI 或 Anthropic API 的服务都可以添加为自定义提供商。本指南就用这种方式添加 PayPerQ，使用你的 PayPerQ API 密钥和基础 URL `https://api.ppq.ai/v1`。

## 分步设置

### 1. 前提条件

- 一个 PayPerQ 账户和 API 密钥：登录 [ppq.ai](https://ppq.ai)，并从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 复制密钥。
- macOS、Linux 或 Windows：Maki 的快速入门为每个系统都提供了安装程序。

### 2. 安装 Maki

在终端中运行以下命令（macOS 和 Linux）：

```bash
curl -fsSL https://maki.sh/install.sh | sh
```

安装程序会下载 Maki，并打印 `maki v<version> installed to`，后面跟着安装文件夹（`~/.local/bin`）。

> **Windows：** Maki 文档给出了下面这条 PowerShell 命令，它会安装到 `%LOCALAPPDATA%\maki`，并将其加入你的用户 PATH：
>
> `irm https://maki.sh/install.ps1 | iex`

打开一个新的终端，运行以下命令检查安装是否成功：

```bash
maki --version
```

预期结果：出现类似 `maki 0.7.4` 的一行输出。

![安装后显示 maki 版本的终端](/blog-images/using-maki-with-payperq/01-install-check.png)

### 3. 将 PayPerQ 添加为自定义提供商

在终端中运行以下命令，它会启动 Maki 的交互式登录：

```bash
maki auth login
```

Maki 会打印一个带编号的提供商列表。请按顺序回答各项提示：

1. **Select [1-N]:** 列表末尾是 `Custom provider...`。输入它的编号（列表中的最后一项），然后按 Enter。
2. **Provider name:** 输入 **payperq**，然后按 Enter。它将成为每个模型 ID 的前缀（`payperq/<model>`）。
3. **Protocol:** 输入 **1**（`openai`，兼容 OpenAI 的聊天补全），然后按 Enter。
   ![带有三个选项的 Protocol 提示](/blog-images/using-maki-with-payperq/05-custom-provider-protocol.png)
4. **Base URL:** 输入 **https://api.ppq.ai/v1**，然后按 Enter。
5. **API key (or Enter to skip):** 粘贴 `<your PayPerQ API key>`，然后按 Enter。
   ![API 密钥提示](/blog-images/using-maki-with-payperq/06-custom-provider-baseurl.png)

预期结果：Maki 会打印 `✓ Configured: payperq`、端点 `https://api.ppq.ai/v1`、凭据文件 `~/.local/state/maki/auth/payperq.json` 以及 `Use with: maki -m payperq/<model>`。

![Maki 确认 payperq 提供商已配置完成](/blog-images/using-maki-with-payperq/07-custom-provider-configured.png)

> **注意：** 密钥提示会以明文显示你粘贴的内容，因此请在没有人能看到屏幕的地方输入。

> **替代方法：** 登录命令会把该提供商写入 Maki 配置目录中的 `providers.toml`（根据文档，Linux 和 macOS 上的配置目录为 `~/.config/maki/providers.toml`，Windows 上为 `%APPDATA%\maki\providers.toml`）。你也可以用 `protocol = "openai"` 和 `base_url = "https://api.ppq.ai/v1"` 手动写入同样的条目；[提供商参考](https://maki.sh/docs/providers/#providerstoml)列出了所有字段。

### 4. 使用 PayPerQ 模型启动 Maki

在你要工作的文件夹中运行以下命令。`-m` 接受 `provider/model-id`：

```bash
maki -m payperq/moonshotai/kimi-k3.1-pro
```

预期结果：Maki 的终端界面打开，底部状态栏以 `payperq/moonshotai/kimi-k3.1-pro` 结尾。

> **注意：** `moonshotai/kimi-k3.1-pro` 只是示例。撰写本文时，它的价格为每 100 万输入 token $2.11，每 100 万输出 token $10.55；当前价格和完整的模型目录请参见 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)。

> **注意：** Maki 将模型写成你所选的提供商名称加上 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) 中的目录 `id`，因此目录条目 `moonshotai/kimi-k3.1-pro` 会写成 `payperq/moonshotai/kimi-k3.1-pro`。登录命令会设置 `discover_models = true`，所以 Maki 会在 `/model` 中列出目录里的模型，无需你自己提供模型列表。

### 5. 检查提供商和模型

在 Maki 提示符中输入以下内容并按 Enter，打开模型选择器：

```text
/model
```

预期结果：出现一个列表，其条目形如 `Custom (payperq)`，并且 `moonshotai/kimi-k3.1-pro` 旁边有一个 `●` 标记。

![已标出当前 PayPerQ 模型的模型选择器](/blog-images/using-maki-with-payperq/22-model-list-with-flag.png)

按 Esc 关闭选择器。

> **提示：** 以后要切换模型，请打开 `/model`，输入模型 ID 的一部分来筛选列表，然后在想要的模型上按 Enter。

### 6. 发送测试提示

1. 在你启动 Maki 的文件夹中，用任意文本编辑器创建一个名为 `hello.txt` 的文本文件，内容只有一个单词，例如 `pineapple`。
2. 在 Maki 中输入以下提示，然后按 Enter：

```text
Read hello.txt and reply with the word it contains
```

预期结果：Maki 会显示针对 `hello.txt` 的 `read>` 行，随后模型会回答文件中的那个单词。

![Maki 读取 hello.txt 并回答 pineapple](/blog-images/using-maki-with-payperq/23-test-prompt-final.png)

设置完成：Maki 现在通过 PayPerQ 来回答问题。你可以在 [PayPerQ 账户活动页面](https://ppq.ai/account-activity)查看每次请求的费用；在 Maki 内部，`/usage` 会显示本次会话中每个模型的 token 用量。

### 故障排查

**安装后出现 `maki: command not found`。** 原因：安装文件夹不在当前终端的 PATH 中，此时安装程序会打印 `note: /home/<you>/.local/bin is not in PATH`。可能的起因：终端是在安装之前打开的。解决办法（macOS 和 Linux）：打开一个新的终端；如果仍然失败，请把 `export PATH="$HOME/.local/bin:$PATH"` 添加到你的 shell 配置文件中（即安装程序建议的那一行），然后再打开一个新的终端。

> **Shell 配置文件：** 在 macOS 上，默认 shell 是 zsh，配置文件是 `~/.zshrc`；在大多数 Linux 发行版上，默认 shell 是 bash，配置文件是 `~/.bashrc`；在 Windows 上，PowerShell 会加载 `$PROFILE` 所指定的文件。编辑后请打开一个新的终端。

**`/model` 中的 `Custom (payperq)` 行显示 `no key` 或 `offline`。** 原因：Maki 没有为该提供商保存密钥，或者模型列表请求失败。解决办法：根据文档，在该行上按 Enter 打开对应的登录流程；它会先显示基础 URL（`https://api.ppq.ai/v1`），然后要求输入密钥。

## 遇到问题？

请通过 PayPerQ 网站右下角的客户沟通聊天机器人、我们的 [Telegram 频道](https://t.me/+ZjJDTazIrV0zNDFh)或 [Discord](https://discord.gg/BmMntEShYg) 联系我们。

本指南是开源的。如果某个步骤不再适用，请打开 [GitHub 上的指南](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-maki-with-payperq.md)并使用铅笔图标提出修改建议，或者[提交 issue](https://github.com/PayPerQ/ppq-integration-guides/issues)；更改会在 PayPerQ 维护者审核后上线。
