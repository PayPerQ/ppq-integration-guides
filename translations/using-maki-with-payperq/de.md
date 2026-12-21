## Was ist Maki?

Maki ist ein in Rust geschriebener Terminal-Coding-Agent, der so wenige Tokens wie möglich verbrauchen soll. Er liest, durchsucht, bearbeitet und führt Code in deinem Repository über eine Terminal-Oberfläche aus und wird als einzelne Binärdatei ausgeliefert. Er wird offen entwickelt unter [github.com/tontinton/maki](https://github.com/tontinton/maki); die Dokumentation findest du unter [maki.sh](https://maki.sh).

Laut Makis README lässt sich alles, was die OpenAI- oder Anthropic-API spricht, als benutzerdefinierter Anbieter hinzufügen. Diese Anleitung fügt PayPerQ auf diese Weise hinzu, mit deinem PayPerQ-API-Schlüssel und der Basis-URL `https://api.ppq.ai/v1`.

## Schritt-für-Schritt-Einrichtung

### 1. Voraussetzungen

- Ein PayPerQ-Konto und ein API-Schlüssel: Melde dich bei [ppq.ai](https://ppq.ai) an und kopiere den Schlüssel von [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux oder Windows: Makis Quick Start bietet für jedes dieser Systeme ein Installationsprogramm.

### 2. Maki installieren

Führe diesen Befehl in einem Terminal aus (macOS und Linux):

```bash
curl -fsSL https://maki.sh/install.sh | sh
```

Das Installationsprogramm lädt Maki herunter und gibt `maki v<version> installed to` gefolgt vom Installationsordner (`~/.local/bin`) aus.

> **Windows:** Makis Dokumentation nennt diesen PowerShell-Befehl, der nach `%LOCALAPPDATA%\maki` installiert und den Ordner zu deinem Benutzer-PATH hinzufügt:
>
> `irm https://maki.sh/install.ps1 | iex`

Öffne ein neues Terminal und führe diesen Befehl aus, um die Installation zu prüfen:

```bash
maki --version
```

Erwartetes Ergebnis: eine Zeile wie `maki 0.7.4`.

![Terminal mit der Maki-Version nach der Installation](/blog-images/using-maki-with-payperq/01-install-check.png)

### 3. PayPerQ als benutzerdefinierten Anbieter hinzufügen

Führe diesen Befehl in einem Terminal aus. Er startet Makis interaktiven Login:

```bash
maki auth login
```

Maki gibt eine nummerierte Liste von Anbietern aus. Beantworte die Abfragen der Reihe nach:

1. **Select [1-N]:** Die Liste endet mit `Custom provider...`. Gib dessen Nummer ein (die letzte in der Liste) und drücke die Eingabetaste.
2. **Provider name:** Gib **payperq** ein und drücke die Eingabetaste. Das wird zum Präfix jeder Modell-ID (`payperq/<model>`).
3. **Protocol:** Gib **1** ein (`openai`, OpenAI-kompatible Chat Completions) und drücke die Eingabetaste.
   ![Protokoll-Abfrage mit drei Optionen](/blog-images/using-maki-with-payperq/05-custom-provider-protocol.png)
4. **Base URL:** Gib **https://api.ppq.ai/v1** ein und drücke die Eingabetaste.
5. **API key (or Enter to skip):** Füge `<your PayPerQ API key>` ein und drücke die Eingabetaste.
   ![Abfrage des API-Schlüssels](/blog-images/using-maki-with-payperq/06-custom-provider-baseurl.png)

Erwartetes Ergebnis: Maki gibt `✓ Configured: payperq`, den Endpunkt `https://api.ppq.ai/v1`, die Zugangsdaten-Datei `~/.local/state/maki/auth/payperq.json` und `Use with: maki -m payperq/<model>` aus.

![Maki bestätigt, dass der Anbieter payperq konfiguriert ist](/blog-images/using-maki-with-payperq/07-custom-provider-configured.png)

> **Hinweis:** Die Schlüsselabfrage zeigt das Eingefügte im Klartext an. Gib den Schlüssel daher dort ein, wo niemand deinen Bildschirm sehen kann.

> **Alternative:** Der Login schreibt den Anbieter nach `providers.toml` im Konfigurationsverzeichnis von Maki (laut Dokumentation `~/.config/maki/providers.toml` unter Linux und macOS, `%APPDATA%\maki\providers.toml` unter Windows). Denselben Eintrag kannst du auch von Hand mit `protocol = "openai"` und `base_url = "https://api.ppq.ai/v1"` schreiben; die [Providers-Referenz](https://maki.sh/docs/providers/#providerstoml) listet jedes Feld auf.

### 4. Maki mit einem PayPerQ-Modell starten

Führe diesen Befehl in dem Ordner aus, in dem du arbeiten möchtest. `-m` erwartet `provider/model-id`:

```bash
maki -m payperq/moonshotai/kimi-k3.1-pro
```

Erwartetes Ergebnis: Die Maki-Terminaloberfläche öffnet sich, und die Statusleiste am unteren Rand endet mit `payperq/moonshotai/kimi-k3.1-pro`.

> **Hinweis:** `moonshotai/kimi-k3.1-pro` ist ein Beispiel. Zum Zeitpunkt der Erstellung kostet es $2.11 pro 1 Mio. Eingabe-Tokens und $10.55 pro 1 Mio. Ausgabe-Tokens; aktuelle Preise und den vollständigen Modellkatalog findest du unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Hinweis:** Maki schreibt ein Modell als den von dir gewählten Anbieternamen plus die Katalog-`id` aus [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). Der Katalogeintrag `moonshotai/kimi-k3.1-pro` wird also zu `payperq/moonshotai/kimi-k3.1-pro`. Der Login setzt `discover_models = true`, sodass Maki die Modelle des Katalogs in `/model` auflistet, ohne dass du eine eigene Modellliste benötigst.

### 5. Anbieter und Modell prüfen

Gib dies in die Maki-Eingabeaufforderung ein und drücke die Eingabetaste. Dadurch öffnet sich die Modellauswahl:

```text
/model
```

Erwartetes Ergebnis: eine Liste, deren Einträge `Custom (payperq)` lauten, mit einem `●` neben `moonshotai/kimi-k3.1-pro`.

![Modellauswahl mit dem aktiven, markierten PayPerQ-Modell](/blog-images/using-maki-with-payperq/22-model-list-with-flag.png)

Drücke Esc, um die Auswahl zu schließen.

> **Tipp:** Um später das Modell zu wechseln, öffne `/model`, tippe einen Teil einer Modell-ID, um die Liste zu filtern, und drücke bei dem gewünschten Eintrag die Eingabetaste.

### 6. Einen Test-Prompt senden

1. Erstelle in dem Ordner, in dem du Maki gestartet hast, mit einem beliebigen Texteditor eine Textdatei namens `hello.txt`, die ein Wort enthält, zum Beispiel `pineapple`.
2. Gib in Maki diesen Prompt ein und drücke die Eingabetaste:

```text
Read hello.txt and reply with the word it contains
```

Erwartetes Ergebnis: Maki zeigt eine `read>`-Zeile für `hello.txt` an, danach antwortet das Modell mit dem Wort aus der Datei.

![Maki liest hello.txt und antwortet pineapple](/blog-images/using-maki-with-payperq/23-test-prompt-final.png)

Die Einrichtung ist abgeschlossen: Maki antwortet jetzt über PayPerQ. Was jede Anfrage gekostet hat, siehst du auf deiner [PayPerQ-Kontoaktivitätsseite](https://ppq.ai/account-activity); innerhalb von Maki zeigt `/usage` die Tokens pro Modell für die Sitzung.

### Fehlerbehebung

**`maki: command not found` nach der Installation.** Was passiert ist: Der Installationsordner befindet sich in diesem Terminal nicht in deinem PATH. Das Installationsprogramm gibt in diesem Fall `note: /home/<you>/.local/bin is not in PATH` aus. Wahrscheinliche Ursache: Das Terminal wurde vor der Installation geöffnet. Lösung (macOS und Linux): Öffne ein neues Terminal; schlägt es weiterhin fehl, füge `export PATH="$HOME/.local/bin:$PATH"` zu deinem Shell-Profil hinzu (die Zeile, die das Installationsprogramm vorschlägt) und öffne ein neues Terminal.

> **Shell-Profil:** Unter macOS ist die Standard-Shell zsh und das Profil `~/.zshrc`; auf den meisten Linux-Distributionen ist es bash und `~/.bashrc`; unter Windows lädt PowerShell die Datei, die von `$PROFILE` benannt wird. Öffne nach dem Bearbeiten ein neues Terminal.

**Eine `Custom (payperq)`-Zeile in `/model` zeigt `no key` oder `offline`.** Was passiert ist: Maki hat keinen gespeicherten Schlüssel für den Anbieter, oder die Anfrage der Modellliste ist fehlgeschlagen. Lösung: Drücke laut Dokumentation bei dieser Zeile die Eingabetaste, um den Login dafür zu öffnen; er zeigt zuerst die Basis-URL (`https://api.ppq.ai/v1`) und fragt dann nach dem Schlüssel.

## Probleme?

Bitte kontaktiere uns über den Kunden-Chatbot unten rechts auf der PayPerQ-Website, in unserem [Telegram-Kanal](https://t.me/+ZjJDTazIrV0zNDFh) oder auf [Discord](https://discord.gg/BmMntEShYg).

Diese Anleitung ist Open Source. Wenn ein Schritt nicht mehr funktioniert, öffne [die Anleitung auf GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-maki-with-payperq.md) und schlage über das Stiftsymbol eine Korrektur vor, oder [eröffne ein Issue](https://github.com/PayPerQ/ppq-integration-guides/issues); Änderungen gehen online, nachdem ein PayPerQ-Maintainer sie geprüft hat.
