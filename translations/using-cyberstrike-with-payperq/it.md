## Che cos'è CyberStrike?

CyberStrike è un framework di sicurezza offensiva open source potenziato dall'IA, disponibile su [cyberstrike.io](https://cyberstrike.io). Descrivi un obiettivo in un'interfaccia da terminale (TUI) e i suoi agenti eseguono la valutazione: ricognizione, test delle vulnerabilità e reportistica. Il codice sorgente è su [github.com/CyberStrikeus/CyberStrike](https://github.com/CyberStrikeus/CyberStrike) e la documentazione è su [docs.cyberstrike.io](https://docs.cyberstrike.io).

CyberStrike funziona con molti provider di modelli e la sua documentazione descrive come definire un endpoint compatibile con OpenAI sotto `provider` nel file di configurazione. È così che questa guida lo collega a PayPerQ.

## Configurazione passo dopo passo

### 1. Prerequisiti

- Un account PayPerQ e una chiave API. Apri [ppq.ai/api-docs](https://ppq.ai/api-docs) e copia la chiave dal riquadro "Your API Key".
- Node.js 18.0 o successivo. La documentazione di CyberStrike lo indica come requisito minimo (consigliato 20.0+).
- macOS 12+, Ubuntu 20.04+ o Windows 10+, i sistemi operativi indicati nella documentazione di CyberStrike.

### 2. Installare CyberStrike

Esegui questo comando in un terminale:

```bash
npm install -g @cyberstrike-io/cyberstrike@latest
```

Poi verifica l'installazione:

```bash
cyberstrike --version
```

Viene stampato un numero di versione, ad esempio `2.0.0`.

> **Nota:** se l'installazione si interrompe con `EACCES` e `mkdir /usr/local/lib/node_modules`, consulta la sezione Risoluzione dei problemi alla fine di questa guida.

### 3. Aggiungere PayPerQ come provider

CyberStrike non ha un comando di inizializzazione per la sua configurazione, quindi devi creare il file a mano. Per prima cosa esegui un comando per creare la cartella:

```bash
mkdir -p ~/.config/cyberstrike
```

Poi crea il file `~/.config/cyberstrike/cyberstrike.json` con questo contenuto:

```json
{
  "provider": {
    "payperq": {
      "name": "PayPerQ",
      "api": "https://api.ppq.ai",
      "models": {
        "moonshotai/kimi-k3.1-pro": { "name": "Kimi K3.1 Pro" }
      }
    }
  },
  "model": "payperq/moonshotai/kimi-k3.1-pro"
}
```

> **Windows:** `~` è la tua cartella utente, quindi questo file è `%USERPROFILE%\.config\cyberstrike\cyberstrike.json`.

Il campo `api` è l'URL di base e fa sì che CyberStrike carichi `payperq` come provider. `payperq` è l'ID del provider che inserirai di nuovo nel passaggio 4. La chiave sotto `models` è l'ID del modello preso dal catalogo, e `"model"` lo seleziona come predefinito nel formato `provider-id/model-id`.

> **Nota:** `moonshotai/kimi-k3.1-pro` costa $2.11 per 1M di token in input e $10.55 per 1M di token in output al momento della stesura. I prezzi cambiano; consulta [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) per i prezzi aggiornati.

> **Nota:** l'elenco dei modelli è solo un esempio. Il catalogo completo è su [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) e il suo formato è diverso da quello di CyberStrike: il `id` del catalogo è la chiave da inserire sotto `models` (e il valore di `provider-id/model-id`).

### 4. Salvare la chiave API di PayPerQ

Esegui un comando nel terminale:

```bash
cyberstrike auth login
```

CyberStrike pone una serie di domande:

1. **Select provider.** Digita `Other` e premi Invio.
2. **Enter provider id.** Digita `payperq` e premi Invio. Deve corrispondere all'ID del provider in `provider` nel file di configurazione del passaggio 3 (qui `payperq`).
   ![Richiesta dell'ID del provider](/blog-images/using-cyberstrike-with-payperq/07-auth-login-key-prompt.png)
3. **Avviso.** CyberStrike stampa un avviso che dice che il provider deve essere configurato anche in `cyberstrike.json`. Lo hai già fatto nel passaggio 3, quindi continua.
4. **Enter your API key.** Incolla `<your PayPerQ API key>` e premi Invio. Il campo mostra la chiave mascherata da quadratini.
   ![Campo della chiave API, mascherato](/blog-images/using-cyberstrike-with-payperq/08-auth-login-key-entered.png)
5. **Fatto.** Il comando stampa `Done` e ti riporta alla shell.
   ![auth login completato](/blog-images/using-cyberstrike-with-payperq/09-auth-login-done.png)

La chiave viene salvata in `~/.local/share/cyberstrike/auth.json`, non nel file di configurazione.

> **Windows:** `~` è la tua cartella utente, quindi questo file è `%USERPROFILE%\.local\share\cyberstrike\auth.json`.

> **Nota:** la documentazione di CyberStrike elenca tre modi per aggiungere le credenziali "in priority order: 1. Environment Variables 2. TUI Login ... 3. Configuration File". Se per questo provider hai impostato una chiave anche in una variabile d'ambiente o nel file di configurazione, controlla prima quella quando le richieste vengono rifiutate.

### 5. Avviare CyberStrike e verificare il modello

Esegui un comando per avviare la TUI:

```bash
cyberstrike
```

Si apre il riquadro di input e la riga sotto di esso riporta `Cyberstrike  Kimi K3.1 Pro PayPerQ`. CyberStrike ha caricato il modello predefinito dalla tua configurazione.

Digita `/models` e premi Invio. Si apre la finestra "Select model", che elenca `Kimi K3.1 Pro` nel gruppo `PayPerQ`. Premi Esc per chiuderla.

![Finestra Select model con il gruppo PayPerQ](/blog-images/using-cyberstrike-with-payperq/12-models.png)

### 6. Inviare un prompt di prova

Nel riquadro di input, digita questo prompt e premi Invio:

```text
Reply with the word OK
```

Il modello risponde `OK` e la riga sotto la risposta mostra `Cyberstrike · moonshotai/kimi-k3.1-pro`.

![CyberStrike che risponde OK tramite PayPerQ](/blog-images/using-cyberstrike-with-payperq/13-test-prompt.png)

La configurazione è completa. Puoi controllare quanto è costata ogni richiesta su [ppq.ai/account-activity](https://ppq.ai/account-activity). Per usare un altro modello, aggiungilo sotto `models` in `cyberstrike.json` con il suo ID preso dal catalogo e selezionalo con `/models`.

### Risoluzione dei problemi

**`npm ERR! code: 'EACCES'` con `mkdir /usr/local/lib/node_modules` durante l'installazione.** Cos'è successo: npm ha provato a scrivere in una cartella di sistema su cui il tuo utente non ha permessi di scrittura. Causa probabile: Node.js è stato installato a livello di sistema, ad esempio dal gestore di pacchetti di Linux. Soluzione: esegui il comando di installazione con `sudo`, oppure installa Node.js nella tua cartella utente e riesegui il comando.

**La ricerca di PayPerQ in `/connect` mostra "No results found".** Cos'è successo: la finestra `/connect` ha cercato nell'elenco dei provider di CyberStrike e non ha trovato alcuna voce PayPerQ. Soluzione: PayPerQ è un provider personalizzato, quindi aggiungilo in `cyberstrike.json` (passaggio 3) e salva la chiave con `cyberstrike auth login` (passaggio 4).

**`401 Unauthorized` dopo l'invio di un prompt.** Cos'è successo: il provider ha rifiutato la chiave. Causa probabile: la chiave è stata incollata con un carattere mancante, oppure una chiave diversa proviene da una variabile d'ambiente o dal file di configurazione (vedi la nota nel passaggio 4). Soluzione: esegui di nuovo `cyberstrike auth login` con la chiave di [ppq.ai/api-docs](https://ppq.ai/api-docs). La documentazione di CyberStrike dice inoltre di controllare "the API key env var and that it's referenced with `{env:VAR}`".

**`Model not found`.** Cos'è successo: l'ID del modello non è stato accettato. Causa probabile: secondo la documentazione di CyberStrike, "the model id must match the provider's format and be listed under `models`". Soluzione: copia l'ID esattamente da [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) ed elencalo sotto `models` in `cyberstrike.json`.

**Risposte strane o incomplete da un modello.** Cos'è successo: la documentazione di CyberStrike afferma che "the endpoint may not be fully OpenAI-compatible; tool calling and streaming vary by provider". Soluzione: scegli un altro modello con `/models`.

## Problemi?

Contattaci tramite il chatbot per l'assistenza clienti in basso a destra sul sito di PayPerQ, nel nostro [canale Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o su [Discord](https://discord.gg/BmMntEShYg).

Questa guida è open source. Se un passaggio non funziona più, apri [la guida su GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-cyberstrike-with-payperq.md) e usa l'icona a forma di matita per proporre una correzione, oppure [apri una issue](https://github.com/PayPerQ/ppq-integration-guides/issues); le modifiche vanno online dopo la revisione di un maintainer di PayPerQ.
