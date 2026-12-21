## Che cos'è Maki?

Maki è un agente di programmazione da terminale scritto in Rust, progettato per consumare il minor numero possibile di token. Legge, cerca, modifica ed esegue il codice del tuo repository da un'interfaccia da terminale e viene distribuito come singolo binario. È sviluppato in modo aperto su [github.com/tontinton/maki](https://github.com/tontinton/maki), con la documentazione su [maki.sh](https://maki.sh).

Il README di Maki afferma che qualsiasi servizio compatibile con l'API OpenAI o Anthropic può essere aggiunto come provider personalizzato. Questa guida aggiunge PayPerQ in questo modo, usando la tua chiave API PayPerQ e l'URL di base `https://api.ppq.ai/v1`.

## Configurazione passo dopo passo

### 1. Prerequisiti

- Un account PayPerQ e una chiave API: accedi a [ppq.ai](https://ppq.ai) e copia la chiave da [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux o Windows: la Quick Start di Maki offre un installer per ciascuno.

### 2. Installa Maki

Esegui questo comando in un terminale (macOS e Linux):

```bash
curl -fsSL https://maki.sh/install.sh | sh
```

L'installer scarica Maki e stampa `maki v<version> installed to` seguito dalla cartella di installazione (`~/.local/bin`).

> **Windows:** la documentazione di Maki indica questo comando PowerShell, che installa in `%LOCALAPPDATA%\maki` e lo aggiunge al PATH del tuo utente:
>
> `irm https://maki.sh/install.ps1 | iex`

Apri un nuovo terminale ed esegui questo comando per verificare l'installazione:

```bash
maki --version
```

Risultato atteso: una riga simile a `maki 0.7.4`.

![Terminale che mostra la versione di maki dopo l'installazione](/blog-images/using-maki-with-payperq/01-install-check.png)

### 3. Aggiungi PayPerQ come provider personalizzato

Esegui questo comando in un terminale. Avvia il login interattivo di Maki:

```bash
maki auth login
```

Maki stampa un elenco numerato di provider. Rispondi alle richieste in ordine:

1. **Select [1-N]:** l'elenco termina con `Custom provider...`. Digita il suo numero (l'ultimo dell'elenco) e premi Invio.
2. **Provider name:** digita **payperq** e premi Invio. Diventa il prefisso di ogni ID modello (`payperq/<model>`).
3. **Protocol:** digita **1** (`openai`, chat completions compatibili con OpenAI) e premi Invio.
   ![Richiesta del protocollo con tre opzioni](/blog-images/using-maki-with-payperq/05-custom-provider-protocol.png)
4. **Base URL:** digita **https://api.ppq.ai/v1** e premi Invio.
5. **API key (or Enter to skip):** incolla `<your PayPerQ API key>` e premi Invio.
   ![Richiesta della chiave API](/blog-images/using-maki-with-payperq/06-custom-provider-baseurl.png)

Risultato atteso: Maki stampa `✓ Configured: payperq`, l'endpoint `https://api.ppq.ai/v1`, il file delle credenziali `~/.local/state/maki/auth/payperq.json` e `Use with: maki -m payperq/<model>`.

![Maki che conferma la configurazione del provider payperq](/blog-images/using-maki-with-payperq/07-custom-provider-configured.png)

> **Nota:** la richiesta della chiave mostra in chiaro ciò che incolli, quindi inseriscila dove nessuno possa vedere lo schermo.

> **Alternativa:** il login scrive il provider in `providers.toml` nella directory di configurazione di Maki (`~/.config/maki/providers.toml` su Linux e macOS, `%APPDATA%\maki\providers.toml` su Windows, secondo la documentazione). Puoi scrivere la stessa voce a mano con `protocol = "openai"` e `base_url = "https://api.ppq.ai/v1"`; il [riferimento Providers](https://maki.sh/docs/providers/#providerstoml) elenca ogni campo.

### 4. Avvia Maki con un modello PayPerQ

Esegui questo comando nella cartella in cui vuoi lavorare. `-m` accetta `provider/model-id`:

```bash
maki -m payperq/moonshotai/kimi-k3.1-pro
```

Risultato atteso: si apre l'interfaccia da terminale di Maki e la barra di stato in basso termina con `payperq/moonshotai/kimi-k3.1-pro`.

> **Nota:** `moonshotai/kimi-k3.1-pro` è un esempio. Al momento della stesura costa $2.11 per 1M di token in ingresso e $10.55 per 1M di token in uscita; consulta [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) per i prezzi aggiornati e il catalogo completo dei modelli.

> **Nota:** Maki scrive un modello come il nome del provider che hai scelto più il `id` del catalogo da [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models), quindi la voce di catalogo `moonshotai/kimi-k3.1-pro` diventa `payperq/moonshotai/kimi-k3.1-pro`. Il login imposta `discover_models = true`, quindi Maki elenca i modelli del catalogo in `/model` senza bisogno di un tuo elenco di modelli.

### 5. Verifica provider e modello

Digita questo nel prompt di Maki e premi Invio. Apre il selettore dei modelli:

```text
/model
```

Risultato atteso: un elenco le cui voci hanno la forma `Custom (payperq)`, con un `●` accanto a `moonshotai/kimi-k3.1-pro`.

![Selettore dei modelli con il modello PayPerQ attivo contrassegnato](/blog-images/using-maki-with-payperq/22-model-list-with-flag.png)

Premi Esc per chiudere il selettore.

> **Suggerimento:** per cambiare modello in seguito, apri `/model`, digita parte di un ID modello per filtrare l'elenco e premi Invio su quello desiderato.

### 6. Invia un prompt di prova

1. Nella cartella in cui hai avviato Maki, crea con un qualsiasi editor di testo un file di testo chiamato `hello.txt` che contenga una sola parola, ad esempio `pineapple`.
2. In Maki, digita questo prompt e premi Invio:

```text
Read hello.txt and reply with the word it contains
```

Risultato atteso: Maki mostra una riga `read>` per `hello.txt`, poi il modello risponde con la parola contenuta nel file.

![Maki che legge hello.txt e risponde pineapple](/blog-images/using-maki-with-payperq/23-test-prompt-final.png)

La configurazione è completa: Maki ora risponde tramite PayPerQ. Controlla quanto è costata ogni richiesta nella [pagina dell'attività del tuo account PayPerQ](https://ppq.ai/account-activity); all'interno di Maki, `/usage` mostra i token per modello della sessione.

### Risoluzione dei problemi

**`maki: command not found` dopo l'installazione.** Cosa è successo: la cartella di installazione non è nel PATH di questo terminale. In tal caso l'installer stampa `note: /home/<you>/.local/bin is not in PATH`. Causa probabile: il terminale è stato aperto prima dell'installazione. Soluzione (macOS e Linux): apri un nuovo terminale; se continua a non funzionare, aggiungi `export PATH="$HOME/.local/bin:$PATH"` al profilo della tua shell (la riga suggerita dall'installer) e apri un nuovo terminale.

> **Profilo della shell:** su macOS la shell predefinita è zsh e il profilo è `~/.zshrc`; sulla maggior parte delle distribuzioni Linux è bash e il profilo è `~/.bashrc`; su Windows, PowerShell carica il file indicato da `$PROFILE`. Apri un nuovo terminale dopo averlo modificato.

**Una riga `Custom (payperq)` in `/model` mostra `no key` o `offline`.** Cosa è successo: Maki non ha una chiave salvata per il provider, oppure la richiesta dell'elenco dei modelli è fallita. Soluzione: secondo la documentazione, premi Invio su quella riga per aprire il login relativo; mostra prima l'URL di base (`https://api.ppq.ai/v1`), poi chiede la chiave.

## Problemi?

Contattaci tramite il chatbot di assistenza clienti in basso a destra sul sito PayPerQ, nel nostro [canale Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o su [Discord](https://discord.gg/BmMntEShYg).

Questa guida è open source. Se un passaggio non funziona più, apri [la guida su GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-maki-with-payperq.md) e usa l'icona della matita per proporre una correzione, oppure [apri una issue](https://github.com/PayPerQ/ppq-integration-guides/issues); le modifiche vengono pubblicate dopo la revisione di un maintainer di PayPerQ.
