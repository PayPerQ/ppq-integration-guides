## Che cos'è Warp?

Warp è un terminale con agenti integrati, realizzato da Warp (https://www.warp.dev). Esegui i comandi come in qualsiasi terminale e parli con un agente in linguaggio naturale dalla stessa finestra.

La documentazione di Warp descrive un endpoint di inferenza personalizzato: un'impostazione che collega le esecuzioni locali degli agenti Warp a qualsiasi endpoint compatibile con OpenAI. Le richieste passano attraverso i server di Warp, quindi l'endpoint deve essere raggiungibile tramite un URL pubblico, e `https://api.ppq.ai` lo è.

## Configurazione passo dopo passo

### 1. Prerequisiti

- Un account PayPerQ e una chiave API da [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Un account Warp. La documentazione di Warp indica come supportati macOS (Intel e Apple silicon), Windows (x86_64 e ARM64) e Linux (x86_64 e ARM64).

### 2. Installare Warp

Esegui un comando per installare il pacchetto `.deb` su Debian o Ubuntu. Scarica il pacchetto x64 da [app.warp.dev/download?package=deb](https://app.warp.dev/download?package=deb), poi esegui, dalla cartella che contiene il file:

```
sudo apt install ./<file>.deb
```

Risultato atteso: `warp-terminal` è installato e Warp compare nel menu delle applicazioni.

> **macOS:** secondo la documentazione di Warp, scarica Warp da [warp.dev/download](https://www.warp.dev/download) e trascinalo in Applicazioni, oppure esegui `brew install --cask warp`.

> **Windows:** secondo la documentazione di Warp, scarica il programma di installazione da [warp.dev/download](https://www.warp.dev/download), oppure esegui `winget install Warp.Warp` in PowerShell.

> **Linux:** per Fedora, Arch e altre distribuzioni, consulta le opzioni nella [pagina di installazione di Warp](https://docs.warp.dev/getting-started/quickstart/installation-and-setup/).

### 3. Avviare Warp e accedere

Avvia Warp dal menu delle applicazioni. Completa le schermate del primo avvio nell'ordine indicato:

1. **Welcome to Warp:** fai clic su **Get started**.
2. **Customize your Warp:** mostra lo stile delle schede, il pannello degli strumenti e la revisione del codice. Fai clic su **Next** in ciascuna delle prime due schermate.
3. **Create an account:** fai clic su **Continue** e accedi con il tuo account Warp.
   ![La schermata Create an account di Warp con Skip e Continue](/blog-images/using-warp-with-payperq/03-create-account.png)

> **Nota:** se scegli **Skip** compare "Continue without signing in? Without an account, you won't have access to Warp's AI features." Accedi per usare gli agenti.

![La finestra di dialogo mostrata quando si salta l'accesso](/blog-images/using-warp-with-payperq/04-continue-without-signing-in.png)

Risultato atteso: si apre la finestra di Warp con una sessione. Il passo successivo, cioè aggiungere PayPerQ come endpoint di inferenza personalizzato, è descritto nella [documentazione di Warp sull'endpoint di inferenza personalizzato](https://docs.warp.dev/agents/inference/custom-inference-endpoint/). Una volta che usi i modelli PayPerQ, utilizzo e costi sono elencati su [ppq.ai/account-activity](https://ppq.ai/account-activity).

## Risoluzione dei problemi

### Warp non si avvia e segnala che `libasound.so.2` è mancante

Causa: la libreria audio ALSA non è installata, cosa che può accadere nelle installazioni minime di Ubuntu o Debian. Soluzione: esegui `sudo apt install libasound2t64` (nelle versioni meno recenti il pacchetto si chiama `libasound2`), poi riavvia Warp.

### Warp mostra "Without an account, you won't have access to Warp's AI features"

Causa: hai saltato l'accesso. Soluzione: accedi con il tuo account Warp; gli agenti e le altre funzioni AI lo richiedono.

## Problemi?

Contattaci tramite il chatbot di assistenza clienti in basso a destra sul sito PayPerQ, nel nostro [canale Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o su [Discord](https://discord.gg/BmMntEShYg).

Questa guida è open source. Se un passaggio non funziona più, apri [la guida su GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-warp-with-payperq.md) e usa l'icona della matita per proporre una correzione, oppure [apri una issue](https://github.com/PayPerQ/ppq-integration-guides/issues); le modifiche vanno online dopo la revisione di un maintainer di PayPerQ.
