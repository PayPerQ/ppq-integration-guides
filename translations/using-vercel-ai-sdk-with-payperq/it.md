## Cos'è il Vercel AI SDK?

L'AI SDK è un toolkit TypeScript open source di [Vercel](https://vercel.com) per creare applicazioni basate su modelli linguistici. Il suo pacchetto `ai` offre un unico insieme di funzioni, come `generateText` e `streamText`, che funzionano allo stesso modo con tutti i provider di modelli.

I provider sono pacchetti separati. Il pacchetto `@ai-sdk/openai-compatible` collega l'SDK a qualsiasi servizio che parli il formato chat di OpenAI, ed è così che si collega a PayPerQ.

## Configurazione passo dopo passo

Servono una versione recente di Node.js con `npm`, un terminale e un account PayPerQ con crediti.

### 1. Crea una cartella di progetto

Esegui questi comandi:

```bash
mkdir payperq-ai-sdk
```

```bash
cd payperq-ai-sdk
```

```bash
npm init -y
```

```bash
npm pkg set type=module
```

Ora la cartella contiene un file `package.json`.

### 2. Installa i pacchetti

Esegui:

```bash
npm install ai @ai-sdk/openai-compatible
```

L'output include una riga che inizia con `added` seguita dal numero di pacchetti.

### 3. Salva la tua chiave API di PayPerQ

Copia la tua chiave API da [ppq.ai/api-docs](https://ppq.ai/api-docs), poi esegui questo comando sostituendo il segnaposto con la tua chiave:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Il comando non stampa nulla. Ora la chiave è disponibile per i programmi avviati da questo terminale.

> **Windows:** in PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` imposta la variabile solo per la finestra corrente. Per mantenerla nelle nuove finestre, esegui `setx PPQ_API_KEY "<your PayPerQ API key>"` e apri un nuovo terminale.

### 4. Genera testo

Crea un file chiamato `hello.mjs` nella cartella del progetto con questo contenuto:

```javascript
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { generateText } from 'ai';

const payperq = createOpenAICompatible({
  name: 'payperq',
  baseURL: 'https://api.ppq.ai/v1',
  apiKey: process.env.PPQ_API_KEY,
});

const { text } = await generateText({
  model: payperq('claude-sonnet-5.5'),
  prompt: 'Say hello in one short sentence.',
});
console.log(text);
```

Eseguilo:

```bash
node hello.mjs
```

Il programma stampa un saluto di una frase generato dal modello, ad esempio `Hello, it's nice to meet you!`.

### 5. Ricevi la risposta in streaming

Crea un file chiamato `stream.mjs` con questo contenuto:

```javascript
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { streamText } from 'ai';

const payperq = createOpenAICompatible({
  name: 'payperq',
  baseURL: 'https://api.ppq.ai/v1',
  apiKey: process.env.PPQ_API_KEY,
});

const result = streamText({
  model: payperq('gpt-6-luna'),
  prompt: 'Count from 1 to 5, one number per line.',
});
for await (const chunk of result.textStream) {
  process.stdout.write(chunk);
}
console.log();
```

Eseguilo:

```bash
node stream.mjs
```

I numeri da 1 a 5 compaiono una riga alla volta mentre il modello li scrive.

La configurazione è completa. Il provider `payperq` accetta qualsiasi ID di modello chat presente nell'[elenco dei modelli](https://ppq.ai/models), quindi cambiare modello richiede la modifica di una sola parola, e il tool calling tramite l'opzione `tools` dell'SDK funziona come con gli altri provider. Le tue richieste e il relativo costo sono elencati su [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Risoluzione dei problemi

**`AI_APICallError: Unauthorized` con codice di stato 401.** Cosa è successo: PayPerQ non ha riconosciuto la chiave. Causa probabile: la chiave è stata incollata con un carattere mancante, oppure `PPQ_API_KEY` non è impostata in questo terminale. Soluzione: copia di nuovo la chiave da [ppq.ai/api-docs](https://ppq.ai/api-docs) e ripeti il passaggio 3.

**`AI_APICallError` con `is not a valid model ID` e codice di stato 400.** Cosa è successo: PayPerQ non ha nessun modello con quel nome. Causa probabile: un errore di battitura, oppure l'ID di un modello di un altro provider. Soluzione: usa un ID esattamente come appare nell'[elenco dei modelli](https://ppq.ai/models).

**`SyntaxError: Cannot use import statement outside a module`.** Cosa è successo: Node.js ha trattato il file come un formato di script più vecchio. Causa probabile: il file non termina con `.mjs` e il comando `npm pkg set type=module` del passaggio 1 è stato saltato. Soluzione: esegui quel comando nella cartella del progetto, oppure rinomina il file in modo che termini con `.mjs`.

## Problemi?

Contattaci tramite il chatbot di assistenza clienti in basso a destra sul sito di PayPerQ, nel nostro [canale Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o su [Discord](https://discord.gg/BmMntEShYg).

Questa guida è open source. Se un passaggio non funziona più, apri [la guida su GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vercel-ai-sdk-with-payperq.md) e usa l'icona della matita per proporre una correzione, oppure [apri una issue](https://github.com/PayPerQ/ppq-integration-guides/issues); le modifiche vanno online dopo la revisione di un maintainer di PayPerQ.
