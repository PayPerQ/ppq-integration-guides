## Was ist Go?

[Go](https://go.dev) ist eine bei Google entwickelte Open-Source-Programmiersprache. Sie wird zu einer einzigen Binärdatei kompiliert, verfügt über eine umfangreiche Standardbibliothek mit HTTP-Client und wird häufig für Server, Kommandozeilenwerkzeuge und Automatisierung eingesetzt.

Die API von PayPerQ folgt dem OpenAI-Chat-Format. Ein Go-Programm kann sie daher auf zwei Arten aufrufen: entweder mit dem Paket `net/http` aus der Standardbibliothek, ganz ohne Abhängigkeiten, oder mit dem offiziellen Go-SDK von OpenAI, das auf PayPerQ verweist. Diese Anleitung beginnt mit der Standardbibliothek.

## Schritt-für-Schritt-Einrichtung

Sie benötigen eine aktuelle Go-Version von [go.dev/dl](https://go.dev/dl/), ein Terminal und ein PayPerQ-Konto mit Guthaben.

### 1. Modul erstellen

Führen Sie diese Befehle aus:

```bash
mkdir payperq-go
```

```bash
cd payperq-go
```

```bash
go mod init payperq-go
```

Der letzte Befehl gibt `go: creating new go.mod: module payperq-go` aus.

### 2. PayPerQ-API-Schlüssel speichern

Kopieren Sie Ihren API-Schlüssel von [ppq.ai/api-docs](https://ppq.ai/api-docs) und führen Sie dann diesen Befehl aus, wobei Sie den Platzhalter durch Ihren Schlüssel ersetzen:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Der Befehl gibt nichts aus. Der Schlüssel steht nun Programmen zur Verfügung, die aus diesem Terminal gestartet werden.

> **Windows:** In PowerShell legt `$env:PPQ_API_KEY = "<your PayPerQ API key>"` die Variable nur für das aktuelle Fenster fest. Um sie auch für neue Fenster beizubehalten, führen Sie `setx PPQ_API_KEY "<your PayPerQ API key>"` aus und öffnen Sie ein neues Terminal.

### 3. Chat-Anfrage senden

Erstellen Sie im Projektordner eine Datei namens `main.go` mit diesem Inhalt:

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

Führen Sie sie aus:

```bash
go run .
```

Das Programm gibt eine kurze Begrüßung des Modells aus, zum Beispiel `Hello!`.

### 4. Zum OpenAI-Go-SDK wechseln

Das SDK bietet typisierte Anfragen, Streaming und automatische Wiederholungsversuche. Installieren Sie es:

```bash
go get github.com/openai/openai-go/v3
```

Die Ausgabe listet die hinzugefügten Module auf, darunter `github.com/openai/openai-go/v3`.

Ersetzen Sie den Inhalt von `main.go` durch:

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

Führen Sie es aus:

```bash
go run .
```

Die Zahlen 1 bis 5 erscheinen Zeile für Zeile, während das Modell sie schreibt.

Die Einrichtung ist abgeschlossen. Die Modell-ID im Code lässt sich durch jede Chat-Modell-ID aus der [Modellliste](https://ppq.ai/models) ersetzen. Ihre Anfragen und deren Kosten finden Sie unter [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Fehlerbehebung

**`HTTP 401` mit `API key not found or has been revoked` oder `Missing credentials`.** Was passiert ist: PayPerQ hat den Schlüssel nicht erkannt oder gar keinen erhalten. Wahrscheinliche Ursache: Beim Einfügen des Schlüssels fehlt ein Zeichen, oder `PPQ_API_KEY` ist in diesem Terminal nicht gesetzt. Lösung: Kopieren Sie den Schlüssel erneut von [ppq.ai/api-docs](https://ppq.ai/api-docs) und wiederholen Sie Schritt 2.

**`json: cannot unmarshal string into Go value of type apierror.Error` vom SDK.** Was passiert ist: Das SDK hat von PayPerQ einen Fehler erhalten, den es nicht lesen konnte. Wahrscheinliche Ursache: Der API-Schlüssel fehlt oder ist falsch – dasselbe Problem wie im vorherigen Eintrag. Lösung: Wiederholen Sie Schritt 2 und führen Sie das Programm dann erneut aus.

**`HTTP 400` mit `is not a valid model ID`.** Was passiert ist: PayPerQ kennt kein Modell mit diesem Namen. Wahrscheinliche Ursache: ein Tippfehler oder eine Modell-ID eines anderen Anbieters. Lösung: Verwenden Sie eine ID exakt so, wie sie in der [Modellliste](https://ppq.ai/models) steht.

## Probleme?

Bitte kontaktieren Sie uns über den Kundenkommunikations-Chatbot unten rechts auf der PayPerQ-Website, in unserem [Telegram-Kanal](https://t.me/+ZjJDTazIrV0zNDFh) oder auf [Discord](https://discord.gg/BmMntEShYg).

Diese Anleitung ist Open Source. Wenn ein Schritt nicht mehr funktioniert, öffnen Sie [die Anleitung auf GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-go-with-payperq.md) und schlagen Sie über das Stiftsymbol eine Korrektur vor, oder [eröffnen Sie ein Issue](https://github.com/PayPerQ/ppq-integration-guides/issues). Änderungen gehen live, nachdem ein PayPerQ-Maintainer sie geprüft hat.
