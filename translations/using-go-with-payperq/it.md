## Che cos'è Go?

[Go](https://go.dev) è un linguaggio di programmazione open source creato da Google. Si compila in un unico binario, ha una libreria standard ampia che include un client HTTP ed è molto usato per server, strumenti a riga di comando e automazione.

L'API di PayPerQ segue il formato chat di OpenAI, quindi un programma Go può chiamarla in due modi: con il pacchetto `net/http` della libreria standard, senza dipendenze, oppure con l'SDK Go ufficiale di OpenAI configurato per puntare a PayPerQ. Questa guida parte dalla libreria standard.

## Configurazione passo per passo

Servono una versione recente di Go da [go.dev/dl](https://go.dev/dl/), un terminale e un account PayPerQ con crediti.

### 1. Crea un modulo

Esegui questi comandi:

```bash
mkdir payperq-go
```

```bash
cd payperq-go
```

```bash
go mod init payperq-go
```

L'ultimo comando stampa `go: creating new go.mod: module payperq-go`.

### 2. Salva la tua chiave API di PayPerQ

Copia la tua chiave API da [ppq.ai/api-docs](https://ppq.ai/api-docs), poi esegui questo comando sostituendo il segnaposto con la tua chiave:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Il comando non stampa nulla. Da ora la chiave è disponibile per i programmi avviati da questo terminale.

> **Windows:** in PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` imposta la variabile solo per la finestra corrente. Per mantenerla nelle nuove finestre, esegui `setx PPQ_API_KEY "<your PayPerQ API key>"` e apri un nuovo terminale.

### 3. Invia una richiesta di chat

Crea un file chiamato `main.go` nella cartella del progetto con questo contenuto:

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

Eseguilo:

```bash
go run .
```

Il programma stampa un breve saluto del modello, ad esempio `Hello!`.

### 4. Passa all'SDK Go di OpenAI

L'SDK aggiunge richieste tipizzate, streaming e tentativi automatici. Installalo:

```bash
go get github.com/openai/openai-go/v3
```

L'output elenca i moduli aggiunti, tra cui `github.com/openai/openai-go/v3`.

Sostituisci il contenuto di `main.go` con:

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

Eseguilo:

```bash
go run .
```

I numeri da 1 a 5 compaiono una riga alla volta mentre il modello li scrive.

La configurazione è completa. Qualsiasi ID di un modello di chat presente nell'[elenco dei modelli](https://ppq.ai/models) può sostituire quello nel codice. Le tue richieste e il loro costo sono elencati su [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Risoluzione dei problemi

**`HTTP 401` con `API key not found or has been revoked` o `Missing credentials`.** Cosa è successo: PayPerQ non ha riconosciuto la chiave, oppure non ne ha ricevuta alcuna. Causa probabile: la chiave è stata incollata con un carattere mancante, oppure `PPQ_API_KEY` non è impostata in questo terminale. Soluzione: copia di nuovo la chiave da [ppq.ai/api-docs](https://ppq.ai/api-docs) e ripeti il passaggio 2.

**`json: cannot unmarshal string into Go value of type apierror.Error` dall'SDK.** Cosa è successo: l'SDK ha ricevuto da PayPerQ un errore che non è riuscito a leggere. Causa probabile: la chiave API manca o è sbagliata, lo stesso problema della voce precedente. Soluzione: ripeti il passaggio 2, poi esegui di nuovo il programma.

**`HTTP 400` con `is not a valid model ID`.** Cosa è successo: PayPerQ non ha alcun modello con quel nome. Causa probabile: un errore di battitura, oppure l'ID di un modello di un altro provider. Soluzione: usa un ID esattamente come appare nell'[elenco dei modelli](https://ppq.ai/models).

## Problemi?

Contattaci tramite il chatbot di assistenza clienti in basso a destra sul sito di PayPerQ, nel nostro [canale Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o su [Discord](https://discord.gg/BmMntEShYg).

Questa guida è open source. Se un passaggio non funziona più, apri [la guida su GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-go-with-payperq.md) e usa l'icona della matita per proporre una correzione, oppure [apri una issue](https://github.com/PayPerQ/ppq-integration-guides/issues); le modifiche vanno online dopo la revisione di un maintainer di PayPerQ.
