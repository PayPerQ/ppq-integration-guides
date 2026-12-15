## Qu'est-ce que VS Code avec GitHub Copilot ?

Visual Studio Code est un éditeur de code gratuit de Microsoft (https://code.visualstudio.com) pour Linux, macOS et Windows. Sa vue Chat, reposant sur GitHub Copilot, vous permet de poser des questions sur le code et d'exécuter des agents dans l'éditeur.

En plus des modèles GitHub Copilot, VS Code peut envoyer des requêtes de chat à un fournisseur de modèles que vous configurez vous-même. Sa documentation décrit un fournisseur « Custom Endpoint » pour toute API compatible OpenAI, que vous utilisez ici pour connecter PayPerQ.

## Configuration pas à pas

### 1. Prérequis

- Un compte PayPerQ et une clé API, disponibles sur [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Visual Studio Code sous Linux, macOS ou Windows.

### 2. Installer VS Code

Téléchargez VS Code depuis [code.visualstudio.com](https://code.visualstudio.com) et installez-le.

> **Linux :** la documentation officielle propose des paquets Debian, RPM et Snap. Sous Debian ou Ubuntu, téléchargez le fichier `.deb` et exécutez cette commande :

```bash
sudo apt install ./<file>.deb
```

> **macOS / Windows :** utilisez l'installateur disponible sur [code.visualstudio.com/download](https://code.visualstudio.com/download).

Lancez VS Code et ouvrez la vue Chat.

### 3. Répondre aux boîtes de dialogue du premier lancement

Au premier démarrage, VS Code peut afficher deux boîtes de dialogue d'accueil. Vous n'avez pas besoin de compte GitHub pour PayPerQ.

1. **Welcome to VS Code** vous demande de vous connecter pour utiliser GitHub Copilot. Cliquez sur **Continue without Signing In**.
   ![Boîte de dialogue d'accueil proposant la connexion](/blog-images/using-vscode-copilot-with-payperq/01-first-run-welcome-dialog.png)
2. **Make It Yours** vous demande de choisir un thème de couleurs. Choisissez-en un (ou gardez celui qui est en surbrillance) et cliquez sur **Get Started**.

La vue Chat affiche alors « Choose how you want to use Copilot » avec les boutons **Add Models** et **Sign In**.

![Vue Chat avec le bouton Add Models](/blog-images/using-vscode-copilot-with-payperq/02-welcome-chat-add-models.png)

### 4. Ajouter PayPerQ comme point de terminaison personnalisé

Cliquez sur **Add Models** dans la vue Chat (ou exécutez **Chat: Manage Language Models** depuis la palette de commandes). L'éditeur Language Models s'ouvre, vide.

Cliquez sur **Add Models** dans cet éditeur, puis choisissez **Custom Endpoint**. VS Code vous pose quatre questions dans l'ordre :

1. **Group Name** : saisissez `PayPerQ` et appuyez sur Entrée. C'est le nom affiché dans le sélecteur de modèles.
   ![Invite du nom de groupe](/blog-images/using-vscode-copilot-with-payperq/06-group-name-typed.png)
2. **API Key** (« PayPerQ: API Key ») : collez `<your PayPerQ API key>` et appuyez sur Entrée. VS Code la stocke pour vous et place une référence vers celle-ci dans le fichier de configuration ; la clé elle-même n'y est donc pas écrite.
   ![Invite de la clé API](/blog-images/using-vscode-copilot-with-payperq/07-api-key-prompt-empty.png)
3. **API Type** : choisissez **Chat Completions** (la première entrée, en surbrillance).
   ![Invite du type d'API](/blog-images/using-vscode-copilot-with-payperq/08-api-type-prompt.png)
4. VS Code ouvre `chatLanguageModels.json` avec un modèle de configuration, que vous complétez à l'étape suivante.

### 5. Renseigner le modèle

Dans le fichier `chatLanguageModels.json` qui vient de s'ouvrir, renseignez les trois valeurs vides de l'entrée du modèle : `id`, `name` et `url`. Laissez les autres champs tels qu'ils ont été générés. Le fichier se présente alors ainsi (la référence `apiKey` est générée par VS Code et diffère sur votre machine) :

```json
[
	{
		"name": "PayPerQ",
		"vendor": "customendpoint",
		"apiKey": "${input:chat.lm.secret.<generated>}",
		"apiType": "chat-completions",
		"models": [
			{
				"id": "anthropic/claude-haiku-5.5",
				"name": "Claude Haiku 5.5",
				"url": "https://api.ppq.ai/v1/chat/completions",
				"toolCalling": true,
				"vision": true,
				"maxInputTokens": 128000,
				"maxOutputTokens": 16000
			}
		]
	}
]
```

Enregistrez le fichier avec Ctrl+S (Cmd+S sur macOS).

![chatLanguageModels.json avec le modèle PayPerQ](/blog-images/using-vscode-copilot-with-payperq/10-chatLanguageModels-json-filled.png)

> **Remarque :** `anthropic/claude-haiku-5.5` est un exemple. Au moment de la rédaction, il coûte $0.1055 par million de jetons en entrée et $0.5275 par million de jetons en sortie ; consultez [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) pour les prix actuels.

> **Remarque :** le catalogue complet sur https://api.ppq.ai/v1/models utilise un format différent. Pour un autre modèle, copiez son `id` dans le `id` de l'entrée et attribuez à `name` n'importe quel libellé. Conservez le même `url`. La documentation de VS Code indique que les agents nécessitent des modèles prenant en charge l'appel d'outils (tool calling) ; choisissez donc un modèle dont le `supported_parameters` contient `tools`, et définissez `toolCalling` sur `true`.

> **Remarque :** VS Code envoie `Authorization: Bearer <apiKey>` par défaut, et la documentation précise que l'URL complète du point de terminaison, y compris le chemin de l'API, doit être indiquée.

> **Astuce :** vous pouvez rouvrir ce fichier à tout moment avec **Chat: Open Language Models (JSON)** dans la palette de commandes, sans avoir besoin d'en connaître l'emplacement.

### 6. Vérifier que le modèle figure dans la liste

Exécutez **Chat: Manage Language Models** depuis la palette de commandes (Ctrl+Shift+P, Cmd+Shift+P sur macOS). La liste doit afficher **Claude Haiku 5.5** avec les étiquettes **Tools** et **Vision**.

![Liste Language Models affichant Claude Haiku 5.5](/blog-images/using-vscode-copilot-with-payperq/11-language-models-list.png)

### 7. Sélectionner le modèle et envoyer une invite de test

1. Cliquez sur le sélecteur de modèles dans la zone de saisie de la vue Chat (l'icône à droite de **Agent**). Dans l'onglet **PayPerQ**, **Claude Haiku 5.5** est sélectionné.
   ![Sélecteur de modèles avec le groupe PayPerQ](/blog-images/using-vscode-copilot-with-payperq/12-model-picker-payperq.png)
2. Cliquez dans la zone de saisie de la vue Chat, tapez l'invite ci-dessous et appuyez sur Entrée :

```text
Reply with the word OK
```

La vue Chat répond `OK`.

![La vue Chat répond OK](/blog-images/using-vscode-copilot-with-payperq/13-test-prompt-answer.png)

La configuration est terminée. Consultez le coût de chaque requête sur [ppq.ai/account-activity](https://ppq.ai/account-activity). Pour utiliser un autre modèle, ajoutez une entrée à la liste `models` comme à l'étape 5, puis sélectionnez-la dans le sélecteur de modèles.

### Dépannage

**Le modèle n'apparaît pas dans le sélecteur.** Ce qui s'est passé : VS Code n'a pas chargé la nouvelle configuration. Cause probable : le fichier n'a pas été enregistré. Solution : enregistrez `chatLanguageModels.json` ; si le modèle n'apparaît toujours pas, redémarrez VS Code, comme le recommande la documentation de VS Code.

**Erreur d'authentification (401) après l'envoi d'une invite.** Ce qui s'est passé : PayPerQ a rejeté la clé (« API key not found or has been revoked »). Cause probable : la clé a été mal collée, ou elle est invalide ou révoquée. Solution : copiez la clé actuelle depuis [ppq.ai/api-docs](https://ppq.ai/api-docs), puis exécutez **Chat: Manage Language Models** et saisissez-la à nouveau, ou ajoutez de nouveau le fournisseur.

**Un agent signale un problème de modèle ou d'appel d'outils.** Ce qui s'est passé : la documentation de VS Code indique que les agents nécessitent des modèles prenant en charge l'appel d'outils. Solution : choisissez un modèle dont le `supported_parameters` inclut `tools` dans le catalogue et conservez `toolCalling` défini sur `true`.

## Un problème ?

Contactez-nous via le chatbot de service client en bas à droite du site PayPerQ, sur notre [canal Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou sur [Discord](https://discord.gg/BmMntEShYg).

Ce guide est open source. Si une étape ne fonctionne plus, ouvrez [le guide sur GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vscode-copilot-with-payperq.md) et utilisez l'icône en forme de crayon pour proposer une correction, ou [ouvrez un ticket](https://github.com/PayPerQ/ppq-integration-guides/issues) ; les modifications sont mises en ligne après relecture par un mainteneur de PayPerQ.
