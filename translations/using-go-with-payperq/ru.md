## Что такое Go?

[Go](https://go.dev) — язык программирования с открытым исходным кодом, созданный в Google. Он компилируется в один бинарный файл, имеет обширную стандартную библиотеку, включающую HTTP-клиент, и широко используется для серверов, утилит командной строки и автоматизации.

API PayPerQ следует формату чата OpenAI, поэтому программа на Go может обращаться к нему двумя способами: через пакет `net/http` из стандартной библиотеки без зависимостей или через официальный Go SDK от OpenAI, настроенный на работу с PayPerQ. В этом руководстве мы начнём со стандартной библиотеки.

## Пошаговая настройка

Вам понадобятся: актуальная версия Go с [go.dev/dl](https://go.dev/dl/), терминал и аккаунт PayPerQ с кредитами.

### 1. Создайте модуль

Выполните следующие команды:

```bash
mkdir payperq-go
```

```bash
cd payperq-go
```

```bash
go mod init payperq-go
```

Последняя команда выводит `go: creating new go.mod: module payperq-go`.

### 2. Сохраните свой API-ключ PayPerQ

Скопируйте свой API-ключ на странице [ppq.ai/api-docs](https://ppq.ai/api-docs), затем выполните эту команду, подставив ключ вместо заполнителя:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Команда ничего не выводит. Теперь ключ доступен программам, запущенным из этого терминала.

> **Windows:** в PowerShell команда `$env:PPQ_API_KEY = "<your PayPerQ API key>"` задаёт переменную только для текущего окна. Чтобы сохранить её для новых окон, выполните `setx PPQ_API_KEY "<your PayPerQ API key>"` и откройте новый терминал.

### 3. Отправьте запрос в чат

Создайте в папке проекта файл с именем `main.go` со следующим содержимым:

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

Запустите его:

```bash
go run .
```

Программа выводит короткое приветствие от модели, например `Hello!`.

### 4. Перейдите на OpenAI Go SDK

SDK добавляет типизированные запросы, потоковую передачу и повторные попытки. Установите его:

```bash
go get github.com/openai/openai-go/v3
```

В выводе перечислены добавленные модули, включая `github.com/openai/openai-go/v3`.

Замените содержимое `main.go` на следующее:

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

Запустите программу:

```bash
go run .
```

Числа от 1 до 5 появляются по одному на строке по мере того, как модель их пишет.

Настройка завершена. Любой идентификатор чат-модели из [списка моделей](https://ppq.ai/models) можно подставить вместо указанного в коде. Ваши запросы и их стоимость отображаются на странице [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Устранение неполадок

**`HTTP 401` с `API key not found or has been revoked` или `Missing credentials`.** Что произошло: PayPerQ не распознал ключ или не получил его вовсе. Вероятная причина: при вставке ключа потерялся символ, либо `PPQ_API_KEY` не задана в этом терминале. Решение: снова скопируйте ключ на странице [ppq.ai/api-docs](https://ppq.ai/api-docs) и повторите шаг 2.

**`json: cannot unmarshal string into Go value of type apierror.Error` от SDK.** Что произошло: SDK получил от PayPerQ ошибку, которую не смог прочитать. Вероятная причина: API-ключ отсутствует или указан неверно — это та же проблема, что и в предыдущем пункте. Решение: повторите шаг 2 и снова запустите программу.

**`HTTP 400` с `is not a valid model ID`.** Что произошло: в PayPerQ нет модели с таким именем. Вероятная причина: опечатка или идентификатор модели другого провайдера. Решение: используйте идентификатор точно так, как он указан в [списке моделей](https://ppq.ai/models).

## Возникли проблемы?

Свяжитесь с нами через чат-бот для связи с клиентами в правом нижнем углу сайта PayPerQ, в нашем [Telegram-канале](https://t.me/+ZjJDTazIrV0zNDFh) или в [Discord](https://discord.gg/BmMntEShYg).

Это руководство имеет открытый исходный код. Если какой-то шаг перестал работать, откройте [руководство на GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-go-with-payperq.md) и с помощью значка карандаша предложите исправление или [создайте issue](https://github.com/PayPerQ/ppq-integration-guides/issues); изменения вступают в силу после проверки сопровождающим PayPerQ.
