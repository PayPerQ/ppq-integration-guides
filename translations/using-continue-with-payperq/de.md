## Was ist Continue?

Continue ist ein quelloffener Coding-Agent von Continue Dev, Inc. Er ist als CLI (`cn`), als VS-Code-Erweiterung und als JetBrains-Plugin verfügbar. Die CLI ist derselbe Agent, der auch die IDE-Erweiterungen antreibt, und läuft in Ihrem Terminal. Er kann Dateien bearbeiten, Befehle ausführen und mehrstufige Aufgaben abarbeiten.

Diese Anleitung verwendet die Continue-CLI. Sie fügen PayPerQ in `~/.continue/config.yaml` als OpenAI-kompatiblen Modellanbieter hinzu, sodass jede Anfrage über Ihr PayPerQ-Guthaben abgerechnet wird.

## Schritt-für-Schritt-Einrichtung

### 1. Voraussetzungen

- Ein PayPerQ-Konto und ein API-Schlüssel. Kopieren Sie den Schlüssel von [ppq.ai/api-docs](https://ppq.ai/api-docs) (weitere Schlüssel können Sie unter [ppq.ai/api-keys](https://ppq.ai/api-keys) erstellen).
- macOS, Linux oder Windows. In der Dokumentation von Continue finden Sie für jedes System einen Installationsbefehl.
- Für die Installation über npm wird Node.js 20 oder neuer benötigt. Das Shell-Installationsskript im nächsten Schritt installiert Node.js selbst, falls es fehlt.

### 2. Continue-CLI installieren

Führen Sie diesen Befehl in einem Terminal aus:

```bash
curl -fsSL https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.sh | bash
```

Nach Abschluss sehen Sie `==> Continue CLI installation complete!` und `==> Ready! Run: cn --help`.

![Installation der Continue-CLI abgeschlossen](/blog-images/using-continue-with-payperq/01-install-script.png)

> **Shell-Profil:** Unter macOS ist die Standard-Shell zsh und das Profil `~/.zshrc`; bei den meisten Linux-Distributionen ist es bash und `~/.bashrc`; unter Windows lädt PowerShell die Datei, auf die `$PROFILE` verweist. Öffnen Sie nach dem Bearbeiten ein neues Terminal.

> **Windows:** In der Dokumentation von Continue steht stattdessen dieser PowerShell-Befehl: `irm https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.ps1 | iex`

> **Alternative:** Wenn Sie bereits Node.js 20 oder neuer haben, installiert `npm i -g @continuedev/cli` dieselbe CLI auf jeder Plattform.

Öffnen Sie ein neues Terminal und prüfen Sie die Installation mit:

```bash
cn --version
```

Es wird eine Versionsnummer ausgegeben, zum Beispiel `1.5.47`.

![Ausgabe von cn --version](/blog-images/using-continue-with-payperq/02-cn-version.png)

### 3. PayPerQ-API-Schlüssel speichern

Continue liest `${{ secrets.NAME }}`-Verweise aus einer `.env`-Datei, sodass der Schlüssel nicht in der Konfigurationsdatei steht. Erstellen Sie zunächst den Ordner mit:

```bash
mkdir -p ~/.continue
```

Erstellen Sie dann die Datei `~/.continue/.env` mit diesem Inhalt:

```
PPQ_API_KEY=<your PayPerQ API key>
```

> **Windows:** `~` ist Ihr Benutzerordner, die Datei liegt also unter `%USERPROFILE%\.continue\.env`.

> **Hinweis:** Laut der Dokumentation von Continue wird `${{ secrets.X }}` aus diesen Quellen in folgender Reihenfolge aufgelöst: dem Workspace-`.env`, dem Workspace-`.continue/.env`, dem globalen `~/.continue/.env`, danach den Umgebungsvariablen des Prozesses. Ein `PPQ_API_KEY`, das in einer früheren Quelle definiert ist, hat Vorrang vor dieser Datei.

### 4. PayPerQ als Modellanbieter hinzufügen

Erstellen Sie die Datei `~/.continue/config.yaml` mit diesem Inhalt:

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

> **Windows:** In der Dokumentation von Continue ist als Speicherort unter Windows `%USERPROFILE%\.continue\config.yaml` angegeben.

`provider: openai` mit `apiBase` ist die in der Dokumentation von Continue beschriebene Methode, einen OpenAI-API-kompatiblen Anbieter zu nutzen. `model` ist die Modell-ID aus dem PayPerQ-Katalog und `name` die Bezeichnung, die Continue anzeigt.

> **Hinweis:** `moonshotai/kimi-k3.1-pro` kostet zum Zeitpunkt der Erstellung $2.11 pro 1 Mio. Eingabe-Token und $10.55 pro 1 Mio. Ausgabe-Token. Aktuelle Preise finden Sie unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

### 5. Modell auswählen

Die Zeile `model` aus Schritt 4 legt das Modell fest, das Continue verwendet. Dies ist ein Beispieleintrag; die vollständige Liste der Modelle finden Sie im Katalog unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). Das Format des Katalogs unterscheidet sich von dem von Continue: Kopieren Sie das `id` eines Katalogeintrags nach `model` und dessen `name` (oder eine beliebige Bezeichnung) nach `name`. Fügen Sie für jedes weitere Modell einen zusätzlichen `- name:`-Block unter `models:` hinzu.

