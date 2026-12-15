## Pi 是什么?

Pi 是 Earendil Inc. 推出的终端编码代理(https://pi.dev)。你在项目文件夹中启动它,输入任务,它就会读取文件、搜索、运行命令并编辑文件,同时显示每一步操作。

Pi 通过提供商(provider)连接模型。除了内置的提供商之外,它还可以使用任何采用其已支持 API 的端点,例如兼容 OpenAI 的端点,本指南正是以这种方式将它连接到 PayPerQ。

## 分步设置

### 1. 前提条件

- 一个 PayPerQ 账户和 API 密钥:从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 复制密钥。
- Node.js 22.19 或更新版本。Pi 的文档将其列为要求;如果缺少,下一步的安装程序可以帮你安装。
- macOS、Linux 或 Windows:Pi 的文档为每个系统都提供了安装程序。

### 2. 安装 Pi

在终端中运行安装程序:

```bash
curl -fsSL https://pi.dev/install.sh | sh
```

安装程序会问几个问题:

1. **Install Node.js?** 如果缺少 Node.js 22.19 或更新版本,安装程序会提议安装。按 Enter 接受。
2. **Install Pi?** 显示 `Pi will install to ~/.pi/agent/bin/pi`(其中会写出你的主目录的完整路径)。按 Enter 接受默认的 `y`。
3. **Add Pi to your PATH?** 安装程序会提议把 `~/.pi/agent/bin` 添加到你的 shell 配置文件中。按 Enter 接受。
   ![安装程序询问是否将 Pi 添加到 PATH](/blog-images/using-pi-with-payperq/05-installer-path-prompt.png)
4. **Start pi now?** 输入 **n** 并按 Enter;你需要先配置 PayPerQ。

> **Shell 配置文件:** 在 macOS 上,默认 shell 是 zsh,配置文件是 `~/.zshrc`;在大多数 Linux 发行版上是 bash 和 `~/.bashrc`;在 Windows 上,PowerShell 会加载 `$PROFILE` 所指定的文件。编辑后请打开一个新的终端。

> **Windows:** Pi 的文档为 Windows 提供的安装程序是:`powershell -c "irm https://pi.dev/install.ps1 | iex"`。

打开一个新的终端,然后运行版本检查:

```bash
pi --version
```

它会输出版本号,例如 `1.10.0`。

> **替代方式:** 如果已有 Node.js 22.19 或更新版本,也可以改用 npm 安装:`npm install -g --ignore-scripts @earendil-works/pi-coding-agent`。

### 3. 将 PayPerQ 添加为提供商

创建文件 `~/.pi/agent/models.json`(如果 `~/.pi/agent` 文件夹不存在,请先创建),内容如下:

```json
{
  "providers": {
    "ppq": {
      "name": "PayPerQ",
      "baseUrl": "https://api.ppq.ai/v1",
      "api": "openai-completions",
      "models": [
        { "id": "upstage/solar-mini-4-5", "name": "Solar Mini 4.5" },
        { "id": "openai/gpt-oss-20b", "name": "GPT-OSS 20B" }
      ]
    }
  }
}
```

> **Windows:** `~` 是你的用户文件夹,因此该文件是 `%USERPROFILE%\.pi\agent\models.json`。

> **注意:** 撰写本文时,`upstage/solar-mini-4-5` 的价格为每 100 万输入 token $0.01055,每 100 万输出 token $0.0422。当前价格请参见 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)。

> **注意:** 这两个模型只是示例。Pi 的 `models.json` 格式与 PayPerQ 位于 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) 的目录不同:请将目录中某个模型的 `id` 复制到 `id` 中,并自行选择任意 `name`。请选择 `supported_parameters` 中包含 `tools` 的模型,因为 Pi 的代理会使用工具调用。

`ppq` 是你在下一步中使用的提供商 ID。`api` 告诉 Pi 向 `baseUrl` 发送 OpenAI 风格的聊天补全请求。

### 4. 保存你的 PayPerQ API 密钥

运行一条命令,为 `ppq` 提供商保存密钥:

```bash
pi auth login ppq --api-key
```

1. **Enter API key:** 粘贴 `<your PayPerQ API key>` 并按 Enter。输入或粘贴时不会回显任何内容。
   ![Pi 要求输入 API 密钥,输入内容被隐藏](/blog-images/using-pi-with-payperq/09-auth-login-key-entered.png)

Pi 会以 `Saved API key for PayPerQ. Credentials saved to ~/.pi/agent/auth.json` 确认(其中会写出你的主目录的完整路径)。

![Pi 确认密钥已保存](/blog-images/using-pi-with-payperq/10-auth-login-saved.png)

