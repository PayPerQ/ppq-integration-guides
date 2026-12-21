## Was ist Open Interpreter?

Open Interpreter ist ein quelloffener Coding-Agent für das Terminal. Er kann Ihr Repository untersuchen, Dateien bearbeiten, Befehle ausführen, Diffs prüfen und die Arbeit später wieder aufnehmen.

Er funktioniert mit vielen Modell-Anbietern. Anbieter und Modell wählen Sie in der Konfigurationsdatei oder mit dem Befehl `/model` aus, und vor Aktionen, die mehr Zugriff als der Arbeitsbereich erfordern, fragt er nach. Diese Anleitung fügt PayPerQ als benutzerdefinierten OpenAI-kompatiblen Provider hinzu, sodass Sie pro Anfrage zahlen statt über einen Tarif.

## Schritt-für-Schritt-Einrichtung

### 1. Voraussetzungen

- Ein PayPerQ-Konto und ein API-Schlüssel. Kopieren Sie den Schlüssel von [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux oder Windows. Die Dokumentation nennt macOS, eine aktuelle 64-Bit-Linux-Distribution und Windows mit PowerShell (WSL wird ebenfalls unterstützt).

### 2. Open Interpreter installieren

Führen Sie das Installationsprogramm in einem Terminal aus:

```bash
curl -fsSL https://www.openinterpreter.com/install | sh
```

Das Installationsprogramm lädt das Release für Ihre Plattform herunter und fügt `~/.local/bin` über Ihr Shell-Profil zu Ihrem PATH hinzu.

> **Shell-Profil:** Unter macOS ist die Standard-Shell zsh und das Profil `~/.zshrc`; bei den meisten Linux-Distributionen ist es bash und `~/.bashrc`; unter Windows lädt PowerShell die Datei, auf die `$PROFILE` verweist. Öffnen Sie nach dem Bearbeiten ein neues Terminal.

> **Windows:** Laut der offiziellen Dokumentation erfolgt die Installation aus PowerShell mit `irm https://www.openinterpreter.com/install.ps1 | iex`.

Öffnen Sie ein neues Terminal und führen Sie einen Befehl aus, um die Installation zu prüfen:

```bash
interpreter --version
```

Sie sollten `interpreter 0.0.71` (oder eine neuere Version) sehen.

![Von interpreter --version ausgegebene Version](/blog-images/using-open-interpreter-with-payperq/01-install-version.png)

### 3. PayPerQ als Provider hinzufügen

Open Interpreter liest seine Einstellungen aus `~/.openinterpreter/config.toml`. Bearbeiten Sie diese Datei (erstellen Sie sie, falls sie nicht existiert) und fügen Sie die folgenden Zeilen ganz oben ein, oberhalb jeder bereits in der Datei vorhandenen `[section]`-Kopfzeile:

```toml
model_provider = "ppq"
model = "moonshotai/kimi-k3.1-pro"

[model_providers.ppq]
name = "PayPerQ"
base_url = "https://api.ppq.ai"
env_key = "PPQ_API_KEY"
wire_api = "chat"
```

> **Windows:** `~` ist Ihr Benutzerordner, die Datei lautet also `%USERPROFILE%\.openinterpreter\config.toml`.

> **Hinweis:** `moonshotai/kimi-k3.1-pro` ist ein Beispiel. Der Wert von `model` ist das Feld `id` eines Eintrags im vollständigen Katalog unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). Das Format des Katalogs unterscheidet sich von dem von Open Interpreter: Sie kopieren nur dessen `id` in `model`. Zum Zeitpunkt der Erstellung kostet dieses Modell $0.03165 pro 1 Mio. Eingabe-Tokens und $0.13715 pro 1 Mio. Ausgabe-Tokens; aktuelle Preise finden Sie im Katalog.

`env_key` benennt die Umgebungsvariable, aus der Open Interpreter den Schlüssel liest, und `wire_api = "chat"` ist die Einstellung, die die Dokumentation für OpenAI-kompatible Chat-Completions-Provider vorgibt.

### 4. PayPerQ-API-Schlüssel festlegen

Führen Sie einen Befehl aus, der Ihren Schlüssel in der Variablen `PPQ_API_KEY` speichert, die durch `env_key` benannt wird. Führen Sie ihn im selben Terminalfenster aus, in dem Sie im nächsten Schritt Open Interpreter starten:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Die Variable ist nun in diesem Terminalfenster gesetzt, und Open Interpreter liest sie über `env_key`, wenn Sie es im nächsten Schritt starten.

