## Was ist DeepSeek Harness?

DeepSeek Harness (`dsh`) ist ein Open-Source-Agent-Harness von DeepSeek AI. Es folgt einer „Everything-is-a-Plugin“-Architektur, die von Cordis angetrieben wird, und läuft als Desktop-App oder als Web UI, die Sie über die Kommandozeile starten.

In einer Sitzung kann der Agent Dateien in einem von Ihnen gewählten Workspace lesen und bearbeiten, Befehle ausführen, Aufgaben delegieren und einen Plan führen. Das Projekt befindet sich in der Developer Preview, und die README warnt vor Änderungen, die die Kompatibilität brechen.

Diese Anleitung startet die Web UI mit `npx` und fügt PayPerQ als benutzerdefinierten Modellanbieter hinzu, sodass der Agent mit PayPerQ-Modellen arbeitet.

## Schritt-für-Schritt-Einrichtung

### 1. Voraussetzungen

- Ein PayPerQ-Konto und ein API-Schlüssel. Melden Sie sich unter [ppq.ai](https://ppq.ai) an, öffnen Sie [ppq.ai/api-docs](https://ppq.ai/api-docs) und kopieren Sie den Schlüssel aus dem Feld „Your API Key“. Weitere Schlüssel können Sie unter [ppq.ai/api-keys](https://ppq.ai/api-keys) erstellen.
- Node.js 24.22.3 oder neuer, oder 26.13.1 oder neuer. Das sind die Versionen, die das Paket `@deepseek-ai/dsh` in seinem Feld `engines` auf npm angibt.

Prüfen Sie Ihre Node.js-Version, indem Sie diesen Befehl in einem Terminal ausführen:

```bash
node -v
```

Die Ausgabe lautet `v24.22.3` oder höher (oder `v26.13.1` oder höher).

> **Hinweis:** Laut dem Sicherheitshinweis von DeepSeek Harness kann das Programm vom Modell erzeugte Befehle ausführen. Empfohlen werden eine Wegwerf-VM, ein Container oder eine dedizierte Umgebung mit den geringstmöglichen Berechtigungen.

### 2. DeepSeek Harness starten

Öffnen Sie ein Terminal im Ordner des Projekts, in dem der Agent arbeiten soll, und führen Sie dann einen Befehl aus:

```bash
npx @deepseek-ai/dsh web --no-open
```

1. **Ok to proceed? (y)** npx bietet an, `@deepseek-ai/dsh` zu installieren. Geben Sie `y` ein und drücken Sie die Eingabetaste.
   ![npx fragt, ob @deepseek-ai/dsh installiert werden soll](/blog-images/using-deepseek-harness-with-payperq/01-npx-proceed-prompt.png)
2. Der Server startet und gibt eine Zeile wie `dsh web: http://127.0.0.1:3080/?token=...` aus. Lassen Sie dieses Terminal geöffnet.
   ![dsh gibt die Adresse der Web UI aus](/blog-images/using-deepseek-harness-with-payperq/02-server-started.png)

Öffnen Sie die ausgegebene Adresse in Ihrem Browser.

> **Tipp:** Ohne `--no-open` öffnet der Befehl laut README bei einem lokalen Start die Web UI in Ihrem Standardbrowser.

### 3. Willkommensdialoge schließen

1. **Preview Notice.** Klicken Sie auf **Continue**.
   ![Dialog „Preview Notice“](/blog-images/using-deepseek-harness-with-payperq/04-preview-notice.png)
2. **Get started.** Der Dialog bietet **Add API Key** oder **Sign in** für ein DeepSeek-Konto an. Klicken Sie auf **Add API Key** und im nächsten Dialog auf **Configure later**. PayPerQ fügen Sie im nächsten Schritt hinzu.
   ![Dialog „Get started“](/blog-images/using-deepseek-harness-with-payperq/05-get-started-dialog.png)

> **Hinweis:** Wenn ein Toast „Unable to create default workspace. Use Choose workspace to select a folder.“ anzeigt, ignorieren Sie ihn: Den Workspace wählen Sie in Schritt 5.

### 4. PayPerQ als Modellanbieter hinzufügen

Verwenden Sie in diesem Schritt die Web UI. Den eingegebenen Schlüssel speichert DeepSeek Harness selbst (laut Dokumentation sind Schlüssel nur schreibbar und werden in `$DSH_HOME/.credentials.yaml` abgelegt), sodass Sie keine Umgebungsvariable benötigen.

1. Klicken Sie unten in der linken Seitenleiste auf **More** und dann auf **Settings**.
   ![Menü „More“ mit Settings](/blog-images/using-deepseek-harness-with-payperq/07-settings-menu.png)
2. Öffnen Sie **Models** und klicken Sie auf **Add model provider**.
3. Wechseln Sie auf der Karte zum Tab **Custom model API** und füllen Sie die Felder aus:
   - **Provider ID:** `payperq`
   - **Display name:** `PayPerQ`
   - **API protocol:** **OpenAI Chat Completions**
   - **Base URL:** `https://api.ppq.ai/v1`
   - **API key:** `<your PayPerQ API key>` (das Feld ist maskiert)
   ![Ausgefülltes Formular „Custom model API“](/blog-images/using-deepseek-harness-with-payperq/09-custom-form-filled.png)
4. Klicken Sie unter **Models** auf **Fetch available models**. Es öffnet sich eine durchsuchbare Liste des PayPerQ-Katalogs, in der alle Modelle angehakt sind.
5. Klicken Sie auf **Deselect all**, geben Sie `deepseek-v4-flash` in das Suchfeld ein und haken Sie `deepseek/deepseek-v4-flash` an.
   ![Liste „Choose models“ mit angehaktem deepseek/deepseek-v4-flash](/blog-images/using-deepseek-harness-with-payperq/10-choose-models.png)
6. Klicken Sie auf **Update list**. Das Formular listet nun das Modell `deepseek/deepseek-v4-flash` („DeepSeek V4 Flash 0423“).
7. Klicken Sie auf **Create provider**. Die Seite „Models“ listet **PayPerQ** mit dem Label **Custom** neben der Karte „DeepSeek API“.
   ![PayPerQ auf der Seite „Models“ aufgelistet](/blog-images/using-deepseek-harness-with-payperq/12-provider-created.png)

> **Hinweis:** `deepseek/deepseek-v4-flash` kostet zum Zeitpunkt der Erstellung $0.09495 pro 1 Mio. Eingabe-Tokens und $0.1899 pro 1 Mio. Ausgabe-Tokens. Aktuelle Preise finden Sie unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Hinweis:** Das Modell ist nur ein Beispiel. Die vollständige Liste der PayPerQ-Modelle finden Sie unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). DeepSeek Harness liest diesen Katalog über **Fetch available models** ein; in dessen Liste ist `id` der Modellname, den Sie anhaken, und der Katalogeintrag `name` die Bezeichnung, die in der Modellauswahl angezeigt wird. Eine Modell-ID können Sie auch manuell mit **Add model** hinzufügen.

