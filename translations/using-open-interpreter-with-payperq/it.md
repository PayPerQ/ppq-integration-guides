## Che cos'è Open Interpreter?

Open Interpreter è un agente di programmazione da terminale open source. Può ispezionare il tuo repository, modificare file, eseguire comandi, rivedere i diff e riprendere il lavoro in un secondo momento.

Funziona con molti provider di modelli. Scegli il provider e il modello nel suo file di configurazione o con il comando `/model`, e chiede conferma prima delle azioni che richiedono più accessi di quelli concessi allo spazio di lavoro. Questa guida aggiunge PayPerQ come provider personalizzato compatibile con OpenAI, così paghi per ogni richiesta invece che con un piano.

## Configurazione passo dopo passo

### 1. Prerequisiti

- Un account PayPerQ e una chiave API. Copia la chiave da [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux o Windows. La documentazione elenca macOS, una distribuzione Linux a 64 bit recente e Windows con PowerShell (è supportato anche WSL).

### 2. Installa Open Interpreter

Esegui il programma di installazione in un terminale:

```bash
curl -fsSL https://www.openinterpreter.com/install | sh
```

Il programma di installazione scarica la release per la tua piattaforma e aggiunge `~/.local/bin` al tuo PATH tramite il profilo della shell.

> **Profilo della shell:** su macOS la shell predefinita è zsh e il profilo è `~/.zshrc`; sulla maggior parte delle distribuzioni Linux è bash e il profilo è `~/.bashrc`; su Windows, PowerShell carica il file indicato da `$PROFILE`. Dopo aver modificato il profilo, apri un nuovo terminale.

> **Windows:** la documentazione ufficiale prevede l'installazione da PowerShell con `irm https://www.openinterpreter.com/install.ps1 | iex`.

Apri un nuovo terminale, quindi esegui un comando per verificare l'installazione:

```bash
interpreter --version
```

Dovresti vedere `interpreter 0.0.71` (o una versione più recente).

![Versione stampata da interpreter --version](/blog-images/using-open-interpreter-with-payperq/01-install-version.png)

### 3. Aggiungi PayPerQ come provider

Open Interpreter legge le sue impostazioni da `~/.openinterpreter/config.toml`. Modifica questo file (crealo se non esiste) e aggiungi le righe seguenti proprio in cima, sopra qualsiasi intestazione `[section]` già presente nel file:

```toml
model_provider = "ppq"
model = "moonshotai/kimi-k3.1-pro"

[model_providers.ppq]
name = "PayPerQ"
base_url = "https://api.ppq.ai"
env_key = "PPQ_API_KEY"
wire_api = "chat"
```

> **Windows:** `~` è la tua cartella utente, quindi questo file è `%USERPROFILE%\.openinterpreter\config.toml`.

> **Nota:** `moonshotai/kimi-k3.1-pro` è un esempio. Il valore `model` è il campo `id` di una voce nel catalogo completo su [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). Il formato del catalogo è diverso da quello di Open Interpreter: copia solo il suo `id` in `model`. Al momento della stesura questo modello costa $0.03165 per 1M di token in ingresso e $0.13715 per 1M di token in uscita; consulta il catalogo per i prezzi aggiornati.

`env_key` indica la variabile d'ambiente da cui Open Interpreter legge la chiave, e `wire_api = "chat"` è l'impostazione indicata nella documentazione per i provider compatibili con OpenAI che usano le chat completions.

### 4. Imposta la tua chiave API PayPerQ

Esegui un comando che salvi la tua chiave nella variabile `PPQ_API_KEY` indicata da `env_key`. Eseguilo nella stessa finestra del terminale da cui avvierai Open Interpreter nel passaggio successivo:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

La variabile è ora impostata in questa finestra del terminale, e Open Interpreter la legge tramite `env_key` quando lo avvii nel passaggio successivo.

> **Windows:** in PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` imposta la variabile solo per la finestra corrente. Per mantenerla nelle nuove finestre, esegui `setx PPQ_API_KEY "<your PayPerQ API key>"` e apri un nuovo terminale.

### 5. Avvia Open Interpreter in una cartella di progetto

Esegui un comando per spostarti in una cartella con un file che puoi leggere in sicurezza, poi avvia l'agente:

```bash
cd /path/to/your/project
```

```bash
interpreter
```

Rispondi alle richieste in ordine:

1. **Trust this folder?** Scegli **1. Trust and continue** e premi Invio.

Dovresti arrivare alla schermata principale, la cui intestazione riporta `model:     ppq moonshotai/kimi-k3.1-pro`.

![Schermata principale di Open Interpreter con il provider ppq e il modello](/blog-images/using-open-interpreter-with-payperq/06-main-screen.png)

> **Nota:** sotto il prompt può comparire una riga a piè di pagina come `2 warnings · f2 to view`; premi F2 per leggere gli avvisi.

### 6. Verifica il provider e il modello

Digita questo nel prompt e premi Invio:

```text
/status
```

La casella di stato deve mostrare `Model: moonshotai/kimi-k3.1-pro` e `Model provider: ppq`.

![L'output di /status con modello e provider](/blog-images/using-open-interpreter-with-payperq/09-status.png)

### 7. Invia un prompt di prova

Digita una richiesta che faccia leggere all'agente un file nella cartella. Questo esempio presuppone un file `hello.txt` nella cartella del progetto:

```text
Read hello.txt and tell me the secret word
```

Se Open Interpreter chiede `Would you like to run the following command?` per leggere il file, scegli **1. Yes, proceed (y)**.

L'agente legge il file e risponde con il modello PayPerQ, ad esempio `The secret word is pineapple.` quando `hello.txt` contiene quella frase.

![Open Interpreter che legge hello.txt e risponde](/blog-images/using-open-interpreter-with-payperq/12-answer.png)

La configurazione è completa. Esegui di nuovo `/status` per vedere l'utilizzo di token della sessione e apri [ppq.ai/account-activity](https://ppq.ai/account-activity) per vedere il costo di ogni richiesta. Cambia `model` in `~/.openinterpreter/config.toml` per usare un altro modello del catalogo.

### Risoluzione dei problemi

**`interpreter: command not found` dopo l'installazione.** Cosa è successo: il terminale non ha ancora `~/.local/bin` nel PATH. Causa probabile: il terminale è stato aperto prima che il programma di installazione modificasse il profilo della shell. Soluzione: apri un nuovo terminale ed esegui di nuovo `interpreter --version`.

**Compare una schermata di accesso ("Sign in with ChatGPT" / "Provide your own API key") al posto della schermata principale.** Cosa è successo: il provider PayPerQ non è stato rilevato. Soluzione: apri `~/.openinterpreter/config.toml` e verifica che contenga il blocco provider del passaggio 3. In TOML una chiave scritta sotto un'intestazione `[section]` appartiene a quella sezione, quindi le righe `model_provider` e `model` devono trovarsi in cima al file, sopra ogni `[section]`. Poi avvia di nuovo `interpreter`.

## Problemi?

Contattaci tramite il chatbot di assistenza clienti in basso a destra sul sito PayPerQ, nel nostro [canale Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o su [Discord](https://discord.gg/BmMntEShYg).

Questa guida è open source. Se un passaggio non funziona più, apri [la guida su GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-open-interpreter-with-payperq.md) e usa l'icona della matita per proporre una correzione, oppure [apri una issue](https://github.com/PayPerQ/ppq-integration-guides/issues); le modifiche vengono pubblicate dopo la revisione di un maintainer di PayPerQ.