### 6. Continue mit Ihrer Konfiguration starten

Wechseln Sie in einen Projektordner und führen Sie aus:

```bash
cd /path/to/your/project
```

Starten Sie Continue anschließend mit Ihrer Konfigurationsdatei:

```bash
cn --config ~/.continue/config.yaml
```

Das Continue-Banner öffnet sich und zeigt `Config: PayPerQ` und `Model: Kimi K3.1 Pro`.

![Continue-CLI mit der PayPerQ-Konfiguration gestartet](/blog-images/using-continue-with-payperq/06-cn-mistral-nemo.png)

> **Hinweis:** Starten Sie `cn` mit `--config ~/.continue/config.yaml`, um diese PayPerQ-Einrichtung zu laden. Wird `cn` ohne diese Option gestartet, fragt es stattdessen nach einem Anthropic-API-Schlüssel (siehe Fehlerbehebung).

### 7. Aktives Modell prüfen

Geben Sie im Continue-Prompt **/model** ein und drücken Sie die Eingabetaste. Die Liste zeigt `Kimi K3.1 Pro ✔`. Mit Esc schließen Sie sie.

![Die /model-Liste mit Mistral Nemo](/blog-images/using-continue-with-payperq/08-slash-model.png)

### 8. Test-Prompt senden

Geben Sie diesen Prompt ein und drücken Sie die Eingabetaste:

```
Reply with the word OK
```

Das Modell antwortet im Chat mit `OK`.

![Mistral Nemo beantwortet den Test-Prompt](/blog-images/using-continue-with-payperq/10-test-answer.png)

Die Einrichtung ist abgeschlossen: Continue sendet Ihre Prompts jetzt an PayPerQ. Was jede Anfrage gekostet hat, sehen Sie unter [ppq.ai/account-activity](https://ppq.ai/account-activity). Um ein anderes Modell zu verwenden, ändern Sie `model` in `~/.continue/config.yaml` und starten Sie `cn` erneut. Mit `/exit` verlassen Sie Continue.

### Fehlerbehebung

**`Missing required dependencies: unzip. Please install them first.` während der Installation.** Was passiert ist: Das Installationsskript benötigt `unzip` und wurde abgebrochen. Wahrscheinliche Ursache: `unzip` ist auf diesem Linux-Rechner nicht installiert. Lösung: Installieren Sie `unzip` mit Ihrem Paketmanager und führen Sie den Installationsbefehl erneut aus.

**`To get started, enter your Anthropic API key.` beim Start von `cn`.** Was passiert ist: `cn` hat die Eingabeaufforderung für den ersten Start angezeigt, statt Ihre PayPerQ-Konfiguration zu laden. Wahrscheinliche Ursache: Sie haben `cn` ohne Optionen ausgeführt. Lösung: Drücken Sie Strg+C und starten Sie es dann mit `cn --config ~/.continue/config.yaml`.

**`Model Capability Warning` („not recommended for use with cn“) unter dem Banner.** Was passiert ist: `cn` markiert das Modell in `config.yaml` wegen eingeschränkter Reasoning- und Tool-Calling-Fähigkeiten als nicht empfohlen. Wahrscheinliche Ursache: Es wurde ein kleines Modell gewählt (dies trat bei `upstage/solar-mini-4-5` auf). Lösung: Wählen Sie in `config.yaml` ein anderes Modell, zum Beispiel `moonshotai/kimi-k3.1-pro`.

**Eine Anfrage schlägt mit einem 401- oder „Invalid API key“-Fehler fehl.** Was passiert ist: PayPerQ hat den Schlüssel abgelehnt. Wahrscheinliche Ursache: Der Schlüssel in `~/.continue/.env` enthält einen Tippfehler oder überzählige Zeichen, oder ein `PPQ_API_KEY`, das in einer von Continue zuerst gelesenen Quelle definiert ist (ein Workspace-`.env`, ein Workspace-`.continue/.env` oder Ihre Prozessumgebung), überschreibt ihn. Lösung: Kopieren Sie den Schlüssel erneut von [ppq.ai/api-docs](https://ppq.ai/api-docs) und entfernen oder korrigieren Sie jedes andere `PPQ_API_KEY`.

## Probleme?

Bitte kontaktieren Sie uns über den Kunden-Chatbot unten rechts auf der PayPerQ-Website, in unserem [Telegram-Kanal](https://t.me/+ZjJDTazIrV0zNDFh) oder auf [Discord](https://discord.gg/BmMntEShYg).

Diese Anleitung ist Open Source. Wenn ein Schritt nicht mehr funktioniert, öffnen Sie [die Anleitung auf GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-continue-with-payperq.md) und schlagen Sie über das Stiftsymbol eine Korrektur vor, oder [eröffnen Sie ein Issue](https://github.com/PayPerQ/ppq-integration-guides/issues); Änderungen gehen live, nachdem ein PayPerQ-Maintainer sie geprüft hat.