### 5. Workspace auswählen

Das Sitzungsfeld bleibt deaktiviert, bis ein Workspace ausgewählt ist.

1. Schließen Sie die Einstellungen und klicken Sie über dem Nachrichtenfeld auf **Choose workspace**.
2. Klicken Sie in **Select Workspace Directory** auf Ihren Projektordner und dann auf **Open**.
   ![Dialog „Select Workspace Directory“](/blog-images/using-deepseek-harness-with-payperq/13-select-workspace.png)

### 6. Das PayPerQ-Modell auswählen

Klicken Sie unten rechts im Nachrichtenfeld auf **Select model**. Die Liste zeigt eine Gruppe **PayPerQ** mit **DeepSeek V4 Flash 0423**. Klicken Sie darauf.

![Modellauswahl mit PayPerQ und DeepSeek V4 Flash 0423](/blog-images/using-deepseek-harness-with-payperq/14-model-picker.png)

Die Schaltfläche zeigt nun **DeepSeek V4 Flash 0423**. Mit der Auswahl eines Modells wird es auch zum Standard für neue Sitzungen.

### 7. Einen Test-Prompt senden

Erstellen Sie in Ihrem Workspace-Ordner eine Datei namens `hello.txt` mit einer Textzeile. Geben Sie dann diesen Prompt im Nachrichtenfeld ein und drücken Sie die Eingabetaste:

