## Was ist LangChain?

[LangChain](https://www.langchain.com) ist ein Open-Source-Framework zum Entwickeln von Anwendungen auf Basis von Sprachmodellen. Es bietet gängige Bausteine wie Prompts, Chatmodelle, Tools und Output-Parser, die du zu Chains und Agenten verbindest, und ist für Python und für JavaScript verfügbar.

LangChain kommuniziert über Integrationspakete mit Modellanbietern. Die OpenAI-Integration, `langchain-openai`, akzeptiert eine benutzerdefinierte Basis-URL, und so verbindet sie sich mit PayPerQ. Diese Anleitung verwendet Python.

## Schritt-für-Schritt-Einrichtung

Du brauchst Python 3 mit `pip`, ein Terminal und ein PayPerQ-Konto mit Guthaben.

### 1. Projektordner erstellen

Führe diese Befehle aus, um einen Ordner und darin eine virtuelle Umgebung zu erstellen:

```bash
mkdir payperq-langchain
```

```bash
cd payperq-langchain
```

```bash
python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

Deine Eingabeaufforderung beginnt jetzt mit `(.venv)`.

> **Windows:** Aktiviere die Umgebung in PowerShell mit `.venv\Scripts\Activate.ps1` statt mit dem Befehl `source`.

### 2. Die OpenAI-Integration von LangChain installieren

Führe aus:

```bash
pip install langchain-openai
```

Die Ausgabe enthält eine Zeile, die mit `Successfully installed` beginnt und `langchain-openai` auflistet.

### 3. Deinen PayPerQ-API-Schlüssel speichern

Kopiere deinen API-Schlüssel von [ppq.ai/api-docs](https://ppq.ai/api-docs) und führe dann diesen Befehl aus, wobei du den Platzhalter durch deinen Schlüssel ersetzt:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Der Befehl gibt nichts aus. Der Schlüssel steht nun Programmen zur Verfügung, die aus diesem Terminal gestartet werden.

> **Windows:** In PowerShell setzt `$env:PPQ_API_KEY = "<your PayPerQ API key>"` die Variable nur für das aktuelle Fenster. Um sie für neue Fenster beizubehalten, führe `setx PPQ_API_KEY "<your PayPerQ API key>"` aus und öffne ein neues Terminal.

### 4. Ein Modell aufrufen

Erstelle im Projektordner eine Datei namens `hello.py` mit diesem Inhalt:

```python
import os
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="claude-sonnet-5.5",
    base_url="https://api.ppq.ai/v1",
    api_key=os.environ["PPQ_API_KEY"],
)

response = llm.invoke("Say hello in one short sentence.")
print(response.content)
```

Führe sie aus:

```bash
python hello.py
```

Das Programm gibt eine einsätzige Begrüßung des Modells aus, zum Beispiel `Hello, it's nice to meet you!`.

> **Hinweis:** `ChatOpenAI` ist die passende Klasse für jedes Chatmodell bei PayPerQ, auch für Claude und offene Modelle, da PayPerQ sie alle im OpenAI-Chatformat bereitstellt.

> **Tipp:** Ein bestehendes Programm, das `ChatOpenAI` ohne Basis-URL erstellt, braucht keine Codeänderung. Setze `OPENAI_BASE_URL` auf `https://api.ppq.ai/v1` und `OPENAI_API_KEY` auf deinen PayPerQ-Schlüssel in der Umgebung, die es startet.

> **Alternative:** Übergib in LangChain für JavaScript die Adresse als `configuration: { baseURL: 'https://api.ppq.ai/v1' }`, wenn du `ChatOpenAI` aus `@langchain/openai` erstellst.

### 5. Eine Streaming-Chain erstellen

Erstelle eine Datei namens `chain.py` mit diesem Inhalt:

```python
import os
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-6-luna",
    base_url="https://api.ppq.ai/v1",
    api_key=os.environ["PPQ_API_KEY"],
)

prompt = ChatPromptTemplate.from_template("Translate to {language}: {text}")
chain = prompt | llm | StrOutputParser()

for chunk in chain.stream({"language": "Spanish", "text": "Good morning, friend."}):
    print(chunk, end="", flush=True)
print()
```

Führe sie aus:

```bash
python chain.py
```

Das Programm gibt die spanische Übersetzung `Buenos días, amigo.` aus, während das Modell sie schreibt.

Die Einrichtung ist abgeschlossen. Dasselbe `llm`-Objekt funktioniert mit den Tools und Agenten von LangChain, und jede Chatmodell-ID aus der [Modellliste](https://ppq.ai/models) kann die im Code verwendete ersetzen. Deine Anfragen und ihre Kosten findest du unter [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Fehlerbehebung

**Ein Authentifizierungsfehler mit `Error code: 401`.** Was passiert ist: PayPerQ hat den Schlüssel nicht erkannt. Wahrscheinliche Ursache: Beim Einfügen des Schlüssels fehlt ein Zeichen, oder `PPQ_API_KEY` ist in diesem Terminal nicht gesetzt. Lösung: Kopiere den Schlüssel erneut von [ppq.ai/api-docs](https://ppq.ai/api-docs) und wiederhole Schritt 3.

**`Error code: 400` mit `is not a valid model ID`.** Was passiert ist: PayPerQ hat kein Modell mit diesem Namen. Wahrscheinliche Ursache: ein Tippfehler oder eine Modell-ID eines anderen Anbieters. Lösung: Verwende eine ID genau so, wie sie in der [Modellliste](https://ppq.ai/models) steht.

**`KeyError: 'PPQ_API_KEY'`.** Was passiert ist: Das Programm konnte den Schlüssel in der Umgebung nicht finden. Wahrscheinliche Ursache: Das Programm läuft in einem neuen Terminal, in dem die Variable nicht gesetzt ist. Lösung: Wiederhole Schritt 3 in dem Terminal, in dem du das Programm ausführst.

## Probleme?

Bitte kontaktiere uns über den Kundenservice-Chatbot unten rechts auf der PayPerQ-Website, in unserem [Telegram-Kanal](https://t.me/+ZjJDTazIrV0zNDFh) oder auf [Discord](https://discord.gg/BmMntEShYg).

Diese Anleitung ist Open Source. Wenn ein Schritt nicht mehr funktioniert, öffne [die Anleitung auf GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-langchain-with-payperq.md) und nutze das Stiftsymbol, um eine Korrektur vorzuschlagen, oder [eröffne ein Issue](https://github.com/PayPerQ/ppq-integration-guides/issues); Änderungen gehen live, nachdem ein PayPerQ-Maintainer sie geprüft hat.
