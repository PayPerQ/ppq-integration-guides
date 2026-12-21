## Was ist Codewhale?

[Codewhale](https://codewhale.net) ist ein quelloffener, in Rust geschriebener Coding-Agent für Ihren Desktop und Ihr Terminal. Laut der Website funktioniert er mit jedem Modell: Sie können einen integrierten Anbieter, einen beliebigen OpenAI-kompatiblen Endpunkt oder ein Modell auf Ihrem eigenen Rechner verwenden und das Modell zwischen den einzelnen Gesprächsrunden wechseln. Er läuft in Ihrem Repository und benötigt kein Codewhale-Konto.

PayPerQ stellt eine OpenAI-kompatible API bereit, daher kann Codewhale PayPerQ als Modellanbieter nutzen. Diese Anleitung verwendet die Terminal-App und ihren integrierten Anbieter `openai`, der auf `https://api.ppq.ai/v1` verweist.

## Schritt-für-Schritt-Einrichtung

### 1. Voraussetzungen

- Ein PayPerQ-Konto und ein API-Schlüssel. Öffnen Sie [ppq.ai/api-docs](https://ppq.ai/api-docs) und kopieren Sie den Schlüssel aus dem Feld „Your API Key“.
- macOS 13 oder neuer, Linux x64 oder Windows (Terminal-App) für Codewhale, laut der [Installationsseite](https://codewhale.net/en/install).

### 2. Codewhale installieren

Führen Sie diesen Befehl in einem Terminal aus:

```bash
curl -fsSL https://codewhale.net/install.sh | sh
```

Das Installationsprogramm legt den Befehl `codewhale` in `~/.local/bin` ab. Wenn der Befehl danach nicht gefunden wird, lesen Sie den Abschnitt Fehlerbehebung.

> **Shell-Profil:** Unter macOS ist die Standard-Shell zsh und das Profil `~/.zshrc`; auf den meisten Linux-Distributionen ist es bash und `~/.bashrc`; unter Windows lädt PowerShell die Datei, die durch `$PROFILE` benannt ist. Öffnen Sie nach dem Bearbeiten ein neues Terminal.

> **Windows:** Die Codewhale-Installationsseite nennt für PowerShell diesen Befehl: `winget install --id HunterBown.CodeWhale --exact --source winget`. Schließen Sie das Fenster, öffnen Sie PowerShell erneut und fahren Sie mit dem nächsten Befehl fort.

Öffnen Sie ein neues Terminal und führen Sie diesen Befehl aus, um die Installation zu prüfen:

```bash
codewhale --version
```

Er gibt `codewhale 0.10.5` aus, gefolgt von einer kurzen Commit-ID in Klammern (die Versionsnummer kann neuer sein).

### 3. Codewhale auf PayPerQ ausrichten

Führen Sie diese Befehle nacheinander aus. Jeder schreibt eine Einstellung in die Konfigurationsdatei von Codewhale und gibt `set <key>` aus.

Führen Sie einen Befehl aus, um den integrierten OpenAI-kompatiblen Anbieter zu verwenden:

```bash
codewhale config set provider openai
```

Führen Sie einen Befehl aus, um den PayPerQ-Endpunkt festzulegen:

```bash
codewhale config set providers.openai.base_url https://api.ppq.ai/v1
```

Führen Sie einen Befehl aus, um das Modell festzulegen:

```bash
codewhale config set default_text_model moonshotai/kimi-k3.1-pro
```

> **Hinweis:** `moonshotai/kimi-k3.1-pro` kostet zum Zeitpunkt der Erstellung $2.11 pro 1 Mio. Eingabe-Tokens und $10.55 pro 1 Mio. Ausgabe-Tokens. Aktuelle Preise finden Sie unter [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Hinweis:** Dies ist nur ein Beispielmodell. Der Katalog unter [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) listet in seinem Feld `id` jede Modell-ID auf, die Sie verwenden können; Codewhale übernimmt diese ID als Modellnamen. Wählen Sie ein Modell, dessen `supported_parameters` `tools` enthalten, da der Agent von Codewhale Tools aufruft.

Führen Sie einen Befehl aus, um Ihren Schlüssel in der Konfigurationsdatei von Codewhale zu speichern. Ersetzen Sie den Platzhalter durch Ihren Schlüssel:

```bash
codewhale config set providers.openai.api_key "<your PayPerQ API key>"
```

Er gibt `set providers.openai.api_key` aus, ohne den Schlüssel anzuzeigen.

> **Hinweis:** Codewhale sucht in dieser Reihenfolge nach einem Schlüssel, und der erste Treffer gilt: `--api-key` in der Befehlszeile, `api_key` in `~/.codewhale/config.toml`, der von `codewhale auth set` geschriebene Secret-Speicher, dann die Umgebungsvariable des Anbieters (`OPENAI_API_KEY`). Laut Dokumentation ersetzt das Exportieren einer neuen Umgebungsvariable einen zuvor gespeicherten Schlüssel nicht.

### 4. Aktiven Anbieter und aktives Modell prüfen

Führen Sie einen Befehl aus, um zu sehen, welche Quelle Codewhale für den Schlüssel verwendet:

```bash
codewhale auth status --provider openai
```

Sie müssen `route: https://api.ppq.ai/v1`, `model: moonshotai/kimi-k3.1-pro` und `active source: config` sehen, gefolgt von den letzten vier Zeichen Ihres Schlüssels.

### 5. Codewhale starten und einen Test-Prompt senden

Wechseln Sie in einen Projektordner (ein Git-Repository ist nicht erforderlich) und führen Sie einen Befehl aus, um Codewhale zu starten:

```bash
codewhale
```

Wenn Codewhale startet, gehen Sie der Reihe nach wie folgt vor:

1. **Trust this workspace?** Wenn Codewhale fragt, ob es mit den Anweisungen und Dateien im Ordner arbeiten soll, drücken Sie **1** (vertrauen und fortfahren).
   ![Codewhale fragt, ob dem Workspace vertraut werden soll](/blog-images/using-codewhale-with-payperq/19-trust-workspace.png)
2. Das Eingabefeld öffnet sich, und die Fußzeile darunter zeigt `OpenAI-compatible · moonshotai/kimi-k3.1-pro`. Geben Sie diesen Befehl in das Eingabefeld ein und drücken Sie die Eingabetaste:

   ```text
   /status
   ```

   Die Zeile `Route:` muss `openai · moonshotai/kimi-k3.1-pro` lauten.

   ![Codewhale /status zeigt die Route](/blog-images/using-codewhale-with-payperq/21-status.png)
3. Geben Sie diesen Prompt in das Eingabefeld ein und drücken Sie die Eingabetaste. Ersetzen Sie dabei `calc.py` durch eine kleine Datei in Ihrem Ordner:

   ```text
   Read calc.py and tell me in one sentence what it does. Do not edit anything.
   ```

   Codewhale liest die Datei und antwortet im Chat mit einer Beschreibung in einem Satz.

   ![Codewhale antwortet über PayPerQ](/blog-images/using-codewhale-with-payperq/22-test-prompt-answer.png)

Die Einrichtung ist abgeschlossen. Nutzung und Kosten jeder Anfrage sehen Sie unter [ppq.ai/account-activity](https://ppq.ai/account-activity). Um ein anderes Modell zu wählen, führen Sie `codewhale config set default_text_model <model ID>` mit einer ID aus dem Katalog aus oder geben Sie `/model` in Codewhale ein (die Codewhale-Dokumentation nennt `/model` für die Modellauswahl in einer Sitzung).

### Fehlerbehebung

**`codewhale: command not found` nach der Installation.** Was passiert ist: Die Shell, aus der Sie installiert haben, hat die PATH-Zeile noch nicht übernommen. Wahrscheinliche Ursache: Das Installationsprogramm hat `~/.local/bin` zur Startdatei Ihrer Shell hinzugefügt, die bereits geöffnete Shells nicht erneut einlesen. Lösung: Öffnen Sie ein neues Terminal oder führen Sie `export PATH="$HOME/.local/bin:$PATH"; hash -r` in derselben Shell aus, wie es die Installationsseite beschreibt.

**Die Fußzeile zeigt `model not connected` und Nachrichten werden in die Warteschlange gestellt.** Was passiert ist: Codewhale hat keinen Schlüssel für die aktive Route. Wahrscheinliche Ursache: Der Schlüssel wurde mit `codewhale auth set` gespeichert, was ein benutzerdefinierter Endpunkt beim Anbieter `openai` nicht verwendet. Lösung: Speichern Sie den Schlüssel mit `codewhale config set providers.openai.api_key "<your PayPerQ API key>"` in der Konfigurationsdatei und starten Sie Codewhale neu.

**`401 Invalid API key` nach dem Senden eines Prompts.** Was passiert ist: PayPerQ hat den Schlüssel abgelehnt. Wahrscheinliche Ursache: ein falsch eingegebener Schlüssel oder ein anderer Schlüssel, der in einer höher priorisierten Quelle gespeichert ist (siehe den Hinweis in Schritt 3). Lösung: Führen Sie `codewhale auth status --provider openai` aus, um zu sehen, welche Quelle aktiv ist, und speichern Sie dann den richtigen Schlüssel erneut oder löschen Sie den gespeicherten mit `codewhale auth clear --provider openai`.

## Probleme?

Bitte kontaktieren Sie uns über den Kundenkommunikations-Chatbot unten rechts auf der PayPerQ-Website, in unserem [Telegram-Kanal](https://t.me/+ZjJDTazIrV0zNDFh) oder auf [Discord](https://discord.gg/BmMntEShYg).

Diese Anleitung ist Open Source. Wenn ein Schritt nicht mehr funktioniert, öffnen Sie [die Anleitung auf GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-codewhale-with-payperq.md) und schlagen Sie über das Stiftsymbol eine Korrektur vor, oder [eröffnen Sie ein Issue](https://github.com/PayPerQ/ppq-integration-guides/issues); Änderungen gehen online, nachdem ein PayPerQ-Maintainer sie geprüft hat.
