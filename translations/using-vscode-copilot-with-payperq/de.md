## Was ist VS Code mit GitHub Copilot?

Visual Studio Code ist ein kostenloser Code-Editor von Microsoft (https://code.visualstudio.com) für Linux, macOS und Windows. Mit der Chat-Ansicht, die von GitHub Copilot unterstützt wird, können Sie Fragen zu Code stellen und Agenten direkt im Editor ausführen.

Neben den GitHub-Copilot-Modellen kann VS Code Chat-Anfragen auch an einen Modellanbieter senden, den Sie selbst konfigurieren. Die Dokumentation beschreibt dafür einen Anbieter „Custom Endpoint“ für jede OpenAI-kompatible API. Genau diesen verwenden Sie hier, um PayPerQ anzubinden.

## Schritt-für-Schritt-Einrichtung

### 1. Voraussetzungen

- Ein PayPerQ-Konto und ein API-Schlüssel von [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Visual Studio Code unter Linux, macOS oder Windows.

### 2. VS Code installieren

Laden Sie VS Code von [code.visualstudio.com](https://code.visualstudio.com) herunter und installieren Sie es.

> **Linux:** Die offizielle Dokumentation nennt Debian-, RPM- und Snap-Pakete. Laden Sie unter Debian oder Ubuntu die Datei `.deb` herunter und führen Sie diesen Befehl aus:

```bash
sudo apt install ./<file>.deb
```

> **macOS / Windows:** Verwenden Sie das Installationsprogramm von [code.visualstudio.com/download](https://code.visualstudio.com/download).

Starten Sie VS Code und öffnen Sie die Chat-Ansicht.

### 3. Die Dialoge beim ersten Start beantworten

Beim ersten Start kann VS Code zwei Willkommensdialoge anzeigen. Für PayPerQ benötigen Sie kein GitHub-Konto.

1. **Welcome to VS Code** fordert Sie auf, sich anzumelden, um GitHub Copilot zu nutzen. Klicken Sie auf **Continue without Signing In**.
   ![Willkommensdialog mit Anmeldeaufforderung](/blog-images/using-vscode-copilot-with-payperq/01-first-run-welcome-dialog.png)
2. **Make It Yours** fragt nach einem Farbdesign. Wählen Sie eines aus (oder behalten Sie das markierte bei) und klicken Sie auf **Get Started**.

Die Chat-Ansicht zeigt nun „Choose how you want to use Copilot“ mit den Schaltflächen **Add Models** und **Sign In**.

![Chat-Ansicht mit der Schaltfläche Add Models](/blog-images/using-vscode-copilot-with-payperq/02-welcome-chat-add-models.png)

### 4. PayPerQ als benutzerdefinierten Endpunkt hinzufügen

Klicken Sie in der Chat-Ansicht auf **Add Models** (oder führen Sie in der Befehlspalette **Chat: Manage Language Models** aus). Der Editor „Language Models“ öffnet sich, zunächst leer.

Klicken Sie in diesem Editor auf **Add Models** und wählen Sie dann **Custom Endpoint**. VS Code fragt nacheinander vier Dinge ab:

1. **Group Name**: Geben Sie `PayPerQ` ein und drücken Sie die Eingabetaste. Dies ist der Name, der in der Modellauswahl angezeigt wird.
   ![Eingabeaufforderung für den Gruppennamen](/blog-images/using-vscode-copilot-with-payperq/06-group-name-typed.png)
2. **API Key** („PayPerQ: API Key“): Fügen Sie `<your PayPerQ API key>` ein und drücken Sie die Eingabetaste. VS Code speichert ihn für Sie und legt in der Konfigurationsdatei nur einen Verweis darauf ab, der Schlüssel selbst wird dort also nicht geschrieben.
   ![Eingabeaufforderung für den API-Schlüssel](/blog-images/using-vscode-copilot-with-payperq/07-api-key-prompt-empty.png)
3. **API Type**: Wählen Sie **Chat Completions** (den hervorgehobenen ersten Eintrag).
   ![Eingabeaufforderung für den API-Typ](/blog-images/using-vscode-copilot-with-payperq/08-api-type-prompt.png)
4. VS Code öffnet `chatLanguageModels.json` mit einer Modellvorlage, die Sie als Nächstes ausfüllen.

### 5. Das Modell eintragen

Legen Sie in der soeben geöffneten Datei `chatLanguageModels.json` die drei leeren Werte des Modelleintrags fest: `id`, `name` und `url`. Lassen Sie die übrigen Felder unverändert. Die Datei sieht dann so aus (der Verweis `apiKey` wird von VS Code erzeugt und unterscheidet sich auf Ihrem Rechner):

```json
[
	{
		"name": "PayPerQ",
		"vendor": "customendpoint",
		"apiKey": "${input:chat.lm.secret.<generated>}",
		"apiType": "chat-completions",
		"models": [
			{
				"id": "anthropic/claude-haiku-5.5",
				"name": "Claude Haiku 5.5",
				"url": "https://api.ppq.ai/v1/chat/completions",
				"toolCalling": true,
				"vision": true,
				"maxInputTokens": 128000,
				"maxOutputTokens": 16000
			}
		]
	}
]
```

Speichern Sie die Datei mit Strg+S (Cmd+S unter macOS).

![chatLanguageModels.json mit dem PayPerQ-Modell](/blog-images/using-vscode-copilot-with-payperq/10-chatLanguageModels-json-filled.png)

> **Hinweis:** `anthropic/claude-haiku-5.5` ist ein Beispiel. Zum Zeitpunkt der Erstellung dieser Anleitung kostet es $0.1055 pro 1 Mio. Eingabe-Tokens und $0.5275 pro 1 Mio. Ausgabe-Tokens; aktuelle Preise finden Sie unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Hinweis:** Der vollständige Katalog unter https://api.ppq.ai/v1/models verwendet ein anderes Format. Für ein anderes Modell kopieren Sie dessen `id` in das Feld `id` des Eintrags und setzen `name` auf eine beliebige Bezeichnung. Behalten Sie dieselbe `url` bei. Laut VS-Code-Dokumentation benötigen Agenten Modelle mit Tool-Calling-Unterstützung. Wählen Sie also ein Modell, dessen `supported_parameters` den Wert `tools` enthält, und setzen Sie `toolCalling` auf `true`.

> **Hinweis:** VS Code sendet standardmäßig `Authorization: Bearer <apiKey>`, und laut Dokumentation muss die vollständige Endpunkt-URL einschließlich des API-Pfads angegeben werden.

> **Tipp:** Sie können diese Datei jederzeit über **Chat: Open Language Models (JSON)** in der Befehlspalette erneut öffnen, sodass Sie ihren Speicherort nicht kennen müssen.

### 6. Prüfen, ob das Modell aufgeführt ist

Führen Sie in der Befehlspalette **Chat: Manage Language Models** aus (Strg+Umschalt+P, unter macOS Cmd+Umschalt+P). Die Liste muss **Claude Haiku 5.5** mit den Labels **Tools** und **Vision** anzeigen.

![Liste der Language Models mit Claude Haiku 5.5](/blog-images/using-vscode-copilot-with-payperq/11-language-models-list.png)

### 7. Das Modell auswählen und einen Test-Prompt senden

1. Klicken Sie im Chat-Eingabefeld auf die Modellauswahl (das Symbol rechts von **Agent**). Unter dem Reiter **PayPerQ** ist **Claude Haiku 5.5** ausgewählt.
   ![Modellauswahl mit der Gruppe PayPerQ](/blog-images/using-vscode-copilot-with-payperq/12-model-picker-payperq.png)
2. Klicken Sie in das Chat-Eingabefeld, geben Sie den folgenden Prompt ein und drücken Sie die Eingabetaste:

```text
Reply with the word OK
```

Die Chat-Ansicht antwortet `OK`.

![Chat antwortet mit OK](/blog-images/using-vscode-copilot-with-payperq/13-test-prompt-answer.png)

Die Einrichtung ist abgeschlossen. Was jede Anfrage gekostet hat, sehen Sie unter [ppq.ai/account-activity](https://ppq.ai/account-activity). Um ein anderes Modell zu verwenden, fügen Sie wie in Schritt 5 einen Eintrag zur Liste `models` hinzu und wählen es in der Modellauswahl aus.

### Fehlerbehebung

**Das Modell erscheint nicht in der Auswahl.** Was passiert ist: VS Code hat die neue Konfiguration nicht geladen. Wahrscheinliche Ursache: Die Datei wurde nicht gespeichert. Lösung: Speichern Sie `chatLanguageModels.json`. Erscheint das Modell weiterhin nicht, starten Sie VS Code neu, wie es auch die VS-Code-Dokumentation empfiehlt.

**Ein Authentifizierungsfehler (401) nach dem Senden eines Prompts.** Was passiert ist: PayPerQ hat den Schlüssel abgelehnt („API key not found or has been revoked“). Wahrscheinliche Ursache: Der Schlüssel wurde falsch eingefügt oder ist ungültig bzw. widerrufen. Lösung: Kopieren Sie den aktuellen Schlüssel von [ppq.ai/api-docs](https://ppq.ai/api-docs), führen Sie dann **Chat: Manage Language Models** aus und geben Sie ihn erneut ein, oder fügen Sie den Anbieter noch einmal hinzu.

**Ein Agent meldet ein Problem mit Modell oder Tool-Calling.** Was passiert ist: Laut VS-Code-Dokumentation benötigen Agenten Modelle mit Tool-Calling-Unterstützung. Lösung: Wählen Sie ein Modell, dessen `supported_parameters` im Katalog `tools` enthält, und lassen Sie `toolCalling` auf `true` gesetzt.

## Probleme?

Bitte kontaktieren Sie uns über den Kunden-Chatbot unten rechts auf der PayPerQ-Website, in unserem [Telegram-Kanal](https://t.me/+ZjJDTazIrV0zNDFh) oder auf [Discord](https://discord.gg/BmMntEShYg).

Diese Anleitung ist Open Source. Wenn ein Schritt nicht mehr funktioniert, öffnen Sie [die Anleitung auf GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vscode-copilot-with-payperq.md) und schlagen Sie über das Stiftsymbol eine Korrektur vor, oder [eröffnen Sie ein Issue](https://github.com/PayPerQ/ppq-integration-guides/issues). Änderungen gehen online, nachdem ein PayPerQ-Maintainer sie geprüft hat.
