## Qu'est-ce que LangChain ?

[LangChain](https://www.langchain.com) est un framework open source pour créer des applications reposant sur des modèles de langage. Il fournit des briques communes, comme les prompts, les modèles de chat, les outils et les analyseurs de sortie, que vous reliez pour former des chaînes et des agents. Il est disponible pour Python et pour JavaScript.

LangChain communique avec les fournisseurs de modèles via des paquets d'intégration. Son intégration OpenAI, `langchain-openai`, accepte une URL de base personnalisée, ce qui permet de la connecter à PayPerQ. Ce guide utilise Python.

## Configuration pas à pas

Il vous faut Python 3 avec `pip`, un terminal et un compte PayPerQ approvisionné en crédits.

### 1. Créer un dossier de projet

Exécutez ces commandes pour créer un dossier, puis un environnement virtuel à l'intérieur :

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

Votre invite de commande commence maintenant par `(.venv)`.

> **Windows :** dans PowerShell, activez l'environnement avec `.venv\Scripts\Activate.ps1` au lieu de la commande `source`.

### 2. Installer l'intégration OpenAI de LangChain

Exécutez :

```bash
pip install langchain-openai
```

La sortie contient une ligne qui commence par `Successfully installed` et mentionne `langchain-openai`.

### 3. Enregistrer votre clé d'API PayPerQ

Copiez votre clé d'API depuis [ppq.ai/api-docs](https://ppq.ai/api-docs), puis exécutez cette commande en remplaçant l'espace réservé par votre clé :

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

La commande n'affiche rien. La clé est désormais disponible pour les programmes lancés depuis ce terminal.

> **Windows :** dans PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` définit la variable uniquement pour la fenêtre en cours. Pour la conserver dans les nouvelles fenêtres, exécutez `setx PPQ_API_KEY "<your PayPerQ API key>"` puis ouvrez un nouveau terminal.

### 4. Appeler un modèle

Créez un fichier nommé `hello.py` dans le dossier du projet avec ce contenu :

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

Exécutez-le :

```bash
python hello.py
```

Le programme affiche une salutation d'une phrase générée par le modèle, par exemple `Hello, it's nice to meet you!`.

> **Remarque :** `ChatOpenAI` est la bonne classe pour tous les modèles de chat de PayPerQ, y compris Claude et les modèles ouverts, car PayPerQ les sert tous au format de chat OpenAI.

> **Astuce :** un programme existant qui crée `ChatOpenAI` sans URL de base n'a besoin d'aucune modification de code. Définissez `OPENAI_BASE_URL` sur `https://api.ppq.ai/v1` et `OPENAI_API_KEY` sur votre clé PayPerQ dans l'environnement qui le lance.

> **Alternative :** dans LangChain pour JavaScript, transmettez l'adresse sous la forme `configuration: { baseURL: 'https://api.ppq.ai/v1' }` lorsque vous créez `ChatOpenAI` à partir de `@langchain/openai`.

### 5. Construire une chaîne en streaming

Créez un fichier nommé `chain.py` avec ce contenu :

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

Exécutez-le :

```bash
python chain.py
```

Le programme affiche la traduction en espagnol, `Buenos días, amigo.`, au fur et à mesure que le modèle l'écrit.

La configuration est terminée. Le même objet `llm` fonctionne avec les outils et les agents de LangChain, et n'importe quel identifiant de modèle de chat de la [liste des modèles](https://ppq.ai/models) peut remplacer celui du code. Vos requêtes et leur coût apparaissent sur [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Dépannage

**Une erreur d'authentification avec `Error code: 401`.** Ce qui s'est passé : PayPerQ n'a pas reconnu la clé. Cause probable : la clé a été collée avec un caractère manquant, ou `PPQ_API_KEY` n'est pas défini dans ce terminal. Solution : copiez à nouveau la clé depuis [ppq.ai/api-docs](https://ppq.ai/api-docs) et répétez l'étape 3.

**`Error code: 400` avec `is not a valid model ID`.** Ce qui s'est passé : PayPerQ n'a aucun modèle portant ce nom. Cause probable : une faute de frappe, ou un identifiant de modèle d'un autre fournisseur. Solution : utilisez un identifiant exactement tel qu'il apparaît dans la [liste des modèles](https://ppq.ai/models).

**`KeyError: 'PPQ_API_KEY'`.** Ce qui s'est passé : le programme n'a pas trouvé la clé dans l'environnement. Cause probable : le programme s'exécute dans un nouveau terminal qui ne possède pas la variable. Solution : répétez l'étape 3 dans le terminal où vous exécutez le programme.

## Un problème ?

Contactez-nous via le chatbot de service client en bas à droite du site PayPerQ, sur notre [canal Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou sur [Discord](https://discord.gg/BmMntEShYg).

Ce guide est open source. Si une étape ne fonctionne plus, ouvrez [le guide sur GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-langchain-with-payperq.md) et utilisez l'icône en forme de crayon pour proposer une correction, ou [ouvrez un ticket](https://github.com/PayPerQ/ppq-integration-guides/issues) ; les modifications sont mises en ligne après examen par un mainteneur de PayPerQ.
