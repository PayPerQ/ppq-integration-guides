## Che cos'è l'SDK di Anthropic?

L'SDK di Anthropic è la libreria client ufficiale di [Anthropic](https://www.anthropic.com) per la sua Messages API. È pubblicato per Python come `anthropic` e per TypeScript e JavaScript come `@anthropic-ai/sdk`, e gestisce al posto tuo richieste, streaming, nuovi tentativi e risposte tipizzate.

PayPerQ offre la stessa Messages API all'indirizzo `https://api.ppq.ai`, quindi il codice scritto per l'SDK funziona su PayPerQ una volta modificati l'URL di base e la chiave API. Questa guida usa Python.

## Configurazione passo dopo passo

Servono Python 3 con `pip`, un terminale e un account PayPerQ con crediti.

### 1. Crea una cartella di progetto

Esegui questi comandi per creare una cartella e al suo interno un ambiente virtuale:

```bash
mkdir payperq-anthropic
```

```bash
cd payperq-anthropic
```

```bash
python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

Ora il prompt inizia con `(.venv)`.

> **Windows:** in PowerShell, attiva l'ambiente con `.venv\Scripts\Activate.ps1` invece del comando `source`.

### 2. Installa l'SDK

Esegui:

```bash
pip install anthropic
```

L'output include una riga che inizia con `Successfully installed` ed elenca `anthropic`.

### 3. Salva la tua chiave API di PayPerQ

Copia la tua chiave API da [ppq.ai/api-docs](https://ppq.ai/api-docs), poi esegui questo comando sostituendo il segnaposto con la tua chiave:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Il comando non stampa nulla. Ora la chiave è disponibile per i programmi avviati da questo terminale.

> **Windows:** in PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` imposta la variabile solo per la finestra corrente. Per conservarla nelle nuove finestre, esegui `setx PPQ_API_KEY "<your PayPerQ API key>"` e apri un nuovo terminale.

### 4. Invia un messaggio

Crea nella cartella del progetto un file chiamato `hello.py` con questo contenuto:

```python
import os
from anthropic import Anthropic

client = Anthropic(
    base_url="https://api.ppq.ai",
    api_key=os.environ["PPQ_API_KEY"],
)

message = client.messages.create(
    model="claude-sonnet-5.5",
    max_tokens=200,
    messages=[{"role": "user", "content": "Say hello in one short sentence."}],
)
print(message.content[0].text)
```

Eseguilo:

```bash
python hello.py
```

Il programma stampa un saluto di una frase generato dal modello, ad esempio `Hello, nice to meet you!`.

> **Nota:** l'URL di base non ha `/v1` alla fine. L'SDK aggiunge da solo `/v1/messages`.

> **Alternativa:** l'SDK TypeScript accetta le stesse due impostazioni: `new Anthropic({ baseURL: 'https://api.ppq.ai', apiKey: process.env.PPQ_API_KEY })`.

> **Suggerimento:** un programma esistente che crea il client con `Anthropic()` non richiede modifiche al codice. Imposta `ANTHROPIC_BASE_URL` su `https://api.ppq.ai` e `ANTHROPIC_API_KEY` sulla tua chiave PayPerQ nell'ambiente che lo avvia.

### 5. Ricevi la risposta in streaming

Crea un file chiamato `stream.py` con questo contenuto:

```python
import os
from anthropic import Anthropic

client = Anthropic(
    base_url="https://api.ppq.ai",
    api_key=os.environ["PPQ_API_KEY"],
)

with client.messages.stream(
    model="claude-sonnet-5.5",
    max_tokens=300,
    messages=[{"role": "user", "content": "Count from 1 to 5, one number per line."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
print()
```

Eseguilo:

```bash
python stream.py
```

I numeri da 1 a 5 compaiono una riga alla volta man mano che il modello li scrive.

La configurazione è completa. Per usare un altro modello Claude, sostituisci `claude-sonnet-5.5` con un ID dell'[elenco dei modelli](https://ppq.ai/models), ad esempio `claude-opus-5.5`. Le tue richieste e il loro costo sono elencati su [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Risoluzione dei problemi

**`NotFoundError: 404` con `Cannot POST /v1/v1/messages`.** Cosa è successo: la richiesta è stata inviata a un percorso che non esiste. Causa probabile: l'URL di base termina con `/v1`. Soluzione: imposta l'URL di base su `https://api.ppq.ai` senza nulla dopo.

**`AuthenticationError: 401 API key not found or has been revoked`.** Cosa è successo: PayPerQ non ha riconosciuto la chiave. Causa probabile: la chiave è stata incollata con un carattere mancante, oppure `PPQ_API_KEY` non è impostata in questo terminale. Soluzione: copia di nuovo la chiave da [ppq.ai/api-docs](https://ppq.ai/api-docs) e ripeti il passaggio 3.

**`BadRequestError: 400` con `is not a valid model ID`.** Cosa è successo: PayPerQ non ha alcun modello con quel nome. Causa probabile: un errore di battitura, oppure l'ID di un modello di un altro provider. Soluzione: usa un ID esattamente come appare nell'[elenco dei modelli](https://ppq.ai/models).

**`KeyError: 'PPQ_API_KEY'`.** Cosa è successo: il programma non ha trovato la chiave nell'ambiente. Causa probabile: il programma viene eseguito in un nuovo terminale che non ha la variabile. Soluzione: ripeti il passaggio 3 nel terminale in cui esegui il programma.

## Problemi?

Contattaci tramite il chatbot di assistenza clienti in basso a destra sul sito di PayPerQ, nel nostro [canale Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o su [Discord](https://discord.gg/BmMntEShYg).

Questa guida è open source. Se un passaggio non funziona più, apri [la guida su GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-anthropic-sdk-with-payperq.md) e usa l'icona della matita per proporre una correzione, oppure [apri una issue](https://github.com/PayPerQ/ppq-integration-guides/issues); le modifiche vengono pubblicate dopo la revisione di un maintainer di PayPerQ.
