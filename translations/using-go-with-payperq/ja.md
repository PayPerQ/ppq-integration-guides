## Go とは?

[Go](https://go.dev) は Google で生まれたオープンソースのプログラミング言語です。単一のバイナリにコンパイルされ、HTTP クライアントを含む充実した標準ライブラリを備えており、サーバー、コマンドラインツール、自動化に広く使われています。

PayPerQ の API は OpenAI のチャット形式に従っているため、Go プログラムからは 2 通りの方法で呼び出せます。1 つは、依存関係なしで標準ライブラリの `net/http` パッケージを使う方法。もう 1 つは、PayPerQ を向くように設定した OpenAI 公式の Go SDK を使う方法です。このガイドでは、まず標準ライブラリを使う方法から始めます。

## セットアップ手順

[go.dev/dl](https://go.dev/dl/) から入手できる最新の Go リリース、ターミナル、そしてクレジットがチャージされた PayPerQ アカウントが必要です。

### 1. モジュールを作成する

次のコマンドを実行します。

```bash
mkdir payperq-go
```

```bash
cd payperq-go
```

```bash
go mod init payperq-go
```

最後のコマンドは `go: creating new go.mod: module payperq-go` と出力します。

### 2. PayPerQ の API キーを保存する

[ppq.ai/api-docs](https://ppq.ai/api-docs) から API キーをコピーし、プレースホルダーの部分をそのキーに置き換えて次のコマンドを実行します。

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

このコマンドは何も出力しません。これで、このターミナルから起動したプログラムでキーを利用できるようになります。

> **Windows:** PowerShell では、`$env:PPQ_API_KEY = "<your PayPerQ API key>"` は現在のウィンドウに対してのみ変数を設定します。新しいウィンドウでも保持するには、`setx PPQ_API_KEY "<your PayPerQ API key>"` を実行してから新しいターミナルを開いてください。

### 3. チャットリクエストを送信する

プロジェクトフォルダに `main.go` という名前のファイルを作成し、次の内容を記述します。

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

実行します。

```bash
go run .
```

プログラムは、モデルからの短いあいさつ(例: `Hello!`)を出力します。

### 4. OpenAI Go SDK に切り替える

SDK を使うと、型付きリクエスト、ストリーミング、リトライが利用できます。次のコマンドでインストールします。

```bash
go get github.com/openai/openai-go/v3
```

出力には、追加されたモジュール(`github.com/openai/openai-go/v3` を含む)が一覧表示されます。

`main.go` の内容を次のものに置き換えます。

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

実行します。

```bash
go run .
```

モデルが書き進めるのに合わせて、1 から 5 までの数字が 1 行ずつ表示されます。

これでセットアップは完了です。[モデル一覧](https://ppq.ai/models)にある任意のチャットモデル ID を、コード内のものと置き換えられます。リクエストとその料金は [ppq.ai/account-activity](https://ppq.ai/account-activity) で確認できます。

### トラブルシューティング

**`HTTP 401`(`API key not found or has been revoked` または `Missing credentials` を伴う場合)。** 何が起きたか: PayPerQ がキーを認識できなかったか、キーを受け取れませんでした。考えられる原因: キーを貼り付けたときに文字が欠けたか、このターミナルで `PPQ_API_KEY` が設定されていません。対処: [ppq.ai/api-docs](https://ppq.ai/api-docs) からキーをもう一度コピーし、手順 2 をやり直してください。

**SDK が返す `json: cannot unmarshal string into Go value of type apierror.Error`。** 何が起きたか: SDK が PayPerQ からエラーを受け取りましたが、その内容を読み取れませんでした。考えられる原因: API キーが未設定か誤っています。これは上の項目と同じ問題です。対処: 手順 2 をやり直してから、プログラムをもう一度実行してください。

**`HTTP 400`(`is not a valid model ID` を伴う場合)。** 何が起きたか: その名前のモデルは PayPerQ にありません。考えられる原因: 入力ミス、または他のプロバイダーのモデル ID を使っています。対処: [モデル一覧](https://ppq.ai/models)に表示されているとおりの ID を使用してください。

## 問題が発生した場合

PayPerQ サイト右下のカスタマーサポート用チャットボット、[Telegram チャンネル](https://t.me/+ZjJDTazIrV0zNDFh)、または [Discord](https://discord.gg/BmMntEShYg) からお問い合わせください。

このガイドはオープンソースです。手順が動作しなくなった場合は、[GitHub 上のガイド](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-go-with-payperq.md)を開き、鉛筆アイコンから修正を提案するか、[issue を作成](https://github.com/PayPerQ/ppq-integration-guides/issues)してください。変更は PayPerQ のメンテナーによるレビュー後に公開されます。