> **注意:** Pi 的文档说明,当配置了多个凭据来源时,Pi 会先使用运行时的 `--api-key`,然后是已保存的 `auth.json` 凭据,接着是 `models.json` 中的 `apiKey`,最后才是提供商的环境变量。在这里保存的密钥会优先于 `models.json` 中的 `apiKey` 或环境变量被使用。

### 5. 检查 Pi 能否看到这些模型

运行模型列表命令,并筛选 `ppq` 提供商:

```bash
pi --list-models ppq
```

两个模型都会出现在一个表格中,`provider` 列中显示 `ppq`:`upstage/solar-mini-4-5` 和 `openai/gpt-oss-20b`。

![pi --list-models 显示两个 PayPerQ 模型](/blog-images/using-pi-with-payperq/17-list-models-final.png)

### 6. 启动 Pi 并选择模型

创建或进入一个项目文件夹,准备启动 Pi:

```bash
cd /path/to/your/project
```

然后启动 Pi:

```bash
pi
```

Pi 会打开它的终端界面,包含一个输入编辑器,以及显示文件夹和当前模型的页脚。首次启动时,Pi 可能会下载它的 `fd` 和 `ripgrep` 辅助工具。

然后输入 `/model` 并按 Enter。选择器会列出两个 PayPerQ 模型,名称后面带有 `[ppq]`。

1. **Select a model:** 输入 `solar` 筛选列表,然后在 `upstage/solar-mini-4-5 [ppq]` 上按 Enter。页脚右侧此时会显示 `upstage/solar-mini-4-5`。
   ![筛选出 Solar Mini 的模型选择器](/blog-images/using-pi-with-payperq/15-model-picker-solar.png)

> **提示:** 在选择器中选中某个模型后按 `Ctrl+S`,即可将其保存为新会话的默认模型。

### 7. 发送测试提示

在 Pi 的输入编辑器中,确保项目文件夹中有文件 `note.txt`,输入下面的提示并按 Enter:

```text
Read note.txt and tell me the secret word.
```

Pi 会显示一个 `read note.txt` 操作,然后以文件内容作答。如果该文件不存在,请使用文件夹中的任意文件。

![Pi 读取文件并使用 PayPerQ 模型作答](/blog-images/using-pi-with-payperq/16-solar-read-file.png)

设置完成:Pi 已使用 PayPerQ 模型作答。你可以在 [ppq.ai/account-activity](https://ppq.ai/account-activity) 查看花费。若要使用其他模型,请将其目录中的 `id` 添加到 `models.json`,并用 `/model` 选择它。

### 故障排除

**安装程序停在 `installing xz-utils` 并一直等待。** 发生了什么:安装 Node.js 需要 `xz-utils` 软件包,而安装程序运行的 `sudo apt-get` 可能会等待输入密码。可能原因:缺少 `xz-utils`,并且 `sudo` 正在要求输入密码,或者你的用户无法使用它。解决方法:按 `Ctrl+C`,使用具有管理员权限的账户安装 `xz-utils`(或自行安装 Node.js 22.19 或更新版本),然后重新运行安装程序。

**安装程序之后出现 `pi: command not found`。** 发生了什么:终端的 PATH 中还没有 `~/.pi/agent/bin`。可能原因:终端是在安装程序修改你的 shell 配置文件之前打开的。解决方法:打开一个新的终端。

**PayPerQ 模型没有出现在 `/model` 或 `pi --list-models ppq` 中。** 发生了什么:Pi 列出的是其提供商拥有可用凭据的模型。Pi 的文档说,自定义模型“在 Pi 能够解析出凭据之前,在 `/model` 中一直不可用”。可能原因:跳过了保存密钥的步骤,或者 `models.json` 存在 JSON 错误。解决方法:再次运行 `pi auth login ppq --api-key`,并对照第 3 步检查该文件。

**请求失败,出现 `401 Invalid API key`。** 发生了什么:PayPerQ 拒绝了该密钥。可能原因:密钥粘贴不完整,或者另一个凭据来源中保存着旧密钥。解决方法:使用来自 [ppq.ai/api-docs](https://ppq.ai/api-docs) 的密钥再次运行 `pi auth login ppq --api-key`,并检查 `models.json` 中是否有 `apiKey`,或是否设置了提供商环境变量。

## 遇到问题?

请通过 PayPerQ 网站右下角的客户沟通聊天机器人、我们的 [Telegram 频道](https://t.me/+ZjJDTazIrV0zNDFh)或 [Discord](https://discord.gg/BmMntEShYg) 联系我们。

本指南是开源的。如果某个步骤不再适用,请打开 [GitHub 上的指南](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-pi-with-payperq.md)并使用铅笔图标提出修改建议,或者[提交 issue](https://github.com/PayPerQ/ppq-integration-guides/issues);修改将在 PayPerQ 维护人员审核后上线。
