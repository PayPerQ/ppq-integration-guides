## Go nedir?

[Go](https://go.dev), Google'da geliştirilmiş açık kaynaklı bir programlama dilidir. Tek bir ikili dosyaya derlenir, HTTP istemcisi de dahil olmak üzere geniş bir standart kütüphaneye sahiptir ve sunucular, komut satırı araçları ve otomasyon için yaygın olarak kullanılır.

PayPerQ'nun API'si OpenAI sohbet biçimini izlediği için bir Go programı onu iki şekilde çağırabilir: hiçbir bağımlılık gerektirmeden standart kütüphanedeki `net/http` paketiyle ya da PayPerQ'ya yönlendirilmiş OpenAI'ın resmi Go SDK'sıyla. Bu kılavuz standart kütüphaneyle başlar.

## Adım Adım Kurulum

[go.dev/dl](https://go.dev/dl/) adresinden güncel bir Go sürümüne, bir terminale ve kredisi olan bir PayPerQ hesabına ihtiyacınız var.

### 1. Bir modül oluşturun

Şu komutları çalıştırın:

```bash
mkdir payperq-go
```

```bash
cd payperq-go
```

```bash
go mod init payperq-go
```

Son komut `go: creating new go.mod: module payperq-go` yazdırır.

### 2. PayPerQ API anahtarınızı saklayın

API anahtarınızı [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden kopyalayın, ardından yer tutucunun yerine kendi anahtarınızı koyarak bu komutu çalıştırın:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Komut hiçbir şey yazdırmaz. Anahtar artık bu terminalden başlatılan programlar tarafından kullanılabilir.

> **Windows:** PowerShell'de `$env:PPQ_API_KEY = "<your PayPerQ API key>"` komutu değişkeni yalnızca geçerli pencere için ayarlar. Yeni pencerelerde de kalıcı olmasını istiyorsanız `setx PPQ_API_KEY "<your PayPerQ API key>"` komutunu çalıştırın ve yeni bir terminal açın.

### 3. Bir sohbet isteği gönderin

Proje klasöründe `main.go` adında bir dosya oluşturun ve içine şunu yazın:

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

Çalıştırın:

```bash
go run .
```

Program, modelden `Hello!` gibi kısa bir selamlama yazdırır.

### 4. OpenAI Go SDK'sına geçin

SDK; tipli istekler, akış (streaming) ve yeniden deneme özellikleri sunar. Şu komutla kurun:

```bash
go get github.com/openai/openai-go/v3
```

Çıktı, eklenen modülleri listeler; bunların arasında `github.com/openai/openai-go/v3` da bulunur.

`main.go` dosyasının içeriğini şununla değiştirin:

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

Çalıştırın:

```bash
go run .
```

1'den 5'e kadar olan sayılar, model yazdıkça birer satır halinde görünür.

Kurulum tamamlandı. [Model listesindeki](https://ppq.ai/models) herhangi bir sohbet modeli kimliği, koddaki kimliğin yerine kullanılabilir. İsteklerinizi ve maliyetlerini [ppq.ai/account-activity](https://ppq.ai/account-activity) adresinde görebilirsiniz.

### Sorun Giderme

**`HTTP 401` ile `API key not found or has been revoked` veya `Missing credentials`.** Ne oldu: PayPerQ anahtarı tanımadı ya da hiç anahtar almadı. Olası neden: anahtar bir karakteri eksik şekilde yapıştırılmış olabilir veya `PPQ_API_KEY` bu terminalde ayarlı değildir. Çözüm: anahtarı [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden yeniden kopyalayın ve 2. adımı tekrarlayın.

**SDK'dan gelen `json: cannot unmarshal string into Go value of type apierror.Error`.** Ne oldu: SDK, PayPerQ'dan okuyamadığı bir hata aldı. Olası neden: API anahtarı eksik veya yanlış; bu, yukarıdaki maddeyle aynı sorundur. Çözüm: 2. adımı tekrarlayın, ardından programı yeniden çalıştırın.

**`HTTP 400` ile `is not a valid model ID`.** Ne oldu: PayPerQ'da bu ada sahip bir model yok. Olası neden: yazım hatası veya başka bir sağlayıcıya ait bir model kimliği. Çözüm: [model listesinde](https://ppq.ai/models) göründüğü haliyle birebir bir kimlik kullanın.

## Sorun mu yaşıyorsunuz?

Lütfen PayPerQ sitesinin sağ altındaki müşteri iletişim sohbet robotu üzerinden, [Telegram kanalımızdan](https://t.me/+ZjJDTazIrV0zNDFh) veya [Discord](https://discord.gg/BmMntEShYg) üzerinden bizimle iletişime geçin.

Bu kılavuz açık kaynaklıdır. Bir adım artık çalışmıyorsa [GitHub'daki kılavuzu](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-go-with-payperq.md) açıp kalem simgesiyle bir düzeltme önerebilir ya da [bir issue açabilirsiniz](https://github.com/PayPerQ/ppq-integration-guides/issues); değişiklikler, bir PayPerQ bakımcısı inceledikten sonra yayına girer.
