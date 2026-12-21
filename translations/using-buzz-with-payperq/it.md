## Che cos'è Buzz?

Buzz è uno workspace di Block in cui persone e agenti AI condividono gli stessi canali, i messaggi diretti e i progetti. La sua app desktop consente di unirsi a una community, chattare nei canali ed eseguire sul proprio computer agenti come Claude, Codex, Goose o Pi, che ti rispondono direttamente nella conversazione.

Buzz include l'harness dell'agente Goose. Nelle sue impostazioni si sceglie un provider di modelli e si inserisce la relativa chiave: è così che questa guida collega Buzz a PayPerQ. Il codice di Buzz è open source su [github.com/block/buzz](https://github.com/block/buzz) e [github.com/block/buzz-app](https://github.com/block/buzz-app).

## Configurazione passo passo

### 1. Prerequisiti

- Un account PayPerQ e una chiave API. Copia la chiave da [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux o Windows. L'agente Goose funziona su tutti e tre.
- Una community Buzz a cui unirsi: un link di invito o l'indirizzo della community, e una chiave privata esistente (`nsec1…`). I passaggi che seguono usano quella chiave per unirsi.

### 2. Installa Buzz

Esegui questo comando: scarica il pacchetto `.deb` dalla [pagina delle release di Buzz](https://github.com/block/buzz-app/releases) (il file si chiama `Buzz_<version>_amd64.deb`), poi installalo dalla cartella in cui l'hai scaricato:

```bash
sudo apt install ./Buzz_<version>_amd64.deb
```

Il pacchetto installa un comando `Buzz`. Avvialo:

```bash
Buzz
```

La finestra di Buzz si apre su una schermata di benvenuto gialla con tre opzioni: **I'm new to Buzz**, **I've used Buzz before** e **Join with an invite link**.

![Schermata di primo avvio di Buzz](/blog-images/using-buzz-with-payperq/01-first-launch.png)

> **macOS:** scarica il file `.dmg` per il tuo Mac da [buzz.xyz](https://buzz.xyz) o dalla pagina delle release e aprilo.

> **Windows:** scarica `Buzz_<version>_x64_unsigned.exe` dalla pagina delle release ed eseguilo. Il README di Buzz indica che l'installer per Windows non è firmato.

> **Alternativa:** le release per Linux includono anche un AppImage (`Buzz_<version>_x86_64.AppImage`).

### 3. Unisciti a una community

Rispondi ai prompt in ordine:

1. **Schermata di benvenuto.** Fai clic su **Join with an invite link**.
2. **Join a community.** Incolla il link di invito o l'indirizzo della tua community in **Community address or invite link** e fai clic su **Continue**.
3. **Connect to your community.** Fai clic su **Use an existing key** per continuare con una chiave privata.
   ![Connessione alla community con una chiave esistente](/blog-images/using-buzz-with-payperq/05-connect-community-options.png)
4. **Enter your private key.** Incolla la tua chiave `nsec1…` in **Private key (nsec)** e fai clic su **Continue with this key**.
   ![Schermata di inserimento della chiave privata](/blog-images/using-buzz-with-payperq/06-private-key-field.png)
5. **Join Community.** La scheda mostra il nome e l'indirizzo della community. Fai clic su **Join**.
6. **Set up your profile.** Digita un **Display name** e fai clic su **Continue**.
7. **Finestra principale.** Se si apre il tour "Meet the new sidebar", chiudilo con il pulsante **×**. La barra laterale ora elenca **Activity**, **Agents** e **Create an agent**.

> **Nota:** Il README di Buzz indica che una community ospitata da Buzz porta alla schermata di accesso e che qualsiasi altra community permette comunque di saltare l'account con **Use an existing key**. **Sign in with Builderlab** accede invece con un account email. **I'm new to Buzz** nella schermata di benvenuto è la voce da scegliere per creare quell'account.

### 4. Aggiungi PayPerQ come provider di Goose

L'agente Goose di Buzz prende il provider del modello e la chiave da **Settings → Agent setup → Harness defaults → Goose**. Rispondi ai prompt in ordine:

1. Fai clic sul tuo avatar nell'angolo in alto a destra, poi su **Settings**, quindi su **Agent setup** nell'elenco a sinistra.
   ![Pagina Agent setup con la riga Goose](/blog-images/using-buzz-with-payperq/12-agent-setup-harness-defaults.png)
2. Nella riga **Goose**, fai clic su **Set up Goose**.
3. Apri l'elenco **Provider**, digita `openai` nella casella di ricerca e scegli **OpenAI**.
4. **API key.** Incolla `<your PayPerQ API key>`. Il campo mostra dei puntini, non la chiave.
   ![Campo API key mascherato](/blog-images/using-buzz-with-payperq/19-key-masked.png)
5. **Host.** Digita `https://api.ppq.ai`. Lascia vuoti **Base URL** e gli altri campi facoltativi.
   ![Campi del provider OpenAI](/blog-images/using-buzz-with-payperq/16-openai-provider-fields.png)
6. Fai clic su **Save defaults**. La finestra di dialogo si chiude e la riga **Goose** ora mostra un **Default model**.
   ![Default di Goose salvati](/blog-images/using-buzz-with-payperq/20-goose-defaults-saved.png)

> **Nota:** Il campo **Host** è l'indirizzo del provider, `https://api.openai.com` per impostazione predefinita. Sostituirlo con `https://api.ppq.ai` invia le richieste dell'agente a PayPerQ.

### 5. Crea un agente

1. Chiudi **Settings**, apri **Agents** nella barra laterale e fai clic su **Create your first agent**. Si apre la finestra di dialogo **Create agent**.
   ![Finestra di dialogo Create agent](/blog-images/using-buzz-with-payperq/26-create-agent-dialog.png)
2. **Name.** Digita `PPQ Goose`.
3. **Harness.** La finestra di dialogo si apre con **Builderlab** selezionato. Apri il menu **Harness** e scegli **Goose** in **Local**. La riga **Model** mostra un modello predefinito.
   ![Goose selezionato come harness](/blog-images/using-buzz-with-payperq/29-goose-harness-selected.png)
4. Fai clic su **Create agent**. Il profilo dell'agente si apre a destra.

### 6. Scegli un modello

Nel profilo dell'agente, nella scheda **Identity**:

1. Apri il menu **Model** e scegli **Custom model**.
2. Digita l'ID del modello `moonshotai/kimi-k3.1-pro` e fai clic su **Use model**.
3. Fai clic su **Save**, che compare in fondo al profilo.

> **Nota:** Al momento della stesura, `moonshotai/kimi-k3.1-pro` costa $2.11 per 1M di token in input e $10.55 per 1M di token in output. Vedi [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) per i prezzi attuali.

> **Nota:** Gli ID nel menu **Model** provengono dal catalogo di PayPerQ su [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models); il campo `id` di una voce del catalogo è l'ID del modello da digitare. Un agente Goose pubblica la propria risposta nella chat chiamando lo strumento `send` di Buzz, quindi scegli un modello la cui voce nel catalogo elenchi `tools` in `supported_parameters`.

### 7. Controlla il provider e il modello dell'agente

Nel profilo dell'agente, leggi la scheda **Identity**. Deve mostrare **Harness: Goose**, **Provider: OpenAI** e **Model: moonshotai/kimi-k3.1-pro**.

![Profilo dell'agente con Goose, OpenAI e il modello](/blog-images/using-buzz-with-payperq/54-profile-gpt-5.4-mini-saved.png)

### 8. Invia un prompt di prova

1. Fai clic su **+** in fondo alla barra laterale sinistra e scegli **New chat**. **PPQ Goose** è taggato nella casella del messaggio.
2. Digita il prompt, poi premi Invio:

```text
Reply with the word OK
```

3. Attendi la risposta. **PPQ Goose** risponde **OK** nella chat.

![Risposta in chat dall'agente PPQ Goose](/blog-images/using-buzz-with-payperq/55-new-chat-answer-ok.png)

La configurazione è completa: l'agente Goose di Buzz ora funziona su PayPerQ. Controlla quanto è costata ogni richiesta su [ppq.ai/account-activity](https://ppq.ai/account-activity). Per usare un altro modello, cambia **Model** nel profilo dell'agente, fai clic su **Save** e avvia una **New chat**.

### Risoluzione dei problemi

**`Couldn't sign in. Sign-in did not finish. Try again.` dopo aver fatto clic su I'm new to Buzz.** Che cosa è successo: l'accesso per un nuovo account non è andato a buon fine. Causa probabile: l'accesso avviene in un browser e nessun browser lo ha completato. Soluzione: torna indietro, completa l'accesso in un browser, oppure usa **Join with an invite link** e **Use an existing key** come nel passaggio 3.

**La chat mostra il tuo messaggio ma non compare alcuna risposta dell'agente.** Che cosa è successo: il modello ha restituito testo semplice senza chiamare lo strumento `send` di Buzz, quindi nulla è stato pubblicato nella chat. Causa probabile: il modello selezionato non chiama in modo affidabile gli strumenti. Soluzione: imposta **Model** su `moonshotai/kimi-k3.1-pro` nel profilo dell'agente, fai clic su **Save** e avvia una **New chat**. Una conversazione già esistente potrebbe continuare a usare il modello con cui è iniziata.

**`Goose's provider rejected its API key or sign-in.` compare nella conversazione, oppure Buzz dice che a Goose manca una chiave API.** Che cosa è successo: Goose non è riuscito ad autenticarsi con il provider. Causa probabile: la chiave in **Settings → Agent setup → Goose** manca o contiene un errore di battitura. Soluzione: riapri quella finestra di dialogo, incolla `<your PayPerQ API key>` da [ppq.ai/api-docs](https://ppq.ai/api-docs) in **API key** e fai clic su **Save defaults**.

## Problemi?

Contattaci tramite il chatbot di assistenza clienti in basso a destra nel sito PayPerQ, nel nostro [canale Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o su [Discord](https://discord.gg/BmMntEShYg).

Questa guida è open source. Se un passaggio non funziona più, apri [la guida su GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-buzz-with-payperq.md) e usa l'icona della matita per proporre una correzione, oppure [apri una issue](https://github.com/PayPerQ/ppq-integration-guides/issues); le modifiche vengono pubblicate dopo la revisione di un maintainer di PayPerQ.
