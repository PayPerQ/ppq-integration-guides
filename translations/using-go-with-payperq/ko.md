## Go란?

[Go](https://go.dev)는 Google에서 만든 오픈 소스 프로그래밍 언어입니다. 단일 바이너리로 컴파일되고, HTTP 클라이언트를 포함한 방대한 표준 라이브러리를 갖추고 있으며, 서버, 명령줄 도구, 자동화 작업에 널리 쓰입니다.

PayPerQ의 API는 OpenAI 채팅 형식을 따르므로 Go 프로그램에서 두 가지 방법으로 호출할 수 있습니다. 하나는 의존성 없이 표준 라이브러리의 `net/http` 패키지를 사용하는 방법이고, 다른 하나는 PayPerQ를 가리키도록 설정한 OpenAI 공식 Go SDK를 사용하는 방법입니다. 이 가이드는 표준 라이브러리부터 시작합니다.

## 단계별 설정

[go.dev/dl](https://go.dev/dl/)에서 받은 최신 Go 릴리스, 터미널, 그리고 크레딧이 충전된 PayPerQ 계정이 필요합니다.

### 1. 모듈 만들기

다음 명령을 실행하세요.

```bash
mkdir payperq-go
```

```bash
cd payperq-go
```

```bash
go mod init payperq-go
```

마지막 명령은 다음을 출력합니다: `go: creating new go.mod: module payperq-go`

### 2. PayPerQ API 키 저장하기

[ppq.ai/api-docs](https://ppq.ai/api-docs)에서 API 키를 복사한 다음, 플레이스홀더 자리에 키를 넣어 이 명령을 실행하세요.

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

이 명령은 아무것도 출력하지 않습니다. 이제 이 터미널에서 시작한 프로그램에서 키를 사용할 수 있습니다.

> **Windows:** PowerShell에서 `$env:PPQ_API_KEY = "<your PayPerQ API key>"` 명령은 현재 창에서만 변수를 설정합니다. 새 창에서도 유지하려면 `setx PPQ_API_KEY "<your PayPerQ API key>"` 명령을 실행한 다음 새 터미널을 여세요.

### 3. 채팅 요청 보내기

프로젝트 폴더에 `main.go` 파일을 만들고 다음 내용을 넣으세요.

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

실행합니다.

```bash
go run .
```

프로그램이 모델의 짧은 인사말을 출력합니다. 예: `Hello!`

### 4. OpenAI Go SDK로 전환하기

SDK는 타입이 지정된 요청, 스트리밍, 재시도 기능을 제공합니다. 다음 명령으로 설치하세요.

```bash
go get github.com/openai/openai-go/v3
```

출력에는 추가된 모듈 목록이 표시되며, 여기에 `github.com/openai/openai-go/v3`도 포함됩니다.

`main.go` 파일의 내용을 다음으로 바꾸세요.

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

실행합니다.

```bash
go run .
```

모델이 작성하는 대로 1부터 5까지의 숫자가 한 줄씩 나타납니다.

설정이 끝났습니다. [모델 목록](https://ppq.ai/models)에 있는 채팅 모델 ID라면 무엇이든 코드의 모델 ID 대신 사용할 수 있습니다. 요청 내역과 비용은 [ppq.ai/account-activity](https://ppq.ai/account-activity)에서 확인할 수 있습니다.

### 문제 해결

**`HTTP 401`와 함께 `API key not found or has been revoked` 또는 `Missing credentials`가 표시되는 경우.** 발생한 상황: PayPerQ가 키를 인식하지 못했거나 키를 받지 못했습니다. 가능한 원인: 키를 붙여 넣을 때 문자가 빠졌거나, 이 터미널에 `PPQ_API_KEY` 변수가 설정되어 있지 않습니다. 해결 방법: [ppq.ai/api-docs](https://ppq.ai/api-docs)에서 키를 다시 복사하고 2단계를 반복하세요.

**SDK에서 `json: cannot unmarshal string into Go value of type apierror.Error`가 표시되는 경우.** 발생한 상황: SDK가 PayPerQ로부터 읽을 수 없는 오류를 받았습니다. 가능한 원인: API 키가 없거나 잘못되었으며, 위 항목과 같은 문제입니다. 해결 방법: 2단계를 반복한 뒤 프로그램을 다시 실행하세요.

**`HTTP 400`와 함께 `is not a valid model ID`가 표시되는 경우.** 발생한 상황: PayPerQ에 해당 이름의 모델이 없습니다. 가능한 원인: 오타이거나 다른 제공업체의 모델 ID입니다. 해결 방법: [모델 목록](https://ppq.ai/models)에 표시된 그대로 ID를 사용하세요.

## 문제가 있나요?

PayPerQ 사이트 오른쪽 하단의 고객 상담 챗봇, [Telegram 채널](https://t.me/+ZjJDTazIrV0zNDFh) 또는 [Discord](https://discord.gg/BmMntEShYg)로 문의해 주세요.

이 가이드는 오픈 소스입니다. 어떤 단계가 더 이상 작동하지 않는다면 [GitHub의 가이드](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-go-with-payperq.md)를 열고 연필 아이콘으로 수정을 제안하거나 [이슈를 등록](https://github.com/PayPerQ/ppq-integration-guides/issues)해 주세요. 변경 사항은 PayPerQ 관리자가 검토한 후 반영됩니다.
