## Was ist Pi?

Pi ist ein terminalbasierter Coding-Agent von Earendil Inc. (https://pi.dev). Sie starten ihn in einem Projektordner, geben eine Aufgabe ein, und er liest Dateien, durchsucht sie, führt Befehle aus und bearbeitet Dateien – dabei zeigt er jede Aktion an.

Pi verbindet sich über Provider mit Modellen. Neben den integrierten Providern kann es jeden Endpunkt nutzen, der eine bereits unterstützte API spricht, etwa eine OpenAI-kompatible. So wird Pi in dieser Anleitung mit PayPerQ verbunden.

## Schritt-für-Schritt-Einrichtung

### 1. Voraussetzungen

- Ein PayPerQ-Konto und ein API-Schlüssel: Kopieren Sie den Schlüssel von [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Node.js 22.19 oder neuer. Die Pi-Dokumentation nennt dies als Voraussetzung, und das Installationsprogramm im nächsten Schritt kann Node.js installieren, falls es fehlt.
- macOS, Linux oder Windows: Die Pi-Dokumentation bietet für jedes System ein Installationsprogramm.

### 2. Pi installieren

Führen Sie das Installationsprogramm in einem Terminal aus:

```bash
curl -fsSL https://pi.dev/install.sh | sh
```

Das Installationsprogramm stellt einige Fragen:

1. **Install Node.js?** Fehlt Node.js 22.19 oder neuer, bietet das Installationsprogramm an, es zu installieren. Drücken Sie zur Bestätigung die Eingabetaste.
2. **Install Pi?** Zeigt `Pi will install to ~/.pi/agent/bin/pi` an (mit ausgeschriebenem Home-Ordner). Drücken Sie die Eingabetaste, um den Standardwert `y` zu übernehmen.
3. **Add Pi to your PATH?** Das Installationsprogramm bietet an, `~/.pi/agent/bin` zu Ihrem Shell-Profil hinzuzufügen. Drücken Sie zur Bestätigung die Eingabetaste.
   ![Installationsprogramm fragt, ob Pi zum PATH hinzugefügt werden soll](/blog-images/using-pi-with-payperq/05-installer-path-prompt.png)
4. **Start pi now?** Geben Sie **n** ein und drücken Sie die Eingabetaste; Sie konfigurieren zuerst PayPerQ.

> **Shell-Profil:** Unter macOS ist die Standard-Shell zsh und das Profil `~/.zshrc`; auf den meisten Linux-Distributionen ist es bash und `~/.bashrc`; unter Windows lädt PowerShell die Datei, die `$PROFILE` angibt. Öffnen Sie nach dem Bearbeiten ein neues Terminal.

> **Windows:** Die Pi-Dokumentation gibt für Windows dieses Installationsprogramm an: `powershell -c "irm https://pi.dev/install.ps1 | iex"`.

Öffnen Sie ein neues Terminal und führen Sie dann die Versionsprüfung aus:

```bash
pi --version
```

Es gibt eine Versionsnummer aus, zum Beispiel `1.10.0`.

> **Alternative:** Mit Node.js 22.19 oder neuer können Sie stattdessen über npm installieren: `npm install -g --ignore-scripts @earendil-works/pi-coding-agent`.

### 3. PayPerQ als Provider hinzufügen

Erstellen Sie die Datei `~/.pi/agent/models.json` (legen Sie den Ordner `~/.pi/agent` an, falls er nicht existiert) mit diesem Inhalt:

```json
{
  "providers": {
    "ppq": {
      "name": "PayPerQ",
      "baseUrl": "https://api.ppq.ai/v1",
      "api": "openai-completions",
      "models": [
        { "id": "upstage/solar-mini-4-5", "name": "Solar Mini 4.5" },
        { "id": "openai/gpt-oss-20b", "name": "GPT-OSS 20B" }
      ]
    }
  }
}
```

> **Windows:** `~` ist Ihr Benutzerordner, die Datei liegt also unter `%USERPROFILE%\.pi\agent\models.json`.

> **Hinweis:** `upstage/solar-mini-4-5` kostet zum Zeitpunkt der Erstellung $0.01055 pro 1 Mio. Eingabe-Token und $0.0422 pro 1 Mio. Ausgabe-Token. Aktuelle Preise finden Sie unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Hinweis:** Die beiden Modelle sind Beispiele. Pis Format `models.json` unterscheidet sich vom PayPerQ-Katalog unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models): Kopieren Sie die `id` eines Modells aus dem Katalog in `id` und wählen Sie beliebig einen `name`. Wählen Sie Modelle, deren `supported_parameters` `tools` enthalten, da Pis Agent Tool-Aufrufe verwendet.

`ppq` ist die Provider-ID, die Sie im nächsten Schritt verwenden. `api` weist Pi an, Chat-Completion-Anfragen im OpenAI-Stil an `baseUrl` zu senden.

### 4. Ihren PayPerQ-API-Schlüssel speichern

Führen Sie einen Befehl aus, der den Schlüssel für den Provider `ppq` speichert:

```bash
pi auth login ppq --api-key
```

1. **Enter API key:** Fügen Sie `<your PayPerQ API key>` ein und drücken Sie die Eingabetaste. Beim Tippen oder Einfügen wird nichts angezeigt.
   ![Pi fragt nach dem API-Schlüssel, die Eingabe ist verborgen](/blog-images/using-pi-with-payperq/09-auth-login-key-entered.png)

Pi bestätigt mit `Saved API key for PayPerQ. Credentials saved to ~/.pi/agent/auth.json`, wobei Ihr Home-Ordner ausgeschrieben wird.

![Pi bestätigt, dass der Schlüssel gespeichert wurde](/blog-images/using-pi-with-payperq/10-auth-login-saved.png)

> **Hinweis:** Laut Pi-Dokumentation verwendet Pi, wenn mehrere Credential-Quellen konfiguriert sind, zuerst einen Laufzeit-`--api-key`, dann ein gespeichertes `auth.json`-Credential, einen `apiKey` aus `models.json` und schließlich die Umgebungsvariablen des Providers. Ein hier gespeicherter Schlüssel wird vor einem `apiKey` in `models.json` oder einer Umgebungsvariable verwendet.

### 5. Prüfen, ob Pi die Modelle sieht

Führen Sie die Modellliste aus, gefiltert auf den Provider `ppq`:

```bash
pi --list-models ppq
```

Beide Modelle erscheinen in einer Tabelle mit `ppq` in der Spalte `provider`: `upstage/solar-mini-4-5` und `openai/gpt-oss-20b`.

![pi --list-models zeigt die beiden PayPerQ-Modelle](/blog-images/using-pi-with-payperq/17-list-models-final.png)

### 6. Pi starten und ein Modell auswählen

Legen Sie einen Projektordner an oder wechseln Sie in einen bestehenden:

```bash
cd /path/to/your/project
```

Starten Sie dann Pi:

```bash
pi
```

Pi öffnet seine Terminal-Oberfläche mit einem Eingabefeld und einer Fußzeile, die den Ordner und das aktive Modell anzeigt. Beim ersten Start lädt Pi möglicherweise seine Hilfswerkzeuge `fd` und `ripgrep` herunter.

Geben Sie dann `/model` ein und drücken Sie die Eingabetaste. Die Auswahl listet beide PayPerQ-Modelle mit `[ppq]` hinter dem Namen auf.

1. **Select a model:** Geben Sie `solar` ein, um die Liste zu filtern, und drücken Sie dann bei `upstage/solar-mini-4-5 [ppq]` die Eingabetaste. Auf der rechten Seite der Fußzeile steht nun `upstage/solar-mini-4-5`.
   ![Modellauswahl, gefiltert auf Solar Mini](/blog-images/using-pi-with-payperq/15-model-picker-solar.png)

> **Tipp:** Drücken Sie in der Auswahl `Ctrl+S` bei einem Modell, um es als Standard für neue Sitzungen zu speichern.

### 7. Einen Test-Prompt senden

Geben Sie im Pi-Eingabefeld, mit einer Datei `note.txt` in Ihrem Projektordner, diesen Prompt ein und drücken Sie die Eingabetaste:

```text
Read note.txt and tell me the secret word.
```

Pi zeigt eine Aktion `read note.txt` an und antwortet dann mit dem Inhalt der Datei. Falls die Datei nicht existiert, verwenden Sie eine beliebige Datei im Ordner.

![Pi liest eine Datei und antwortet mit einem PayPerQ-Modell](/blog-images/using-pi-with-payperq/16-solar-read-file.png)

Die Einrichtung ist abgeschlossen: Pi antwortet mit einem PayPerQ-Modell. Ihre Ausgaben sehen Sie unter [ppq.ai/account-activity](https://ppq.ai/account-activity). Um ein anderes Modell zu verwenden, fügen Sie dessen Katalog-`id` zu `models.json` hinzu und wählen Sie es mit `/model` aus.

### Fehlerbehebung

**Das Installationsprogramm bleibt bei `installing xz-utils` stehen und wartet.** Was passiert ist: Die Node.js-Installation benötigt das Paket `xz-utils`, und das Installationsprogramm führt `sudo apt-get` aus, was auf ein Passwort warten kann. Wahrscheinliche Ursache: `xz-utils` fehlt, und `sudo` fragt nach einem Passwort oder steht Ihrem Benutzer nicht zur Verfügung. Lösung: Drücken Sie `Ctrl+C`, installieren Sie `xz-utils` mit einem Konto mit Administratorrechten (oder installieren Sie Node.js 22.19 oder neuer selbst) und führen Sie dann das Installationsprogramm erneut aus.

**`pi: command not found` nach dem Installationsprogramm.** Was passiert ist: Das Terminal hat `~/.pi/agent/bin` noch nicht im PATH. Wahrscheinliche Ursache: Das Terminal wurde geöffnet, bevor das Installationsprogramm Ihr Shell-Profil geändert hat. Lösung: Öffnen Sie ein neues Terminal.

**PayPerQ-Modelle erscheinen nicht in `/model` oder `pi --list-models ppq`.** Was passiert ist: Pi listet Modelle, deren Provider nutzbare Credentials hat. Laut Pi-Dokumentation „bleibt ein benutzerdefiniertes Modell in `/model` nicht verfügbar, bis Pi Credentials auflösen kann“. Wahrscheinliche Ursache: Der Schlüsselschritt wurde übersprungen, oder `models.json` enthält einen JSON-Fehler. Lösung: Führen Sie `pi auth login ppq --api-key` erneut aus und prüfen Sie die Datei anhand von Schritt 3.

**Eine Anfrage schlägt mit `401 Invalid API key` fehl.** Was passiert ist: PayPerQ hat den Schlüssel abgelehnt. Wahrscheinliche Ursache: Der Schlüssel wurde unvollständig eingefügt, oder eine andere Credential-Quelle enthält einen älteren Schlüssel. Lösung: Führen Sie `pi auth login ppq --api-key` erneut mit dem Schlüssel von [ppq.ai/api-docs](https://ppq.ai/api-docs) aus und prüfen Sie, ob ein `apiKey` in `models.json` oder eine Umgebungsvariable des Providers vorhanden ist.

## Probleme?

Bitte kontaktieren Sie uns über den Kunden-Chatbot unten rechts auf der PayPerQ-Website, in unserem [Telegram-Kanal](https://t.me/+ZjJDTazIrV0zNDFh) oder auf [Discord](https://discord.gg/BmMntEShYg).

Diese Anleitung ist Open Source. Wenn ein Schritt nicht mehr funktioniert, öffnen Sie [die Anleitung auf GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-pi-with-payperq.md) und schlagen Sie über das Stiftsymbol eine Korrektur vor, oder [eröffnen Sie ein Issue](https://github.com/PayPerQ/ppq-integration-guides/issues); Änderungen gehen live, nachdem ein PayPerQ-Maintainer sie geprüft hat.
