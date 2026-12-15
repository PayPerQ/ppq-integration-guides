## Che cos'è Pi?

Pi è un agente di programmazione da terminale di Earendil Inc. (https://pi.dev). Lo avvii in una cartella di progetto, scrivi un'attività e lui legge file, cerca, esegue comandi e modifica file, mostrando ogni azione.

Pi si collega ai modelli tramite i provider. Oltre ai provider integrati, può usare qualsiasi endpoint che parli un'API già supportata, ad esempio una compatibile con OpenAI, ed è così che questa guida lo collega a PayPerQ.

## Configurazione passo dopo passo

### 1. Prerequisiti

- Un account PayPerQ e una chiave API: copia la chiave da [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Node.js 22.19 o successivo. La documentazione di Pi lo indica come requisito, e l'installer del passaggio successivo può installarlo se manca.
- macOS, Linux o Windows: la documentazione di Pi fornisce un installer per ciascuno.

### 2. Installare Pi

Esegui l'installer in un terminale:

```bash
curl -fsSL https://pi.dev/install.sh | sh
```

L'installer pone alcune domande:

1. **Install Node.js?** Se Node.js 22.19 o successivo manca, l'installer offre di installarlo. Premi Invio per accettare.
2. **Install Pi?** Mostra `Pi will install to ~/.pi/agent/bin/pi` (con la tua cartella home scritta per esteso). Premi Invio per accettare il valore predefinito `y`.
3. **Add Pi to your PATH?** L'installer propone di aggiungere `~/.pi/agent/bin` al profilo della tua shell. Premi Invio per accettare.
   ![L'installer chiede di aggiungere Pi al PATH](/blog-images/using-pi-with-payperq/05-installer-path-prompt.png)
4. **Start pi now?** Digita **n** e premi Invio; prima configurerai PayPerQ.

> **Profilo della shell:** su macOS la shell predefinita è zsh e il profilo è `~/.zshrc`; sulla maggior parte delle distribuzioni Linux è bash e il profilo è `~/.bashrc`; su Windows, PowerShell carica il file indicato da `$PROFILE`. Apri un nuovo terminale dopo averlo modificato.

> **Windows:** la documentazione di Pi fornisce questo installer per Windows: `powershell -c "irm https://pi.dev/install.ps1 | iex"`.

Apri un nuovo terminale, poi esegui il controllo della versione:

```bash
pi --version
```

Mostra un numero di versione, ad esempio `1.10.0`.

> **Alternativa:** con Node.js 22.19 o successivo puoi installare invece da npm: `npm install -g --ignore-scripts @earendil-works/pi-coding-agent`.

### 3. Aggiungere PayPerQ come provider

Crea il file `~/.pi/agent/models.json` (crea la cartella `~/.pi/agent` se non esiste) con questo contenuto:

```json
{
  "providers": {
    "ppq": {
      "name": "PayPerQ",
      "baseUrl": "https://api.ppq.ai/v1",
      "api": "openai-completions",
      "models": [
        { "id": "upstage/solar-mini-4-5", "name": "Solar Mini 4.5" },
        { "id": "openai/gpt-oss-20b", "name": "GPT-OSS 20B" }
      ]
    }
  }
}
```

> **Windows:** `~` è la tua cartella utente, quindi questo file è `%USERPROFILE%\.pi\agent\models.json`.

> **Nota:** al momento della scrittura `upstage/solar-mini-4-5` costa $0.01055 per 1M di token in input e $0.0422 per 1M di token in output. Consulta [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) per i prezzi aggiornati.

> **Nota:** i due modelli sono solo esempi. Il formato `models.json` di Pi è diverso dal catalogo di PayPerQ su [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models): copia il `id` di un modello dal catalogo in `id` e scegli il `name` che preferisci. Scegli modelli i cui `supported_parameters` includano `tools`, perché l'agente di Pi usa le chiamate a strumenti (tool call).

`ppq` è l'ID del provider che userai nel passaggio successivo. `api` indica a Pi di inviare richieste di chat completion in stile OpenAI a `baseUrl`.

### 4. Salvare la chiave API di PayPerQ

Esegui il comando che salva la chiave per il provider `ppq`:

```bash
pi auth login ppq --api-key
```

1. **Enter API key:** incolla `<your PayPerQ API key>` e premi Invio. Mentre scrivi o incolli non viene mostrato nulla.
   ![Pi chiede la chiave API, input nascosto](/blog-images/using-pi-with-payperq/09-auth-login-key-entered.png)

Pi conferma con `Saved API key for PayPerQ. Credentials saved to ~/.pi/agent/auth.json`, con la tua cartella home scritta per esteso.

![Pi conferma che la chiave è stata salvata](/blog-images/using-pi-with-payperq/10-auth-login-saved.png)

> **Nota:** la documentazione di Pi spiega che, quando sono configurate più fonti di credenziali, Pi usa per prima un `--api-key` di runtime, poi una credenziale `auth.json` memorizzata, un `apiKey` da `models.json` e infine le variabili d'ambiente del provider. Una chiave salvata qui viene quindi usata prima di un `apiKey` in `models.json` o di una variabile d'ambiente.

### 5. Verificare che Pi veda i modelli

Elenca i modelli, filtrando per il provider `ppq`:

```bash
pi --list-models ppq
```

Entrambi i modelli compaiono in una tabella con `ppq` nella colonna `provider`: `upstage/solar-mini-4-5` e `openai/gpt-oss-20b`.

![pi --list-models che mostra i due modelli PayPerQ](/blog-images/using-pi-with-payperq/17-list-models-final.png)

### 6. Avviare Pi e scegliere un modello

Crea una cartella di progetto o spostati in una esistente:

```bash
cd /path/to/your/project
```

Poi avvia Pi:

```bash
pi
```

Pi apre la sua interfaccia da terminale con un editor di input e un piè di pagina che mostra la cartella e il modello attivo. Al primo avvio Pi potrebbe scaricare gli strumenti ausiliari `fd` e `ripgrep`.

Poi digita `/model` e premi Invio. Il selettore elenca entrambi i modelli PayPerQ con `[ppq]` dopo il nome.

1. **Select a model:** digita `solar` per filtrare l'elenco, poi premi Invio su `upstage/solar-mini-4-5 [ppq]`. Il lato destro del piè di pagina ora mostra `upstage/solar-mini-4-5`.
   ![Selettore dei modelli filtrato su Solar Mini](/blog-images/using-pi-with-payperq/15-model-picker-solar.png)

> **Suggerimento:** premi `Ctrl+S` su un modello nel selettore per salvarlo come predefinito per le nuove sessioni.

### 7. Inviare un prompt di prova

Nell'editor di input di Pi, con un file `note.txt` nella cartella del progetto, digita questo prompt e premi Invio:

```text
Read note.txt and tell me the secret word.
```

Pi mostra un'azione `read note.txt` e poi risponde con il contenuto del file. Se il file non esiste, usa un qualsiasi file della cartella.

![Pi legge un file e risponde usando un modello PayPerQ](/blog-images/using-pi-with-payperq/16-solar-read-file.png)

La configurazione è completa: Pi risponde usando un modello PayPerQ. Controlla la tua spesa su [ppq.ai/account-activity](https://ppq.ai/account-activity). Per usare un altro modello, aggiungi il suo `id` del catalogo a `models.json` e selezionalo con `/model`.

### Risoluzione dei problemi

**L'installer si ferma su `installing xz-utils` e resta in attesa.** Che cosa è successo: l'installazione di Node.js richiede il pacchetto `xz-utils` e l'installer esegue `sudo apt-get`, che può restare in attesa di una password. Causa probabile: `xz-utils` manca e `sudo` chiede una password oppure non è disponibile per il tuo utente. Soluzione: premi `Ctrl+C`, installa `xz-utils` con un account che abbia diritti di amministratore (oppure installa tu stesso Node.js 22.19 o successivo), poi esegui di nuovo l'installer.

**`pi: command not found` dopo l'installer.** Che cosa è successo: il terminale non ha ancora `~/.pi/agent/bin` nel PATH. Causa probabile: il terminale è stato aperto prima che l'installer modificasse il profilo della shell. Soluzione: apri un nuovo terminale.

**I modelli PayPerQ non compaiono in `/model` o `pi --list-models ppq`.** Che cosa è successo: Pi elenca i modelli il cui provider ha credenziali utilizzabili. La documentazione di Pi dice che un modello personalizzato "remains unavailable in `/model` until Pi can resolve credentials". Causa probabile: il passaggio della chiave è stato saltato, oppure `models.json` contiene un errore JSON. Soluzione: esegui di nuovo `pi auth login ppq --api-key` e controlla il file rispetto al passaggio 3.

**Una richiesta fallisce con `401 Invalid API key`.** Che cosa è successo: PayPerQ ha rifiutato la chiave. Causa probabile: la chiave è stata incollata in modo incompleto, oppure un'altra fonte di credenziali contiene una chiave più vecchia. Soluzione: esegui di nuovo `pi auth login ppq --api-key` con la chiave di [ppq.ai/api-docs](https://ppq.ai/api-docs) e verifica se c'è un `apiKey` in `models.json` o una variabile d'ambiente del provider.

## Problemi?

Contattaci tramite il chatbot di assistenza clienti in basso a destra sul sito PayPerQ, nel nostro [canale Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o su [Discord](https://discord.gg/BmMntEShYg).

Questa guida è open source. Se un passaggio non funziona più, apri [la guida su GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-pi-with-payperq.md) e usa l'icona della matita per proporre una correzione, oppure [apri una issue](https://github.com/PayPerQ/ppq-integration-guides/issues); le modifiche vanno online dopo la revisione di un maintainer di PayPerQ.
