## Che cos'è Zed?

[Zed](https://zed.dev) è un editor di codice di Zed Industries, pensato per la velocità e la collaborazione multiplayer. Include un Agent Panel integrato in cui un agente AI può leggere e modificare i file del progetto aperto.

Zed permette di aggiungere un proprio provider di modelli: qualsiasi endpoint compatibile con OpenAI, con un URL di base, un ID del modello e una chiave API. Questa guida aggiunge PayPerQ in questo modo, così l'Agent Panel funziona con i modelli PayPerQ.

## Configurazione passo dopo passo

### Prerequisiti

- Un account PayPerQ e una chiave API, da [ppq.ai/api-docs](https://ppq.ai/api-docs).
- La documentazione ufficiale di Zed indica come piattaforme supportate macOS 12.0 o successivo, Windows 10 (1903+) o 11 e Linux. Su Linux la documentazione richiede una GPU compatibile con Vulkan e un Secret desktop portal (il portachiavi di sistema in cui Zed conserva la chiave).

### 1. Installa Zed

Esegui un comando in un terminale:

```
curl -f https://zed.dev/install.sh | sh
```

L'installer scarica Zed e stampa `To run Zed from your terminal, you must add ~/.local/bin to your PATH`. I passaggi successivi avviano Zed tramite il percorso completo, quindi puoi ignorare quella riga.

> **macOS:** la documentazione di Zed propone un download da [zed.dev/download](https://zed.dev/download) oppure `brew install --cask zed`.

> **Windows:** la documentazione di Zed propone un download da [zed.dev/download](https://zed.dev/download) oppure `winget install -e --id ZedIndustries.Zed`.

Verifica l'installazione eseguendo un comando:

```
~/.local/bin/zed --version
```

Stampa una riga che inizia con `Zed` seguita dal numero di versione.

### 2. Apri un progetto in Zed

Crea nella tua cartella home una cartella chiamata `demo` e al suo interno un file di testo `notes.txt` contenente la riga `The secret word is pineapple.` Lo userai per il prompt di prova al passaggio 6.

> **Windows:** `~` è la tua cartella utente, quindi questo file è `%USERPROFILE%\demo\notes.txt`.

Esegui un comando per aprire la cartella in Zed:

```
~/.local/bin/zed ~/demo
```

> **macOS / Windows:** avvia Zed dall'app installata e scegli **Open Project** nella schermata di benvenuto, poi seleziona la cartella `demo`.

Rispondi alle richieste che compaiono:

1. **Welcome to Zed (solo al primo avvio).** Scegli un tema e una mappatura dei tasti, oppure lascia i valori predefiniti, poi fai clic su **Finish Setup**.
2. **Unrecognized Project / Restricted Mode.** Fai clic su **Trust and Continue**.
   ![Richiesta Restricted Mode per la cartella demo](/blog-images/using-zed-with-payperq/evidence-10-restricted-mode-prompt.png)

Zed apre il progetto `demo` con `notes.txt` nell'elenco dei file.

### 3. Aggiungi PayPerQ come provider

Apri la command palette, esegui **`agent: open settings`** e compila le schermate in ordine:

1. **Settings → AI.** Accanto a **LLM Providers**, fai clic su **Configure**.
   ![Pagina Settings AI con la riga LLM Providers](/blog-images/using-zed-with-payperq/01-settings-ai-page.png)
2. **LLM Providers.** Fai clic su **Add Provider** in alto a destra e scegli **OpenAI** sotto *Compatible APIs*.
   ![Menu Add Provider con OpenAI e Anthropic](/blog-images/using-zed-with-payperq/03-add-provider-menu.png)
3. **Add OpenAI-Compatible Provider.** Compila i campi:
   - **Provider Name:** `PayPerQ`
   - **API URL:** `https://api.ppq.ai/v1`
   - **API Key:** `<your PayPerQ API key>`. Il campo è mascherato e il modulo indica che la chiave viene salvata nel portachiavi di sistema, non in `settings.json`.
   - **Model Name:** `deepseek/deepseek-v4-flash`
   ![Modulo del provider compilato, chiave mascherata](/blog-images/using-zed-with-payperq/05-add-provider-form-filled.png)
4. **Lascia invariati gli altri campi.** Scorri in basso: tra i valori predefiniti del modulo risultano selezionate le opzioni **Supports tools** e **Supports /chat/completions**.
5. **Fai clic su Save Provider.** PayPerQ ora compare nell'elenco LLM Providers.
   ![Elenco LLM Providers con PayPerQ](/blog-images/using-zed-with-payperq/07-provider-saved.png)

> **Nota:** `deepseek/deepseek-v4-flash` è solo un esempio. Il catalogo di PayPerQ su [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) elenca tutti i modelli, in un formato diverso da quello di Zed: il valore `id` del catalogo corrisponde al **Model Name** di Zed. Al momento della stesura il prezzo è $0.09495 per 1M di token in input e $0.1899 per 1M di token in output; consulta il catalogo per i prezzi aggiornati.

> **Nota:** la documentazione di Zed afferma che "Non-empty environment variables take precedence over keychain values" (le variabili d'ambiente non vuote hanno la precedenza sui valori del portachiavi) e che, per i provider compatibili con OpenAI, la variabile è l'ID del provider in maiuscolo più `_API_KEY`. Se è impostata una variabile `PAYPERQ_API_KEY`, Zed la usa al posto della chiave che hai inserito.

### 4. Apri l'Agent Panel e controlla il modello

Apri l'Agent Panel: fai clic su **Open Agent Panel** nella schermata di benvenuto. Fai clic sul nome del modello in basso a destra nel pannello.

Il selettore mostra **PayPerQ** con `deepseek/deepseek-v4-flash` e un segno di spunta accanto. Se è selezionato un altro modello, fai clic su `deepseek/deepseek-v4-flash`.

![Selettore dei modelli con PayPerQ e deepseek/deepseek-v4-flash selezionati](/blog-images/using-zed-with-payperq/08-model-picker.png)

### 5. Invia un prompt di prova

Fai clic sulla casella dei messaggi nell'Agent Panel, digita questo prompt e premi Invio:

```
Read notes.txt and tell me the secret word.
```

Il thread mostra le righe degli strumenti (una ricerca di `notes.txt`, poi **Read file** `notes.txt`) e termina con la risposta **The secret word is pineapple.**

![L'Agent Panel risponde "The secret word is pineapple."](/blog-images/using-zed-with-payperq/09-test-answer.png)

La configurazione è completa: l'Agent Panel di Zed ora funziona con PayPerQ. Controlla quanto è costata ogni richiesta su [ppq.ai/account-activity](https://ppq.ai/account-activity). I modelli e i relativi prezzi sono nel catalogo su [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

### Risoluzione dei problemi

**All'avvio di Zed compare una finestra "Unsupported GPU".** Cosa è successo: Zed segnala "Zed uses Vulkan for rendering and requires a compatible GPU" e che stai usando una GPU emulata via software. Causa probabile: la macchina non ha una GPU o un driver compatibile con Vulkan (la documentazione Linux di Zed indica una GPU compatibile con Vulkan come requisito). Soluzione: installa un driver Vulkan per la tua GPU; il pulsante **Skip** della finestra prosegue con il rendering software, che secondo l'avviso sarà lento.

**L'Agent Panel mostra "Thinking" e una riga di strumento, poi si ferma dopo quella riga.** Cosa è successo: il modello ha iniziato il turno, ha chiamato uno strumento e il thread è terminato senza una risposta. Causa probabile: il modello selezionato non completa in Zed il turno con chiamata di strumenti (osservato con `qwen/qwen3.7-flash`). Soluzione: fai clic sul pulsante di stop, poi scegli un altro modello che nel catalogo riporti `tools` in `supported_parameters`, come `deepseek/deepseek-v4-flash`.

**Errore 401 "Invalid API key" dopo l'invio di un prompt.** Cosa è successo: PayPerQ ha rifiutato la chiave. Causa probabile: la chiave è stata digitata in modo errato nel modulo, oppure una variabile d'ambiente `PAYPERQ_API_KEY` sta sovrascrivendo la chiave salvata. Soluzione: copia di nuovo la chiave da [ppq.ai/api-docs](https://ppq.ai/api-docs), reinseriscila in **Settings → AI → LLM Providers → PayPerQ** e, se ne hai impostata una, rimuovi la variabile.

## Problemi?

Contattaci tramite il chatbot di assistenza clienti in basso a destra sul sito PayPerQ, sul nostro [canale Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o su [Discord](https://discord.gg/BmMntEShYg).

Questa guida è open source. Se un passaggio non funziona più, apri [la guida su GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-zed-with-payperq.md) e usa l'icona della matita per proporre una correzione, oppure [apri una issue](https://github.com/PayPerQ/ppq-integration-guides/issues); le modifiche vengono pubblicate dopo la revisione di un maintainer di PayPerQ.
