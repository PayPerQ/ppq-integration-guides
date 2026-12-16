## 什么是 Go?

[Go](https://go.dev) 是 Google 创建的开源编程语言。它可以编译为单个二进制文件,拥有包含 HTTP 客户端的丰富标准库,被广泛用于服务器、命令行工具和自动化。

PayPerQ 的 API 遵循 OpenAI 聊天格式,因此 Go 程序可以通过两种方式调用它:使用标准库中的 `net/http` 包(无需任何依赖),或使用指向 PayPerQ 的 OpenAI 官方 Go SDK。本指南先从标准库开始。

## 分步设置

你需要从 [go.dev/dl](https://go.dev/dl/) 获取最新的 Go 版本、一个终端,以及一个有可用额度的 PayPerQ 账户。

### 1. 创建模块

运行以下命令:

```bash
mkdir payperq-go
```

```bash
cd payperq-go
```

```bash
go mod init payperq-go
```

最后一条命令会输出 `go: creating new go.mod: module payperq-go`。

### 2. 保存你的 PayPerQ API 密钥

从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 复制你的 API 密钥,然后运行以下命令,将占位符替换为你的密钥:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

该命令不会输出任何内容。现在,从此终端启动的程序都可以使用该密钥。

> **Windows:** 在 PowerShell 中,`$env:PPQ_API_KEY = "<your PayPerQ API key>"` 仅为当前窗口设置该变量。若要在新窗口中也保留它,请运行 `setx PPQ_API_KEY "<your PayPerQ API key>"`,然后打开一个新终端。

### 3. 发送聊天请求

在项目文件夹中创建一个名为 `main.go` 的文件,内容如下:

```go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

type message struct {
	Role    string `json:"role"`
	Content string `json:"content"`
}

type chatRequest struct {
	Model    string    `json:"model"`
	Messages []message `json:"messages"`
}

type chatResponse struct {
	Choices []struct {
		Message message `json:"message"`
	} `json:"choices"`
}

func main() {
	body, err := json.Marshal(chatRequest{
		Model:    "gpt-6-luna",
		Messages: []message{{Role: "user", Content: "Say hello in one short sentence."}},
	})
	if err != nil {
		panic(err)
	}

	req, err := http.NewRequest("POST", "https://api.ppq.ai/v1/chat/completions", bytes.NewReader(body))
	if err != nil {
		panic(err)
	}
	req.Header.Set("Authorization", "Bearer "+os.Getenv("PPQ_API_KEY"))
	req.Header.Set("Content-Type", "application/json")

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	data, err := io.ReadAll(resp.Body)
	if err != nil {
		panic(err)
	}
	if resp.StatusCode != http.StatusOK {
		fmt.Fprintf(os.Stderr, "HTTP %d: %s\n", resp.StatusCode, data)
		os.Exit(1)
	}

	var out chatResponse
	if err := json.Unmarshal(data, &out); err != nil {
		panic(err)
	}
	fmt.Println(out.Choices[0].Message.Content)
}
```

运行它:

```bash
go run .
```

程序会输出模型给出的一句简短问候,例如 `Hello!`。

### 4. 切换到 OpenAI Go SDK

该 SDK 提供类型化请求、流式输出和重试功能。安装它:

```bash
go get github.com/openai/openai-go/v3
```

输出会列出新增的模块,其中包括 `github.com/openai/openai-go/v3`。

将 `main.go` 的内容替换为:

```go
package main

import (
	"context"
	"fmt"
	"os"

	"github.com/openai/openai-go/v3"
	"github.com/openai/openai-go/v3/option"
)

func main() {
	client := openai.NewClient(
		option.WithBaseURL("https://api.ppq.ai/v1"),
		option.WithAPIKey(os.Getenv("PPQ_API_KEY")),
	)

	stream := client.Chat.Completions.NewStreaming(context.Background(), openai.ChatCompletionNewParams{
		Model: "claude-sonnet-5.5",
		Messages: []openai.ChatCompletionMessageParamUnion{
			openai.UserMessage("Count from 1 to 5, one number per line."),
		},
	})
	for stream.Next() {
		chunk := stream.Current()
		if len(chunk.Choices) > 0 {
			fmt.Print(chunk.Choices[0].Delta.Content)
		}
	}
	if err := stream.Err(); err != nil {
		panic(err)
	}
	fmt.Println()
}
```

运行它:

```bash
go run .
```

数字 1 到 5 会在模型生成时逐行显示。

设置完成。[模型列表](https://ppq.ai/models)中的任何聊天模型 ID 都可以替换代码中的模型 ID。你的请求及其费用会列在 [ppq.ai/account-activity](https://ppq.ai/account-activity) 上。

### 故障排除

**`HTTP 401`,附带 `API key not found or has been revoked` 或 `Missing credentials`。** 发生了什么:PayPerQ 无法识别该密钥,或没有收到密钥。可能的原因:粘贴密钥时漏掉了字符,或者此终端中没有设置 `PPQ_API_KEY`。解决方法:从 [ppq.ai/api-docs](https://ppq.ai/api-docs) 重新复制密钥,并重复第 2 步。

**来自 SDK 的 `json: cannot unmarshal string into Go value of type apierror.Error`。** 发生了什么:SDK 收到了 PayPerQ 返回的错误,但无法解析。可能的原因:API 密钥缺失或错误,与上一条问题相同。解决方法:重复第 2 步,然后再次运行程序。

**`HTTP 400`,附带 `is not a valid model ID`。** 发生了什么:PayPerQ 没有该名称的模型。可能的原因:拼写错误,或使用了其他提供商的模型 ID。解决方法:使用与[模型列表](https://ppq.ai/models)中完全一致的 ID。

## 遇到问题?

请通过 PayPerQ 网站右下角的客户沟通聊天机器人、我们的 [Telegram 频道](https://t.me/+ZjJDTazIrV0zNDFh)或 [Discord](https://discord.gg/BmMntEShYg) 联系我们。

本指南是开源的。如果某个步骤不再适用,请打开 [GitHub 上的指南](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-go-with-payperq.md),使用铅笔图标提出修改建议,或[提交 issue](https://github.com/PayPerQ/ppq-integration-guides/issues);修改会在 PayPerQ 维护人员审核后上线。
