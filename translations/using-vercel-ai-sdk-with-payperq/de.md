## Was ist das Vercel AI SDK?

Das AI SDK ist ein quelloffenes TypeScript-Toolkit von [Vercel](https://vercel.com) zum Entwickeln von Anwendungen auf Basis von Sprachmodellen. Das Paket `ai` bietet dir einen einheitlichen Satz von Funktionen, etwa `generateText` und `streamText`, die bei allen Modellanbietern auf die gleiche Weise funktionieren.

Anbieter sind separate Pakete. Das Paket `@ai-sdk/openai-compatible` verbindet das SDK mit jedem Dienst, der das OpenAI-Chat-Format versteht – auf diese Weise erfolgt auch die Verbindung zu PayPerQ.

## Schritt-für-Schritt-Einrichtung

Du brauchst eine aktuelle Node.js-Version mit `npm`, ein Terminal und ein PayPerQ-Konto mit Guthaben.

### 1. Projektordner erstellen

Führe diese Befehle aus:

```bash
mkdir payperq-ai-sdk
```

```bash
cd payperq-ai-sdk
```

```bash
npm init -y
```

```bash
npm pkg set type=module
```

Der Ordner enthält jetzt eine Datei `package.json`.

### 2. Pakete installieren

Führe aus:

```bash
npm install ai @ai-sdk/openai-compatible
```

In der Ausgabe erscheint eine Zeile, die mit `added` beginnt, gefolgt von einer Paketanzahl.

### 3. PayPerQ-API-Schlüssel speichern

Kopiere deinen API-Schlüssel von [ppq.ai/api-docs](https://ppq.ai/api-docs) und führe dann diesen Befehl aus, wobei du den Platzhalter durch deinen Schlüssel ersetzt:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Der Befehl gibt nichts aus. Der Schlüssel steht nun Programmen zur Verfügung, die von diesem Terminal aus gestartet werden.

> **Windows:** In PowerShell setzt `$env:PPQ_API_KEY = "<your PayPerQ API key>"` die Variable nur für das aktuelle Fenster. Um sie auch für neue Fenster beizubehalten, führe `setx PPQ_API_KEY "<your PayPerQ API key>"` aus und öffne ein neues Terminal.

### 4. Text generieren

Erstelle im Projektordner eine Datei namens `hello.mjs` mit folgendem Inhalt:

```javascript
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { generateText } from 'ai';

const payperq = createOpenAICompatible({
  name: 'payperq',
  baseURL: 'https://api.ppq.ai/v1',
  apiKey: process.env.PPQ_API_KEY,
});

const { text } = await generateText({
  model: payperq('claude-sonnet-5.5'),
  prompt: 'Say hello in one short sentence.',
});
console.log(text);
```

Führe sie aus:

```bash
node hello.mjs
```

Das Programm gibt eine Begrüßung des Modells in einem Satz aus, zum Beispiel `Hello, it's nice to meet you!`.

### 5. Die Antwort streamen

Erstelle eine Datei namens `stream.mjs` mit folgendem Inhalt:

```javascript
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { streamText } from 'ai';

const payperq = createOpenAICompatible({
  name: 'payperq',
  baseURL: 'https://api.ppq.ai/v1',
  apiKey: process.env.PPQ_API_KEY,
});

const result = streamText({
  model: payperq('gpt-6-luna'),
  prompt: 'Count from 1 to 5, one number per line.',
});
for await (const chunk of result.textStream) {
  process.stdout.write(chunk);
}
console.log();
```

Führe sie aus:

```bash
node stream.mjs
```

Die Zahlen 1 bis 5 erscheinen Zeile für Zeile, während das Modell sie schreibt.

Die Einrichtung ist abgeschlossen. Der Anbieter `payperq` akzeptiert jede Chat-Modell-ID aus der [Modellliste](https://ppq.ai/models). Das Wechseln des Modells erfordert also nur die Änderung eines einzigen Wortes, und Tool Calling über die Option `tools` des SDK funktioniert genauso wie bei anderen Anbietern. Deine Anfragen und deren Kosten findest du unter [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Fehlerbehebung

**`AI_APICallError: Unauthorized` mit Statuscode 401.** Was passiert ist: PayPerQ hat den Schlüssel nicht erkannt. Wahrscheinliche Ursache: Beim Einfügen des Schlüssels fehlt ein Zeichen, oder `PPQ_API_KEY` ist in diesem Terminal nicht gesetzt. Lösung: Kopiere den Schlüssel erneut von [ppq.ai/api-docs](https://ppq.ai/api-docs) und wiederhole Schritt 3.

**`AI_APICallError` mit `is not a valid model ID` und Statuscode 400.** Was passiert ist: PayPerQ kennt kein Modell mit diesem Namen. Wahrscheinliche Ursache: ein Tippfehler oder eine Modell-ID eines anderen Anbieters. Lösung: Verwende eine ID genau so, wie sie in der [Modellliste](https://ppq.ai/models) steht.

**`SyntaxError: Cannot use import statement outside a module`.** Was passiert ist: Node.js hat die Datei als älteres Skriptformat behandelt. Wahrscheinliche Ursache: Der Dateiname endet nicht auf `.mjs`, und der Befehl `npm pkg set type=module` aus Schritt 1 wurde übersprungen. Lösung: Führe diesen Befehl im Projektordner aus oder benenne die Datei so um, dass sie auf `.mjs` endet.

## Probleme?

Bitte wende dich an uns über den Kunden-Chatbot unten rechts auf der PayPerQ-Website, in unserem [Telegram-Kanal](https://t.me/+ZjJDTazIrV0zNDFh) oder auf [Discord](https://discord.gg/BmMntEShYg).

Diese Anleitung ist Open Source. Wenn ein Schritt nicht mehr funktioniert, öffne [die Anleitung auf GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vercel-ai-sdk-with-payperq.md) und schlage über das Stiftsymbol eine Korrektur vor, oder [eröffne ein Issue](https://github.com/PayPerQ/ppq-integration-guides/issues); Änderungen gehen online, nachdem ein PayPerQ-Maintainer sie geprüft hat.
