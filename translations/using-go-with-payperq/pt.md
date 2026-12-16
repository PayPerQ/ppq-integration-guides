## O que é Go?

[Go](https://go.dev) é uma linguagem de programação de código aberto criada no Google. Ela compila para um único binário, tem uma biblioteca padrão ampla que inclui um cliente HTTP e é muito usada em servidores, ferramentas de linha de comando e automação.

A API da PayPerQ segue o formato de chat da OpenAI, então um programa em Go pode chamá-la de duas maneiras: com o pacote `net/http` da biblioteca padrão, sem nenhuma dependência, ou com o SDK oficial da OpenAI para Go apontado para a PayPerQ. Este guia começa pela biblioteca padrão.

## Configuração passo a passo

Você precisa de uma versão atual do Go, disponível em [go.dev/dl](https://go.dev/dl/), de um terminal e de uma conta PayPerQ com créditos.

### 1. Crie um módulo

Execute estes comandos:

```bash
mkdir payperq-go
```

```bash
cd payperq-go
```

```bash
go mod init payperq-go
```

O último comando imprime `go: creating new go.mod: module payperq-go`.

### 2. Guarde sua chave de API da PayPerQ

Copie sua chave de API em [ppq.ai/api-docs](https://ppq.ai/api-docs) e execute este comando, colocando a chave no lugar do marcador:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

O comando não imprime nada. A chave agora está disponível para os programas iniciados a partir deste terminal.

> **Windows:** no PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` define a variável apenas para a janela atual. Para mantê-la em novas janelas, execute `setx PPQ_API_KEY "<your PayPerQ API key>"` e abra um novo terminal.

### 3. Envie uma requisição de chat

Crie um arquivo chamado `main.go` na pasta do projeto com este conteúdo:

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

Execute-o:

```bash
go run .
```

O programa imprime uma breve saudação do modelo, como `Hello!`.

### 4. Passe para o SDK Go da OpenAI

O SDK adiciona requisições tipadas, streaming e novas tentativas automáticas. Instale-o:

```bash
go get github.com/openai/openai-go/v3
```

A saída lista os módulos adicionados, incluindo `github.com/openai/openai-go/v3`.

Substitua o conteúdo de `main.go` por:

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

Execute-o:

```bash
go run .
```

Os números de 1 a 5 aparecem uma linha por vez, conforme o modelo os escreve.

A configuração está concluída. Qualquer ID de modelo de chat da [lista de modelos](https://ppq.ai/models) pode substituir o que está no código. Suas requisições e o custo de cada uma aparecem em [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Solução de problemas

**`HTTP 401` com `API key not found or has been revoked` ou `Missing credentials`.** O que aconteceu: a PayPerQ não reconheceu a chave ou não recebeu nenhuma. Causa provável: a chave foi colada com algum caractere faltando, ou `PPQ_API_KEY` não está definida neste terminal. Solução: copie a chave novamente em [ppq.ai/api-docs](https://ppq.ai/api-docs) e repita o passo 2.

**`json: cannot unmarshal string into Go value of type apierror.Error` no SDK.** O que aconteceu: o SDK recebeu da PayPerQ um erro que não conseguiu interpretar. Causa provável: a chave de API está ausente ou incorreta, o mesmo problema do item anterior. Solução: repita o passo 2 e execute o programa novamente.

**`HTTP 400` com `is not a valid model ID`.** O que aconteceu: a PayPerQ não tem nenhum modelo com esse nome. Causa provável: um erro de digitação ou um ID de modelo de outro provedor. Solução: use um ID exatamente como aparece na [lista de modelos](https://ppq.ai/models).

## Problemas?

Entre em contato pelo chatbot de atendimento ao cliente no canto inferior direito do site da PayPerQ, em nosso [canal do Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou no [Discord](https://discord.gg/BmMntEShYg).

Este guia é de código aberto. Se algum passo deixar de funcionar, abra [o guia no GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-go-with-payperq.md) e use o ícone de lápis para propor uma correção, ou [abra uma issue](https://github.com/PayPerQ/ppq-integration-guides/issues); as alterações entram no ar depois que um mantenedor da PayPerQ as revisar.
