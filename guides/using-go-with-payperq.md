---
title: Using Go with PayPerQ
slug: using-go-with-payperq
date: 2026-12-15
image: /blog-images/using-go-with-payperq/cover.jpg
ogImage: /blog-images/using-go-with-payperq/cover.jpg
intro: Call PayPerQ from a Go program with the standard library or the OpenAI Go SDK, and pay per request for Claude, GPT and open models with one key.
author: PayPerQ
tags:
  - Third Party Integrations
---

## What is Go?

[Go](https://go.dev) is an open-source programming language created at Google. It compiles to a single binary, has a large standard library that includes an HTTP client, and is widely used for servers, command-line tools and automation.

PayPerQ's API follows the OpenAI chat format, so a Go program can call it in two ways: with the `net/http` package from the standard library and no dependencies, or with OpenAI's official Go SDK pointed at PayPerQ. This guide starts with the standard library.

## Step by Step Set Up

You need a current Go release from [go.dev/dl](https://go.dev/dl/), a terminal, and a PayPerQ account with credits.

### 1. Create a module

Run these commands:

```bash
mkdir payperq-go
```

```bash
cd payperq-go
```

```bash
go mod init payperq-go
```

The last command prints `go: creating new go.mod: module payperq-go`.

### 2. Store your PayPerQ API key

Copy your API key from [ppq.ai/api-docs](https://ppq.ai/api-docs), then run this command with the key in place of the placeholder:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

The command prints nothing. The key is now available to programs started from this terminal.

> **Windows:** in PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` sets the variable for the current window only. To keep it for new windows, run `setx PPQ_API_KEY "<your PayPerQ API key>"` and open a new terminal.

### 3. Send a chat request

Create a file named `main.go` in the project folder with this content:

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

Run it:

```bash
go run .
```

The program prints a short greeting from the model, such as `Hello!`.

### 4. Switch to the OpenAI Go SDK

The SDK adds typed requests, streaming and retries. Install it:

```bash
go get github.com/openai/openai-go/v3
```

The output lists the modules it added, including `github.com/openai/openai-go/v3`.

Replace the content of `main.go` with:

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

Run it:

```bash
go run .
```

The numbers 1 to 5 appear one line at a time as the model writes them.

The setup is complete. Any chat model ID from the [model list](https://ppq.ai/models) can replace the one in the code. Your requests and their cost are listed on [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Troubleshooting

**`HTTP 401` with `API key not found or has been revoked` or `Missing credentials`.** What happened: PayPerQ did not recognize the key, or received none. Likely cause: the key was pasted with a missing character, or `PPQ_API_KEY` is not set in this terminal. Fix: copy the key again from [ppq.ai/api-docs](https://ppq.ai/api-docs) and repeat step 2.

**`json: cannot unmarshal string into Go value of type apierror.Error` from the SDK.** What happened: the SDK received an error from PayPerQ that it could not read. Likely cause: the API key is missing or wrong, which is the same problem as the entry above. Fix: repeat step 2, then run the program again.

**`HTTP 400` with `is not a valid model ID`.** What happened: PayPerQ has no model with that name. Likely cause: a typo, or a model ID from another provider. Fix: use an ID exactly as it appears in the [model list](https://ppq.ai/models).

## Problems?

Please contact us through the customer communication chatbot in the bottom right of the PayPerQ site, in our [Telegram channel](https://t.me/+ZjJDTazIrV0zNDFh) or on [Discord](https://discord.gg/BmMntEShYg).

This guide is open source. If a step no longer works, open [the guide on GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-go-with-payperq.md) and use the pencil icon to propose a fix, or [open an issue](https://github.com/PayPerQ/ppq-integration-guides/issues); changes go live after a PayPerQ maintainer reviews them.
