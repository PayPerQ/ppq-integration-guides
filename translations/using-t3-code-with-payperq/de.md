## Was ist T3 Code?

[T3 Code](https://t3.codes) ist eine Open-Source-Steuerzentrale für Coding-Agenten von T3 Tools, Inc. Es führt die auf Ihrem Rechner installierten Agenten (Claude Code, Codex, OpenCode, Pi und weitere) aus und bietet ihnen eine gemeinsame Oberfläche: eine Desktop-App, eine Web-App und mobile Apps. Der Quellcode steht auf [GitHub](https://github.com/pingdotgg/t3code) unter der MIT-Lizenz.

T3 Code ist selbst kein Agent, sondern steuert die Agenten, die Sie installiert haben. Diese Anleitung fügt T3 Code eine zweite Claude-Code-Provider-Instanz hinzu, richtet sie auf den Anthropic-kompatiblen Endpunkt von PayPerQ aus und speichert Ihren PayPerQ-API-Schlüssel in den Umgebungsvariablen der Instanz. Threads in dieser Instanz werden dann von PayPerQ nutzungsbasiert abgerechnet.

## Schritt-für-Schritt-Einrichtung

### 1. Voraussetzungen

- Ein PayPerQ-Konto und ein API-Schlüssel. Öffnen Sie [ppq.ai/api-docs](https://ppq.ai/api-docs) und kopieren Sie den Schlüssel aus dem Feld "Your API Key".
- macOS, Windows oder Linux: Die Dokumentation von T3 Code nennt alle drei.

### 2. T3 Code installieren

**Führen Sie diesen Befehl** in einem Terminal aus:

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

Die Ausgabe endet mit `Installed T3 Code <version>`, und der Befehl `t3` wird in `~/.local/bin` abgelegt.

> **Windows:** Die Dokumentation von T3 Code nennt für PowerShell diesen Befehl: `irm https://t3.codes/install.ps1 | iex`.

> **Alternative:** T3 Code gibt es auch als Desktop-App: Laden Sie sie von [t3.codes/download](https://t3.codes/download) herunter oder führen Sie `brew install --cask t3-code` auf macOS bzw. `winget install T3Tools.T3Code` auf Windows aus. Die Provider-Einstellungen in den folgenden Schritten sind in der Desktop-App dieselben.

Falls Ihr Terminal später meldet, dass `t3` nicht gefunden wird, fügen Sie `~/.local/bin` in Ihrem Shell-Profil zu Ihrem PATH hinzu und öffnen Sie danach ein neues Terminal.

> **Shell-Profil:** Unter macOS ist zsh die Standard-Shell und das Profil `~/.zshrc`; auf den meisten Linux-Distributionen ist es bash und `~/.bashrc`; unter Windows lädt PowerShell die Datei, die in `$PROFILE` angegeben ist. Öffnen Sie nach dem Bearbeiten ein neues Terminal.

### 3. T3 Code starten und die Web-App öffnen

**Führen Sie diesen Befehl** aus, um den Server zu starten:

```bash
t3 serve
```

Das Terminal gibt `T3 Code server is ready.` aus, gefolgt von einer `Pairing URL`. **Öffnen Sie diese Pairing URL** in Ihrem Browser. Die sich öffnende Seite ist die Welcome-Seite mit dem Titel "Set up your agents". Lassen Sie das Terminal weiterlaufen.

> **Tipp:** Wenn Sie `t3` ohne `serve` ausführen, startet der Server und öffnet die Web-App automatisch in Ihrem Browser.

### 4. Claude Code über die Welcome-Seite installieren

T3 Code benötigt einen installierten Agenten. Folgen Sie auf der Welcome-Seite diesen Schritten:

1. **Set up Claude.** Klicken Sie neben **Claude** auf **Set up**. T3 Code installiert Claude Code und zeigt `Installed` mit der Version an. Ist Claude Code bereits installiert, entfällt dieser Installationsschritt.
2. **Sign in to Claude.** Der nächste Schritt fordert Sie auf, sich bei claude.com anzumelden. Klicken Sie auf **Cancel**: Der PayPerQ-Schlüssel, den Sie in den nächsten Schritten hinzufügen, ersetzt diese Anmeldung.
   ![Welcome-Seite mit installiertem Claude und angezeigtem Anmeldeschritt](/blog-images/using-t3-code-with-payperq/05-claude-installed.png)
3. **Enter the app.** Klicken Sie auf **Start without an agent**. Die App öffnet sich mit "What should we work on?".

> **Hinweis:** Die Welcome-Seite installiert möglicherweise auch die Kommandozeilen-Tools von Codex und Antigravity. Für diese Anleitung benötigen Sie sie nicht.

### 5. PayPerQ als Provider hinzufügen

Öffnen Sie **Settings** über das Zahnrad-Symbol unten in der Seitenleiste und wählen Sie dann **Providers**. Klicken Sie neben der Überschrift **Providers** oder unter der Provider-Liste auf **Add provider**. Es öffnet sich ein Dialog mit drei Schritten:

1. **Provider.** Wählen Sie **Claude** aus und klicken Sie auf **Next**.
   ![Dialog „Add provider“ mit ausgewähltem Claude](/blog-images/using-t3-code-with-payperq/10-add-provider-claude-selected.png)
2. **Identity.** Geben Sie unter **Label** `PayPerQ` ein. Lassen Sie **Instance ID** wie vorausgefüllt (`claudeAgent_payperq`) und klicken Sie auf **Next**.
   ![Schritt „Identity“ mit dem Label PayPerQ](/blog-images/using-t3-code-with-payperq/12-identity-label.png)
3. **Config.** Geben Sie unter **CLAUDE_CONFIG_DIR path** `~/.claude_payperq` ein. Lassen Sie die übrigen Felder leer und klicken Sie auf **Add instance**.
   ![Schritt „Config“ mit ausgefülltem CLAUDE_CONFIG_DIR-Pfad](/blog-images/using-t3-code-with-payperq/14-config-dir-filled.png)

Es erscheint die Meldung `Provider instance added`, und **PayPerQ** wird in der Provider-Liste angezeigt, mit dem Status `Not authenticated`, bis Sie im nächsten Schritt den Schlüssel hinzufügen.

> **Hinweis:** Ein eigenes Konfigurationsverzeichnis hält Anmeldung und Einstellungen dieser Instanz getrennt von anderen Claude-Code-Instanzen. Das empfiehlt die Dokumentation von T3 Code für getrennte Konten und Endpunkte.

### 6. PayPerQ-Endpunkt und API-Schlüssel eingeben

Wählen Sie **PayPerQ** in der Provider-Liste aus, scrollen Sie zu **Environment** → **Variables** und geben Sie zwei Variablen ein. Jeder Klick auf **Add variable** fügt eine Zeile mit einem Namensfeld und einem Wertfeld hinzu.

1. **Erste Variable.** Klicken Sie auf **Add variable**. Setzen Sie den Namen auf `ANTHROPIC_BASE_URL` und den Wert auf:

   ```text
   https://api.ppq.ai
   ```

2. **Zweite Variable.** Klicken Sie erneut auf **Add variable**. Setzen Sie den Namen auf `ANTHROPIC_AUTH_TOKEN` und fügen Sie `<your PayPerQ API key>` als Wert ein. Der Wert wird beim Eingeben maskiert.
3. **Wert speichern.** Klicken Sie außerhalb des Wertfelds (oder drücken Sie Tab), damit der Wert gespeichert wird.
   ![Umgebungsvariablen mit maskiertem API-Schlüssel](/blog-images/using-t3-code-with-payperq/17-env-vars-filled.png)

Beide Zeilen zeigen nun `Stored secret, enter a new value to replace`, und die Karte **PayPerQ** wechselt zu `Authenticated · Custom API endpoint`.

![Beide Variablen gespeichert und PayPerQ als authentifiziert angezeigt](/blog-images/using-t3-code-with-payperq/21-env-vars-saved.png)

> **Hinweis:** T3 Code markiert neue Variablen standardmäßig als sensibel und speichert sensible Werte getrennt von seinen Einstellungen. Belassen Sie diese Voreinstellung für beide Variablen.

### 7. Provider prüfen und ein Modell auswählen

Schließen Sie **Settings**. Klicken Sie auf der Startseite auf **Start without a project**, um einen neuen Thread zu öffnen. Klicken Sie auf die Modell-Schaltfläche im Nachrichtenfeld (ein neuer Thread startet mit `Opus 5.5`).

Die Auswahl listet die Claude-Modelle der PayPerQ-Instanz auf, jeweils mit dem Label `PayPerQ`, zum Beispiel `Claude Sonnet 5.5`. **Wählen Sie `Claude Sonnet 5.5` aus**; die Modell-Schaltfläche zeigt nun `Sonnet 5.5`.

![Modellauswahl mit den Modellen der PayPerQ-Instanz](/blog-images/using-t3-code-with-payperq/24-model-picker.png)

> **Hinweis:** `Claude Sonnet 5.5` kostet zum Zeitpunkt der Erstellung $2.11 pro 1 Mio. Eingabe-Tokens und $10.55 pro 1 Mio. Ausgabe-Tokens. Aktuelle Preise finden Sie unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Hinweis:** Die Modellliste in der Auswahl ist die eigene Liste von T3 Code mit Claude-Modellnamen und dient hier als Beispiel. Der PayPerQ-Katalog unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) hat ein anderes Format: Das Feld `id` jedes Eintrags (zum Beispiel `anthropic/claude-sonnet-5.5`) ist der Modellname, und `pricing` enthält die Preise. Um ein Katalogmodell zu verwenden, das die Auswahl nicht auflistet, öffnen Sie **Settings** → **Providers** → **PayPerQ**, klicken Sie unter **Models** auf **Add custom model**, geben Sie die Katalog-`id` ein und klicken Sie auf **Add**; es erscheint dann in der Auswahl mit dem Label `PayPerQ`.

### 8. Einen Test-Prompt senden

**Geben Sie diesen Prompt** im Nachrichtenfeld ein und drücken Sie Enter:

```text
Reply with the word OK
```

Die Antwort `OK` erscheint im Thread, und T3 Code vergibt automatisch einen Titel für den Thread.

![Thread mit der Antwort OK vom PayPerQ-Modell](/blog-images/using-t3-code-with-payperq/26-test-answer.png)

Die Einrichtung ist abgeschlossen. Nutzung und Kosten dieser Anfragen sehen Sie unter [ppq.ai/account-activity](https://ppq.ai/account-activity). Um ein anderes Modell zu verwenden, wählen Sie es über die Modell-Schaltfläche in einem neuen Thread aus.

### Fehlerbehebung

**Die PayPerQ-Karte zeigt `Not authenticated · Claude could not authenticate`.** Was passiert ist: Die Instanz hat keinen gespeicherten Schlüssel. Wahrscheinliche Ursache: Der Wert für `ANTHROPIC_AUTH_TOKEN` wurde eingegeben, aber Sie haben nicht außerhalb des Feldes geklickt, sodass er nicht gespeichert wurde. Lösung: Öffnen Sie **Settings** → **Providers** → **PayPerQ**, prüfen Sie beide Variablen, geben Sie den Schlüssel in der Zeile `ANTHROPIC_AUTH_TOKEN` erneut ein, klicken Sie außerhalb des Feldes und prüfen Sie, ob die Zeile `Stored secret` anzeigt.

**`t3: command not found` nach der Installation.** Was passiert ist: Das Terminal findet den Befehl `t3` nicht. Wahrscheinliche Ursache: `~/.local/bin`, wo der Installer `t3` ablegt, ist nicht in Ihrem PATH. Lösung: Fügen Sie `~/.local/bin` in Ihrem Shell-Profil zu Ihrem PATH hinzu und öffnen Sie ein neues Terminal.

**Ein Provider wird nicht angezeigt oder meldet, dass seine CLI fehlt.** Was passiert ist: T3 Code konnte den Befehl des Agenten auf dem Rechner, auf dem der Server läuft, nicht finden. Wahrscheinliche Ursache: Die CLI ist nicht installiert oder nicht im `PATH` dieses Rechners. Lösung: Installieren Sie sie oder legen Sie unter **Settings** → **Providers** in den Einstellungen des Providers den **Binary path** fest, wie in der Dokumentation von T3 Code beschrieben.

**Ein funktionierender Provider überschreitet beim Bereitschaftstest von T3 Code das Zeitlimit.** Was passiert ist: Die Prüfung hat das Zeitlimit überschritten. Wahrscheinliche Ursache: Ein langsamerer Rechner braucht mehr Zeit als die Standardfrist für die Prüfung. Lösung: Stoppen Sie den Server und starten Sie ihn mit einer längeren Prüffrist neu, wie in der Dokumentation von T3 Code für Claude beschrieben:

```bash
T3CODE_CLAUDE_PROBE_TIMEOUT_MS=60000 t3 serve
```

## Probleme?

Bitte kontaktieren Sie uns über den Kunden-Chatbot unten rechts auf der PayPerQ-Website, in unserem [Telegram-Kanal](https://t.me/+ZjJDTazIrV0zNDFh) oder auf [Discord](https://discord.gg/BmMntEShYg).

Diese Anleitung ist Open Source. Wenn ein Schritt nicht mehr funktioniert, öffnen Sie [die Anleitung auf GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-t3-code-with-payperq.md) und schlagen Sie über das Stift-Symbol eine Korrektur vor oder [eröffnen Sie ein Issue](https://github.com/PayPerQ/ppq-integration-guides/issues); Änderungen gehen online, nachdem ein PayPerQ-Maintainer sie geprüft hat.
