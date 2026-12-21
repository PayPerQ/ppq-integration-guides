## Che cos'è T3 Code?

[T3 Code](https://t3.codes) è un piano di controllo open source per agenti di programmazione, realizzato da T3 Tools, Inc. Esegue gli agenti installati sul tuo computer (Claude Code, Codex, OpenCode, Pi e altri) e offre loro un'unica interfaccia: un'app desktop, un'app web e app mobile. Il codice sorgente è su [GitHub](https://github.com/pingdotgg/t3code) con licenza MIT.

T3 Code non è un agente a sé stante: pilota gli agenti che hai installato. Questa guida aggiunge a T3 Code una seconda istanza del provider Claude Code, la collega all'endpoint di PayPerQ compatibile con Anthropic e salva la tua chiave API PayPerQ nelle variabili d'ambiente dell'istanza, così i thread di quell'istanza vengono fatturati a consumo da PayPerQ.

## Configurazione passo dopo passo

### 1. Prerequisiti

- Un account PayPerQ e una chiave API. Apri [ppq.ai/api-docs](https://ppq.ai/api-docs) e copia la chiave dal riquadro "Your API Key".
- macOS, Windows o Linux: la documentazione di T3 Code li elenca tutti e tre.

### 2. Installare T3 Code

**Esegui questo comando** in un terminale:

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

L'output termina con `Installed T3 Code <version>`, e il comando `t3` viene collocato in `~/.local/bin`.

> **Windows:** la documentazione di T3 Code indica questo comando per PowerShell: `irm https://t3.codes/install.ps1 | iex`.

> **Alternativa:** T3 Code è disponibile anche come app desktop: scaricala da [t3.codes/download](https://t3.codes/download), oppure esegui `brew install --cask t3-code` su macOS o `winget install T3Tools.T3Code` su Windows. Le impostazioni del provider nei passaggi successivi sono le stesse nell'app desktop.

Se in seguito il terminale segnala che `t3` non è stato trovato, aggiungi `~/.local/bin` al tuo PATH nel profilo della shell, poi apri un nuovo terminale.

> **Profilo della shell:** su macOS la shell predefinita è zsh e il profilo è `~/.zshrc`; sulla maggior parte delle distribuzioni Linux è bash e il profilo è `~/.bashrc`; su Windows, PowerShell carica il file indicato da `$PROFILE`. Apri un nuovo terminale dopo averlo modificato.

### 3. Avviare T3 Code e aprire l'app web

**Esegui questo comando** per avviare il server:

```bash
t3 serve
```

Il terminale stampa `T3 Code server is ready.` seguito da un `Pairing URL`. **Apri quel Pairing URL** nel browser. La pagina che si apre è la pagina di benvenuto, intitolata "Set up your agents". Lascia il terminale in esecuzione.

> **Suggerimento:** eseguendo `t3` senza `serve` il server si avvia e l'app web si apre automaticamente nel browser.

### 4. Installare Claude Code dalla pagina di benvenuto

T3 Code ha bisogno di un agente installato. Segui questi passaggi nella pagina di benvenuto:

1. **Configura Claude.** Clicca su **Set up** accanto a **Claude**. T3 Code installa Claude Code e mostra `Installed` con la sua versione. Se Claude Code è già installato, questo passaggio di installazione viene saltato.
2. **Accedi a Claude.** Il passaggio successivo ti chiede di accedere su claude.com. Clicca su **Cancel**: la chiave PayPerQ che aggiungerai nei passaggi successivi sostituisce questo accesso.
   ![Pagina di benvenuto con Claude installato e il passaggio di accesso visibile](/blog-images/using-t3-code-with-payperq/05-claude-installed.png)
3. **Entra nell'app.** Clicca su **Start without an agent**. L'app si apre su "What should we work on?".

> **Nota:** la pagina di benvenuto può installare anche gli strumenti da riga di comando di Codex e Antigravity. Non ti servono per questa guida.

### 5. Aggiungere PayPerQ come provider

Apri **Settings** con l'icona a forma di ingranaggio in fondo alla barra laterale, poi scegli **Providers**. Accanto al titolo **Providers**, o sotto l'elenco dei provider, clicca su **Add provider**. Si apre una finestra di dialogo in tre passaggi:

1. **Provider.** Seleziona **Claude** e clicca su **Next**.
   ![Finestra Add provider con Claude selezionato](/blog-images/using-t3-code-with-payperq/10-add-provider-claude-selected.png)
2. **Identity.** In **Label** scrivi `PayPerQ`. Lascia **Instance ID** così com'è compilato (`claudeAgent_payperq`) e clicca su **Next**.
   ![Passaggio Identity con l'etichetta PayPerQ](/blog-images/using-t3-code-with-payperq/12-identity-label.png)
3. **Config.** In **CLAUDE_CONFIG_DIR path** scrivi `~/.claude_payperq`. Lascia vuoti gli altri campi e clicca su **Add instance**.
   ![Passaggio Config con il percorso CLAUDE_CONFIG_DIR compilato](/blog-images/using-t3-code-with-payperq/14-config-dir-filled.png)

Appare il messaggio `Provider instance added` e **PayPerQ** compare nell'elenco dei provider, con lo stato `Not authenticated` finché non aggiungi la chiave nel passaggio successivo.

> **Nota:** una directory di configurazione separata mantiene l'accesso e le impostazioni di questa istanza distinti da quelli di qualsiasi altra istanza di Claude Code, come raccomanda la documentazione di T3 Code per account ed endpoint separati.

### 6. Inserire l'endpoint PayPerQ e la chiave API

Seleziona **PayPerQ** nell'elenco dei provider, scorri fino a **Environment** → **Variables** e inserisci due variabili. Ogni clic su **Add variable** aggiunge una riga con un campo per il nome e uno per il valore.

1. **Prima variabile.** Clicca su **Add variable**. Imposta il nome su `ANTHROPIC_BASE_URL` e il valore su:

   ```text
   https://api.ppq.ai
   ```

2. **Seconda variabile.** Clicca di nuovo su **Add variable**. Imposta il nome su `ANTHROPIC_AUTH_TOKEN` e incolla `<your PayPerQ API key>` come valore. Il valore è mascherato mentre lo digiti.
3. **Salva il valore.** Clicca fuori dal campo del valore (oppure premi Tab) in modo che venga memorizzato.
   ![Variabili d'ambiente con la chiave API mascherata](/blog-images/using-t3-code-with-payperq/17-env-vars-filled.png)

Ora entrambe le righe mostrano `Stored secret, enter a new value to replace` e la scheda **PayPerQ** passa a `Authenticated · Custom API endpoint`.

![Entrambe le variabili memorizzate e PayPerQ mostrato come autenticato](/blog-images/using-t3-code-with-payperq/21-env-vars-saved.png)

> **Nota:** T3 Code contrassegna per impostazione predefinita le nuove variabili come sensibili e ne memorizza i valori separatamente dalle sue impostazioni. Lascia questa impostazione predefinita per entrambe le variabili.

### 7. Verificare il provider e scegliere un modello

Chiudi **Settings**. Nella home page clicca su **Start without a project** per aprire un nuovo thread. Clicca sul pulsante del modello nella casella dei messaggi (un nuovo thread parte su `Opus 5.5`).

Il selettore elenca i modelli Claude dell'istanza PayPerQ, ciascuno con l'etichetta `PayPerQ`, per esempio `Claude Sonnet 5.5`. **Seleziona `Claude Sonnet 5.5`**; ora il pulsante del modello riporta `Sonnet 5.5`.

![Selettore dei modelli con l'elenco dei modelli dell'istanza PayPerQ](/blog-images/using-t3-code-with-payperq/24-model-picker.png)

> **Nota:** al momento della stesura `Claude Sonnet 5.5` costa $2.11 per 1M di token in ingresso e $10.55 per 1M di token in uscita. Consulta [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) per i prezzi aggiornati.

> **Nota:** l'elenco dei modelli nel selettore è l'elenco di nomi di modelli Claude di T3 Code, mostrato qui come esempio. Il catalogo PayPerQ su [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) ha un formato diverso: il `id` di ogni voce (per esempio `anthropic/claude-sonnet-5.5`) è il nome del modello, e `pricing` contiene i prezzi. Per usare un modello del catalogo che il selettore non elenca, apri **Settings** → **Providers** → **PayPerQ**, clicca su **Add custom model** sotto **Models**, digita il `id` del catalogo e clicca su **Add**; comparirà poi nel selettore con l'etichetta `PayPerQ`.

### 8. Inviare un prompt di prova

**Digita questo prompt** nella casella dei messaggi e premi Invio:

```text
Reply with the word OK
```

La risposta `OK` appare nel thread e T3 Code assegna automaticamente un titolo al thread.

![Thread con la risposta OK dal modello PayPerQ](/blog-images/using-t3-code-with-payperq/26-test-answer.png)

La configurazione è completa. Controlla utilizzo e costi di queste richieste su [ppq.ai/account-activity](https://ppq.ai/account-activity). Per usare un altro modello, selezionalo dal pulsante del modello di qualsiasi nuovo thread.

### Risoluzione dei problemi

**La scheda PayPerQ mostra `Not authenticated · Claude could not authenticate`.** Cosa è successo: l'istanza non ha una chiave memorizzata. Causa probabile: il valore `ANTHROPIC_AUTH_TOKEN` è stato digitato ma non hai cliccato fuori dal campo, quindi non è stato memorizzato. Soluzione: apri **Settings** → **Providers** → **PayPerQ**, controlla entrambe le variabili, inserisci di nuovo la chiave nella riga `ANTHROPIC_AUTH_TOKEN`, clicca fuori dal campo e verifica che la riga mostri `Stored secret`.

**`t3: command not found` dopo l'installazione.** Cosa è successo: il terminale non trova il comando `t3`. Causa probabile: `~/.local/bin`, dove l'installer colloca `t3`, non è nel tuo PATH. Soluzione: aggiungi `~/.local/bin` al tuo PATH nel profilo della shell e apri un nuovo terminale.

**Un provider non compare o segnala che la sua CLI manca.** Cosa è successo: T3 Code non ha trovato il comando dell'agente sulla macchina che esegue il server. Causa probabile: la CLI non è installata o non è nel `PATH` di quella macchina. Soluzione: installala, oppure imposta **Binary path** nelle impostazioni del provider in **Settings** → **Providers**, come descritto dalla documentazione di T3 Code.

**Un provider funzionante va in timeout durante il controllo di prontezza di T3 Code.** Cosa è successo: il controllo ha esaurito il tempo a disposizione. Causa probabile: una macchina più lenta richiede più tempo del limite predefinito della sonda. Soluzione: ferma il server e riavvialo con un limite della sonda più lungo, come descritto dalla documentazione di T3 Code per Claude:

```bash
T3CODE_CLAUDE_PROBE_TIMEOUT_MS=60000 t3 serve
```

## Problemi?

Contattaci tramite il chatbot di assistenza clienti in basso a destra sul sito PayPerQ, nel nostro [canale Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o su [Discord](https://discord.gg/BmMntEShYg).

Questa guida è open source. Se un passaggio non funziona più, apri [la guida su GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-t3-code-with-payperq.md) e usa l'icona della matita per proporre una correzione, oppure [apri una issue](https://github.com/PayPerQ/ppq-integration-guides/issues); le modifiche vanno online dopo la revisione di un responsabile di PayPerQ.
