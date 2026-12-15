## Was ist Zed?

[Zed](https://zed.dev) ist ein Code-Editor von Zed Industries, entwickelt für hohe Geschwindigkeit und Zusammenarbeit in Echtzeit (Multiplayer). Er hat ein integriertes Agent Panel, in dem ein KI-Agent die Dateien deines geöffneten Projekts lesen und bearbeiten kann.

In Zed kannst du einen eigenen Modellanbieter hinzufügen: jeden OpenAI-kompatiblen Endpunkt mit einer Basis-URL, einer Modell-ID und einem API-Schlüssel. In dieser Anleitung fügen wir PayPerQ auf diese Weise hinzu, sodass das Agent Panel mit PayPerQ-Modellen läuft.

## Schritt-für-Schritt-Einrichtung

### Voraussetzungen

- Ein PayPerQ-Konto und ein API-Schlüssel von [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Laut der offiziellen Zed-Dokumentation werden macOS 12.0 oder neuer, Windows 10 (1903+) oder 11 sowie Linux unterstützt. Unter Linux verlangt die Dokumentation eine Vulkan-kompatible GPU und ein Secret Desktop Portal (den System-Schlüsselbund, in dem Zed den Schlüssel speichert).

### 1. Zed installieren

Führe in einem Terminal einen Befehl aus:

```
curl -f https://zed.dev/install.sh | sh
```

Das Installationsprogramm lädt Zed herunter und gibt `To run Zed from your terminal, you must add ~/.local/bin to your PATH` aus. Die nächsten Schritte starten Zed über seinen vollständigen Pfad, du kannst diese Zeile also ignorieren.

> **macOS:** Laut Zed-Dokumentation gibt es einen Download unter [zed.dev/download](https://zed.dev/download) oder `brew install --cask zed`.

> **Windows:** Laut Zed-Dokumentation gibt es einen Download unter [zed.dev/download](https://zed.dev/download) oder `winget install -e --id ZedIndustries.Zed`.

Prüfe die Installation mit einem Befehl:

```
~/.local/bin/zed --version
```

Er gibt eine Zeile aus, die mit `Zed` und der Versionsnummer beginnt.

### 2. Ein Projekt in Zed öffnen

Lege in deinem Home-Ordner einen Ordner namens `demo` an und darin eine Textdatei `notes.txt` mit der Zeile `The secret word is pineapple.` Du verwendest sie für den Test-Prompt in Schritt 5.

> **Windows:** `~` ist dein Benutzerordner, die Datei liegt also unter `%USERPROFILE%\demo\notes.txt`.

Öffne den Ordner mit einem Befehl in Zed:

```
~/.local/bin/zed ~/demo
```

> **macOS / Windows:** Starte Zed über die installierte App, wähle auf dem Startbildschirm **Open Project** und wähle dann den Ordner `demo` aus.

Beantworte die angezeigten Abfragen:

1. **Welcome to Zed (nur beim ersten Start).** Wähle ein Theme und eine Tastenbelegung oder belasse die Standardwerte und klicke dann auf **Finish Setup**.
2. **Unrecognized Project / Restricted Mode.** Klicke auf **Trust and Continue**.
   ![Restricted-Mode-Abfrage für den Demo-Ordner](/blog-images/using-zed-with-payperq/evidence-10-restricted-mode-prompt.png)

Zed öffnet das Projekt `demo` mit `notes.txt` in der Dateiliste.

### 3. PayPerQ als Anbieter hinzufügen

Öffne die Befehlspalette, führe **`agent: open settings`** aus und gehe die Bildschirme der Reihe nach durch:

1. **Settings → AI.** Klicke neben **LLM Providers** auf **Configure**.
   ![Seite „Settings AI“ mit der Zeile „LLM Providers“](/blog-images/using-zed-with-payperq/01-settings-ai-page.png)
2. **LLM Providers.** Klicke oben rechts auf **Add Provider** und wähle unter *Compatible APIs* den Eintrag **OpenAI**.
   ![Menü „Add Provider“ mit OpenAI und Anthropic](/blog-images/using-zed-with-payperq/03-add-provider-menu.png)
3. **Add OpenAI-Compatible Provider.** Fülle die Felder aus:
   - **Provider Name:** `PayPerQ`
   - **API URL:** `https://api.ppq.ai/v1`
   - **API Key:** `<your PayPerQ API key>`. Das Feld ist maskiert, und das Formular weist darauf hin, dass der Schlüssel im System-Schlüsselbund gespeichert wird und nicht in `settings.json`.
   - **Model Name:** `deepseek/deepseek-v4-flash`
   ![Ausgefülltes Formular zum Hinzufügen des Anbieters, Schlüssel maskiert](/blog-images/using-zed-with-payperq/05-add-provider-form-filled.png)
4. **Lass die übrigen Felder unverändert.** Scrolle nach unten: Standardmäßig sind im Formular **Supports tools** und **Supports /chat/completions** angehakt.
5. **Klicke auf Save Provider.** PayPerQ erscheint nun in der Liste der LLM Providers.
   ![Liste der LLM Providers mit PayPerQ](/blog-images/using-zed-with-payperq/07-provider-saved.png)

> **Hinweis:** `deepseek/deepseek-v4-flash` ist ein Beispiel. Der PayPerQ-Katalog unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) listet alle Modelle auf, in einem anderen Format als Zed: Die Katalog-`id` ist der **Model Name** in Zed. Der Preis beträgt zum Zeitpunkt des Schreibens $0.09495 pro 1 Mio. Eingabe-Tokens und $0.1899 pro 1 Mio. Ausgabe-Tokens; aktuelle Preise findest du im Katalog.

> **Hinweis:** In der Zed-Dokumentation heißt es: „Non-empty environment variables take precedence over keychain values“ (nicht leere Umgebungsvariablen haben Vorrang vor Werten aus dem Schlüsselbund). Bei OpenAI-kompatiblen Anbietern ist die Variable die Anbieter-ID in Großbuchstaben plus `_API_KEY`. Ist eine Variable `PAYPERQ_API_KEY` gesetzt, verwendet Zed diese statt des Schlüssels, den du eingegeben hast.

### 4. Das Agent Panel öffnen und das Modell prüfen

Öffne das Agent Panel: Klicke auf dem Startbildschirm auf **Open Agent Panel**. Klicke unten rechts im Panel auf den Modellnamen.

Die Auswahl listet **PayPerQ** mit `deepseek/deepseek-v4-flash` und einem Häkchen daneben. Ist ein anderes Modell ausgewählt, klicke auf `deepseek/deepseek-v4-flash`.

![Modellauswahl mit PayPerQ und ausgewähltem deepseek/deepseek-v4-flash](/blog-images/using-zed-with-payperq/08-model-picker.png)

### 5. Einen Test-Prompt senden

Klicke in das Nachrichtenfeld im Agent Panel, gib diesen Prompt ein und drücke die Eingabetaste:

```
Read notes.txt and tell me the secret word.
```

Der Thread zeigt Tool-Zeilen (eine Suche nach `notes.txt`, dann **Read file** `notes.txt`) und endet mit der Antwort **The secret word is pineapple.**

![Agent Panel antwortet „The secret word is pineapple.“](/blog-images/using-zed-with-payperq/09-test-answer.png)

Die Einrichtung ist abgeschlossen: Das Agent Panel von Zed läuft jetzt mit PayPerQ. Was jede Anfrage gekostet hat, siehst du unter [ppq.ai/account-activity](https://ppq.ai/account-activity). Modelle und ihre Preise findest du im Katalog unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

### Fehlerbehebung

**Beim Start von Zed erscheint ein Dialog „Unsupported GPU“.** Was passiert ist: Zed meldet „Zed uses Vulkan for rendering and requires a compatible GPU“ und dass du eine softwareemulierte GPU verwendest. Wahrscheinliche Ursache: Der Rechner hat keine Vulkan-fähige GPU oder keinen entsprechenden Treiber (die Linux-Dokumentation von Zed nennt eine Vulkan-kompatible GPU als Voraussetzung). Lösung: Installiere einen Vulkan-Treiber für deine GPU; die Schaltfläche **Skip** im Dialog fährt mit Software-Rendering fort, das laut Warnung langsam sein wird.

**Das Agent Panel zeigt „Thinking“ und eine Tool-Zeile und stoppt nach einer Tool-Zeile.** Was passiert ist: Das Modell hat den Durchlauf begonnen, ein Tool aufgerufen, und der Thread endete ohne Antwort. Wahrscheinliche Ursache: Das ausgewählte Modell schließt den Tool-Calling-Durchlauf in Zed nicht ab (beobachtet bei `qwen/qwen3.7-flash`). Lösung: Klicke auf die Stopp-Schaltfläche und wähle dann ein anderes Modell, das im Katalog `tools` in `supported_parameters` aufführt, zum Beispiel `deepseek/deepseek-v4-flash`.

**Nach dem Senden eines Prompts erscheint der Fehler 401 „Invalid API key“.** Was passiert ist: PayPerQ hat den Schlüssel abgelehnt. Wahrscheinliche Ursache: Der Schlüssel wurde im Formular falsch eingegeben, oder eine Umgebungsvariable `PAYPERQ_API_KEY` überschreibt den gespeicherten Schlüssel. Lösung: Kopiere den Schlüssel erneut von [ppq.ai/api-docs](https://ppq.ai/api-docs), gib ihn unter **Settings → AI → LLM Providers → PayPerQ** neu ein und entferne die Variable, falls du eine gesetzt hast.

## Probleme?

Bitte kontaktiere uns über den Kunden-Chatbot unten rechts auf der PayPerQ-Website, in unserem [Telegram-Kanal](https://t.me/+ZjJDTazIrV0zNDFh) oder auf [Discord](https://discord.gg/BmMntEShYg).

Diese Anleitung ist Open Source. Wenn ein Schritt nicht mehr funktioniert, öffne [die Anleitung auf GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-zed-with-payperq.md) und schlage über das Stift-Symbol eine Korrektur vor, oder [eröffne ein Issue](https://github.com/PayPerQ/ppq-integration-guides/issues); Änderungen gehen live, nachdem ein PayPerQ-Maintainer sie geprüft hat.
