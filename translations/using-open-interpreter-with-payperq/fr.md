## Qu'est-ce qu'Open Interpreter ?

Open Interpreter est un agent de codage open source pour le terminal. Il peut inspecter votre dépôt, modifier des fichiers, exécuter des commandes, relire des diffs et reprendre un travail plus tard.

Il fonctionne avec de nombreux fournisseurs de modèles. Vous choisissez le fournisseur et le modèle dans son fichier de configuration ou avec la commande `/model`, et il demande une confirmation avant les actions nécessitant plus d'accès que l'espace de travail. Ce guide ajoute PayPerQ comme fournisseur personnalisé compatible OpenAI, de sorte que vous payez à la requête plutôt qu'avec un forfait.

## Configuration pas à pas

### 1. Prérequis

- Un compte PayPerQ et une clé API. Copiez la clé depuis [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux ou Windows. La documentation mentionne macOS, une distribution Linux 64 bits récente, et Windows avec PowerShell (WSL est également pris en charge).

### 2. Installer Open Interpreter

Lancez le programme d'installation dans un terminal :

```bash
curl -fsSL https://www.openinterpreter.com/install | sh
```

Le programme d'installation télécharge la version correspondant à votre plateforme et ajoute `~/.local/bin` à votre PATH via votre profil de shell.

> **Profil de shell :** sous macOS, le shell par défaut est zsh et le profil est `~/.zshrc` ; sur la plupart des distributions Linux, c'est bash et `~/.bashrc` ; sous Windows, PowerShell charge le fichier désigné par `$PROFILE`. Ouvrez un nouveau terminal après l'avoir modifié.

> **Windows :** la documentation officielle indique d'installer depuis PowerShell avec `irm https://www.openinterpreter.com/install.ps1 | iex`.

Ouvrez un nouveau terminal, puis exécutez une commande pour vérifier l'installation :

```bash
interpreter --version
```

Vous devriez voir `interpreter 0.0.71` (ou une version plus récente).

![Version affichée par interpreter --version](/blog-images/using-open-interpreter-with-payperq/01-install-version.png)

### 3. Ajouter PayPerQ comme fournisseur

Open Interpreter lit ses paramètres dans `~/.openinterpreter/config.toml`. Modifiez ce fichier (créez-le s'il n'existe pas) et ajoutez les lignes ci-dessous tout en haut, au-dessus de tout en-tête `[section]` déjà présent dans le fichier :

```toml
model_provider = "ppq"
model = "moonshotai/kimi-k3.1-pro"

[model_providers.ppq]
name = "PayPerQ"
base_url = "https://api.ppq.ai"
env_key = "PPQ_API_KEY"
wire_api = "chat"
```

> **Windows :** `~` est votre dossier utilisateur, ce fichier est donc `%USERPROFILE%\.openinterpreter\config.toml`.

> **Remarque :** `moonshotai/kimi-k3.1-pro` est un exemple. La valeur `model` correspond au champ `id` d'une entrée du catalogue complet disponible sur [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). Le format du catalogue est différent de celui d'Open Interpreter : vous copiez seulement son `id` dans `model`. Au moment de la rédaction, ce modèle coûte $0.03165 par million de jetons en entrée et $0.13715 par million de jetons en sortie ; consultez le catalogue pour connaître les tarifs actuels.

`env_key` indique le nom de la variable d'environnement à partir de laquelle Open Interpreter lit la clé, et `wire_api = "chat"` est le paramètre que la documentation indique pour les fournisseurs compatibles OpenAI (chat completions).

### 4. Définir votre clé API PayPerQ

Exécutez une commande qui enregistre votre clé dans la variable `PPQ_API_KEY` désignée par `env_key`. Exécutez-la dans la même fenêtre de terminal que celle qui lancera Open Interpreter à l'étape suivante :

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

La variable est maintenant définie dans cette fenêtre de terminal, et Open Interpreter la lit via `env_key` lorsque vous le démarrez à l'étape suivante.

> **Windows :** dans PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` définit la variable uniquement pour la fenêtre actuelle. Pour la conserver dans les nouvelles fenêtres, exécutez `setx PPQ_API_KEY "<your PayPerQ API key>"` puis ouvrez un nouveau terminal.

### 5. Démarrer Open Interpreter dans un dossier de projet

Exécutez une commande pour vous placer dans un dossier contenant un fichier que vous pouvez lire sans risque, puis démarrez l'agent :

```bash
cd /path/to/your/project
```

```bash
interpreter
```

Répondez aux invites dans l'ordre :

1. **Trust this folder?** Choisissez **1. Trust and continue** et appuyez sur Entrée.

Vous devriez arriver à l'écran principal, dont l'en-tête indique `model:     ppq moonshotai/kimi-k3.1-pro`.

![Écran principal d'Open Interpreter affichant le fournisseur ppq et le modèle](/blog-images/using-open-interpreter-with-payperq/06-main-screen.png)

> **Remarque :** une ligne de pied de page telle que `2 warnings · f2 to view` peut apparaître sous l'invite ; appuyez sur F2 pour lire les avertissements.

### 6. Vérifier le fournisseur et le modèle

Saisissez ceci dans l'invite et appuyez sur Entrée :

```text
/status
```

La boîte d'état doit afficher `Model: moonshotai/kimi-k3.1-pro` et `Model provider: ppq`.

![La sortie de /status avec le modèle et le fournisseur](/blog-images/using-open-interpreter-with-payperq/09-status.png)

### 7. Envoyer une invite de test

Saisissez une demande qui oblige l'agent à lire un fichier du dossier. Cet exemple suppose la présence d'un fichier `hello.txt` dans le dossier du projet :

```text
Read hello.txt and tell me the secret word
```

Si Open Interpreter demande `Would you like to run the following command?` pour lire le fichier, choisissez **1. Yes, proceed (y)**.

L'agent lit le fichier et répond à partir du modèle PayPerQ, par exemple `The secret word is pineapple.` lorsque `hello.txt` contient cette phrase.

![Open Interpreter lisant hello.txt et répondant](/blog-images/using-open-interpreter-with-payperq/12-answer.png)

Votre configuration est terminée. Exécutez à nouveau `/status` pour voir la consommation de jetons de la session, et ouvrez [ppq.ai/account-activity](https://ppq.ai/account-activity) pour voir le coût de chaque requête. Modifiez `model` dans `~/.openinterpreter/config.toml` pour utiliser un autre modèle du catalogue.

### Dépannage

**`interpreter: command not found` après l'installation.** Ce qui s'est passé : le terminal n'a pas encore `~/.local/bin` dans son PATH. Cause probable : le terminal a été ouvert avant que le programme d'installation ne modifie votre profil de shell. Solution : ouvrez un nouveau terminal et exécutez à nouveau `interpreter --version`.

**Un écran de connexion ("Sign in with ChatGPT" / "Provide your own API key") apparaît à la place de l'écran principal.** Ce qui s'est passé : le fournisseur PayPerQ n'a pas été pris en compte. Solution : ouvrez `~/.openinterpreter/config.toml` et vérifiez qu'il contient le bloc de fournisseur de l'étape 3. En TOML, une clé écrite sous un en-tête `[section]` appartient à cette section ; les lignes `model_provider` et `model` doivent donc se trouver en haut du fichier, au-dessus de chaque `[section]`. Puis relancez `interpreter`.

## Un problème ?

Veuillez nous contacter via le chatbot de service client en bas à droite du site PayPerQ, sur notre [canal Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou sur [Discord](https://discord.gg/BmMntEShYg).

Ce guide est open source. Si une étape ne fonctionne plus, ouvrez [le guide sur GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-open-interpreter-with-payperq.md) et utilisez l'icône en forme de crayon pour proposer une correction, ou [ouvrez une issue](https://github.com/PayPerQ/ppq-integration-guides/issues) ; les modifications sont publiées après relecture par un mainteneur de PayPerQ.
