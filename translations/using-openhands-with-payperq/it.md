## Che cos'è OpenHands?

OpenHands è una piattaforma aperta per eseguire agenti di programmazione basati sull'IA in attività di ingegneria reali. Secondo la sua [documentazione](https://docs.openhands.dev/overview/introduction.md), puoi eseguire gli agenti all'interno di conversazioni, automatizzarli con pianificazioni ed eventi, estenderli con skill, plugin e server MCP e usare qualsiasi LLM.

Agent Canvas è lo spazio di lavoro OpenHands gratuito e open source che esegui sulla tua macchina. Lo apri nel browser, scegli una cartella come spazio di lavoro e chatti con l'agente OpenHands, che può leggere e modificare i file in quella cartella. Questa guida installa Agent Canvas con npm e collega il suo agente a PayPerQ.

## Configurazione passo dopo passo

### 1. Verifica i prerequisiti

Ti servono:

- Un account PayPerQ e una chiave API. Copia la chiave da [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Node.js 24 o successivo e [`uv`](https://docs.astral.sh/uv/getting-started/installation/). La documentazione di OpenHands indica che il runtime locale del server dell'agente usa `uv`.
- macOS, Linux oppure Windows con PowerShell o WSL2, cioè le configurazioni che la documentazione di OpenHands indica per l'installazione con npm.

Esegui un comando per controllare Node.js:

```bash
node --version
```

La versione stampata inizia con `v24` o superiore.

Esegui un comando per controllare `uv`:

```bash
uv --version
```

Stampa una versione come `uv 0.13.15`.

### 2. Installa Agent Canvas

Esegui un comando per installare il pacchetto a livello globale:

```bash
npm install -g @openhands/agent-canvas
```

npm termina con una riga simile a `added 468 packages`.

> **Nota:** npm può stampare avvisi `install-scripts` dopo il numero di pacchetti. Il pacchetto è installato.

### 3. Avvia Agent Canvas

Esegui un comando per avviare l'intero stack locale:

```bash
agent-canvas
```

Il terminale stampa un riquadro intitolato `Agent Canvas + Automation Stack` con `Main UI: http://localhost:8000/`. Al primo avvio vengono scaricate alcune dipendenze, quindi può volerci un minuto.

![Banner di avvio di Agent Canvas con l'indirizzo della Main UI](/blog-images/using-openhands-with-payperq/02-agent-canvas-start.png)

Tieni aperto questo terminale mentre usi Agent Canvas. Apri `http://localhost:8000` nel browser.

### 4. Crea una cartella per il test

Crea nella tua cartella home una cartella chiamata `project` e, al suo interno, un file di testo chiamato `hello.txt` con questa unica riga:

```text
The PayPerQ test file says: pineapple-42
```

Selezionerai questa cartella come spazio di lavoro al passaggio 6 e il prompt di prova del passaggio 8 chiederà all'agente di leggere il file.

### 5. Aggiungi PayPerQ nella configurazione iniziale

La prima volta che apri Agent Canvas compare una procedura guidata di configurazione. Rispondi alle richieste in ordine:

1. **Help improve OpenHands.** La schermata chiede se inviare dati di utilizzo anonimi e ha la casella selezionata. Lasciala selezionata o deselezionala, poi fai clic su **Confirm preferences**.
2. **Choose your agent.** **OpenHands** è selezionato. Fai clic su **Next**.
3. **Set up your LLM.** Il modulo si apre sulla scheda **Basic**. Fai clic sulla scheda **Advanced**.
   ![Schermata Set up your LLM con la scheda Advanced selezionata](/blog-images/using-openhands-with-payperq/05-set-up-llm-advanced-empty.png)
4. **Authentication.** Lascia **API key**.
5. **Custom Model.** Sostituisci il testo con `openai/moonshotai/kimi-k3.1-pro`.
6. **Base URL.** Digita `https://api.ppq.ai/v1`.
7. **API Key.** Incolla `<your PayPerQ API key>`. Il campo mostra dei puntini, non la chiave.
   ![Scheda Advanced compilata con il modello PayPerQ, l'URL di base e una chiave API mascherata](/blog-images/using-openhands-with-payperq/06-set-up-llm-advanced-filled.png)
8. Fai clic su **Next**.
9. **Say hello.** L'ultima schermata propone un primo messaggio e dei modelli di flusso di lavoro. Fai clic su **Close**. Invierai il primo messaggio al passaggio 8.

Compare la schermata iniziale con il testo "What do you want to work on?".

![Schermata iniziale di Agent Canvas](/blog-images/using-openhands-with-payperq/08-home-screen.png)

> **Nota:** L'ID del modello ha due parti. `openai/` indica ad Agent Canvas di comunicare con un endpoint compatibile con OpenAI. `moonshotai/kimi-k3.1-pro` è il `id` del modello nel catalogo PayPerQ su [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Nota:** Nel JSON del catalogo, il campo `id` è la parte dopo `openai/`; controlla i campi `pricing` e `supported_parameters`. `kimi-k3.1-pro` è un esempio; qualsiasi modello del catalogo che elenchi `tools` in `supported_parameters` può essere usato allo stesso modo.

> **Nota:** Al momento della scrittura, `moonshotai/kimi-k3.1-pro` costa $2.11 per 1M di token in input e $10.55 per 1M di token in output. Consulta [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) per i prezzi aggiornati.

### 6. Seleziona lo spazio di lavoro

L'agente lavora nella cartella che apri come suo spazio di lavoro. Scegli una voce di menu e rispondi alle finestre di dialogo in ordine:

1. Sotto la casella dei messaggi nella schermata iniziale, fai clic su **Open Workspace**.
2. Nella finestra di dialogo **Open Workspace**, apri l'elenco **Select a workspace** e scegli **+ Add Workspace**.
3. Nella finestra di dialogo **Add workspaces**, fai doppio clic sulla cartella `project` del passaggio 4 per aprirla.
   ![Finestra di dialogo Add workspaces con l'elenco delle cartelle nella cartella home](/blog-images/using-openhands-with-payperq/09-add-workspace-dialog.png)
4. Fai clic su **Add this directory**.
5. Tornando in **Open Workspace**, l'elenco ora mostra `project`. Selezionalo e fai clic su **Confirm**.

Sotto la casella dei messaggi compare un chip `project`.

![Schermata iniziale con lo spazio di lavoro del progetto selezionato](/blog-images/using-openhands-with-payperq/10-workspace-selected.png)

### 7. Controlla il modello attivo

Fai clic sul nome del modello all'interno della casella dei messaggi (`kimi-k3.1-pro`). Si apre un menu con **LLM PROFILE** sulla destra. Deve elencare `kimi-k3.1-pro` con `openai/moonshotai/kimi-k3.1-pro` sotto e un segno di spunta.

![Menu dei modelli con il profilo solar-mini-4-5 e openai/upstage/solar-mini-4-5](/blog-images/using-openhands-with-payperq/11-llm-profile-check.png)

Premi Esc per chiudere il menu.

### 8. Invia un prompt di prova

Fai clic sulla casella dei messaggi, digita questo prompt e premi il pulsante a freccia per inviarlo:

```text
Read the file hello.txt and tell me exactly what it says.
```

Si apre una conversazione. L'agente mostra un'azione `Read hello.txt` e risponde con la riga `The PayPerQ test file says: pineapple-42`.

![Conversazione in cui l'agente ha letto hello.txt e ha risposto con il suo contenuto](/blog-images/using-openhands-with-payperq/13-test-answer.png)

La configurazione è completa: OpenHands risponde tramite PayPerQ. Controlla quanto costano le richieste su [ppq.ai/account-activity](https://ppq.ai/account-activity).

> **Suggerimento:** Per usare un altro modello PayPerQ, apri **Agents**, fai clic su **Edit** sul profilo `default`, fai clic sulla matita accanto al profilo LLM e modifica **Custom Model** nella scheda **Advanced**. La documentazione di OpenHands consiglia di usare "il modello più potente che puoi permetterti per attività di lunga durata o ad alto rischio".

### Risoluzione dei problemi

**`agent-canvas: command not found` dopo l'installazione.** Cosa è successo: la shell non trova il comando installato da npm. Causa probabile: il terminale è stato aperto prima dell'installazione, oppure la directory globale `bin` di npm non è nel tuo `PATH`. Soluzione: apri un nuovo terminale ed esegui di nuovo `agent-canvas`.

**L'avvio fallisce e cita `uv` o `uvx`.** Cosa è successo: Agent Canvas usa `uv` per eseguire il suo server dell'agente locale. Causa probabile: `uv` non è installato. Soluzione: installalo dalla [guida all'installazione di uv](https://docs.astral.sh/uv/getting-started/installation/), apri un nuovo terminale, controlla `uv --version` ed esegui di nuovo `agent-canvas`.

**L'avvio segnala che la porta 8000 è già in uso.** Cosa è successo: un altro programma usa la porta. Soluzione: esegui `agent-canvas --port 3000` e apri `http://localhost:3000`.

**Una conversazione fallisce prima che l'agente risponda, con un errore di autenticazione o del modello.** Cosa è successo: il profilo LLM ha inviato una richiesta che PayPerQ o Agent Canvas ha rifiutato. Causa probabile: la chiave API manca o è digitata male, l'ID del modello non inizia con `openai/`, oppure l'URL di base è sbagliato. Soluzione: apri **Agents**, fai clic su **Edit** sul profilo `default`, fai clic sulla matita accanto al profilo LLM e controlla **Custom Model** (`openai/moonshotai/kimi-k3.1-pro`), **Base URL** (`https://api.ppq.ai/v1`) e la chiave di [ppq.ai/api-docs](https://ppq.ai/api-docs). Avvia una nuova conversazione dopo aver salvato.

**`LLM Provider NOT provided`.** Cosa è successo: il nome del modello non contiene informazioni sul provider. Causa probabile: a **Custom Model** manca il prefisso `openai/`. Soluzione: impostalo su `openai/` seguito dall'ID del modello PayPerQ, ad esempio `openai/moonshotai/kimi-k3.1-pro`.

## Problemi?

Contattaci tramite il chatbot di assistenza clienti in basso a destra sul sito PayPerQ, nel nostro [canale Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o su [Discord](https://discord.gg/BmMntEShYg).

Questa guida è open source. Se un passaggio non funziona più, apri [la guida su GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-openhands-with-payperq.md) e usa l'icona della matita per proporre una correzione, oppure [apri una issue](https://github.com/PayPerQ/ppq-integration-guides/issues); le modifiche vanno online dopo la revisione di un maintainer di PayPerQ.
