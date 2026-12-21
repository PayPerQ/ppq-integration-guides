## Che cos'è Continue?

Continue è un agente di coding open source di Continue Dev, Inc. È disponibile come CLI (`cn`), come estensione per VS Code e come plugin per JetBrains; la CLI è lo stesso agente che alimenta le estensioni per IDE, eseguito nel tuo terminale. Può modificare file, eseguire comandi e portare a termine attività in più passaggi.

Questa guida usa la Continue CLI. Aggiungi PayPerQ come provider di modelli compatibile con OpenAI in `~/.continue/config.yaml`, così ogni richiesta viene addebitata sul tuo saldo PayPerQ.

## Configurazione passo dopo passo

### 1. Prerequisiti

- Un account PayPerQ e una chiave API. Copia la chiave da [ppq.ai/api-docs](https://ppq.ai/api-docs) (puoi creare altre chiavi su [ppq.ai/api-keys](https://ppq.ai/api-keys)).
- macOS, Linux o Windows. La documentazione di Continue indica un comando di installazione per ciascuno.
- Per l'installazione tramite npm serve Node.js 20 o successivo. L'installer da shell del passaggio successivo installa Node.js da solo se manca.

### 2. Installa la Continue CLI

Esegui questo comando in un terminale:

```bash
curl -fsSL https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.sh | bash
```

Al termine vedrai `==> Continue CLI installation complete!` e `==> Ready! Run: cn --help`.

![Installer della Continue CLI completato](/blog-images/using-continue-with-payperq/01-install-script.png)

> **Profilo della shell:** su macOS la shell predefinita è zsh e il profilo è `~/.zshrc`; sulla maggior parte delle distribuzioni Linux è bash e il profilo è `~/.bashrc`; su Windows, PowerShell carica il file indicato da `$PROFILE`. Apri un nuovo terminale dopo averlo modificato.

> **Windows:** la documentazione di Continue indica invece questo comando PowerShell: `irm https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.ps1 | iex`

> **Alternativa:** se hai già Node.js 20 o successivo, `npm i -g @continuedev/cli` installa la stessa CLI su qualsiasi piattaforma.

Apri un nuovo terminale, poi verifica l'installazione eseguendo:

```bash
cn --version
```

Verrà stampato un numero di versione, ad esempio `1.5.47`.

![Output di cn --version](/blog-images/using-continue-with-payperq/02-cn-version.png)

### 3. Salva la tua chiave API PayPerQ

Continue legge i riferimenti `${{ secrets.NAME }}` da un file `.env`, così la chiave resta fuori dal file di configurazione. Per prima cosa crea la cartella eseguendo:

```bash
mkdir -p ~/.continue
```

Poi crea il file `~/.continue/.env` con questo contenuto:

```
PPQ_API_KEY=<your PayPerQ API key>
```

> **Windows:** `~` è la tua cartella utente, quindi questo file è `%USERPROFILE%\.continue\.env`.

> **Nota:** la documentazione di Continue afferma che risolve `${{ secrets.X }}` da queste fonti, in quest'ordine: il file `.env` dell'area di lavoro, il file `.continue/.env` dell'area di lavoro, il file `~/.continue/.env` globale, quindi le variabili d'ambiente del processo. Un `PPQ_API_KEY` definito in una fonte precedente ha la precedenza su questo file.

### 4. Aggiungi PayPerQ come provider di modelli

Crea il file `~/.continue/config.yaml` con questo contenuto:

```yaml
name: PayPerQ
version: 0.0.1
schema: v1

models:
  - name: Kimi K3.1 Pro
    provider: openai
    model: moonshotai/kimi-k3.1-pro
    apiBase: https://api.ppq.ai/v1
    apiKey: ${{ secrets.PPQ_API_KEY }}
```

> **Windows:** la documentazione di Continue indica come percorso su Windows `%USERPROFILE%\.continue\config.yaml`.

`provider: openai` con `apiBase` è il modo documentato da Continue per usare un provider compatibile con l'API OpenAI. `model` è l'ID del modello nel catalogo PayPerQ e `name` è l'etichetta mostrata da Continue.

> **Nota:** `moonshotai/kimi-k3.1-pro` costa $2.11 per 1M di token in input e $10.55 per 1M di token in output al momento della scrittura. Consulta [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) per i prezzi aggiornati.

### 5. Scegli un modello

La riga `model` del passaggio 4 è il modello che Continue usa. Questa è una voce di esempio; l'elenco completo dei modelli è il catalogo su [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). Il formato del catalogo è diverso da quello di Continue: copia il `id` di una voce del catalogo in `model` e il suo `name` (o un'etichetta a tua scelta) in `name`. Aggiungi un altro blocco `- name:` sotto `models:` per ogni modello in più.

