## 什么是 Warp？

Warp 是由 Warp (https://www.warp.dev) 开发的内置智能体的终端。你可以像在任何终端中一样运行命令，同时在同一个窗口中用自然语言与智能体对话。

Warp 的文档介绍了自定义推理端点：这是一项设置，可将本地 Warp 智能体的运行连接到任何兼容 OpenAI 的端点。请求会经由 Warp 的服务器转发，因此该端点必须可通过公开 URL 访问，而 `https://api.ppq.ai` 正是如此。

## 分步设置

### 1. 前提条件

- 一个 PayPerQ 账户和 API 密钥，可从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 获取。
- 一个 Warp 账户。Warp 的文档列出支持 macOS（Intel 和 Apple 芯片）、Windows（x86_64 和 ARM64）以及 Linux（x86_64 和 ARM64）。

### 2. 安装 Warp

运行命令，在 Debian 或 Ubuntu 上安装 `.deb` 软件包。从 [app.warp.dev/download?package=deb](https://app.warp.dev/download?package=deb) 下载 x64 软件包，然后在该文件所在的文件夹中运行：

```
sudo apt install ./<file>.deb
```

预期结果：`warp-terminal` 已安装，Warp 出现在你的应用程序菜单中。

> **macOS：** 根据 Warp 的文档，从 [warp.dev/download](https://www.warp.dev/download) 下载 Warp 并将其拖入“应用程序”，或运行 `brew install --cask warp`。

> **Windows：** 根据 Warp 的文档，从 [warp.dev/download](https://www.warp.dev/download) 下载安装程序，或在 PowerShell 中运行 `winget install Warp.Warp`。

> **Linux：** 对于 Fedora、Arch 和其他发行版，请参阅 [Warp 安装页面](https://docs.warp.dev/getting-started/quickstart/installation-and-setup/)上的选项。

### 3. 启动 Warp 并登录

从应用程序菜单启动 Warp。按顺序完成首次运行的各个界面：

1. **Welcome to Warp：** 点击 **Get started**。
2. **Customize your Warp：** 显示标签页样式、工具面板和代码审查。在前两个界面中分别点击 **Next**。
3. **Create an account：** 点击 **Continue**，并使用你的 Warp 账户登录。
   ![Warp 的 Create an account 界面，带有 Skip 和 Continue 按钮](/blog-images/using-warp-with-payperq/03-create-account.png)

> **注意：** 如果选择 **Skip**，会显示“Continue without signing in? Without an account, you won't have access to Warp's AI features.”。请登录以使用智能体。

![跳过登录时显示的对话框](/blog-images/using-warp-with-payperq/04-continue-without-signing-in.png)

预期结果：Warp 窗口打开并显示一个会话。下一步，即将 PayPerQ 添加为自定义推理端点，请参阅 [Warp 的自定义推理端点文档](https://docs.warp.dev/agents/inference/custom-inference-endpoint/)。使用 PayPerQ 模型后，用量和费用会列在 [ppq.ai/account-activity](https://ppq.ai/account-activity)。

## 故障排除

### Warp 无法启动，并报告缺少 `libasound.so.2`

原因：未安装 ALSA 声音库，在最小化安装的 Ubuntu 或 Debian 上可能出现这种情况。解决方法：运行 `sudo apt install libasound2t64`（在较旧的版本中，该软件包名为 `libasound2`），然后重新启动 Warp。

### Warp 提示“Without an account, you won't have access to Warp's AI features”

原因：你跳过了登录。解决方法：使用你的 Warp 账户登录；智能体和其他 AI 功能需要登录。

## 遇到问题？

请通过 PayPerQ 网站右下角的客户沟通聊天机器人、我们的 [Telegram 频道](https://t.me/+ZjJDTazIrV0zNDFh)或 [Discord](https://discord.gg/BmMntEShYg) 联系我们。

本指南是开源的。如果某个步骤不再适用，请打开 [GitHub 上的指南](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-warp-with-payperq.md)并使用铅笔图标提出修改建议，或[提交 issue](https://github.com/PayPerQ/ppq-integration-guides/issues)；更改会在 PayPerQ 维护人员审核后上线。