> **Windows:** In PowerShell setzt `$env:PPQ_API_KEY = "<your PayPerQ API key>"` die Variable nur für das aktuelle Fenster. Um sie für neue Fenster beizubehalten, führen Sie `setx PPQ_API_KEY "<your PayPerQ API key>"` aus und öffnen Sie ein neues Terminal.

### 5. Open Interpreter in einem Projektordner starten

Führen Sie einen Befehl aus, um in einen Ordner mit einer Datei zu wechseln, die Sie ohne Bedenken lesen lassen können, und starten Sie dann den Agenten:

```bash
cd /path/to/your/project
```

```bash
interpreter
```

Beantworten Sie die Rückfragen der Reihe nach:

1. **Trust this folder?** Wählen Sie **1. Trust and continue** und drücken Sie die Eingabetaste.

Sie sollten den Hauptbildschirm erreichen, dessen Kopfzeile `model:     ppq moonshotai/kimi-k3.1-pro` lautet.

![Open-Interpreter-Hauptbildschirm mit Anzeige des ppq-Providers und des Modells](/blog-images/using-open-interpreter-with-payperq/06-main-screen.png)

> **Hinweis:** Unter der Eingabeaufforderung kann eine Fußzeile wie `2 warnings · f2 to view` erscheinen; drücken Sie F2, um die Warnungen zu lesen.

### 6. Provider und Modell prüfen

Geben Sie Folgendes in die Eingabeaufforderung ein und drücken Sie die Eingabetaste:

```text
/status
```

Das Statusfeld muss `Model: moonshotai/kimi-k3.1-pro` und `Model provider: ppq` anzeigen.

![Die Ausgabe von /status mit Modell und Provider](/blog-images/using-open-interpreter-with-payperq/09-status.png)

### 7. Einen Test-Prompt senden

Geben Sie eine Anfrage ein, die den Agenten dazu bringt, eine Datei im Ordner zu lesen. Dieses Beispiel setzt eine Datei `hello.txt` im Projektordner voraus:

```text
Read hello.txt and tell me the secret word
```

Wenn Open Interpreter für das Lesen der Datei `Would you like to run the following command?` fragt, wählen Sie **1. Yes, proceed (y)**.

Der Agent liest die Datei und antwortet mit dem PayPerQ-Modell, zum Beispiel mit `The secret word is pineapple.`, wenn `hello.txt` diesen Satz enthält.

![Open Interpreter liest hello.txt und antwortet](/blog-images/using-open-interpreter-with-payperq/12-answer.png)

Ihre Einrichtung ist abgeschlossen. Führen Sie `/status` erneut aus, um den Token-Verbrauch der Sitzung zu sehen, und öffnen Sie [ppq.ai/account-activity](https://ppq.ai/account-activity), um die Kosten jeder Anfrage einzusehen. Ändern Sie `model` in `~/.openinterpreter/config.toml`, um ein anderes Modell aus dem Katalog zu verwenden.

### Fehlerbehebung

**`interpreter: command not found` nach der Installation.** Was passiert ist: Das Terminal hat `~/.local/bin` noch nicht in seinem PATH. Wahrscheinliche Ursache: Das Terminal wurde geöffnet, bevor das Installationsprogramm Ihr Shell-Profil bearbeitet hat. Lösung: Öffnen Sie ein neues Terminal und führen Sie `interpreter --version` erneut aus.

**Statt des Hauptbildschirms erscheint ein Anmeldebildschirm („Sign in with ChatGPT“ / „Provide your own API key“).** Was passiert ist: Der PayPerQ-Provider wurde nicht erkannt. Lösung: Öffnen Sie `~/.openinterpreter/config.toml` und prüfen Sie, ob die Datei den Provider-Block aus Schritt 3 enthält. In TOML gehört ein Schlüssel, der unterhalb einer `[section]`-Kopfzeile steht, zu diesem Abschnitt; die Zeilen `model_provider` und `model` müssen daher ganz oben in der Datei stehen, oberhalb jeder `[section]`. Starten Sie dann `interpreter` erneut.

## Probleme?

Bitte kontaktieren Sie uns über den Kundenservice-Chatbot unten rechts auf der PayPerQ-Website, in unserem [Telegram-Kanal](https://t.me/+ZjJDTazIrV0zNDFh) oder auf [Discord](https://discord.gg/BmMntEShYg).

Diese Anleitung ist quelloffen. Wenn ein Schritt nicht mehr funktioniert, öffnen Sie [die Anleitung auf GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-open-interpreter-with-payperq.md) und schlagen Sie über das Stiftsymbol eine Korrektur vor, oder [eröffnen Sie ein Issue](https://github.com/PayPerQ/ppq-integration-guides/issues); Änderungen gehen online, nachdem ein PayPerQ-Maintainer sie geprüft hat.
