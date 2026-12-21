## Was ist das Anthropic SDK?

Das Anthropic SDK ist die offizielle Client-Bibliothek von [Anthropic](https://www.anthropic.com) für die Messages API. Es ist für Python als `anthropic` und für TypeScript und JavaScript als `@anthropic-ai/sdk` veröffentlicht und übernimmt Anfragen, Streaming, Wiederholungsversuche und typisierte Antworten für Sie.

PayPerQ stellt dieselbe Messages API unter `https://api.ppq.ai` bereit. Für das SDK geschriebener Code läuft daher auf PayPerQ, sobald die Basis-URL und der API-Schlüssel geändert sind. Diese Anleitung verwendet Python.

## Schritt-für-Schritt-Einrichtung

Sie benötigen Python 3 mit `pip`, ein Terminal und ein PayPerQ-Konto mit Guthaben.

### 1. Projektordner erstellen

Führen Sie diese Befehle aus, um einen Ordner und darin eine virtuelle Umgebung zu erstellen:

```bash
mkdir payperq-anthropic
```

```bash
cd payperq-anthropic
```

```bash
python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

Ihre Eingabeaufforderung beginnt jetzt mit `(.venv)`.

> **Windows:** Aktivieren Sie die Umgebung in PowerShell mit `.venv\Scripts\Activate.ps1` statt mit dem Befehl `source`.

### 2. SDK installieren

Führen Sie aus:

```bash
pip install anthropic
```

Die Ausgabe enthält eine Zeile, die mit `Successfully installed` beginnt und `anthropic` auflistet.

### 3. PayPerQ-API-Schlüssel speichern

Kopieren Sie Ihren API-Schlüssel von [ppq.ai/api-docs](https://ppq.ai/api-docs) und führen Sie dann diesen Befehl aus, wobei Sie den Platzhalter durch Ihren Schlüssel ersetzen:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Der Befehl gibt nichts aus. Der Schlüssel steht jetzt Programmen zur Verfügung, die aus diesem Terminal gestartet werden.

> **Windows:** In PowerShell setzt `$env:PPQ_API_KEY = "<your PayPerQ API key>"` die Variable nur für das aktuelle Fenster. Um sie für neue Fenster beizubehalten, führen Sie `setx PPQ_API_KEY "<your PayPerQ API key>"` aus und öffnen Sie ein neues Terminal.

### 4. Nachricht senden

Erstellen Sie im Projektordner eine Datei namens `hello.py` mit diesem Inhalt:

```python
import os
from anthropic import Anthropic

client = Anthropic(
    base_url="https://api.ppq.ai",
    api_key=os.environ["PPQ_API_KEY"],
)

message = client.messages.create(
    model="claude-sonnet-5.5",
    max_tokens=200,
    messages=[{"role": "user", "content": "Say hello in one short sentence."}],
)
print(message.content[0].text)
```

Führen Sie sie aus:

```bash
python hello.py
```

Das Programm gibt eine Begrüßung des Modells in einem Satz aus, zum Beispiel `Hello, nice to meet you!`.

> **Hinweis:** Die Basis-URL hat am Ende kein `/v1`. Das SDK fügt `/v1/messages` selbst hinzu.

> **Alternative:** Das TypeScript-SDK nimmt dieselben zwei Einstellungen entgegen: `new Anthropic({ baseURL: 'https://api.ppq.ai', apiKey: process.env.PPQ_API_KEY })`.

> **Tipp:** Ein bestehendes Programm, das den Client mit `Anthropic()` erstellt, benötigt keine Codeänderung. Setzen Sie `ANTHROPIC_BASE_URL` auf `https://api.ppq.ai` und `ANTHROPIC_API_KEY` auf Ihren PayPerQ-Schlüssel, und zwar in der Umgebung, die das Programm startet.

### 5. Die Antwort streamen

Erstellen Sie eine Datei namens `stream.py` mit diesem Inhalt:

```python
import os
from anthropic import Anthropic

client = Anthropic(
    base_url="https://api.ppq.ai",
    api_key=os.environ["PPQ_API_KEY"],
)

with client.messages.stream(
    model="claude-sonnet-5.5",
    max_tokens=300,
    messages=[{"role": "user", "content": "Count from 1 to 5, one number per line."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
print()
```

Führen Sie sie aus:

```bash
python stream.py
```

Die Zahlen 1 bis 5 erscheinen Zeile für Zeile, während das Modell sie schreibt.

Die Einrichtung ist abgeschlossen. Um ein anderes Claude-Modell zu verwenden, ersetzen Sie `claude-sonnet-5.5` durch eine ID aus der [Modellliste](https://ppq.ai/models), zum Beispiel `claude-opus-5.5`. Ihre Anfragen und deren Kosten sind auf [ppq.ai/account-activity](https://ppq.ai/account-activity) aufgelistet.

### Fehlerbehebung

**`NotFoundError: 404` mit `Cannot POST /v1/v1/messages`.** Was passiert ist: Die Anfrage ging an einen Pfad, der nicht existiert. Wahrscheinliche Ursache: Die Basis-URL endet auf `/v1`. Lösung: Setzen Sie die Basis-URL auf `https://api.ppq.ai`, ohne etwas danach.

**`AuthenticationError: 401 API key not found or has been revoked`.** Was passiert ist: PayPerQ hat den Schlüssel nicht erkannt. Wahrscheinliche Ursache: Der Schlüssel wurde unvollständig eingefügt (es fehlt ein Zeichen), oder `PPQ_API_KEY` ist in diesem Terminal nicht gesetzt. Lösung: Kopieren Sie den Schlüssel erneut von [ppq.ai/api-docs](https://ppq.ai/api-docs) und wiederholen Sie Schritt 3.

**`BadRequestError: 400` mit `is not a valid model ID`.** Was passiert ist: PayPerQ hat kein Modell mit diesem Namen. Wahrscheinliche Ursache: ein Tippfehler oder eine Modell-ID eines anderen Anbieters. Lösung: Verwenden Sie eine ID genau so, wie sie in der [Modellliste](https://ppq.ai/models) steht.

**`KeyError: 'PPQ_API_KEY'`.** Was passiert ist: Das Programm konnte den Schlüssel in der Umgebung nicht finden. Wahrscheinliche Ursache: Das Programm läuft in einem neuen Terminal, in dem die Variable nicht vorhanden ist. Lösung: Wiederholen Sie Schritt 3 in dem Terminal, in dem Sie das Programm ausführen.

## Probleme?

Bitte kontaktieren Sie uns über den Kundenkommunikations-Chatbot unten rechts auf der PayPerQ-Website, in unserem [Telegram-Kanal](https://t.me/+ZjJDTazIrV0zNDFh) oder auf [Discord](https://discord.gg/BmMntEShYg).

Diese Anleitung ist Open Source. Wenn ein Schritt nicht mehr funktioniert, öffnen Sie [die Anleitung auf GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-anthropic-sdk-with-payperq.md) und schlagen Sie über das Stiftsymbol eine Korrektur vor, oder [eröffnen Sie ein Issue](https://github.com/PayPerQ/ppq-integration-guides/issues); Änderungen gehen online, nachdem ein PayPerQ-Maintainer sie geprüft hat.
