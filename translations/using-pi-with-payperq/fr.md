## Qu'est-ce que Pi ?

Pi est un agent de codage en terminal développé par Earendil Inc. (https://pi.dev). Vous le lancez dans un dossier de projet, saisissez une tâche, et il lit des fichiers, effectue des recherches, exécute des commandes et modifie des fichiers en affichant chaque action.

Pi se connecte aux modèles via des fournisseurs. Outre ses fournisseurs intégrés, il peut utiliser n'importe quel point d'accès qui parle une API qu'il prend déjà en charge, comme une API compatible OpenAI, ce qui est la façon dont ce guide le connecte à PayPerQ.

## Configuration pas à pas

### 1. Prérequis

- Un compte PayPerQ et une clé d'API : copiez la clé depuis [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Node.js 22.19 ou plus récent. La documentation de Pi l'indique comme prérequis, et l'installeur de l'étape suivante peut installer Node.js s'il est absent.
- macOS, Linux ou Windows : la documentation de Pi fournit un installeur pour chacun.

### 2. Installer Pi

Exécutez l'installeur dans un terminal :

```bash
curl -fsSL https://pi.dev/install.sh | sh
```

L'installeur pose quelques questions :

1. **Install Node.js?** Si Node.js 22.19 ou plus récent est absent, l'installeur propose de l'installer. Appuyez sur Entrée pour accepter.
2. **Install Pi?** Affiche `Pi will install to ~/.pi/agent/bin/pi` (avec le chemin de votre dossier personnel écrit en toutes lettres). Appuyez sur Entrée pour accepter la valeur par défaut `y`.
3. **Add Pi to your PATH?** L'installeur propose d'ajouter `~/.pi/agent/bin` à votre profil de shell. Appuyez sur Entrée pour accepter.
   ![L'installeur propose d'ajouter Pi au PATH](/blog-images/using-pi-with-payperq/05-installer-path-prompt.png)
4. **Start pi now?** Tapez **n** puis appuyez sur Entrée ; vous configurez d'abord PayPerQ.

> **Profil de shell :** sous macOS, le shell par défaut est zsh et le profil est `~/.zshrc` ; sur la plupart des distributions Linux, c'est bash et `~/.bashrc` ; sous Windows, PowerShell charge le fichier désigné par `$PROFILE`. Ouvrez un nouveau terminal après l'avoir modifié.

> **Windows :** la documentation de Pi donne cet installeur pour Windows : `powershell -c "irm https://pi.dev/install.ps1 | iex"`.

Ouvrez un nouveau terminal, puis lancez la vérification de version :

```bash
pi --version
```

Elle affiche un numéro de version, par exemple `1.10.0`.

> **Alternative :** avec Node.js 22.19 ou plus récent, vous pouvez installer Pi depuis npm : `npm install -g --ignore-scripts @earendil-works/pi-coding-agent`.

### 3. Ajouter PayPerQ comme fournisseur

Créez le fichier `~/.pi/agent/models.json` (créez le dossier `~/.pi/agent` s'il n'existe pas) avec ce contenu :

```json
{
  "providers": {
    "ppq": {
      "name": "PayPerQ",
      "baseUrl": "https://api.ppq.ai/v1",
      "api": "openai-completions",
      "models": [
        { "id": "upstage/solar-mini-4-5", "name": "Solar Mini 4.5" },
        { "id": "openai/gpt-oss-20b", "name": "GPT-OSS 20B" }
      ]
    }
  }
}
```

> **Windows :** `~` correspond à votre dossier utilisateur ; ce fichier est donc `%USERPROFILE%\.pi\agent\models.json`.

> **Remarque :** au moment de la rédaction, `upstage/solar-mini-4-5` coûte $0.01055 par million de jetons en entrée et $0.0422 par million de jetons en sortie. Consultez [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) pour les prix actuels.

> **Remarque :** les deux modèles sont des exemples. Le format `models.json` de Pi est différent du catalogue de PayPerQ sur [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) : copiez le `id` d'un modèle depuis le catalogue dans `id`, et choisissez le `name` que vous voulez. Choisissez des modèles dont les `supported_parameters` incluent `tools`, car l'agent de Pi utilise des appels d'outils.

`ppq` est l'identifiant du fournisseur que vous utilisez à l'étape suivante. `api` indique à Pi d'envoyer des requêtes de complétion de chat au style OpenAI vers `baseUrl`.

### 4. Enregistrer votre clé d'API PayPerQ

Exécutez une commande qui enregistre la clé pour le fournisseur `ppq` :

```bash
pi auth login ppq --api-key
```

1. **Enter API key:** collez `<your PayPerQ API key>` puis appuyez sur Entrée. Rien ne s'affiche pendant que vous tapez ou collez.
   ![Pi demande la clé d'API, saisie masquée](/blog-images/using-pi-with-payperq/09-auth-login-key-entered.png)

Pi confirme avec `Saved API key for PayPerQ. Credentials saved to ~/.pi/agent/auth.json`, le chemin de votre dossier personnel étant écrit en toutes lettres.

![Pi confirme l'enregistrement de la clé](/blog-images/using-pi-with-payperq/10-auth-login-saved.png)

> **Remarque :** la documentation de Pi indique que lorsque plusieurs sources d'identifiants sont configurées, Pi utilise d'abord un `--api-key` d'exécution, puis un identifiant `auth.json` enregistré, un `apiKey` provenant de `models.json`, et enfin les variables d'environnement du fournisseur. Une clé enregistrée ici est utilisée avant un `apiKey` dans `models.json` ou une variable d'environnement.

### 5. Vérifier que Pi voit les modèles

Affichez la liste des modèles, filtrée sur le fournisseur `ppq` :

```bash
pi --list-models ppq
```

Les deux modèles apparaissent dans un tableau avec `ppq` dans la colonne `provider` : `upstage/solar-mini-4-5` et `openai/gpt-oss-20b`.

![pi --list-models affichant les deux modèles PayPerQ](/blog-images/using-pi-with-payperq/17-list-models-final.png)

### 6. Démarrer Pi et choisir un modèle

Créez un dossier de projet ou placez-vous dans un dossier existant :

```bash
cd /path/to/your/project
```

Puis démarrez Pi :

```bash
pi
```

Pi ouvre son interface de terminal avec un éditeur de saisie et un pied de page indiquant le dossier et le modèle actif. Pi peut télécharger ses outils d'aide `fd` et `ripgrep` au premier démarrage.

Tapez ensuite `/model` puis appuyez sur Entrée. Le sélecteur liste les deux modèles PayPerQ avec `[ppq]` après le nom.

1. **Select a model:** tapez `solar` pour filtrer la liste, puis appuyez sur Entrée sur `upstage/solar-mini-4-5 [ppq]`. Le côté droit du pied de page affiche maintenant `upstage/solar-mini-4-5`.
   ![Sélecteur de modèle filtré sur Solar Mini](/blog-images/using-pi-with-payperq/15-model-picker-solar.png)

> **Astuce :** appuyez sur `Ctrl+S` sur un modèle dans le sélecteur pour l'enregistrer comme modèle par défaut des nouvelles sessions.

### 7. Envoyer une invite de test

Dans l'éditeur de saisie de Pi, avec un fichier `note.txt` dans votre dossier de projet, tapez cette invite puis appuyez sur Entrée :

```text
Read note.txt and tell me the secret word.
```

Pi affiche une action `read note.txt` puis répond avec le contenu du fichier. Si le fichier n'existe pas, utilisez n'importe quel fichier du dossier.

![Pi lisant un fichier et répondant avec un modèle PayPerQ](/blog-images/using-pi-with-payperq/16-solar-read-file.png)

La configuration est terminée : Pi répond avec un modèle PayPerQ. Vérifiez vos dépenses sur [ppq.ai/account-activity](https://ppq.ai/account-activity). Pour utiliser un autre modèle, ajoutez son `id` du catalogue à `models.json` et sélectionnez-le avec `/model`.

### Dépannage

**L'installeur s'arrête à `installing xz-utils` et attend.** Ce qui s'est passé : l'installation de Node.js a besoin du paquet `xz-utils` et l'installeur exécute `sudo apt-get`, ce qui peut attendre un mot de passe. Cause probable : `xz-utils` est absent et `sudo` demande un mot de passe ou n'est pas disponible pour votre utilisateur. Solution : appuyez sur `Ctrl+C`, installez `xz-utils` avec un compte disposant des droits d'administrateur (ou installez vous-même Node.js 22.19 ou plus récent), puis relancez l'installeur.

**`pi: command not found` après l'installeur.** Ce qui s'est passé : le terminal n'a pas encore `~/.pi/agent/bin` dans son PATH. Cause probable : le terminal a été ouvert avant que l'installeur ne modifie votre profil de shell. Solution : ouvrez un nouveau terminal.

**Les modèles PayPerQ n'apparaissent pas dans `/model` ou `pi --list-models ppq`.** Ce qui s'est passé : Pi liste les modèles dont le fournisseur dispose d'identifiants utilisables. La documentation de Pi indique qu'un modèle personnalisé « reste indisponible dans `/model` tant que Pi ne peut pas résoudre les identifiants ». Cause probable : l'étape de la clé a été sautée, ou `models.json` contient une erreur JSON. Solution : relancez `pi auth login ppq --api-key` et vérifiez le fichier par rapport à l'étape 3.

**Une requête échoue avec `401 Invalid API key`.** Ce qui s'est passé : PayPerQ a rejeté la clé. Cause probable : la clé a été collée de façon incomplète, ou une autre source d'identifiants contient une ancienne clé. Solution : relancez `pi auth login ppq --api-key` avec la clé de [ppq.ai/api-docs](https://ppq.ai/api-docs), et vérifiez s'il existe un `apiKey` dans `models.json` ou une variable d'environnement du fournisseur.

## Un problème ?

Contactez-nous via le chatbot de communication avec les clients en bas à droite du site PayPerQ, sur notre [canal Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou sur [Discord](https://discord.gg/BmMntEShYg).

Ce guide est open source. Si une étape ne fonctionne plus, ouvrez [le guide sur GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-pi-with-payperq.md) et utilisez l'icône en forme de crayon pour proposer une correction, ou [ouvrez une issue](https://github.com/PayPerQ/ppq-integration-guides/issues) ; les modifications sont mises en ligne après examen par un mainteneur de PayPerQ.
