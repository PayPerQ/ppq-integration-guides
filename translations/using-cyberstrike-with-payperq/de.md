## Was ist CyberStrike?

CyberStrike ist ein quelloffenes, KI-gestütztes Offensive-Security-Framework von [cyberstrike.io](https://cyberstrike.io). Du beschreibst ein Ziel in einer Terminal-Oberfläche (TUI), und die Agenten führen die Untersuchung durch: Reconnaissance, Schwachstellentests und Berichterstellung. Den Quellcode findest du unter [github.com/CyberStrikeus/CyberStrike](https://github.com/CyberStrikeus/CyberStrike), die Dokumentation unter [docs.cyberstrike.io](https://docs.cyberstrike.io).

CyberStrike funktioniert mit vielen Modell-Providern, und in der Dokumentation ist beschrieben, wie du in der Konfigurationsdatei unter `provider` einen OpenAI-kompatiblen Endpunkt definierst. So wird CyberStrike in dieser Anleitung mit PayPerQ verbunden.

## Schritt-für-Schritt-Einrichtung

### 1. Voraussetzungen

- Ein PayPerQ-Konto und ein API-Schlüssel. Öffne [ppq.ai/api-docs](https://ppq.ai/api-docs) und kopiere den Schlüssel aus dem Feld „Your API Key“.
- Node.js 18.0 oder neuer. Die CyberStrike-Dokumentation nennt dies als Minimum (empfohlen: 20.0+).
- macOS 12+, Ubuntu 20.04+ oder Windows 10+, die Betriebssysteme, die in der CyberStrike-Dokumentation aufgeführt sind.

### 2. CyberStrike installieren

Führe diesen Befehl in einem Terminal aus:

```bash
npm install -g @cyberstrike-io/cyberstrike@latest
```

Prüfe anschließend die Installation:

```bash
cyberstrike --version
```

Es wird eine Versionsnummer ausgegeben, zum Beispiel `2.0.0`.

> **Hinweis:** Wenn die Installation mit `EACCES` und `mkdir /usr/local/lib/node_modules` abbricht, siehe Fehlerbehebung am Ende dieser Anleitung.

### 3. PayPerQ als Provider hinzufügen

CyberStrike hat keinen Init-Befehl für seine Konfiguration, daher legst du die Datei selbst an. Erstelle zuerst mit einem Befehl den Ordner:

```bash
mkdir -p ~/.config/cyberstrike
```

Erstelle dann die Datei `~/.config/cyberstrike/cyberstrike.json` mit folgendem Inhalt:

```json
{
  "provider": {
    "payperq": {
      "name": "PayPerQ",
      "api": "https://api.ppq.ai",
      "models": {
        "moonshotai/kimi-k3.1-pro": { "name": "Kimi K3.1 Pro" }
      }
    }
  },
  "model": "payperq/moonshotai/kimi-k3.1-pro"
}
```

> **Windows:** `~` ist dein Benutzerordner, die Datei liegt also unter `%USERPROFILE%\.config\cyberstrike\cyberstrike.json`.

Das Feld `api` ist die Basis-URL und veranlasst CyberStrike, `payperq` als Provider zu laden. `payperq` ist die Provider-ID, die du in Schritt 4 erneut eingibst. Der Schlüssel unter `models` ist die Modell-ID aus dem Katalog, und `"model"` wählt es in der Form `provider-id/model-id` als Standard aus.

> **Hinweis:** `moonshotai/kimi-k3.1-pro` kostet zum Zeitpunkt der Erstellung $2.11 pro 1 Mio. Eingabe-Tokens und $10.55 pro 1 Mio. Ausgabe-Tokens. Preise ändern sich; aktuelle Preise findest du unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Hinweis:** Die Modellliste ist ein Beispiel. Den vollständigen Katalog findest du unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models); sein Format unterscheidet sich von dem von CyberStrike: Die `id` des Katalogs ist der Schlüssel, den du unter `models` einträgst (und der Wert für `provider-id/model-id`).

### 4. Deinen PayPerQ-API-Schlüssel speichern

Führe im Terminal einen Befehl aus:

```bash
cyberstrike auth login
```

CyberStrike stellt dir eine Reihe von Fragen:

1. **Select provider.** Gib `Other` ein und drücke die Eingabetaste.
2. **Enter provider id.** Gib `payperq` ein und drücke die Eingabetaste. Die Eingabe muss mit der Provider-ID unter `provider` in der Konfigurationsdatei aus Schritt 3 übereinstimmen (hier `payperq`).
   ![Abfrage der Provider-ID](/blog-images/using-cyberstrike-with-payperq/07-auth-login-key-prompt.png)
3. **Warning.** CyberStrike zeigt einen Hinweis an, dass der Provider zusätzlich in `cyberstrike.json` konfiguriert sein muss. Das hast du in Schritt 3 getan, also fahre fort.
4. **Enter your API key.** Füge `<your PayPerQ API key>` ein und drücke die Eingabetaste. Das Feld zeigt den Schlüssel als maskierte Quadrate an.
   ![API-Schlüssel-Feld, maskiert](/blog-images/using-cyberstrike-with-payperq/08-auth-login-key-entered.png)
5. **Done.** Der Befehl gibt `Done` aus und kehrt zu deiner Shell zurück.
   ![auth login abgeschlossen](/blog-images/using-cyberstrike-with-payperq/09-auth-login-done.png)

Der Schlüssel wird in `~/.local/share/cyberstrike/auth.json` gespeichert, nicht in der Konfigurationsdatei.

> **Windows:** `~` ist dein Benutzerordner, die Datei liegt also unter `%USERPROFILE%\.local\share\cyberstrike\auth.json`.

> **Hinweis:** Die CyberStrike-Dokumentation nennt drei Wege, Zugangsdaten hinzuzufügen: „in priority order: 1. Environment Variables 2. TUI Login ... 3. Configuration File“. Wenn du für diesen Provider zusätzlich einen Schlüssel in einer Umgebungsvariable oder in der Konfigurationsdatei gesetzt hast, prüfe zuerst diesen, falls Anfragen abgelehnt werden.

### 5. CyberStrike starten und das Modell prüfen

Starte die TUI mit einem Befehl:

```bash
cyberstrike
```

Das Eingabefeld öffnet sich, und die Zeile darunter lautet `Cyberstrike  Kimi K3.1 Pro PayPerQ`. CyberStrike hat das Standardmodell aus deiner Konfiguration geladen.

Gib `/models` ein und drücke die Eingabetaste. Der Dialog „Select model“ öffnet sich und listet `Kimi K3.1 Pro` in der Gruppe `PayPerQ` auf. Drücke Esc, um ihn zu schließen.

![Dialog „Select model“ mit der PayPerQ-Gruppe](/blog-images/using-cyberstrike-with-payperq/12-models.png)

### 6. Einen Test-Prompt senden

Gib im Eingabefeld diesen Prompt ein und drücke die Eingabetaste:

```text
Reply with the word OK
```

Das Modell antwortet `OK`, und die Zeile unter der Antwort zeigt `Cyberstrike · moonshotai/kimi-k3.1-pro`.

![CyberStrike antwortet über PayPerQ mit OK](/blog-images/using-cyberstrike-with-payperq/13-test-prompt.png)

Die Einrichtung ist abgeschlossen. Was jede Anfrage gekostet hat, siehst du unter [ppq.ai/account-activity](https://ppq.ai/account-activity). Um ein anderes Modell zu verwenden, füge es mit seiner ID aus dem Katalog unter `models` in `cyberstrike.json` hinzu und wähle es mit `/models` aus.

### Fehlerbehebung

**`npm ERR! code: 'EACCES'` mit `mkdir /usr/local/lib/node_modules` während der Installation.** Was passiert ist: npm hat versucht, in einen Systemordner zu schreiben, auf den dein Benutzer keinen Schreibzugriff hat. Wahrscheinliche Ursache: Node.js wurde systemweit installiert, zum Beispiel über die Paketverwaltung von Linux. Lösung: Führe den Installationsbefehl mit `sudo` aus, oder installiere Node.js in deinem Benutzerordner und führe ihn erneut aus.

**Die Suche nach PayPerQ in `/connect` zeigt „No results found“.** Was passiert ist: Der Dialog `/connect` hat die Provider-Liste von CyberStrike durchsucht und keinen PayPerQ-Eintrag gefunden. Lösung: PayPerQ ist ein benutzerdefinierter Provider. Füge ihn daher in `cyberstrike.json` hinzu (Schritt 3) und speichere den Schlüssel mit `cyberstrike auth login` (Schritt 4).

**`401 Unauthorized` nach dem Senden eines Prompts.** Was passiert ist: Der Provider hat den Schlüssel abgelehnt. Wahrscheinliche Ursache: Der Schlüssel wurde mit einem fehlenden Zeichen eingefügt, oder ein anderer Schlüssel stammt aus einer Umgebungsvariable oder der Konfigurationsdatei (siehe den Hinweis in Schritt 4). Lösung: Führe `cyberstrike auth login` erneut mit dem Schlüssel von [ppq.ai/api-docs](https://ppq.ai/api-docs) aus. Die CyberStrike-Dokumentation nennt außerdem als Prüfpunkt: „the API key env var and that it's referenced with `{env:VAR}`“.

**`Model not found`.** Was passiert ist: Die Modell-ID wurde nicht akzeptiert. Wahrscheinliche Ursache: Laut CyberStrike-Dokumentation gilt: „the model id must match the provider's format and be listed under `models`“. Lösung: Kopiere die ID exakt von [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) und trage sie unter `models` in `cyberstrike.json` ein.

**Merkwürdige oder unvollständige Antworten eines Modells.** Was passiert ist: Die CyberStrike-Dokumentation sagt: „the endpoint may not be fully OpenAI-compatible; tool calling and streaming vary by provider“. Lösung: Wähle mit `/models` ein anderes Modell.

## Probleme?

Bitte kontaktiere uns über den Kunden-Chatbot unten rechts auf der PayPerQ-Website, in unserem [Telegram-Kanal](https://t.me/+ZjJDTazIrV0zNDFh) oder auf [Discord](https://discord.gg/BmMntEShYg).

Diese Anleitung ist quelloffen. Wenn ein Schritt nicht mehr funktioniert, öffne [die Anleitung auf GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-cyberstrike-with-payperq.md) und schlage über das Stift-Symbol eine Korrektur vor, oder [eröffne ein Issue](https://github.com/PayPerQ/ppq-integration-guides/issues); Änderungen gehen live, nachdem ein PayPerQ-Maintainer sie geprüft hat.
