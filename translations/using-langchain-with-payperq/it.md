## Che cos'è LangChain?

[LangChain](https://www.langchain.com) è un framework open source per creare applicazioni basate su modelli linguistici. Offre componenti di base comuni, come prompt, modelli di chat, strumenti e parser di output, che si collegano in catene e agenti, ed è disponibile per Python e per JavaScript.

LangChain dialoga con i provider di modelli tramite pacchetti di integrazione. La sua integrazione con OpenAI, `langchain-openai`, accetta un URL di base personalizzato, ed è così che si collega a PayPerQ. Questa guida usa Python.

## Configurazione passo per passo

Servono Python 3 con `pip`, un terminale e un account PayPerQ con crediti.

### 1. Crea una cartella di progetto

Esegui questi comandi per creare una cartella e al suo interno un ambiente virtuale:

```bash
mkdir payperq-langchain
```

```bash
cd payperq-langchain
```

```bash
python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

Il prompt ora inizia con `(.venv)`.

> **Windows:** in PowerShell, attiva l'ambiente con `.venv\Scripts\Activate.ps1` invece del comando `source`.

### 2. Installa l'integrazione OpenAI di LangChain

Esegui:

```bash
pip install langchain-openai
```

L'output include una riga che inizia con `Successfully installed` e riporta `langchain-openai`.

### 3. Salva la tua chiave API di PayPerQ

Copia la tua chiave API da [ppq.ai/api-docs](https://ppq.ai/api-docs), poi esegui questo comando sostituendo il segnaposto con la tua chiave:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Il comando non stampa nulla. La chiave è ora disponibile ai programmi avviati da questo terminale.

> **Windows:** in PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` imposta la variabile solo per la finestra corrente. Per mantenerla nelle nuove finestre, esegui `setx PPQ_API_KEY "<your PayPerQ API key>"` e apri un nuovo terminale.

### 4. Chiama un modello

Crea un file chiamato `hello.py` nella cartella del progetto con questo contenuto:

```python
import os
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="claude-sonnet-5.5",
    base_url="https://api.ppq.ai/v1",
    api_key=os.environ["PPQ_API_KEY"],
)

response = llm.invoke("Say hello in one short sentence.")
print(response.content)
```

Eseguilo:

```bash
python hello.py
```

Il programma stampa un saluto di una frase generato dal modello, ad esempio `Hello, it's nice to meet you!`.

> **Nota:** `ChatOpenAI` è la classe giusta per ogni modello di chat su PayPerQ, compresi Claude e i modelli open, perché PayPerQ li serve tutti nel formato di chat di OpenAI.

> **Suggerimento:** un programma esistente che crea `ChatOpenAI` senza URL di base non richiede alcuna modifica al codice. Imposta `OPENAI_BASE_URL` su `https://api.ppq.ai/v1` e `OPENAI_API_KEY` sulla tua chiave PayPerQ nell'ambiente che lo avvia.

> **Alternativa:** in LangChain per JavaScript, passa l'indirizzo come `configuration: { baseURL: 'https://api.ppq.ai/v1' }` quando crei `ChatOpenAI` da `@langchain/openai`.

### 5. Crea una catena in streaming

Crea un file chiamato `chain.py` con questo contenuto:

```python
import os
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-6-luna",
    base_url="https://api.ppq.ai/v1",
    api_key=os.environ["PPQ_API_KEY"],
)

prompt = ChatPromptTemplate.from_template("Translate to {language}: {text}")
chain = prompt | llm | StrOutputParser()

for chunk in chain.stream({"language": "Spanish", "text": "Good morning, friend."}):
    print(chunk, end="", flush=True)
print()
```

Eseguilo:

```bash
python chain.py
```

Il programma stampa la traduzione in spagnolo, `Buenos días, amigo.`, mentre il modello la scrive.

La configurazione è completa. Lo stesso oggetto `llm` funziona con gli strumenti e gli agenti di LangChain, e qualsiasi ID di modello di chat dell'[elenco dei modelli](https://ppq.ai/models) può sostituire quello presente nel codice. Le tue richieste e il relativo costo sono elencati su [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Risoluzione dei problemi

**Un errore di autenticazione con `Error code: 401`.** Cosa è successo: PayPerQ non ha riconosciuto la chiave. Causa probabile: la chiave è stata incollata con un carattere mancante, oppure `PPQ_API_KEY` non è impostata in questo terminale. Soluzione: copia di nuovo la chiave da [ppq.ai/api-docs](https://ppq.ai/api-docs) e ripeti il passaggio 3.

**`Error code: 400` con `is not a valid model ID`.** Cosa è successo: PayPerQ non ha alcun modello con quel nome. Causa probabile: un errore di battitura, oppure un ID di modello di un altro provider. Soluzione: usa un ID esattamente come appare nell'[elenco dei modelli](https://ppq.ai/models).

**`KeyError: 'PPQ_API_KEY'`.** Cosa è successo: il programma non è riuscito a trovare la chiave nell'ambiente. Causa probabile: il programma viene eseguito in un nuovo terminale che non ha la variabile. Soluzione: ripeti il passaggio 3 nel terminale in cui esegui il programma.

## Problemi?

Contattaci tramite il chatbot di assistenza clienti in basso a destra sul sito di PayPerQ, nel nostro [canale Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o su [Discord](https://discord.gg/BmMntEShYg).

Questa guida è open source. Se un passaggio non funziona più, apri [la guida su GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-langchain-with-payperq.md) e usa l'icona della matita per proporre una correzione, oppure [apri una issue](https://github.com/PayPerQ/ppq-integration-guides/issues); le modifiche vanno online dopo la revisione di un manutentore di PayPerQ.
