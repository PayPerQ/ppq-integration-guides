## Che cos'è Codewhale?

[Codewhale](https://codewhale.net) è un agente di programmazione open source, scritto in Rust, per il desktop e il terminale. Il suo sito lo descrive come compatibile con qualsiasi modello: puoi usare un provider integrato, qualsiasi endpoint compatibile con OpenAI o un modello sulla tua macchina, e cambiare modello tra un turno e l'altro. Funziona nel tuo repository e non richiede alcun account Codewhale.

PayPerQ espone un'API compatibile con OpenAI, quindi Codewhale può usarla come provider di modelli. Questa guida usa l'app per terminale e il suo provider integrato `openai` puntato su `https://api.ppq.ai/v1`.

## Configurazione passo dopo passo

### 1. Prerequisiti

- Un account PayPerQ e una chiave API. Apri [ppq.ai/api-docs](https://ppq.ai/api-docs) per copiare la chiave dal riquadro "Your API Key".
- macOS 13 o successivo, Linux x64 o Windows (app per terminale) per Codewhale, secondo la sua [pagina di installazione](https://codewhale.net/en/install).

### 2. Installare Codewhale

Esegui questo comando in un terminale:

```bash
curl -fsSL https://codewhale.net/install.sh | sh
```

L'installer inserisce il comando `codewhale` in `~/.local/bin`. Se in seguito il comando non viene trovato, consulta la sezione Risoluzione dei problemi.

> **Profilo della shell:** su macOS la shell predefinita è zsh e il profilo è `~/.zshrc`; nella maggior parte delle distribuzioni Linux è bash e il file è `~/.bashrc`; su Windows, PowerShell carica il file indicato da `$PROFILE`. Apri un nuovo terminale dopo averlo modificato.

> **Windows:** la pagina di installazione di Codewhale indica questo comando per PowerShell: `winget install --id HunterBown.CodeWhale --exact --source winget`. Chiudi la finestra, riapri PowerShell e continua con il comando successivo.

Apri un nuovo terminale, poi esegui questo comando per verificare l'installazione:

```bash
codewhale --version
```

Stampa `codewhale 0.10.5` seguito da un breve ID di commit tra parentesi (il numero potrebbe essere più recente).

### 3. Collegare Codewhale a PayPerQ

Esegui questi comandi uno dopo l'altro. Ognuno scrive un'impostazione nel file di configurazione di Codewhale e stampa `set <key>`.

Esegui questo comando per usare il provider integrato compatibile con OpenAI:

```bash
codewhale config set provider openai
```

Esegui questo comando per impostare l'endpoint di PayPerQ:

```bash
codewhale config set providers.openai.base_url https://api.ppq.ai/v1
```

Esegui questo comando per impostare il modello:

```bash
codewhale config set default_text_model moonshotai/kimi-k3.1-pro
```

> **Nota:** `moonshotai/kimi-k3.1-pro` costa $2.11 per 1M di token in ingresso e $10.55 per 1M di token in uscita al momento della stesura. Controlla [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) per i prezzi aggiornati.

> **Nota:** questo è solo un modello di esempio. Il catalogo su [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) elenca ogni ID modello che puoi usare nel campo `id`; Codewhale usa quell'ID come nome del modello. Scegline uno i cui `supported_parameters` includano `tools`, perché l'agente di Codewhale chiama strumenti.

Esegui questo comando per salvare la tua chiave nel file di configurazione di Codewhale. Sostituisci il segnaposto con la tua chiave:

```bash
codewhale config set providers.openai.api_key "<your PayPerQ API key>"
```

Stampa `set providers.openai.api_key` senza mostrare la chiave.

> **Nota:** Codewhale cerca una chiave in quest'ordine e vince la prima corrispondenza: `--api-key` da riga di comando, `api_key` in `~/.codewhale/config.toml`, l'archivio dei segreti scritto da `codewhale auth set`, poi la variabile d'ambiente del provider (`OPENAI_API_KEY`). Secondo la documentazione, esportare una nuova variabile d'ambiente non sostituisce una chiave salvata in precedenza.

### 4. Verificare provider e modello attivi

Esegui questo comando per vedere quale fonte usa Codewhale per la chiave:

```bash
codewhale auth status --provider openai
```

Devi vedere `route: https://api.ppq.ai/v1`, `model: moonshotai/kimi-k3.1-pro` e `active source: config`, seguiti dagli ultimi quattro caratteri della tua chiave.

### 5. Avviare Codewhale e inviare un prompt di prova

Vai in una cartella di progetto (non è richiesto un repository git) ed esegui questo comando per avviare Codewhale:

```bash
codewhale
```

Quando Codewhale si avvia, segui questi passaggi in ordine:

1. **Trust this workspace?** Se Codewhale chiede se deve lavorare con le istruzioni e i file nella cartella, premi **1** (trust and continue).
   ![Codewhale che chiede di considerare attendibile l'area di lavoro](/blog-images/using-codewhale-with-payperq/19-trust-workspace.png)
2. Si apre la casella di input e il piè di pagina sotto di essa riporta `OpenAI-compatible · moonshotai/kimi-k3.1-pro`. Digita questo comando nella casella di input e premi Invio:

   ```text
   /status
   ```

   La riga `Route:` deve riportare `openai · moonshotai/kimi-k3.1-pro`.

   ![Codewhale /status che mostra l'instradamento](/blog-images/using-codewhale-with-payperq/21-status.png)
3. Digita questo prompt nella casella di input e premi Invio, sostituendo `calc.py` con un piccolo file nella tua cartella:

   ```text
   Read calc.py and tell me in one sentence what it does. Do not edit anything.
   ```

   Codewhale legge il file e risponde in chat con una descrizione di una frase.

   ![Codewhale che risponde tramite PayPerQ](/blog-images/using-codewhale-with-payperq/22-test-prompt-answer.png)

La configurazione è completa. Controlla l'utilizzo e il costo di ogni richiesta su [ppq.ai/account-activity](https://ppq.ai/account-activity). Per scegliere un altro modello, esegui `codewhale config set default_text_model <model ID>` con un ID del catalogo, oppure digita `/model` dentro Codewhale (la documentazione di Codewhale indica `/model` per scegliere il modello in una sessione).

### Risoluzione dei problemi

**`codewhale: command not found` dopo l'installazione.** Cosa è successo: la shell da cui hai installato non ha recepito la riga PATH. Causa probabile: l'installer ha aggiunto `~/.local/bin` al file di avvio della shell, che le shell già aperte non rileggono. Soluzione: apri un nuovo terminale, oppure esegui `export PATH="$HOME/.local/bin:$PATH"; hash -r` nella stessa shell, come indica la pagina di installazione.

**Il piè di pagina mostra `model not connected` e i messaggi vengono messi in coda.** Cosa è successo: Codewhale non ha una chiave per l'instradamento attivo. Causa probabile: la chiave è stata salvata con `codewhale auth set`, che un endpoint personalizzato sul provider `openai` non usa. Soluzione: salva la chiave nel file di configurazione con `codewhale config set providers.openai.api_key "<your PayPerQ API key>"`, poi riavvia Codewhale.

**`401 Invalid API key` dopo l'invio di un prompt.** Cosa è successo: PayPerQ ha rifiutato la chiave. Causa probabile: una chiave digitata male, oppure un'altra chiave salvata in una fonte con priorità più alta (vedi la Nota al passaggio 3). Soluzione: esegui `codewhale auth status --provider openai` per vedere quale fonte è attiva, poi salva di nuovo la chiave corretta oppure cancella quella memorizzata con `codewhale auth clear --provider openai`.

## Problemi?

Contattaci tramite il chatbot di assistenza clienti in basso a destra sul sito PayPerQ, nel nostro [canale Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o su [Discord](https://discord.gg/BmMntEShYg).

Questa guida è open source. Se un passaggio non funziona più, apri [la guida su GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-codewhale-with-payperq.md) e usa l'icona della matita per proporre una correzione, oppure [apri una issue](https://github.com/PayPerQ/ppq-integration-guides/issues); le modifiche vengono pubblicate dopo la revisione di un maintainer di PayPerQ.
