## Qu'est-ce qu'OpenHands ?

OpenHands est une plateforme ouverte pour exécuter des agents de codage IA dans le cadre de véritables travaux d'ingénierie. Selon sa [documentation](https://docs.openhands.dev/overview/introduction.md), vous exécutez les agents dans des conversations, vous les automatisez grâce à des planifications et à des événements, vous les étendez avec des compétences (skills), des plugins et des serveurs MCP, et vous pouvez utiliser n'importe quel LLM.

Agent Canvas est l'espace de travail OpenHands gratuit et open source que vous exécutez sur votre propre machine. Vous l'ouvrez dans le navigateur, choisissez un dossier comme espace de travail et discutez avec l'agent OpenHands, qui peut lire et modifier les fichiers de ce dossier. Ce guide installe Agent Canvas avec npm et connecte son agent à PayPerQ.

## Configuration pas à pas

### 1. Vérifier les prérequis

Vous avez besoin de :

- Un compte PayPerQ et une clé API. Copiez la clé depuis [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Node.js 24 ou plus récent et [`uv`](https://docs.astral.sh/uv/getting-started/installation/). La documentation d'OpenHands indique que l'environnement d'exécution local du serveur d'agent utilise `uv`.
- macOS, Linux, ou Windows avec PowerShell ou WSL2, soit les configurations que la documentation d'OpenHands mentionne pour l'installation via npm.

Exécutez une commande pour vérifier Node.js :

```bash
node --version
```

La version affichée commence par `v24` ou par un numéro supérieur.

Exécutez une commande pour vérifier `uv` :

```bash
uv --version
```

Elle affiche une version telle que `uv 0.13.15`.

### 2. Installer Agent Canvas

Exécutez une commande pour installer le paquet globalement :

```bash
npm install -g @openhands/agent-canvas
```

npm se termine par une ligne telle que `added 468 packages`.

> **Remarque :** npm peut afficher des avertissements `install-scripts` après le nombre de paquets. Le paquet est bien installé.

### 3. Démarrer Agent Canvas

Exécutez une commande pour démarrer toute la pile locale :

```bash
agent-canvas
```

Le terminal affiche un encadré intitulé `Agent Canvas + Automation Stack` avec `Main UI: http://localhost:8000/`. Le premier démarrage télécharge quelques dépendances, il peut donc durer une minute.

![Bannière de démarrage d'Agent Canvas avec l'adresse de l'interface principale](/blog-images/using-openhands-with-payperq/02-agent-canvas-start.png)

Gardez ce terminal ouvert tant que vous utilisez Agent Canvas. Ouvrez `http://localhost:8000` dans votre navigateur.

### 4. Créer un dossier pour le test

Créez un dossier nommé `project` dans votre dossier personnel, et à l'intérieur un fichier texte nommé `hello.txt` contenant cette unique ligne :

```text
The PayPerQ test file says: pineapple-42
```

Vous sélectionnerez ce dossier comme espace de travail à l'étape 6, et l'invite de test de l'étape 8 demande à l'agent de lire le fichier.

### 5. Ajouter PayPerQ dans la configuration de premier lancement

La première fois que vous ouvrez Agent Canvas, un assistant de configuration apparaît. Répondez à ses invites dans l'ordre :

1. **Help improve OpenHands.** L'écran demande s'il faut envoyer des données d'utilisation anonymes et la case est cochée. Conservez ou décochez la case, puis cliquez sur **Confirm preferences**.
2. **Choose your agent.** **OpenHands** est sélectionné. Cliquez sur **Next**.
3. **Set up your LLM.** Le formulaire s'ouvre sur l'onglet **Basic**. Cliquez sur l'onglet **Advanced**.
   ![Écran Set up your LLM avec l'onglet Advanced sélectionné](/blog-images/using-openhands-with-payperq/05-set-up-llm-advanced-empty.png)
4. **Authentication.** Laissez **API key**.
5. **Custom Model.** Remplacez le texte par `openai/moonshotai/kimi-k3.1-pro`.
6. **Base URL.** Saisissez `https://api.ppq.ai/v1`.
7. **API Key.** Collez `<your PayPerQ API key>`. Le champ affiche des points, pas la clé.
   ![Onglet Advanced rempli avec le modèle PayPerQ, l'URL de base et une clé API masquée](/blog-images/using-openhands-with-payperq/06-set-up-llm-advanced-filled.png)
8. Cliquez sur **Next**.
9. **Say hello.** Le dernier écran propose un premier message et des modèles de workflow. Cliquez sur **Close**. Vous enverrez votre premier message à l'étape 8.

L'écran d'accueil apparaît avec le texte « What do you want to work on? ».

![Écran d'accueil d'Agent Canvas](/blog-images/using-openhands-with-payperq/08-home-screen.png)

> **Remarque :** L'identifiant du modèle comporte deux parties. `openai/` indique à Agent Canvas de communiquer avec un point de terminaison compatible OpenAI. `moonshotai/kimi-k3.1-pro` est le `id` du modèle dans le catalogue PayPerQ à l'adresse [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Remarque :** Dans le JSON du catalogue, le champ `id` est la partie qui suit `openai/` ; vérifiez les champs `pricing` et `supported_parameters`. `kimi-k3.1-pro` est un exemple ; tout modèle du catalogue qui indique `tools` dans `supported_parameters` peut être utilisé de la même manière.

> **Remarque :** Au moment de la rédaction, `moonshotai/kimi-k3.1-pro` coûte $2.11 par million de jetons d'entrée et $10.55 par million de jetons de sortie. Consultez [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) pour connaître les prix actuels.

### 6. Sélectionner l'espace de travail

L'agent travaille dans le dossier que vous ouvrez comme espace de travail. Choisissez un élément de menu, puis répondez aux boîtes de dialogue dans l'ordre :

1. Sous la zone de message de l'écran d'accueil, cliquez sur **Open Workspace**.
2. Dans la boîte de dialogue **Open Workspace**, ouvrez la liste **Select a workspace** et choisissez **+ Add Workspace**.
3. Dans la boîte de dialogue **Add workspaces**, double-cliquez sur le dossier `project` de l'étape 4 pour l'ouvrir.
   ![Boîte de dialogue Add workspaces listant les dossiers du dossier personnel](/blog-images/using-openhands-with-payperq/09-add-workspace-dialog.png)
4. Cliquez sur **Add this directory**.
5. De retour dans **Open Workspace**, la liste affiche maintenant `project`. Sélectionnez-le et cliquez sur **Confirm**.

Une pastille `project` apparaît sous la zone de message.

![Écran d'accueil avec l'espace de travail du projet sélectionné](/blog-images/using-openhands-with-payperq/10-workspace-selected.png)

### 7. Vérifier le modèle actif

Cliquez sur le nom du modèle dans la zone de message (`kimi-k3.1-pro`). Un menu s'ouvre avec **LLM PROFILE** sur la droite. Il doit lister `kimi-k3.1-pro` avec `openai/moonshotai/kimi-k3.1-pro` en dessous et une coche.

![Menu des modèles listant le profil solar-mini-4-5 avec openai/upstage/solar-mini-4-5](/blog-images/using-openhands-with-payperq/11-llm-profile-check.png)

Appuyez sur Échap pour fermer le menu.

### 8. Envoyer une invite de test

Cliquez sur la zone de message, saisissez cette invite et appuyez sur le bouton en forme de flèche pour l'envoyer :

```text
Read the file hello.txt and tell me exactly what it says.
```

Une conversation s'ouvre. L'agent affiche une action `Read hello.txt` et répond avec la ligne `The PayPerQ test file says: pineapple-42`.

![Conversation où l'agent a lu hello.txt et répondu avec son contenu](/blog-images/using-openhands-with-payperq/13-test-answer.png)

La configuration est terminée : OpenHands répond via PayPerQ. Consultez le coût des requêtes sur [ppq.ai/account-activity](https://ppq.ai/account-activity).

> **Astuce :** Pour utiliser un autre modèle PayPerQ, ouvrez **Agents**, cliquez sur **Edit** pour le profil `default`, cliquez sur le crayon à côté du profil LLM et modifiez **Custom Model** dans l'onglet **Advanced**. La documentation d'OpenHands conseille d'utiliser « le modèle le plus puissant que vous pouvez vous permettre pour les tâches de longue durée ou à enjeux élevés ».

### Dépannage

**`agent-canvas: command not found` après l'installation.** Ce qui s'est passé : le shell ne trouve pas la commande installée par npm. Cause probable : le terminal a été ouvert avant l'installation, ou le répertoire global `bin` de npm ne figure pas dans votre `PATH`. Solution : ouvrez un nouveau terminal et exécutez à nouveau `agent-canvas`.

**Le démarrage échoue et mentionne `uv` ou `uvx`.** Ce qui s'est passé : Agent Canvas utilise `uv` pour exécuter son serveur d'agent local. Cause probable : `uv` n'est pas installé. Solution : installez-le depuis le [guide d'installation d'uv](https://docs.astral.sh/uv/getting-started/installation/), ouvrez un nouveau terminal, vérifiez `uv --version` et exécutez à nouveau `agent-canvas`.

**Le démarrage indique que le port 8000 est déjà utilisé.** Ce qui s'est passé : un autre programme utilise ce port. Solution : exécutez `agent-canvas --port 3000` et ouvrez `http://localhost:3000`.

**Une conversation échoue avant que l'agent ne réponde, avec une erreur d'authentification ou de modèle.** Ce qui s'est passé : le profil LLM a envoyé une requête que PayPerQ ou Agent Canvas a rejetée. Cause probable : la clé API est absente ou mal saisie, l'identifiant du modèle ne commence pas par `openai/`, ou l'URL de base est incorrecte. Solution : ouvrez **Agents**, cliquez sur **Edit** pour le profil `default`, cliquez sur le crayon à côté du profil LLM et vérifiez **Custom Model** (`openai/moonshotai/kimi-k3.1-pro`), **Base URL** (`https://api.ppq.ai/v1`) et la clé obtenue sur [ppq.ai/api-docs](https://ppq.ai/api-docs). Démarrez une nouvelle conversation après avoir enregistré.

**`LLM Provider NOT provided`.** Ce qui s'est passé : le nom du modèle ne contient aucune information sur le fournisseur. Cause probable : le préfixe `openai/` manque dans **Custom Model**. Solution : définissez-le sur `openai/` suivi de l'identifiant du modèle PayPerQ, par exemple `openai/moonshotai/kimi-k3.1-pro`.

## Un problème ?

Contactez-nous via le chatbot du service client en bas à droite du site PayPerQ, sur notre [canal Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou sur [Discord](https://discord.gg/BmMntEShYg).

Ce guide est open source. Si une étape ne fonctionne plus, ouvrez [le guide sur GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-openhands-with-payperq.md) et utilisez l'icône en forme de crayon pour proposer une correction, ou [créez une issue](https://github.com/PayPerQ/ppq-integration-guides/issues) ; les modifications sont mises en ligne après examen par un mainteneur de PayPerQ.
