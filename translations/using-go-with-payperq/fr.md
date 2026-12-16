## Qu'est-ce que Go ?

[Go](https://go.dev) est un langage de programmation open source créé chez Google. Il se compile en un seul binaire, dispose d'une vaste bibliothèque standard qui inclut un client HTTP, et il est largement utilisé pour les serveurs, les outils en ligne de commande et l'automatisation.

L'API de PayPerQ suit le format de chat d'OpenAI, de sorte qu'un programme Go peut l'appeler de deux façons : avec le paquet `net/http` de la bibliothèque standard, sans aucune dépendance, ou avec le SDK Go officiel d'OpenAI configuré pour pointer vers PayPerQ. Ce guide commence par la bibliothèque standard.

## Configuration pas à pas

Vous avez besoin d'une version récente de Go, disponible sur [go.dev/dl](https://go.dev/dl/), d'un terminal et d'un compte PayPerQ avec des crédits.

### 1. Créer un module

Exécutez ces commandes :

```bash
mkdir payperq-go
```

```bash
cd payperq-go
```

```bash
go mod init payperq-go
```

La dernière commande affiche `go: creating new go.mod: module payperq-go`.

### 2. Enregistrer votre clé API PayPerQ

Copiez votre clé API depuis [ppq.ai/api-docs](https://ppq.ai/api-docs), puis exécutez cette commande en remplaçant l'espace réservé par votre clé :

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

La commande n'affiche rien. La clé est désormais disponible pour les programmes lancés depuis ce terminal.

> **Windows :** dans PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` définit la variable uniquement pour la fenêtre en cours. Pour la conserver dans les nouvelles fenêtres, exécutez `setx PPQ_API_KEY "<your PayPerQ API key>"` puis ouvrez un nouveau terminal.

### 3. Envoyer une requête de chat

Créez un fichier nommé `main.go` dans le dossier du projet avec ce contenu :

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

Exécutez-le :

```bash
go run .
```

Le programme affiche une courte salutation du modèle, par exemple `Hello!`.

### 4. Passer au SDK Go d'OpenAI

Le SDK ajoute des requêtes typées, le streaming et les nouvelles tentatives automatiques. Installez-le :

```bash
go get github.com/openai/openai-go/v3
```

La sortie liste les modules ajoutés, dont `github.com/openai/openai-go/v3`.

Remplacez le contenu de `main.go` par :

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

Exécutez-le :

```bash
go run .
```

Les nombres de 1 à 5 apparaissent ligne par ligne à mesure que le modèle les écrit.

La configuration est terminée. N'importe quel identifiant de modèle de chat de la [liste des modèles](https://ppq.ai/models) peut remplacer celui du code. Vos requêtes et leur coût sont listés sur [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Dépannage

**`HTTP 401` avec `API key not found or has been revoked` ou `Missing credentials`.** Ce qui s'est passé : PayPerQ n'a pas reconnu la clé, ou n'en a reçu aucune. Cause probable : la clé a été collée avec un caractère manquant, ou `PPQ_API_KEY` n'est pas défini dans ce terminal. Solution : copiez à nouveau la clé depuis [ppq.ai/api-docs](https://ppq.ai/api-docs) et répétez l'étape 2.

**`json: cannot unmarshal string into Go value of type apierror.Error` depuis le SDK.** Ce qui s'est passé : le SDK a reçu de PayPerQ une erreur qu'il n'a pas pu lire. Cause probable : la clé API est absente ou incorrecte, ce qui correspond au même problème que l'entrée ci-dessus. Solution : répétez l'étape 2, puis relancez le programme.

**`HTTP 400` avec `is not a valid model ID`.** Ce qui s'est passé : PayPerQ n'a aucun modèle portant ce nom. Cause probable : une faute de frappe, ou l'identifiant d'un modèle d'un autre fournisseur. Solution : utilisez un identifiant exactement tel qu'il apparaît dans la [liste des modèles](https://ppq.ai/models).

## Un problème ?

Contactez-nous via le chatbot de communication client en bas à droite du site PayPerQ, sur notre [canal Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou sur [Discord](https://discord.gg/BmMntEShYg).

Ce guide est open source. Si une étape ne fonctionne plus, ouvrez [le guide sur GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-go-with-payperq.md) et utilisez l'icône en forme de crayon pour proposer une correction, ou [ouvrez une issue](https://github.com/PayPerQ/ppq-integration-guides/issues) ; les modifications sont mises en ligne après relecture par un mainteneur de PayPerQ.
