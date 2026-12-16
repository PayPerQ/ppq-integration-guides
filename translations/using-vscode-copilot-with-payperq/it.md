## Cos'è VS Code con GitHub Copilot?

Visual Studio Code è un editor di codice gratuito di Microsoft (https://code.visualstudio.com) per Linux, macOS e Windows. La sua vista Chat, supportata da GitHub Copilot, permette di fare domande sul codice e di eseguire agenti direttamente nell'editor.

Oltre ai modelli di GitHub Copilot, VS Code può inviare le richieste di chat a un provider di modelli che configuri tu stesso. La sua documentazione descrive un provider "Custom Endpoint" per qualsiasi API compatibile con OpenAI, ed è ciò che userai qui per collegare PayPerQ.

## Configurazione passo dopo passo

### 1. Prerequisiti

- Un account PayPerQ e una chiave API, da [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Visual Studio Code su Linux, macOS o Windows.

### 2. Installare VS Code

Scarica VS Code da [code.visualstudio.com](https://code.visualstudio.com) e installalo.

> **Linux:** la documentazione ufficiale elenca pacchetti Debian, RPM e Snap. Su Debian o Ubuntu, scarica il file `.deb` ed esegui questo comando:

```bash
sudo apt install ./<file>.deb
```

> **macOS / Windows:** usa il programma di installazione da [code.visualstudio.com/download](https://code.visualstudio.com/download).

Avvia VS Code e apri la vista Chat.

### 3. Rispondere alle finestre di dialogo del primo avvio

Al primo avvio, VS Code può mostrare due finestre di benvenuto. Per PayPerQ non serve un account GitHub.

1. **Welcome to VS Code** ti chiede di accedere per usare GitHub Copilot. Fai clic su **Continue without Signing In**.
   ![Finestra di benvenuto che propone l'accesso](/blog-images/using-vscode-copilot-with-payperq/01-first-run-welcome-dialog.png)
2. **Make It Yours** chiede un tema colore. Scegline uno (o mantieni quello evidenziato) e fai clic su **Get Started**.

La vista Chat ora mostra "Choose how you want to use Copilot" con i pulsanti **Add Models** e **Sign In**.

![Vista Chat con il pulsante Add Models](/blog-images/using-vscode-copilot-with-payperq/02-welcome-chat-add-models.png)

### 4. Aggiungere PayPerQ come endpoint personalizzato

Fai clic su **Add Models** nella vista Chat (oppure esegui **Chat: Manage Language Models** dalla Command Palette). Si apre l'editor Language Models, vuoto.

Fai clic su **Add Models** in quell'editor, quindi scegli **Custom Endpoint**. VS Code chiede quattro cose, in ordine:

1. **Group Name**: digita `PayPerQ` e premi Invio. Questo è il nome mostrato nel selettore dei modelli.
   ![Richiesta del nome del gruppo](/blog-images/using-vscode-copilot-with-payperq/06-group-name-typed.png)
2. **API Key** ("PayPerQ: API Key"): incolla `<your PayPerQ API key>` e premi Invio. VS Code la memorizza per te e inserisce nel file di configurazione un riferimento ad essa, quindi la chiave stessa non viene scritta lì.
   ![Richiesta della chiave API](/blog-images/using-vscode-copilot-with-payperq/07-api-key-prompt-empty.png)
3. **API Type**: scegli **Chat Completions** (la prima voce, evidenziata).
   ![Richiesta del tipo di API](/blog-images/using-vscode-copilot-with-payperq/08-api-type-prompt.png)
4. VS Code apre `chatLanguageModels.json` con un modello di configurazione, che compilerai nel passo successivo.

### 5. Compilare il modello

Nel file `chatLanguageModels.json` appena aperto, imposta i tre valori vuoti della voce del modello: `id`, `name` e `url`. Lascia gli altri campi come generati. Il file avrà quindi questo aspetto (il riferimento `apiKey` è generato da VS Code e sul tuo computer sarà diverso):

```json
[
	{
		"name": "PayPerQ",
		"vendor": "customendpoint",
		"apiKey": "${input:chat.lm.secret.<generated>}",
		"apiType": "chat-completions",
		"models": [
			{
				"id": "anthropic/claude-haiku-5.5",
				"name": "Claude Haiku 5.5",
				"url": "https://api.ppq.ai/v1/chat/completions",
				"toolCalling": true,
				"vision": true,
				"maxInputTokens": 128000,
				"maxOutputTokens": 16000
			}
		]
	}
]
```

Salva il file con Ctrl+S (Cmd+S su macOS).

![chatLanguageModels.json con il modello PayPerQ](/blog-images/using-vscode-copilot-with-payperq/10-chatLanguageModels-json-filled.png)

> **Nota:** `anthropic/claude-haiku-5.5` è un esempio. Al momento della stesura costa $0.1055 per 1M di token in ingresso e $0.5275 per 1M di token in uscita; consulta [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) per i prezzi aggiornati.

> **Nota:** il catalogo completo all'indirizzo https://api.ppq.ai/v1/models usa un formato diverso. Per un altro modello, copia il suo `id` nel campo `id` della voce e imposta `name` su un'etichetta qualsiasi. Mantieni lo stesso `url`. La documentazione di VS Code afferma che gli agenti richiedono modelli che supportano il tool calling, quindi scegli un modello il cui `supported_parameters` elenca `tools` e imposta `toolCalling` su `true`.

> **Nota:** VS Code invia `Authorization: Bearer <apiKey>` per impostazione predefinita, e la documentazione dice che va indicato l'URL completo dell'endpoint, incluso il percorso dell'API.

> **Suggerimento:** puoi riaprire questo file in qualsiasi momento con **Chat: Open Language Models (JSON)** nella Command Palette, quindi non ti serve conoscerne la posizione.

### 6. Verificare che il modello sia elencato

Esegui **Chat: Manage Language Models** dalla Command Palette (Ctrl+Shift+P, Cmd+Shift+P su macOS). L'elenco deve mostrare **Claude Haiku 5.5** con le etichette **Tools** e **Vision**.

![Elenco Language Models con Claude Haiku 5.5](/blog-images/using-vscode-copilot-with-payperq/11-language-models-list.png)

### 7. Selezionare il modello e inviare un prompt di prova

1. Fai clic sul selettore dei modelli nell'input della Chat (l'icona a destra di **Agent**). Nella scheda **PayPerQ**, **Claude Haiku 5.5** è selezionato.
   ![Selettore dei modelli con il gruppo PayPerQ](/blog-images/using-vscode-copilot-with-payperq/12-model-picker-payperq.png)
2. Fai clic sull'input della Chat, digita il prompt seguente e premi Invio:

```text
Reply with the word OK
```

La vista Chat risponde `OK`.

![Chat che risponde OK](/blog-images/using-vscode-copilot-with-payperq/13-test-prompt-answer.png)

La configurazione è completa. Controlla il costo di ogni richiesta su [ppq.ai/account-activity](https://ppq.ai/account-activity). Per usare un altro modello, aggiungi una voce all'elenco `models` come nel passo 5 e sceglila nel selettore dei modelli.

### Risoluzione dei problemi

**Il modello non compare nel selettore.** Cosa è successo: VS Code non ha caricato la nuova configurazione. Causa probabile: il file non è stato salvato. Soluzione: salva `chatLanguageModels.json` e, se il modello continua a non comparire, riavvia VS Code, come consigliato dalla documentazione di VS Code.

**Errore di autenticazione (401) dopo l'invio di un prompt.** Cosa è successo: PayPerQ ha rifiutato la chiave ("API key not found or has been revoked"). Causa probabile: la chiave è stata incollata in modo errato, oppure non è valida o è stata revocata. Soluzione: copia la chiave attuale da [ppq.ai/api-docs](https://ppq.ai/api-docs), poi esegui **Chat: Manage Language Models** e inseriscila di nuovo, oppure aggiungi nuovamente il provider.

**Un agente segnala un problema di modello/tool calling.** Cosa è successo: la documentazione di VS Code afferma che gli agenti richiedono modelli che supportano il tool calling. Soluzione: scegli un modello il cui `supported_parameters` nel catalogo includa `tools` e mantieni `toolCalling` impostato su `true`.

## Problemi?

Contattaci tramite il chatbot di assistenza clienti in basso a destra sul sito PayPerQ, nel nostro [canale Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o su [Discord](https://discord.gg/BmMntEShYg).

Questa guida è open source. Se un passaggio non funziona più, apri [la guida su GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vscode-copilot-with-payperq.md) e usa l'icona a forma di matita per proporre una correzione, oppure [apri una issue](https://github.com/PayPerQ/ppq-integration-guides/issues); le modifiche vengono pubblicate dopo la revisione di un maintainer di PayPerQ.