```text
Read hello.txt and tell me what it says.
```

Der Agent liest die Datei, und die Antwort zitiert deren Text, darüber steht „Completed“.

![Der Agent liest hello.txt und antwortet](/blog-images/using-deepseek-harness-with-payperq/15-test-answer.png)

Die Einrichtung ist abgeschlossen. Was jede Anfrage gekostet hat, sehen Sie auf Ihrer [PayPerQ-Kontoaktivitätsseite](https://ppq.ai/account-activity). Um ein anderes Modell zu verwenden, fügen Sie es unter **Settings → Models** hinzu, indem Sie den PayPerQ-Anbieter bearbeiten, und wählen es in der Modellauswahl aus.

### Fehlerbehebung

**`Cannot find module '.../node_modules/openai/index.mjs'` mit `PI_AI_ERROR` nach dem Senden eines Prompts.** Was passiert ist: Der Durchlauf ist fehlgeschlagen, bevor eine Anfrage DeepSeek Harness verlassen hat. Wahrscheinliche Ursache: Eine unterbrochene `npx`-Installation hat ein unvollständiges Paket im npm-Cache hinterlassen. Lösung: Beenden Sie den Server mit Strg+C, löschen Sie den Ordner `_npx` in Ihrem npm-Cache-Verzeichnis, führen Sie `npx @deepseek-ai/dsh web --no-open` erneut aus und öffnen Sie die neue Adresse.

**Fetch available models liefert 401.** Was passiert ist: Der Endpunkt hat den Schlüssel abgelehnt. Wahrscheinliche Ursache: Der Schlüssel wurde falsch eingegeben oder widerrufen. Lösung: Fügen Sie den Schlüssel erneut von [ppq.ai/api-docs](https://ppq.ai/api-docs) ein. Laut der Dokumentation von DeepSeek Harness sendet die Modellerkennung `GET {baseURL}/models` mit einem Bearer-Schlüssel; bleibt die Liste leer, fügen Sie die Modell-ID manuell mit **Add model** hinzu.

**`UNKNOWN_MODEL`.** Was passiert ist: Das ausgewählte Modell ist nicht konfiguriert. Lösung: Wählen Sie in der Modellauswahl ein konfiguriertes Modell aus oder fügen Sie das fehlende Modell zum PayPerQ-Anbieter hinzu (Dokumentation von DeepSeek Harness).

**Das Nachrichtenfeld zeigt „Select model“ und nimmt keine Eingabe an.** Was passiert ist: Es ist kein Standardmodell gesetzt, oder dessen Anbieter wurde gelöscht (Dokumentation von DeepSeek Harness). Lösung: Wählen Sie in der Modellauswahl ein Modell aus.

## Probleme?

Bitte kontaktieren Sie uns über den Kunden-Chatbot unten rechts auf der PayPerQ-Website, in unserem [Telegram-Kanal](https://t.me/+ZjJDTazIrV0zNDFh) oder auf [Discord](https://discord.gg/BmMntEShYg).

Diese Anleitung ist Open Source. Wenn ein Schritt nicht mehr funktioniert, öffnen Sie [die Anleitung auf GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-deepseek-harness-with-payperq.md) und schlagen Sie über das Stiftsymbol eine Korrektur vor, oder [eröffnen Sie ein Issue](https://github.com/PayPerQ/ppq-integration-guides/issues); Änderungen gehen live, nachdem ein PayPerQ-Maintainer sie geprüft hat.
