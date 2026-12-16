## Che cos'è DeepSeek Harness?

DeepSeek Harness (`dsh`) è un agent harness open source sviluppato da DeepSeek AI. Si basa su un'architettura "everything-is-a-plugin" (tutto è un plugin) alimentata da Cordis e funziona come app desktop oppure come Web UI che si avvia dalla riga di comando.

In una sessione, l'agente può leggere e modificare i file in un workspace che scegli tu, eseguire comandi, delegare il lavoro e mantenere un piano. Il progetto è in developer preview e il suo README avverte di modifiche che possono rompere la compatibilità.

Questa guida avvia la Web UI con `npx` e aggiunge PayPerQ come provider di modelli personalizzato, in modo che l'agente giri sui modelli PayPerQ.

## Configurazione passo per passo

### 1. Prerequisiti

- Un account PayPerQ e una chiave API. Accedi su [ppq.ai](https://ppq.ai), apri [ppq.ai/api-docs](https://ppq.ai/api-docs) e copia la chiave dal riquadro "Your API Key". Puoi creare altre chiavi su [ppq.ai/api-keys](https://ppq.ai/api-keys).
- Node.js 24.22.3 o successivo, oppure 26.13.1 o successivo. Sono le versioni indicate dal pacchetto `@deepseek-ai/dsh` nel campo `engines` su npm.

Controlla la tua versione di Node.js eseguendo questo comando in un terminale:

```bash
node -v
```

L'output è `v24.22.3` o superiore (oppure `v26.13.1` o superiore).

> **Nota:** l'avviso di sicurezza di DeepSeek Harness dice che può eseguire comandi generati dal modello e consiglia una macchina virtuale usa e getta, un container o un ambiente dedicato, con i privilegi minimi necessari.

### 2. Avviare DeepSeek Harness

Apri un terminale nella cartella del progetto su cui vuoi che lavori l'agente, poi esegui questo comando:

```bash
npx @deepseek-ai/dsh web --no-open
```

1. **Ok to proceed? (y)** npx propone di installare `@deepseek-ai/dsh`. Digita `y` e premi Invio.
   ![npx che chiede di installare @deepseek-ai/dsh](/blog-images/using-deepseek-harness-with-payperq/01-npx-proceed-prompt.png)
2. Il server si avvia e stampa una riga simile a `dsh web: http://127.0.0.1:3080/?token=...`. Lascia aperto questo terminale.
   ![dsh che stampa l'indirizzo della Web UI](/blog-images/using-deepseek-harness-with-payperq/02-server-started.png)

Apri nel browser l'indirizzo stampato.

> **Suggerimento:** senza `--no-open`, il README dice che il comando apre la Web UI nel browser predefinito per un avvio locale.

### 3. Chiudere le finestre di benvenuto

1. **Preview Notice.** Clicca su **Continue**.
   ![Finestra Preview Notice](/blog-images/using-deepseek-harness-with-payperq/04-preview-notice.png)
2. **Get started.** La finestra offre **Add API Key** oppure **Sign in** per un account DeepSeek. Clicca su **Add API Key**, poi su **Configure later** nella finestra successiva. Aggiungerai PayPerQ nel passaggio successivo.
   ![Finestra Get started](/blog-images/using-deepseek-harness-with-payperq/05-get-started-dialog.png)

> **Nota:** se compare un avviso che dice "Unable to create default workspace. Use Choose workspace to select a folder.", ignoralo: il workspace lo scegli nel passaggio 5.

### 4. Aggiungere PayPerQ come provider di modelli

Per questo passaggio usa la Web UI. La chiave che inserisci viene memorizzata da DeepSeek Harness (la sua documentazione dice che le chiavi sono solo in scrittura e conservate in `$DSH_HOME/.credentials.yaml`), quindi non serve una variabile d'ambiente.

1. Clicca su **More** in fondo alla barra laterale sinistra, poi su **Settings**.
   ![Menu More con Settings](/blog-images/using-deepseek-harness-with-payperq/07-settings-menu.png)
2. Apri **Models**, poi clicca su **Add model provider**.
3. Passa la scheda alla tab **Custom model API** e compila i campi:
   - **Provider ID:** `payperq`
   - **Display name:** `PayPerQ`
   - **API protocol:** **OpenAI Chat Completions**
   - **Base URL:** `https://api.ppq.ai/v1`
   - **API key:** `<your PayPerQ API key>` (il campo è mascherato)
   ![Modulo Custom model API compilato](/blog-images/using-deepseek-harness-with-payperq/09-custom-form-filled.png)
4. Sotto **Models**, clicca su **Fetch available models**. Si apre un elenco ricercabile del catalogo PayPerQ con tutti i modelli selezionati.
5. Clicca su **Deselect all**, digita `deepseek-v4-flash` nella casella di ricerca e seleziona `deepseek/deepseek-v4-flash`.
   ![Elenco Choose models con deepseek/deepseek-v4-flash selezionato](/blog-images/using-deepseek-harness-with-payperq/10-choose-models.png)
6. Clicca su **Update list**. Il modulo ora elenca il modello `deepseek/deepseek-v4-flash` ("DeepSeek V4 Flash 0423").
7. Clicca su **Create provider**. La pagina Models elenca **PayPerQ** con l'etichetta **Custom** accanto alla scheda DeepSeek API.
   ![PayPerQ elencato nella pagina Models](/blog-images/using-deepseek-harness-with-payperq/12-provider-created.png)

> **Nota:** `deepseek/deepseek-v4-flash` costa $0.09495 per 1M di token in input e $0.1899 per 1M di token in output al momento della scrittura. Consulta [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) per i prezzi aggiornati.

> **Nota:** il modello è solo un esempio. L'elenco completo dei modelli PayPerQ è su [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). DeepSeek Harness legge quel catalogo tramite **Fetch available models**; nel suo elenco il modello `id` è il nome del modello che selezioni e il `name` del catalogo è l'etichetta mostrata nel selettore dei modelli. Puoi anche aggiungere a mano un ID modello con **Add model**.

### 5. Scegliere un workspace

La casella della sessione resta non disponibile finché non viene selezionato un workspace.

1. Chiudi Settings, poi clicca su **Choose workspace** sopra la casella dei messaggi.
2. In **Select Workspace Directory**, clicca sulla cartella del tuo progetto, poi su **Open**.
   ![Finestra Select Workspace Directory](/blog-images/using-deepseek-harness-with-payperq/13-select-workspace.png)

### 6. Scegliere il modello PayPerQ

Clicca su **Select model** in basso a destra nella casella dei messaggi. L'elenco mostra un gruppo **PayPerQ** con **DeepSeek V4 Flash 0423**. Cliccaci sopra.

![Selettore dei modelli con PayPerQ e DeepSeek V4 Flash 0423](/blog-images/using-deepseek-harness-with-payperq/14-model-picker.png)

Il pulsante ora riporta **DeepSeek V4 Flash 0423**. Selezionare un modello lo rende anche il predefinito per le nuove sessioni.

### 7. Inviare un prompt di prova

Crea un file chiamato `hello.txt` nella cartella del tuo workspace con una riga di testo. Poi digita questo prompt nella casella dei messaggi e premi Invio:

```text
Read hello.txt and tell me what it says.
```

L'agente legge il file e la risposta cita il suo testo, con "Completed" sopra.

![L'agente legge hello.txt e risponde](/blog-images/using-deepseek-harness-with-payperq/15-test-answer.png)

La configurazione è completa. Controlla quanto è costata ogni richiesta nella [pagina dell'attività del tuo account PayPerQ](https://ppq.ai/account-activity). Per usare un altro modello, aggiungilo in **Settings → Models** modificando il provider PayPerQ e sceglilo nel selettore dei modelli.

### Risoluzione dei problemi

**`Cannot find module '.../node_modules/openai/index.mjs'` con `PI_AI_ERROR` dopo l'invio di un prompt.** Cosa è successo: il turno è fallito prima che qualsiasi richiesta uscisse da DeepSeek Harness. Causa probabile: un'installazione interrotta di `npx` ha lasciato un pacchetto incompleto nella cache di npm. Soluzione: ferma il server con Ctrl+C, elimina la cartella `_npx` nella directory della cache di npm, esegui di nuovo `npx @deepseek-ai/dsh web --no-open` e apri il nuovo indirizzo.

**Fetch available models restituisce 401.** Cosa è successo: l'endpoint ha rifiutato la chiave. Causa probabile: la chiave è stata digitata male o revocata. Soluzione: incolla di nuovo la chiave da [ppq.ai/api-docs](https://ppq.ai/api-docs). La documentazione di DeepSeek Harness dice che il rilevamento invia `GET {baseURL}/models` con una chiave bearer; se l'elenco resta vuoto, aggiungi a mano l'ID del modello con **Add model**.

**`UNKNOWN_MODEL`.** Cosa è successo: il modello selezionato non è configurato. Soluzione: seleziona un modello configurato nel selettore, oppure aggiungi il modello mancante al provider PayPerQ (documentazione di DeepSeek Harness).

**La casella dei messaggi mostra "Select model" e non accetta input.** Cosa è successo: non è impostato alcun modello predefinito, oppure il suo provider è stato eliminato (documentazione di DeepSeek Harness). Soluzione: scegli un modello nel selettore dei modelli.

## Problemi?

Contattaci tramite il chatbot di assistenza clienti in basso a destra sul sito PayPerQ, nel nostro [canale Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o su [Discord](https://discord.gg/BmMntEShYg).

Questa guida è open source. Se un passaggio non funziona più, apri [la guida su GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-deepseek-harness-with-payperq.md) e usa l'icona della matita per proporre una correzione, oppure [apri una issue](https://github.com/PayPerQ/ppq-integration-guides/issues); le modifiche vanno online dopo la revisione di un maintainer di PayPerQ.
