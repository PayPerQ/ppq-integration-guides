## Qu'est-ce que Zed ?

[Zed](https://zed.dev) est un éditeur de code de Zed Industries, conçu pour la rapidité et la collaboration multijoueur. Il intègre un panneau Agent (Agent Panel) dans lequel un agent IA peut lire et modifier les fichiers de votre projet ouvert.

Zed vous permet d'ajouter votre propre fournisseur de modèles : n'importe quel point d'accès compatible OpenAI avec une URL de base, un identifiant de modèle et une clé API. Ce guide ajoute PayPerQ de cette façon, afin que le panneau Agent fonctionne avec les modèles PayPerQ.

## Configuration pas à pas

### Prérequis

- Un compte PayPerQ et une clé API, disponibles sur [ppq.ai/api-docs](https://ppq.ai/api-docs).
- La documentation officielle de Zed indique comme plateformes prises en charge macOS 12.0 ou version ultérieure, Windows 10 (1903+) ou 11, et Linux. Sous Linux, la documentation exige un GPU compatible Vulkan et un portail de bureau Secret (le trousseau de clés système dans lequel Zed stocke la clé).

### 1. Installer Zed

Exécutez une commande dans un terminal :

```
curl -f https://zed.dev/install.sh | sh
```

L'installateur télécharge Zed et affiche `To run Zed from your terminal, you must add ~/.local/bin to your PATH`. Les étapes suivantes lancent Zed par son chemin complet, vous pouvez donc ignorer cette ligne.

> **macOS :** la documentation de Zed propose un téléchargement depuis [zed.dev/download](https://zed.dev/download) ou `brew install --cask zed`.

> **Windows :** la documentation de Zed propose un téléchargement depuis [zed.dev/download](https://zed.dev/download) ou `winget install -e --id ZedIndustries.Zed`.

Vérifiez l'installation en exécutant une commande :

```
~/.local/bin/zed --version
```

Elle affiche une ligne commençant par `Zed` suivie du numéro de version.

### 2. Ouvrir un projet dans Zed

Créez un dossier nommé `demo` dans votre dossier personnel, et dans celui-ci un fichier texte `notes.txt` contenant la ligne `The secret word is pineapple.` Vous l'utiliserez pour le prompt de test à l'étape 6.

> **Windows :** `~` est votre dossier utilisateur, ce fichier est donc `%USERPROFILE%\demo\notes.txt`.

Exécutez une commande pour ouvrir le dossier dans Zed :

```
~/.local/bin/zed ~/demo
```

> **macOS / Windows :** lancez Zed depuis l'application installée et choisissez **Open Project** sur l'écran d'accueil, puis sélectionnez le dossier `demo`.

Répondez aux invites qui s'affichent :

1. **Welcome to Zed (au premier lancement uniquement).** Choisissez un thème et un jeu de raccourcis clavier, ou laissez les valeurs par défaut, puis cliquez sur **Finish Setup**.
2. **Unrecognized Project / Restricted Mode.** Cliquez sur **Trust and Continue**.
   ![Invite Restricted Mode pour le dossier de démonstration](/blog-images/using-zed-with-payperq/evidence-10-restricted-mode-prompt.png)

Zed ouvre le projet `demo` avec `notes.txt` dans la liste des fichiers.

### 3. Ajouter PayPerQ comme fournisseur

Ouvrez la palette de commandes, exécutez **`agent: open settings`**, puis remplissez les écrans dans l'ordre :

1. **Settings → AI.** À côté de **LLM Providers**, cliquez sur **Configure**.
   ![Page Settings AI avec la ligne LLM Providers](/blog-images/using-zed-with-payperq/01-settings-ai-page.png)
2. **LLM Providers.** Cliquez sur **Add Provider** en haut à droite et choisissez **OpenAI** sous *Compatible APIs*.
   ![Menu Add Provider listant OpenAI et Anthropic](/blog-images/using-zed-with-payperq/03-add-provider-menu.png)
3. **Add OpenAI-Compatible Provider.** Remplissez les champs :
   - **Provider Name :** `PayPerQ`
   - **API URL :** `https://api.ppq.ai/v1`
   - **API Key :** `<your PayPerQ API key>`. Le champ est masqué, et le formulaire indique que la clé est stockée dans le trousseau de clés système, et non dans `settings.json`.
   - **Model Name :** `deepseek/deepseek-v4-flash`
   ![Formulaire d'ajout de fournisseur rempli, clé masquée](/blog-images/using-zed-with-payperq/05-add-provider-form-filled.png)
4. **Laissez les autres champs tels quels.** Faites défiler vers le bas : les valeurs par défaut du formulaire incluent **Supports tools** et **Supports /chat/completions** cochés.
5. **Cliquez sur Save Provider.** PayPerQ apparaît maintenant dans la liste LLM Providers.
   ![Liste LLM Providers affichant PayPerQ](/blog-images/using-zed-with-payperq/07-provider-saved.png)

> **Remarque :** `deepseek/deepseek-v4-flash` est un exemple. Le catalogue de PayPerQ sur [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) liste tous les modèles, dans un format différent de celui de Zed : le `id` du catalogue correspond au **Model Name** de Zed. Son prix est de $0.09495 par million de tokens en entrée et de $0.1899 par million de tokens en sortie au moment de la rédaction ; consultez le catalogue pour connaître les prix actuels.

> **Remarque :** la documentation de Zed indique que « Non-empty environment variables take precedence over keychain values » (les variables d'environnement non vides ont priorité sur les valeurs du trousseau de clés), et que, pour les fournisseurs compatibles OpenAI, la variable est l'identifiant du fournisseur en majuscules suivi de `_API_KEY`. Si une variable `PAYPERQ_API_KEY` est définie, Zed l'utilise à la place de la clé que vous avez saisie.

### 4. Ouvrir le panneau Agent et vérifier le modèle

Ouvrez le panneau Agent : cliquez sur **Open Agent Panel** sur l'écran d'accueil. Cliquez sur le nom du modèle en bas à droite du panneau.

Le sélecteur liste **PayPerQ** avec `deepseek/deepseek-v4-flash` et une coche à côté. Si un autre modèle est sélectionné, cliquez sur `deepseek/deepseek-v4-flash`.

![Sélecteur de modèle avec PayPerQ et deepseek/deepseek-v4-flash sélectionnés](/blog-images/using-zed-with-payperq/08-model-picker.png)

### 5. Envoyer un prompt de test

Cliquez dans la zone de message du panneau Agent, saisissez ce prompt et appuyez sur Entrée :

```
Read notes.txt and tell me the secret word.
```

Le fil de discussion affiche des lignes d'outils (une recherche de `notes.txt`, puis **Read file** `notes.txt`) et se termine par la réponse **The secret word is pineapple.**

![Panneau Agent répondant « The secret word is pineapple. »](/blog-images/using-zed-with-payperq/09-test-answer.png)

La configuration est terminée : le panneau Agent de Zed fonctionne désormais avec PayPerQ. Consultez le coût de chaque requête sur [ppq.ai/account-activity](https://ppq.ai/account-activity). Les modèles et leurs prix figurent dans le catalogue sur [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

### Dépannage

**Une boîte de dialogue « Unsupported GPU » apparaît au démarrage de Zed.** Ce qui s'est passé : Zed indique « Zed uses Vulkan for rendering and requires a compatible GPU » et que vous utilisez un GPU émulé par logiciel. Cause probable : la machine n'a pas de GPU ou de pilote compatible Vulkan (la documentation Linux de Zed liste un GPU compatible Vulkan parmi les prérequis). Solution : installez un pilote Vulkan pour votre GPU ; le bouton **Skip** de la boîte de dialogue permet de continuer avec le rendu logiciel, qui, prévient-elle, sera lent.

**Le panneau Agent affiche « Thinking » et une ligne d'outil, puis s'arrête après cette ligne d'outil.** Ce qui s'est passé : le modèle a commencé le tour, appelé un outil, et le fil de discussion s'est terminé sans réponse. Cause probable : le modèle sélectionné ne termine pas le tour d'appel d'outils dans Zed (constaté avec `qwen/qwen3.7-flash`). Solution : cliquez sur le bouton d'arrêt, puis choisissez un autre modèle qui liste `tools` dans `supported_parameters` dans le catalogue, tel que `deepseek/deepseek-v4-flash`.

**Une erreur 401 « Invalid API key » après l'envoi d'un prompt.** Ce qui s'est passé : PayPerQ a rejeté la clé. Cause probable : la clé a été mal saisie dans le formulaire, ou une variable d'environnement `PAYPERQ_API_KEY` remplace la clé enregistrée. Solution : copiez à nouveau la clé depuis [ppq.ai/api-docs](https://ppq.ai/api-docs), saisissez-la de nouveau dans **Settings → AI → LLM Providers → PayPerQ**, et supprimez la variable si vous en avez défini une.

## Un problème ?

Contactez-nous via le chatbot du service client en bas à droite du site PayPerQ, sur notre [chaîne Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou sur [Discord](https://discord.gg/BmMntEShYg).

Ce guide est open source. Si une étape ne fonctionne plus, ouvrez [le guide sur GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-zed-with-payperq.md) et utilisez l'icône en forme de crayon pour proposer une correction, ou [ouvrez une issue](https://github.com/PayPerQ/ppq-integration-guides/issues) ; les modifications sont publiées après relecture par un mainteneur de PayPerQ.
