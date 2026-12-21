## Qu'est-ce que le SDK Anthropic ?

Le SDK Anthropic est la bibliothèque cliente officielle d'[Anthropic](https://www.anthropic.com) pour son API Messages. Il est publié pour Python sous le nom `anthropic` et pour TypeScript et JavaScript sous le nom `@anthropic-ai/sdk`, et il gère pour vous les requêtes, le streaming, les nouvelles tentatives et les réponses typées.

PayPerQ propose la même API Messages à l'adresse `https://api.ppq.ai`, de sorte que le code écrit pour le SDK fonctionne avec PayPerQ dès que l'URL de base et la clé API sont modifiées. Ce guide utilise Python.

## Configuration pas à pas

Il vous faut Python 3 avec `pip`, un terminal et un compte PayPerQ approvisionné en crédits.

### 1. Créer un dossier de projet

Exécutez ces commandes pour créer un dossier et un environnement virtuel à l'intérieur :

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

Votre invite de commande commence maintenant par `(.venv)`.

> **Windows :** dans PowerShell, activez l'environnement avec `.venv\Scripts\Activate.ps1` au lieu de la commande `source`.

### 2. Installer le SDK

Exécutez :

```bash
pip install anthropic
```

La sortie comprend une ligne qui commence par `Successfully installed` et qui mentionne `anthropic`.

### 3. Enregistrer votre clé API PayPerQ

Copiez votre clé API depuis [ppq.ai/api-docs](https://ppq.ai/api-docs), puis exécutez cette commande en remplaçant l'espace réservé par votre clé :

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

La commande n'affiche rien. La clé est désormais disponible pour les programmes lancés depuis ce terminal.

> **Windows :** dans PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` définit la variable pour la fenêtre actuelle uniquement. Pour la conserver dans les nouvelles fenêtres, exécutez `setx PPQ_API_KEY "<your PayPerQ API key>"` puis ouvrez un nouveau terminal.

### 4. Envoyer un message

Créez dans le dossier du projet un fichier nommé `hello.py` avec ce contenu :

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

Exécutez-le :

```bash
python hello.py
```

Le programme affiche une salutation d'une phrase de la part du modèle, par exemple `Hello, nice to meet you!`.

> **Remarque :** l'URL de base ne se termine pas par `/v1`. Le SDK ajoute `/v1/messages` lui-même.

> **Alternative :** le SDK TypeScript accepte les deux mêmes paramètres : `new Anthropic({ baseURL: 'https://api.ppq.ai', apiKey: process.env.PPQ_API_KEY })`.

> **Astuce :** un programme existant qui crée le client avec `Anthropic()` ne nécessite aucune modification de code. Définissez `ANTHROPIC_BASE_URL` sur `https://api.ppq.ai` et `ANTHROPIC_API_KEY` sur votre clé PayPerQ dans l'environnement qui le lance.

### 5. Diffuser la réponse en continu

Créez un fichier nommé `stream.py` avec ce contenu :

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

Exécutez-le :

```bash
python stream.py
```

Les nombres de 1 à 5 apparaissent ligne par ligne à mesure que le modèle les écrit.

La configuration est terminée. Pour utiliser un autre modèle Claude, remplacez `claude-sonnet-5.5` par un identifiant de la [liste des modèles](https://ppq.ai/models), par exemple `claude-opus-5.5`. Vos requêtes et leur coût sont consultables sur [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Dépannage

**`NotFoundError: 404` avec `Cannot POST /v1/v1/messages`.** Ce qui s'est passé : la requête a été envoyée vers un chemin qui n'existe pas. Cause probable : l'URL de base se termine par `/v1`. Solution : définissez l'URL de base sur `https://api.ppq.ai`, sans rien après.

**`AuthenticationError: 401 API key not found or has been revoked`.** Ce qui s'est passé : PayPerQ n'a pas reconnu la clé. Cause probable : il manque un caractère dans la clé collée, ou `PPQ_API_KEY` n'est pas définie dans ce terminal. Solution : copiez à nouveau la clé depuis [ppq.ai/api-docs](https://ppq.ai/api-docs) et répétez l'étape 3.

**`BadRequestError: 400` avec `is not a valid model ID`.** Ce qui s'est passé : PayPerQ n'a aucun modèle portant ce nom. Cause probable : une faute de frappe, ou un identifiant de modèle d'un autre fournisseur. Solution : utilisez un identifiant exactement tel qu'il apparaît dans la [liste des modèles](https://ppq.ai/models).

**`KeyError: 'PPQ_API_KEY'`.** Ce qui s'est passé : le programme n'a pas trouvé la clé dans l'environnement. Cause probable : le programme s'exécute dans un nouveau terminal qui n'a pas la variable. Solution : répétez l'étape 3 dans le terminal où vous exécutez le programme.

## Un problème ?

Contactez-nous via le chatbot du service client en bas à droite du site PayPerQ, sur notre [canal Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou sur [Discord](https://discord.gg/BmMntEShYg).

Ce guide est open source. Si une étape ne fonctionne plus, ouvrez [le guide sur GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-anthropic-sdk-with-payperq.md) et utilisez l'icône en forme de crayon pour proposer une correction, ou [ouvrez un ticket](https://github.com/PayPerQ/ppq-integration-guides/issues) ; les modifications sont mises en ligne après relecture par un mainteneur de PayPerQ.
