## Was ist OpenHands?

OpenHands ist eine offene Plattform, auf der KI-Coding-Agenten bei echter Entwicklungsarbeit eingesetzt werden. Laut der [Dokumentation](https://docs.openhands.dev/overview/introduction.md) führst du Agenten in Konversationen aus, automatisierst sie mit Zeitplänen und Ereignissen, erweiterst sie mit Skills, Plugins und MCP-Servern und kannst jedes beliebige LLM verwenden.

Agent Canvas ist der kostenlose, quelloffene OpenHands-Arbeitsbereich, den du auf deinem eigenen Rechner ausführst. Du öffnest ihn im Browser, wählst einen Ordner als Workspace aus und chattest mit dem OpenHands-Agenten, der die Dateien in diesem Ordner lesen und bearbeiten kann. Diese Anleitung installiert Agent Canvas mit npm und verbindet seinen Agenten mit PayPerQ.

## Schritt-für-Schritt-Einrichtung

### 1. Voraussetzungen prüfen

Du benötigst:

- Ein PayPerQ-Konto und einen API-Schlüssel. Kopiere den Schlüssel von [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Node.js 24 oder neuer und [`uv`](https://docs.astral.sh/uv/getting-started/installation/). Laut der OpenHands-Dokumentation verwendet die lokale Laufzeitumgebung des Agent-Servers `uv`.
- macOS, Linux oder Windows mit PowerShell oder WSL2, also die Umgebungen, die die OpenHands-Dokumentation für die npm-Installation nennt.

Prüfe Node.js mit diesem Befehl:

```bash
node --version
```

Die ausgegebene Version beginnt mit `v24` oder höher.

Prüfe `uv` mit diesem Befehl:

```bash
uv --version
```

Er gibt eine Version wie `uv 0.13.15` aus.

### 2. Agent Canvas installieren

Installiere das Paket mit diesem Befehl global:

```bash
npm install -g @openhands/agent-canvas
```

npm endet mit einer Zeile wie `added 468 packages`.

> **Hinweis:** npm gibt nach der Paketanzahl möglicherweise `install-scripts`-Warnungen aus. Das Paket ist trotzdem installiert.

### 3. Agent Canvas starten

Starte den kompletten lokalen Stack mit diesem Befehl:

```bash
agent-canvas
```

Das Terminal gibt einen Kasten mit dem Titel `Agent Canvas + Automation Stack` und `Main UI: http://localhost:8000/` aus. Beim ersten Start werden einige Abhängigkeiten heruntergeladen, das kann also eine Minute dauern.

![Startbanner von Agent Canvas mit der Adresse der Main UI](/blog-images/using-openhands-with-payperq/02-agent-canvas-start.png)

Lass dieses Terminal geöffnet, solange du Agent Canvas verwendest. Öffne `http://localhost:8000` in deinem Browser.

### 4. Einen Ordner für den Test anlegen

Lege in deinem Home-Ordner einen Ordner mit dem Namen `project` an und darin eine Textdatei mit dem Namen `hello.txt` mit dieser einen Zeile:

```text
The PayPerQ test file says: pineapple-42
```

Diesen Ordner wählst du in Schritt 6 als Workspace aus, und der Testprompt in Schritt 8 bittet den Agenten, die Datei zu lesen.

### 5. PayPerQ in der Ersteinrichtung hinzufügen

Wenn du Agent Canvas zum ersten Mal öffnest, erscheint ein Einrichtungsassistent. Beantworte seine Abfragen der Reihe nach:

1. **Help improve OpenHands.** Der Bildschirm fragt, ob anonyme Nutzungsdaten gesendet werden sollen, und das Kontrollkästchen ist angehakt. Lass das Häkchen gesetzt oder entferne es und klicke dann auf **Confirm preferences**.
2. **Choose your agent.** **OpenHands** ist ausgewählt. Klicke auf **Next**.
3. **Set up your LLM.** Das Formular öffnet sich auf dem Tab **Basic**. Klicke auf den Tab **Advanced**.
   ![Bildschirm „Set up your LLM“ mit ausgewähltem Tab „Advanced“](/blog-images/using-openhands-with-payperq/05-set-up-llm-advanced-empty.png)
4. **Authentication.** Lass **API key** stehen.
5. **Custom Model.** Ersetze den Text durch `openai/moonshotai/kimi-k3.1-pro`.
6. **Base URL.** Gib `https://api.ppq.ai/v1` ein.
7. **API Key.** Füge `<your PayPerQ API key>` ein. Das Feld zeigt Punkte statt des Schlüssels.
   ![Ausgefüllter Tab „Advanced“ mit dem PayPerQ-Modell, der Base URL und einem maskierten API-Schlüssel](/blog-images/using-openhands-with-payperq/06-set-up-llm-advanced-filled.png)
8. Klicke auf **Next**.
9. **Say hello.** Der letzte Bildschirm bietet eine erste Nachricht und Workflow-Vorlagen an. Klicke auf **Close**. Deine erste Nachricht sendest du in Schritt 8.

Der Startbildschirm erscheint mit dem Text „What do you want to work on?“.

![Startbildschirm von Agent Canvas](/blog-images/using-openhands-with-payperq/08-home-screen.png)

> **Hinweis:** Die Modell-ID besteht aus zwei Teilen. `openai/` weist Agent Canvas an, mit einem OpenAI-kompatiblen Endpunkt zu kommunizieren. `moonshotai/kimi-k3.1-pro` ist das `id` des Modells im PayPerQ-Katalog unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Hinweis:** Im JSON des Katalogs ist das Feld `id` der Teil nach `openai/`; prüfe die Felder `pricing` und `supported_parameters`. `kimi-k3.1-pro` ist ein Beispiel; jedes Katalogmodell, das `tools` in `supported_parameters` aufführt, lässt sich auf die gleiche Weise verwenden.

> **Hinweis:** Zum Zeitpunkt der Erstellung kostet `moonshotai/kimi-k3.1-pro` $2.11 pro 1 Mio. Eingabe-Tokens und $10.55 pro 1 Mio. Ausgabe-Tokens. Aktuelle Preise findest du unter [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

### 6. Den Workspace auswählen

Der Agent arbeitet in dem Ordner, den du als Workspace öffnest. Wähle einen Menüeintrag und gehe die Dialoge der Reihe nach durch:

1. Klicke auf dem Startbildschirm unter dem Nachrichtenfeld auf **Open Workspace**.
2. Öffne im Dialog **Open Workspace** die Liste **Select a workspace** und wähle **+ Add Workspace**.
3. Doppelklicke im Dialog **Add workspaces** auf den Ordner `project` aus Schritt 4, um ihn zu öffnen.
   ![Dialog „Add workspaces“ mit den Ordnern im Home-Ordner](/blog-images/using-openhands-with-payperq/09-add-workspace-dialog.png)
4. Klicke auf **Add this directory**.
5. Zurück in **Open Workspace** zeigt die Liste nun `project`. Wähle den Eintrag aus und klicke auf **Confirm**.

Unter dem Nachrichtenfeld erscheint ein `project`-Chip.

![Startbildschirm mit ausgewähltem Projekt-Workspace](/blog-images/using-openhands-with-payperq/10-workspace-selected.png)

### 7. Das aktive Modell prüfen

Klicke auf den Modellnamen im Nachrichtenfeld (`kimi-k3.1-pro`). Es öffnet sich ein Menü mit **LLM PROFILE** auf der rechten Seite. Dort muss `kimi-k3.1-pro` mit `openai/moonshotai/kimi-k3.1-pro` darunter und einem Häkchen aufgeführt sein.

![Modellmenü mit dem Profil solar-mini-4-5 und openai/upstage/solar-mini-4-5](/blog-images/using-openhands-with-payperq/11-llm-profile-check.png)

Drücke die Escape-Taste, um das Menü zu schließen.

### 8. Einen Testprompt senden

Klicke in das Nachrichtenfeld, gib diesen Prompt ein und klicke zum Senden auf den Pfeil-Button:

```text
Read the file hello.txt and tell me exactly what it says.
```

Eine Konversation wird geöffnet. Der Agent zeigt eine `Read hello.txt`-Aktion und antwortet mit der Zeile `The PayPerQ test file says: pineapple-42`.

![Konversation, in der der Agent hello.txt gelesen und mit deren Inhalt geantwortet hat](/blog-images/using-openhands-with-payperq/13-test-answer.png)

Die Einrichtung ist abgeschlossen: OpenHands antwortet über PayPerQ. Was die Anfragen gekostet haben, siehst du unter [ppq.ai/account-activity](https://ppq.ai/account-activity).

> **Tipp:** Um ein anderes PayPerQ-Modell zu verwenden, öffne **Agents**, klicke beim Profil `default` auf **Edit**, klicke auf den Stift neben dem LLM-Profil und ändere **Custom Model** auf dem Tab **Advanced**. Die OpenHands-Dokumentation rät, „das stärkste Modell zu verwenden, das du dir für lang laufende oder besonders folgenreiche Aufgaben leisten kannst“.

### Fehlerbehebung

**`agent-canvas: command not found` nach der Installation.** Was passiert ist: Die Shell findet den von npm installierten Befehl nicht. Wahrscheinliche Ursache: Das Terminal wurde vor der Installation geöffnet, oder das globale `bin`-Verzeichnis von npm befindet sich nicht in deinem `PATH`. Lösung: Öffne ein neues Terminal und führe `agent-canvas` erneut aus.

**Der Start schlägt fehl und erwähnt `uv` oder `uvx`.** Was passiert ist: Agent Canvas verwendet `uv`, um seinen lokalen Agent-Server auszuführen. Wahrscheinliche Ursache: `uv` ist nicht installiert. Lösung: Installiere es gemäß der [uv-Installationsanleitung](https://docs.astral.sh/uv/getting-started/installation/), öffne ein neues Terminal, prüfe `uv --version` und führe `agent-canvas` erneut aus.

**Beim Start heißt es, Port 8000 sei bereits belegt.** Was passiert ist: Ein anderes Programm verwendet den Port. Lösung: Führe `agent-canvas --port 3000` aus und öffne `http://localhost:3000`.

**Eine Konversation schlägt fehl, bevor der Agent antwortet, mit einem Authentifizierungs- oder Modellfehler.** Was passiert ist: Das LLM-Profil hat eine Anfrage gesendet, die PayPerQ oder Agent Canvas abgelehnt hat. Wahrscheinliche Ursache: Der API-Schlüssel fehlt oder wurde falsch eingegeben, die Modell-ID beginnt nicht mit `openai/`, oder die Base URL ist falsch. Lösung: Öffne **Agents**, klicke beim Profil `default` auf **Edit**, klicke auf den Stift neben dem LLM-Profil und prüfe **Custom Model** (`openai/moonshotai/kimi-k3.1-pro`), **Base URL** (`https://api.ppq.ai/v1`) und den Schlüssel von [ppq.ai/api-docs](https://ppq.ai/api-docs). Starte nach dem Speichern eine neue Konversation.

**`LLM Provider NOT provided`.** Was passiert ist: Der Modellname enthält keine Anbieterinformation. Wahrscheinliche Ursache: Bei **Custom Model** fehlt das Präfix `openai/`. Lösung: Setze den Wert auf `openai/`, gefolgt von der PayPerQ-Modell-ID, zum Beispiel `openai/moonshotai/kimi-k3.1-pro`.

## Probleme?

Bitte kontaktiere uns über den Kundenservice-Chatbot unten rechts auf der PayPerQ-Website, in unserem [Telegram-Kanal](https://t.me/+ZjJDTazIrV0zNDFh) oder auf [Discord](https://discord.gg/BmMntEShYg).

Diese Anleitung ist Open Source. Wenn ein Schritt nicht mehr funktioniert, öffne [die Anleitung auf GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-openhands-with-payperq.md) und schlage über das Stiftsymbol eine Korrektur vor, oder [eröffne ein Issue](https://github.com/PayPerQ/ppq-integration-guides/issues); Änderungen gehen live, nachdem ein PayPerQ-Maintainer sie geprüft hat.
