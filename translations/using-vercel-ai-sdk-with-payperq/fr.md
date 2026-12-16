## Qu'est-ce que le Vercel AI SDK ?

L'AI SDK est une boîte à outils TypeScript open source de [Vercel](https://vercel.com) pour créer des applications reposant sur des modèles de langage. Son paquet `ai` vous offre un seul ensemble de fonctions, comme `generateText` et `streamText`, qui fonctionnent de la même manière avec tous les fournisseurs de modèles.

Les fournisseurs sont des paquets distincts. Le paquet `@ai-sdk/openai-compatible` connecte le SDK à tout service compatible avec le format de chat d'OpenAI, et c'est ainsi qu'il se connecte à PayPerQ.

## Configuration pas à pas

Il vous faut une version récente de Node.js avec `npm`, un terminal et un compte PayPerQ avec des crédits.

### 1. Créer un dossier de projet

Exécutez ces commandes :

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

Le dossier contient maintenant un fichier `package.json`.

### 2. Installer les paquets

Exécutez :

```bash
npm install ai @ai-sdk/openai-compatible
```

La sortie comprend une ligne qui commence par `added` suivie d'un nombre de paquets.

### 3. Enregistrer votre clé API PayPerQ

Copiez votre clé API depuis [ppq.ai/api-docs](https://ppq.ai/api-docs), puis exécutez cette commande en remplaçant l'espace réservé par votre clé :

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

La commande n'affiche rien. La clé est désormais disponible pour les programmes lancés depuis ce terminal.

> **Windows :** dans PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` définit la variable uniquement pour la fenêtre actuelle. Pour la conserver dans les nouvelles fenêtres, exécutez `setx PPQ_API_KEY "<your PayPerQ API key>"` puis ouvrez un nouveau terminal.

### 4. Générer du texte

Créez un fichier nommé `hello.mjs` dans le dossier du projet avec ce contenu :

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

Exécutez-le :

```bash
node hello.mjs
```

Le programme affiche une salutation d'une phrase générée par le modèle, par exemple `Hello, it's nice to meet you!`.

### 5. Diffuser la réponse en continu

Créez un fichier nommé `stream.mjs` avec ce contenu :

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

Exécutez-le :

```bash
node stream.mjs
```

Les nombres de 1 à 5 s'affichent ligne par ligne au fur et à mesure que le modèle les écrit.

La configuration est terminée. Le fournisseur `payperq` accepte n'importe quel identifiant de modèle de chat de la [liste des modèles](https://ppq.ai/models) ; changer de modèle revient donc à modifier un seul mot, et l'appel d'outils via l'option `tools` du SDK fonctionne comme avec les autres fournisseurs. Vos requêtes et leur coût sont listés sur [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Dépannage

**`AI_APICallError: Unauthorized` avec le code d'état 401.** Ce qui s'est passé : PayPerQ n'a pas reconnu la clé. Cause probable : la clé a été collée avec un caractère manquant, ou `PPQ_API_KEY` n'est pas définie dans ce terminal. Solution : copiez à nouveau la clé depuis [ppq.ai/api-docs](https://ppq.ai/api-docs) et répétez l'étape 3.

**`AI_APICallError` avec `is not a valid model ID` et le code d'état 400.** Ce qui s'est passé : PayPerQ n'a aucun modèle portant ce nom. Cause probable : une faute de frappe, ou un identifiant de modèle d'un autre fournisseur. Solution : utilisez un identifiant exactement tel qu'il apparaît dans la [liste des modèles](https://ppq.ai/models).

**`SyntaxError: Cannot use import statement outside a module`.** Ce qui s'est passé : Node.js a traité le fichier comme un ancien format de script. Cause probable : le fichier ne se termine pas par `.mjs` et la commande `npm pkg set type=module` de l'étape 1 a été omise. Solution : exécutez cette commande dans le dossier du projet, ou renommez le fichier pour qu'il se termine par `.mjs`.

## Un problème ?

Contactez-nous via le chatbot du service client en bas à droite du site PayPerQ, sur notre [canal Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou sur [Discord](https://discord.gg/BmMntEShYg).

Ce guide est open source. Si une étape ne fonctionne plus, ouvrez [le guide sur GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vercel-ai-sdk-with-payperq.md) et utilisez l'icône en forme de crayon pour proposer une correction, ou [ouvrez un ticket](https://github.com/PayPerQ/ppq-integration-guides/issues) ; les modifications sont mises en ligne après relecture par un mainteneur de PayPerQ.
