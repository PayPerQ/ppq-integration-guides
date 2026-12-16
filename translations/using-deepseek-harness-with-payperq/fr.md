## Qu'est-ce que DeepSeek Harness ?

DeepSeek Harness (`dsh`) est un harnais d'agent open source développé par DeepSeek AI. Il repose sur une architecture « tout est plugin » propulsée par Cordis, et fonctionne sous forme d'application de bureau ou d'interface Web que vous lancez depuis la ligne de commande.

Pendant une session, l'agent peut lire et modifier des fichiers dans un espace de travail que vous choisissez, exécuter des commandes, déléguer des tâches et tenir à jour un plan. Le projet est en préversion pour développeurs, et son README met en garde contre des changements entraînant des incompatibilités.

Ce guide démarre l'interface Web avec `npx` et ajoute PayPerQ comme fournisseur de modèles personnalisé, afin que l'agent s'exécute sur les modèles PayPerQ.

## Configuration pas à pas

### 1. Prérequis

- Un compte PayPerQ et une clé API. Connectez-vous sur [ppq.ai](https://ppq.ai), ouvrez [ppq.ai/api-docs](https://ppq.ai/api-docs) et copiez la clé dans la zone « Your API Key ». Vous pouvez créer d'autres clés sur [ppq.ai/api-keys](https://ppq.ai/api-keys).
- Node.js 24.22.3 ou plus récent, ou 26.13.1 ou plus récent. Ce sont les versions indiquées par le paquet `@deepseek-ai/dsh` dans son champ `engines` sur npm.

Vérifiez votre version de Node.js en exécutant cette commande dans un terminal :

```bash
node -v
```

La sortie est `v24.22.3` ou supérieure (ou `v26.13.1` ou supérieure).

> **Note :** l'avis de sécurité de DeepSeek Harness indique qu'il peut exécuter des commandes générées par le modèle et recommande une machine virtuelle jetable, un conteneur ou un environnement dédié, avec les privilèges minimaux nécessaires.

### 2. Démarrer DeepSeek Harness

Ouvrez un terminal dans le dossier du projet sur lequel vous voulez que l'agent travaille, puis exécutez une commande :

```bash
npx @deepseek-ai/dsh web --no-open
```

1. **Ok to proceed? (y)** npx propose d'installer `@deepseek-ai/dsh`. Saisissez `y` et appuyez sur Entrée.
   ![npx demandant d'installer @deepseek-ai/dsh](/blog-images/using-deepseek-harness-with-payperq/01-npx-proceed-prompt.png)
2. Le serveur démarre et affiche une ligne du type `dsh web: http://127.0.0.1:3080/?token=...`. Laissez ce terminal ouvert.
   ![dsh affichant l'adresse de l'interface Web](/blog-images/using-deepseek-harness-with-payperq/02-server-started.png)

Ouvrez l'adresse affichée dans votre navigateur.

> **Astuce :** sans `--no-open`, le README indique que la commande ouvre l'interface Web dans votre navigateur par défaut pour un lancement local.

### 3. Fermer les boîtes de dialogue de bienvenue

1. **Preview Notice.** Cliquez sur **Continue**.
   ![Boîte de dialogue Preview Notice](/blog-images/using-deepseek-harness-with-payperq/04-preview-notice.png)
2. **Get started.** La boîte de dialogue propose **Add API Key** ou **Sign in** pour un compte DeepSeek. Cliquez sur **Add API Key**, puis sur **Configure later** dans la boîte de dialogue suivante. Vous ajouterez PayPerQ à l'étape suivante.
   ![Boîte de dialogue Get started](/blog-images/using-deepseek-harness-with-payperq/05-get-started-dialog.png)

> **Note :** si une notification affiche « Unable to create default workspace. Use Choose workspace to select a folder. », ignorez-la : vous choisirez l'espace de travail à l'étape 5.

### 4. Ajouter PayPerQ comme fournisseur de modèles

Pour cette étape, utilisez l'interface Web. La clé que vous saisissez est stockée par DeepSeek Harness (sa documentation indique que les clés sont en écriture seule et conservées dans `$DSH_HOME/.credentials.yaml`), vous n'avez donc pas besoin de variable d'environnement.

1. Cliquez sur **More** en bas de la barre latérale gauche, puis sur **Settings**.
   ![Menu More avec Settings](/blog-images/using-deepseek-harness-with-payperq/07-settings-menu.png)
2. Ouvrez **Models**, puis cliquez sur **Add model provider**.
3. Passez la carte sur l'onglet **Custom model API** et remplissez les champs :
   - **Provider ID :** `payperq`
   - **Display name :** `PayPerQ`
   - **API protocol :** **OpenAI Chat Completions**
   - **Base URL :** `https://api.ppq.ai/v1`
   - **API key :** `<your PayPerQ API key>` (le champ est masqué)
   ![Formulaire Custom model API rempli](/blog-images/using-deepseek-harness-with-payperq/09-custom-form-filled.png)
4. Sous **Models**, cliquez sur **Fetch available models**. Une liste consultable du catalogue PayPerQ s'ouvre, avec tous les modèles cochés.
5. Cliquez sur **Deselect all**, saisissez `deepseek-v4-flash` dans la zone de recherche et cochez `deepseek/deepseek-v4-flash`.
   ![Liste Choose models avec deepseek/deepseek-v4-flash cochée](/blog-images/using-deepseek-harness-with-payperq/10-choose-models.png)
6. Cliquez sur **Update list**. Le formulaire liste désormais le modèle `deepseek/deepseek-v4-flash` (« DeepSeek V4 Flash 0423 »).
7. Cliquez sur **Create provider**. La page Models liste **PayPerQ** avec une étiquette **Custom** à côté de la carte DeepSeek API.
   ![PayPerQ listé sur la page Models](/blog-images/using-deepseek-harness-with-payperq/12-provider-created.png)

> **Note :** au moment de la rédaction, `deepseek/deepseek-v4-flash` coûte $0.09495 par million de jetons en entrée et $0.1899 par million de jetons en sortie. Consultez [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) pour les prix actuels.

> **Note :** le modèle est donné à titre d'exemple. La liste complète des modèles PayPerQ se trouve sur [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). DeepSeek Harness lit ce catalogue via **Fetch available models** ; dans sa liste, `id` est le nom du modèle que vous cochez, et `name`, dans le catalogue, est l'étiquette affichée dans le sélecteur de modèle. Vous pouvez aussi ajouter manuellement un identifiant de modèle avec **Add model**.

### 5. Choisir un espace de travail

La zone de session reste indisponible tant qu'aucun espace de travail n'est sélectionné.

1. Fermez Settings, puis cliquez sur **Choose workspace** au-dessus de la zone de message.
2. Dans **Select Workspace Directory**, cliquez sur le dossier de votre projet, puis sur **Open**.
   ![Boîte de dialogue Select Workspace Directory](/blog-images/using-deepseek-harness-with-payperq/13-select-workspace.png)

### 6. Sélectionner le modèle PayPerQ

Cliquez sur **Select model** en bas à droite de la zone de message. La liste affiche un groupe **PayPerQ** contenant **DeepSeek V4 Flash 0423**. Cliquez dessus.

![Sélecteur de modèle montrant PayPerQ et DeepSeek V4 Flash 0423](/blog-images/using-deepseek-harness-with-payperq/14-model-picker.png)

Le bouton affiche maintenant **DeepSeek V4 Flash 0423**. Sélectionner un modèle en fait aussi le modèle par défaut pour les nouvelles sessions.

### 7. Envoyer un prompt de test

Créez un fichier nommé `hello.txt` dans le dossier de votre espace de travail, contenant une ligne de texte. Saisissez ensuite ce prompt dans la zone de message et appuyez sur Entrée :

```text
Read hello.txt and tell me what it says.
```

L'agent lit le fichier et la réponse cite son texte, avec « Completed » au-dessus.

![L'agent lit hello.txt et répond](/blog-images/using-deepseek-harness-with-payperq/15-test-answer.png)

La configuration est terminée. Consultez le coût de chaque requête sur la [page d'activité de votre compte PayPerQ](https://ppq.ai/account-activity). Pour utiliser un autre modèle, ajoutez-le sous **Settings → Models** en modifiant le fournisseur PayPerQ, puis sélectionnez-le dans le sélecteur de modèle.

### Dépannage

**`Cannot find module '.../node_modules/openai/index.mjs'` avec `PI_AI_ERROR` après l'envoi d'un prompt.** Ce qui s'est passé : le tour a échoué avant qu'une requête ne quitte DeepSeek Harness. Cause probable : une installation de `npx` interrompue a laissé un paquet incomplet dans le cache de npm. Solution : arrêtez le serveur avec Ctrl+C, supprimez le dossier `_npx` dans le répertoire de cache de npm, relancez `npx @deepseek-ai/dsh web --no-open` et ouvrez la nouvelle adresse.

**Fetch available models renvoie 401.** Ce qui s'est passé : le point de terminaison a rejeté la clé. Cause probable : la clé a été mal saisie ou révoquée. Solution : collez à nouveau la clé depuis [ppq.ai/api-docs](https://ppq.ai/api-docs). La documentation de DeepSeek Harness indique que la découverte envoie `GET {baseURL}/models` avec une clé de type bearer ; si la liste reste vide, ajoutez manuellement l'identifiant du modèle avec **Add model**.

**`UNKNOWN_MODEL`.** Ce qui s'est passé : le modèle sélectionné n'est pas configuré. Solution : sélectionnez un modèle configuré dans le sélecteur, ou ajoutez le modèle manquant au fournisseur PayPerQ (documentation de DeepSeek Harness).

**La zone de message affiche « Select model » et n'accepte aucune saisie.** Ce qui s'est passé : aucun modèle par défaut n'est défini, ou son fournisseur a été supprimé (documentation de DeepSeek Harness). Solution : choisissez un modèle dans le sélecteur de modèle.

## Un problème ?

Contactez-nous via le chatbot de communication client en bas à droite du site PayPerQ, sur notre [canal Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou sur [Discord](https://discord.gg/BmMntEShYg).

Ce guide est open source. Si une étape ne fonctionne plus, ouvrez [le guide sur GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-deepseek-harness-with-payperq.md) et utilisez l'icône en forme de crayon pour proposer une correction, ou [ouvrez une issue](https://github.com/PayPerQ/ppq-integration-guides/issues) ; les modifications sont mises en ligne après relecture par un mainteneur de PayPerQ.
