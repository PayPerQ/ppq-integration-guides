## Qu'est-ce que Continue ?

Continue est un agent de codage open source développé par Continue Dev, Inc. Il est disponible sous forme de CLI (`cn`), d'extension VS Code et de plugin JetBrains ; la CLI est le même agent que celui qui alimente les extensions pour IDE, exécuté dans votre terminal. Il peut modifier des fichiers, exécuter des commandes et mener à bien des tâches en plusieurs étapes.

Ce guide utilise la CLI Continue. Vous ajoutez PayPerQ comme fournisseur de modèles compatible OpenAI dans `~/.continue/config.yaml`, de sorte que chaque requête est facturée sur votre solde PayPerQ.

## Configuration pas à pas

### 1. Prérequis

- Un compte PayPerQ et une clé API. Copiez la clé depuis [ppq.ai/api-docs](https://ppq.ai/api-docs) (vous pouvez créer d'autres clés sur [ppq.ai/api-keys](https://ppq.ai/api-keys)).
- macOS, Linux ou Windows. La documentation de Continue fournit une commande d'installation pour chacun.
- Node.js 20 ou plus récent est nécessaire pour l'installation via npm. Le programme d'installation shell de l'étape suivante installe lui-même Node.js s'il est absent.

### 2. Installer la CLI Continue

Exécutez cette commande dans un terminal :

```bash
curl -fsSL https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.sh | bash
```

Une fois l'installation terminée, vous voyez `==> Continue CLI installation complete!` et `==> Ready! Run: cn --help`.

![Installation de la CLI Continue terminée](/blog-images/using-continue-with-payperq/01-install-script.png)

> **Profil du shell :** sous macOS, le shell par défaut est zsh et le profil est `~/.zshrc` ; sur la plupart des distributions Linux, c'est bash et `~/.bashrc` ; sous Windows, PowerShell charge le fichier indiqué par `$PROFILE`. Ouvrez un nouveau terminal après l'avoir modifié.

> **Windows :** la documentation de Continue donne plutôt cette commande PowerShell : `irm https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.ps1 | iex`

> **Alternative :** si Node.js 20 ou plus récent est déjà installé, `npm i -g @continuedev/cli` installe la même CLI sur n'importe quelle plateforme.

Ouvrez un nouveau terminal, puis vérifiez l'installation en exécutant :

```bash
cn --version
```

La commande affiche un numéro de version, par exemple `1.5.47`.

![Sortie de cn --version](/blog-images/using-continue-with-payperq/02-cn-version.png)

### 3. Stocker votre clé API PayPerQ

Continue lit les références `${{ secrets.NAME }}` depuis un fichier `.env`, ce qui garde la clé hors du fichier de configuration. Commencez par créer le dossier en exécutant :

```bash
mkdir -p ~/.continue
```

Créez ensuite le fichier `~/.continue/.env` avec ce contenu :

```
PPQ_API_KEY=<your PayPerQ API key>
```

> **Windows :** `~` correspond à votre dossier utilisateur ; ce fichier est donc `%USERPROFILE%\.continue\.env`.

> **Remarque :** d'après la documentation de Continue, `${{ secrets.X }}` est résolu depuis ces sources, dans l'ordre : le `.env` de l'espace de travail, le `.continue/.env` de l'espace de travail, le `~/.continue/.env` global, puis les variables d'environnement du processus. Une `PPQ_API_KEY` définie dans une source antérieure l'emporte sur ce fichier.

### 4. Ajouter PayPerQ comme fournisseur de modèles

Créez le fichier `~/.continue/config.yaml` avec ce contenu :

```yaml
name: PayPerQ
version: 0.0.1
schema: v1

models:
  - name: Kimi K3.1 Pro
    provider: openai
    model: moonshotai/kimi-k3.1-pro
    apiBase: https://api.ppq.ai/v1
    apiKey: ${{ secrets.PPQ_API_KEY }}
```

> **Windows :** la documentation de Continue indique l'emplacement suivant sous Windows : `%USERPROFILE%\.continue\config.yaml`.

`provider: openai` avec `apiBase` est la méthode documentée par Continue pour utiliser un fournisseur compatible avec l'API OpenAI. `model` est l'identifiant du modèle dans le catalogue PayPerQ et `name` est le libellé affiché par Continue.

> **Remarque :** `moonshotai/kimi-k3.1-pro` coûte $2.11 par million de jetons en entrée et $10.55 par million de jetons en sortie au moment de la rédaction. Consultez [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) pour les prix actuels.

### 5. Choisir un modèle

La ligne `model` de l'étape 4 indique le modèle utilisé par Continue. Il s'agit d'un exemple ; la liste complète des modèles se trouve dans le catalogue sur [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). Le format du catalogue diffère de celui de Continue : copiez le `id` d'une entrée du catalogue dans `model` et son `name` (ou n'importe quel libellé de votre choix) dans `name`. Ajoutez un bloc `- name:` supplémentaire sous `models:` pour chaque modèle en plus.

### 6. Démarrer Continue avec votre configuration

Placez-vous dans un dossier de projet et exécutez :

```bash
cd /path/to/your/project
```

Puis démarrez Continue avec votre fichier de configuration :

```bash
cn --config ~/.continue/config.yaml
```

La bannière de Continue s'ouvre et affiche `Config: PayPerQ` et `Model: Kimi K3.1 Pro`.

![CLI Continue démarrée avec la configuration PayPerQ](/blog-images/using-continue-with-payperq/06-cn-mistral-nemo.png)

> **Remarque :** démarrez `cn` avec `--config ~/.continue/config.yaml` pour charger cette configuration PayPerQ. Un simple `cn` demande à la place une clé API Anthropic (voir Dépannage).

### 7. Vérifier le modèle actif

Dans l'invite de Continue, saisissez **/model** et appuyez sur Entrée. La liste affiche `Kimi K3.1 Pro ✔`. Appuyez sur Échap pour la fermer.

![La liste /model affichant Mistral Nemo](/blog-images/using-continue-with-payperq/08-slash-model.png)

### 8. Envoyer une invite de test

Saisissez cette invite et appuyez sur Entrée :

```
Reply with the word OK
```

Le modèle répond `OK` dans le chat.

![Mistral Nemo répondant à l'invite de test](/blog-images/using-continue-with-payperq/10-test-answer.png)

La configuration est terminée : Continue envoie désormais vos invites à PayPerQ. Consultez le coût de chaque requête sur [ppq.ai/account-activity](https://ppq.ai/account-activity). Pour utiliser un autre modèle, modifiez `model` dans `~/.continue/config.yaml` et relancez `cn`. Saisissez `/exit` pour quitter Continue.

### Dépannage

**`Missing required dependencies: unzip. Please install them first.` pendant l'installation.** Ce qui s'est passé : le script d'installation a besoin de `unzip` et s'est arrêté. Cause probable : `unzip` n'est pas installé sur cette machine Linux. Solution : installez `unzip` avec votre gestionnaire de paquets, puis relancez la commande d'installation.

**`To get started, enter your Anthropic API key.` au démarrage de `cn`.** Ce qui s'est passé : `cn` a lancé son invite de premier démarrage au lieu de charger votre configuration PayPerQ. Cause probable : vous avez exécuté `cn` seul. Solution : appuyez sur Ctrl+C, puis démarrez-le avec `cn --config ~/.continue/config.yaml`.

**`Model Capability Warning` (« not recommended for use with cn ») sous la bannière.** Ce qui s'est passé : `cn` signale le modèle de `config.yaml` comme non recommandé en raison de capacités limitées de raisonnement et d'appel d'outils. Cause probable : un petit modèle a été choisi (cet avertissement est apparu pour `upstage/solar-mini-4-5`). Solution : choisissez un autre modèle dans `config.yaml`, par exemple `moonshotai/kimi-k3.1-pro`.

**Une requête échoue avec une erreur 401 ou « Invalid API key ».** Ce qui s'est passé : PayPerQ a rejeté la clé. Cause probable : la clé dans `~/.continue/.env` contient une faute de frappe ou des caractères en trop, ou une `PPQ_API_KEY` définie dans une source que Continue lit en premier (un `.env` d'espace de travail, un `.continue/.env` d'espace de travail ou votre environnement de processus) la remplace. Solution : recopiez la clé depuis [ppq.ai/api-docs](https://ppq.ai/api-docs), puis supprimez ou corrigez toute autre `PPQ_API_KEY`.

## Un problème ?

Contactez-nous via le chatbot de service client en bas à droite du site PayPerQ, sur notre [canal Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou sur [Discord](https://discord.gg/BmMntEShYg).

Ce guide est open source. Si une étape ne fonctionne plus, ouvrez [le guide sur GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-continue-with-payperq.md) et utilisez l'icône en forme de crayon pour proposer une correction, ou [ouvrez un ticket](https://github.com/PayPerQ/ppq-integration-guides/issues) ; les modifications sont mises en ligne après relecture par un mainteneur de PayPerQ.