### 6. Avvia Continue con la tua configurazione

Vai in una cartella di progetto ed esegui:

```bash
cd /path/to/your/project
```

Poi avvia Continue con il tuo file di configurazione:

```bash
cn --config ~/.continue/config.yaml
```

Si apre il banner di Continue, che mostra `Config: PayPerQ` e `Model: Kimi K3.1 Pro`.

![Continue CLI avviata con la configurazione PayPerQ](/blog-images/using-continue-with-payperq/06-cn-mistral-nemo.png)

> **Nota:** avvia `cn` con `--config ~/.continue/config.yaml` per caricare questa configurazione PayPerQ. Il semplice `cn` chiede invece una chiave API Anthropic (vedi Risoluzione dei problemi).

### 7. Controlla il modello attivo

Nel prompt di Continue digita **/model** e premi Invio. L'elenco mostra `Kimi K3.1 Pro ✔`. Premi Esc per chiuderlo.

![L'elenco /model con Mistral Nemo](/blog-images/using-continue-with-payperq/08-slash-model.png)

### 8. Invia un prompt di prova

Digita questo prompt e premi Invio:

```
Reply with the word OK
```

Il modello risponde `OK` nella chat.

![Mistral Nemo risponde al prompt di prova](/blog-images/using-continue-with-payperq/10-test-answer.png)

La configurazione è completa: Continue ora invia i tuoi prompt a PayPerQ. Controlla quanto è costata ogni richiesta su [ppq.ai/account-activity](https://ppq.ai/account-activity). Per usare un altro modello, cambia `model` in `~/.continue/config.yaml` e avvia di nuovo `cn`. Digita `/exit` per uscire da Continue.

### Risoluzione dei problemi

**`Missing required dependencies: unzip. Please install them first.` durante l'installazione.** Cosa è successo: lo script di installazione richiede `unzip` e si è interrotto. Causa probabile: `unzip` non è installato su questa macchina Linux. Soluzione: installa `unzip` con il tuo gestore di pacchetti ed esegui di nuovo il comando di installazione.

**`To get started, enter your Anthropic API key.` all'avvio di `cn`.** Cosa è successo: `cn` ha avviato il prompt del primo utilizzo invece di caricare la tua configurazione PayPerQ. Causa probabile: hai eseguito il semplice `cn`. Soluzione: premi Ctrl+C, poi avvialo con `cn --config ~/.continue/config.yaml`.

**`Model Capability Warning` ("not recommended for use with cn") sotto il banner.** Cosa è successo: `cn` segnala il modello in `config.yaml` come non consigliato a causa delle limitate capacità di ragionamento e di chiamata di strumenti. Causa probabile: è stato scelto un modello piccolo (è comparso con `upstage/solar-mini-4-5`). Soluzione: scegli un altro modello in `config.yaml`, ad esempio `moonshotai/kimi-k3.1-pro`.

**Una richiesta fallisce con un errore 401 o "Invalid API key".** Cosa è successo: PayPerQ ha rifiutato la chiave. Causa probabile: la chiave in `~/.continue/.env` contiene un errore di battitura o caratteri in più, oppure un `PPQ_API_KEY` definito in una fonte che Continue legge per prima (un file `.env` dell'area di lavoro, un file `.continue/.env` dell'area di lavoro o l'ambiente del processo) lo sovrascrive. Soluzione: copia di nuovo la chiave da [ppq.ai/api-docs](https://ppq.ai/api-docs) e rimuovi o correggi qualsiasi altro `PPQ_API_KEY`.

## Problemi?

Contattaci tramite il chatbot di assistenza clienti in basso a destra sul sito PayPerQ, sul nostro [canale Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o su [Discord](https://discord.gg/BmMntEShYg).

Questa guida è open source. Se un passaggio non funziona più, apri [la guida su GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-continue-with-payperq.md) e usa l'icona della matita per proporre una correzione, oppure [apri una issue](https://github.com/PayPerQ/ppq-integration-guides/issues); le modifiche vengono pubblicate dopo la revisione di un maintainer di PayPerQ.
