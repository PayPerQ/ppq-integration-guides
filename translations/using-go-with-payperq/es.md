## ¿Qué es Go?

[Go](https://go.dev) es un lenguaje de programación de código abierto creado en Google. Se compila en un único binario, tiene una amplia biblioteca estándar que incluye un cliente HTTP y se utiliza mucho para servidores, herramientas de línea de comandos y automatización.

La API de PayPerQ sigue el formato de chat de OpenAI, por lo que un programa en Go puede llamarla de dos maneras: con el paquete `net/http` de la biblioteca estándar y sin dependencias, o con el SDK oficial de OpenAI para Go apuntando a PayPerQ. Esta guía empieza con la biblioteca estándar.

## Configuración paso a paso

Necesitas una versión actual de Go de [go.dev/dl](https://go.dev/dl/), una terminal y una cuenta de PayPerQ con créditos.

### 1. Crea un módulo

Ejecuta estos comandos:

```bash
mkdir payperq-go
```

```bash
cd payperq-go
```

```bash
go mod init payperq-go
```

El último comando imprime `go: creating new go.mod: module payperq-go`.

### 2. Guarda tu clave de API de PayPerQ

Copia tu clave de API desde [ppq.ai/api-docs](https://ppq.ai/api-docs) y luego ejecuta este comando, poniendo tu clave en lugar del marcador de posición:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

El comando no imprime nada. La clave ya está disponible para los programas que se inicien desde esta terminal.

> **Windows:** en PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` define la variable solo para la ventana actual. Para conservarla en las ventanas nuevas, ejecuta `setx PPQ_API_KEY "<your PayPerQ API key>"` y abre una terminal nueva.

### 3. Envía una solicitud de chat

Crea un archivo llamado `main.go` en la carpeta del proyecto con este contenido:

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

Ejecútalo:

```bash
go run .
```

El programa imprime un breve saludo del modelo, como `Hello!`.

### 4. Cambia al SDK de OpenAI para Go

El SDK añade solicitudes tipadas, streaming y reintentos. Instálalo:

```bash
go get github.com/openai/openai-go/v3
```

La salida enumera los módulos que se han añadido, entre ellos `github.com/openai/openai-go/v3`.

Reemplaza el contenido de `main.go` por lo siguiente:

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

Ejecútalo:

```bash
go run .
```

Los números del 1 al 5 aparecen línea por línea a medida que el modelo los escribe.

La configuración ha terminado. Cualquier ID de modelo de chat de la [lista de modelos](https://ppq.ai/models) puede sustituir al que aparece en el código. Tus solicitudes y su coste aparecen en [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Solución de problemas

**`HTTP 401` con `API key not found or has been revoked` o `Missing credentials`.** Qué ocurrió: PayPerQ no reconoció la clave o no recibió ninguna. Causa probable: la clave se pegó con algún carácter de menos, o `PPQ_API_KEY` no está definida en esta terminal. Solución: copia de nuevo la clave desde [ppq.ai/api-docs](https://ppq.ai/api-docs) y repite el paso 2.

**`json: cannot unmarshal string into Go value of type apierror.Error` desde el SDK.** Qué ocurrió: el SDK recibió de PayPerQ un error que no pudo interpretar. Causa probable: la clave de API falta o es incorrecta, que es el mismo problema que en la entrada anterior. Solución: repite el paso 2 y vuelve a ejecutar el programa.

**`HTTP 400` con `is not a valid model ID`.** Qué ocurrió: PayPerQ no tiene ningún modelo con ese nombre. Causa probable: una errata o un ID de modelo de otro proveedor. Solución: usa un ID exactamente como aparece en la [lista de modelos](https://ppq.ai/models).

## ¿Problemas?

Ponte en contacto con nosotros a través del chatbot de atención al cliente situado en la esquina inferior derecha del sitio de PayPerQ, en nuestro [canal de Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o en [Discord](https://discord.gg/BmMntEShYg).

Esta guía es de código abierto. Si algún paso deja de funcionar, abre [la guía en GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-go-with-payperq.md) y usa el icono del lápiz para proponer una corrección, o [abre una incidencia](https://github.com/PayPerQ/ppq-integration-guides/issues); los cambios se publican después de que un responsable de PayPerQ los revise.
