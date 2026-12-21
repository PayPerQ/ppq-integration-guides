## Was ist Buzz?

Buzz ist ein Workspace von Block, in dem Menschen und KI-Agenten sich dieselben Kanäle, Direktnachrichten und Projekte teilen. Mit der Desktop-App kannst du einer Community beitreten, in Kanälen chatten und Agenten wie Claude, Codex, Goose oder Pi auf deinem eigenen Computer ausführen, die dir direkt im Gespräch antworten.

Buzz bringt das Agent-Harness Goose mit. In dessen Einstellungen wählst du einen Modellanbieter und gibst seinen Schlüssel ein – so verbindet diese Anleitung Buzz mit PayPerQ. Der Buzz-Code ist Open Source und auf [github.com/block/buzz](https://github.com/block/buzz) und [github.com/block/buzz-app](https://github.com/block/buzz-app) verfügbar.

## Schritt-für-Schritt-Einrichtung

### 1. Voraussetzungen

- Ein PayPerQ-Konto und ein API-Schlüssel. Kopiere den Schlüssel von [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux oder Windows. Der Goose-Agent funktioniert auf allen drei Betriebssystemen.
- Eine Buzz-Community, der du beitreten kannst: ein Einladungslink oder die Adresse der Community und ein vorhandener privater Schlüssel (`nsec1…`). Die folgenden Schritte verwenden diesen Schlüssel zum Beitreten.

### 2. Buzz installieren

Führe einen Befehl aus: Lade das Paket `.deb` von der [Buzz-Releaseseite](https://github.com/block/buzz-app/releases) herunter (die Datei heißt `Buzz_<version>_amd64.deb`) und installiere es dann aus dem Ordner, in den du es heruntergeladen hast:

```bash
sudo apt install ./Buzz_<version>_amd64.deb
```

Das Paket installiert einen Befehl `Buzz`. Starte ihn:

```bash
Buzz
```

Das Buzz-Fenster öffnet sich mit einem gelben Begrüßungsbildschirm und drei Optionen: **I'm new to Buzz**, **I've used Buzz before** und **Join with an invite link**.

![Erster Startbildschirm von Buzz](/blog-images/using-buzz-with-payperq/01-first-launch.png)

> **macOS:** Lade die `.dmg` für deinen Mac von [buzz.xyz](https://buzz.xyz) oder der Releaseseite herunter und öffne sie.

> **Windows:** Lade `Buzz_<version>_x64_unsigned.exe` von der Releaseseite herunter und führe sie aus. Laut dem Buzz-README ist der Windows-Installer nicht signiert.

> **Alternative:** Die Linux-Releases enthalten außerdem ein AppImage (`Buzz_<version>_x86_64.AppImage`).

### 3. Einer Community beitreten

Beantworte die Eingabeaufforderungen der Reihe nach:

1. **Begrüßungsbildschirm.** Klicke auf **Join with an invite link**.
2. **Einer Community beitreten.** Füge den Einladungslink oder die Adresse deiner Community in **Community address or invite link** ein und klicke auf **Continue**.
3. **Mit deiner Community verbinden.** Klicke auf **Use an existing key**, um mit einem privaten Schlüssel fortzufahren.
   ![Mit einem vorhandenen Schlüssel mit der Community verbinden](/blog-images/using-buzz-with-payperq/05-connect-community-options.png)
4. **Privaten Schlüssel eingeben.** Füge deinen Schlüssel `nsec1…` in **Private key (nsec)** ein und klicke auf **Continue with this key**.
   ![Bildschirm zur Eingabe des privaten Schlüssels](/blog-images/using-buzz-with-payperq/06-private-key-field.png)
5. **Join Community.** Die Karte zeigt Name und Adresse der Community. Klicke auf **Join**.
6. **Profil einrichten.** Gib einen **Display name** ein und klicke auf **Continue**.
7. **Hauptfenster.** Wenn eine Tour „Meet the new sidebar“ geöffnet wird, schließe sie mit der Schaltfläche **×**. Die Seitenleiste listet nun **Activity**, **Agents** und **Create an agent** auf.

> **Hinweis:** Laut dem Buzz-README führt dich eine von Buzz gehostete Community zur Anmeldung, und bei jeder anderen Community kannst du das Konto auch mit **Use an existing key** überspringen. **Sign in with Builderlab** meldet dich stattdessen mit einem E-Mail-Konto an. **I'm new to Buzz** auf dem Begrüßungsbildschirm ist der Weg, um dieses Konto zu erstellen.

### 4. PayPerQ als Goose-Anbieter hinzufügen

Der Goose-Agent von Buzz bezieht seinen Modellanbieter und seinen Schlüssel aus **Settings → Agent setup → Harness defaults → Goose**. Beantworte die Eingabeaufforderungen der Reihe nach:

1. Klicke auf deinen Avatar in der oberen rechten Ecke, dann auf **Settings** und dann in der linken Liste auf **Agent setup**.
   ![Seite „Agent setup“ mit der Goose-Zeile](/blog-images/using-buzz-with-payperq/12-agent-setup-harness-defaults.png)
2. Klicke in der Zeile **Goose** auf **Set up Goose**.
3. Öffne die Liste **Provider**, tippe `openai` in das Suchfeld ein und wähle **OpenAI**.
4. **API key.** Füge `<your PayPerQ API key>` ein. Das Feld zeigt Punkte, nicht den Schlüssel.
   ![Maskiertes API-Key-Feld](/blog-images/using-buzz-with-payperq/19-key-masked.png)
5. **Host.** Gib `https://api.ppq.ai` ein. Lasse **Base URL** und die anderen optionalen Felder leer.
   ![Felder des OpenAI-Anbieters](/blog-images/using-buzz-with-payperq/16-openai-provider-fields.png)
6. Klicke auf **Save defaults**. Der Dialog schließt sich und die Zeile **Goose** zeigt nun ein **Default model**.
   ![Gespeicherte Goose-Standardwerte](/blog-images/using-buzz-with-payperq/20-goose-defaults-saved.png)

> **Hinweis:** Das Feld **Host** ist die Adresse des Anbieters, standardmäßig `https://api.openai.com`. Wenn du sie durch `https://api.ppq.ai` ersetzt, gehen die Anfragen des Agenten an PayPerQ.

### 5. Agenten erstellen

1. Schließe **Settings**, öffne **Agents** in der Seitenleiste und klicke auf **Create your first agent**. Der Dialog **Create agent** öffnet sich.
   ![Dialog „Create agent“](/blog-images/using-buzz-with-payperq/26-create-agent-dialog.png)
2. **Name.** Gib `PPQ Goose` ein.
3. **Harness.** Der Dialog startet mit ausgewähltem **Builderlab**. Öffne das Menü **Harness** und wähle **Goose** unter **Local**. Die Zeile **Model** zeigt ein Standardmodell.
   ![Goose als Harness ausgewählt](/blog-images/using-buzz-with-payperq/29-goose-harness-selected.png)
4. Klicke auf **Create agent**. Das Profil des Agenten öffnet sich auf der rechten Seite.

### 6. Modell auswählen

Im Profil des Agenten, im Tab **Identity**:

1. Öffne das Menü **Model** und wähle **Custom model**.
2. Gib die Modell-ID `moonshotai/kimi-k3.1-pro` ein und klicke auf **Use model**.
3. Klicke auf **Save**; die Schaltfläche befindet sich unten im Profil.

> **Hinweis:** `moonshotai/kimi-k3.1-pro` kostet zum Zeitpunkt der Erstellung dieser Anleitung $2.11 pro 1 Mio. Eingabe-Tokens und $10.55 pro 1 Mio. Ausgabe-Tokens. Aktuelle Preise findest du unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Hinweis:** Die IDs im Menü **Model** stammen aus dem PayPerQ-Katalog unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models); das Feld `id` eines Katalogeintrags ist die Modell-ID, die du eingibst. Ein Goose-Agent postet seine Antwort im Chat, indem er das Tool `send` von Buzz aufruft. Wähle daher ein Modell, dessen Katalogeintrag `tools` in `supported_parameters` aufführt.

### 7. Anbieter und Modell des Agenten prüfen

Lies im Profil des Agenten den Tab **Identity**. Dort muss **Harness: Goose**, **Provider: OpenAI** und **Model: moonshotai/kimi-k3.1-pro** stehen.

![Agentenprofil mit Goose, OpenAI und dem Modell](/blog-images/using-buzz-with-payperq/54-profile-gpt-5.4-mini-saved.png)

### 8. Einen Test-Prompt senden

1. Klicke unten in der linken Seitenleiste auf **+** und wähle **New chat**. Im Nachrichtenfeld ist **PPQ Goose** getaggt.
2. Tippe den Prompt ein und drücke dann die Eingabetaste:

```text
Reply with the word OK
```

3. Warte auf die Antwort. **PPQ Goose** antwortet mit **OK** im Chat.

![Chat-Antwort des Agenten PPQ Goose](/blog-images/using-buzz-with-payperq/55-new-chat-answer-ok.png)

Die Einrichtung ist abgeschlossen: Der Goose-Agent von Buzz läuft jetzt auf PayPerQ. Was die einzelnen Anfragen gekostet haben, kannst du unter [ppq.ai/account-activity](https://ppq.ai/account-activity) prüfen. Um ein anderes Modell zu verwenden, ändere **Model** im Profil des Agenten, klicke auf **Save** und starte einen **New chat**.

### Fehlerbehebung

**`Couldn't sign in. Sign-in did not finish. Try again.` nach dem Klick auf I'm new to Buzz.** Was passiert ist: Die Anmeldung für ein neues Konto wurde nicht abgeschlossen. Wahrscheinliche Ursache: Die Anmeldung läuft in einem Browser, und kein Browser hat sie abgeschlossen. Lösung: Gehe zurück, schließe die Anmeldung in einem Browser ab oder verwende wie in Schritt 3 **Join with an invite link** und **Use an existing key**.

**Der Chat zeigt deine Nachricht, aber es erscheint keine Antwort des Agenten.** Was passiert ist: Das Modell hat reinen Text zurückgegeben, ohne das Tool `send` von Buzz aufzurufen, sodass nichts in den Chat gepostet wurde. Wahrscheinliche Ursache: Das ausgewählte Modell ruft Tools nicht zuverlässig auf. Lösung: Setze **Model** im Profil des Agenten auf `moonshotai/kimi-k3.1-pro`, klicke auf **Save** und starte einen **New chat**. Eine bereits bestehende Unterhaltung verwendet möglicherweise weiterhin das Modell, mit dem sie begonnen wurde.

**`Goose's provider rejected its API key or sign-in.` erscheint in der Unterhaltung, oder Buzz meldet, dass Goose ein API-Schlüssel fehlt.** Was passiert ist: Goose konnte sich beim Anbieter nicht authentifizieren. Wahrscheinliche Ursache: Der Schlüssel in **Settings → Agent setup → Goose** fehlt oder enthält einen Tippfehler. Lösung: Öffne diesen Dialog erneut, füge `<your PayPerQ API key>` von [ppq.ai/api-docs](https://ppq.ai/api-docs) in **API key** ein und klicke auf **Save defaults**.

## Probleme?

Kontaktiere uns bitte über den Chatbot für Kundenkommunikation unten rechts auf der PayPerQ-Website, in unserem [Telegram-Kanal](https://t.me/+ZjJDTazIrV0zNDFh) oder auf [Discord](https://discord.gg/BmMntEShYg).

Diese Anleitung ist Open Source. Wenn ein Schritt nicht mehr funktioniert, öffne [die Anleitung auf GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-buzz-with-payperq.md) und nutze das Stift-Symbol, um eine Korrektur vorzuschlagen, oder [öffne ein Issue](https://github.com/PayPerQ/ppq-integration-guides/issues); Änderungen gehen nach der Prüfung durch einen PayPerQ-Maintainer online.
