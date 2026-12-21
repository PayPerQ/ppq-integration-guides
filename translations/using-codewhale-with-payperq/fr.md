## Qu'est-ce que Codewhale ?

[Codewhale](https://codewhale.net) est un agent de code open source, écrit en Rust, pour votre bureau et votre terminal. Son site le décrit comme compatible avec n'importe quel modèle : vous pouvez utiliser un fournisseur intégré, n'importe quel point de terminaison compatible OpenAI ou un modèle sur votre propre machine, et changer de modèle d'un tour à l'autre. Il s'exécute dans votre dépôt et ne nécessite aucun compte Codewhale.

PayPerQ expose une API compatible OpenAI, de sorte que Codewhale peut l'utiliser comme fournisseur de modèles. Ce guide utilise l'application terminal et son fournisseur intégré `openai` pointé vers `https://api.ppq.ai/v1`.

## Configuration pas à pas

### 1. Prérequis

- Un compte PayPerQ et une clé API. Ouvrez [ppq.ai/api-docs](https://ppq.ai/api-docs) pour copier la clé depuis le cadre « Your API Key ».
- macOS 13 ou version ultérieure, Linux x64 ou Windows (application terminal) pour Codewhale, selon sa [page d'installation](https://codewhale.net/en/install).

### 2. Installer Codewhale

Exécutez cette commande dans un terminal :

```bash
curl -fsSL https://codewhale.net/install.sh | sh
```

L'installateur place la commande `codewhale` dans `~/.local/bin`. Si la commande est introuvable ensuite, consultez la section Dépannage.

> **Profil du shell :** sous macOS, le shell par défaut est zsh et le profil est `~/.zshrc` ; sur la plupart des distributions Linux, c'est bash et `~/.bashrc` ; sous Windows, PowerShell charge le fichier désigné par `$PROFILE`. Ouvrez un nouveau terminal après l'avoir modifié.

> **Windows :** la page d'installation de Codewhale indique cette commande pour PowerShell : `winget install --id HunterBown.CodeWhale --exact --source winget`. Fermez la fenêtre, rouvrez PowerShell et passez à la commande suivante.

Ouvrez un nouveau terminal, puis exécutez cette commande pour vérifier l'installation :

```bash
codewhale --version
```

Elle affiche `codewhale 0.10.5` suivi d'un court identifiant de commit entre parenthèses (le numéro peut être plus récent).

### 3. Pointer Codewhale vers PayPerQ

Exécutez ces commandes l'une après l'autre. Chacune écrit un paramètre dans le fichier de configuration de Codewhale et affiche `set <key>`.

Exécutez une commande pour utiliser le fournisseur intégré compatible OpenAI :

```bash
codewhale config set provider openai
```

Exécutez une commande pour définir le point de terminaison PayPerQ :

```bash
codewhale config set providers.openai.base_url https://api.ppq.ai/v1
```

Exécutez une commande pour définir le modèle :

```bash
codewhale config set default_text_model moonshotai/kimi-k3.1-pro
```

> **Remarque :** `moonshotai/kimi-k3.1-pro` coûte $2.11 par million de jetons en entrée et $10.55 par million de jetons en sortie au moment de la rédaction. Consultez [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) pour connaître les prix actuels.

> **Remarque :** il s'agit d'un exemple de modèle. Le catalogue sur [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) liste tous les identifiants de modèle utilisables dans son champ `id` ; Codewhale prend cet identifiant comme nom de modèle. Choisissez un modèle dont les `supported_parameters` incluent `tools`, car l'agent de Codewhale appelle des outils.

Exécutez une commande pour enregistrer votre clé dans le fichier de configuration de Codewhale. Remplacez l'espace réservé par votre clé :

```bash
codewhale config set providers.openai.api_key "<your PayPerQ API key>"
```

Elle affiche `set providers.openai.api_key` sans montrer la clé.

> **Remarque :** Codewhale cherche une clé dans cet ordre, et la première trouvée l'emporte : `--api-key` sur la ligne de commande, `api_key` dans `~/.codewhale/config.toml`, le magasin de secrets écrit par `codewhale auth set`, puis la variable d'environnement du fournisseur (`OPENAI_API_KEY`). Selon la documentation, exporter une nouvelle variable d'environnement ne remplace pas une clé enregistrée auparavant.

### 4. Vérifier le fournisseur et le modèle actifs

Exécutez une commande pour voir quelle source Codewhale utilise pour la clé :

```bash
codewhale auth status --provider openai
```

Vous devez voir `route: https://api.ppq.ai/v1`, `model: moonshotai/kimi-k3.1-pro` et `active source: config`, suivis des quatre derniers caractères de votre clé.

### 5. Démarrer Codewhale et envoyer une invite de test

Allez dans un dossier de projet (un dépôt git n'est pas obligatoire) et exécutez une commande pour démarrer Codewhale :

```bash
codewhale
```

Lorsque Codewhale démarre, suivez ces étapes dans l'ordre :

1. **Trust this workspace?** Si Codewhale demande s'il doit travailler avec les instructions et les fichiers du dossier, appuyez sur **1** (trust and continue).
   ![Codewhale demandant de faire confiance à l'espace de travail](/blog-images/using-codewhale-with-payperq/19-trust-workspace.png)
2. La zone de saisie s'ouvre, et le pied de page en dessous affiche `OpenAI-compatible · moonshotai/kimi-k3.1-pro`. Tapez cette commande dans la zone de saisie et appuyez sur Entrée :

   ```text
   /status
   ```

   La ligne `Route:` doit indiquer `openai · moonshotai/kimi-k3.1-pro`.

   ![Codewhale /status affichant la route](/blog-images/using-codewhale-with-payperq/21-status.png)
3. Tapez cette invite dans la zone de saisie et appuyez sur Entrée, en remplaçant `calc.py` par un petit fichier de votre dossier :

   ```text
   Read calc.py and tell me in one sentence what it does. Do not edit anything.
   ```

   Codewhale lit le fichier et répond dans la conversation par une description du fichier en une phrase.

   ![Codewhale répondant via PayPerQ](/blog-images/using-codewhale-with-payperq/22-test-prompt-answer.png)

La configuration est terminée. Consultez l'utilisation et le coût de chaque requête sur [ppq.ai/account-activity](https://ppq.ai/account-activity). Pour choisir un autre modèle, exécutez `codewhale config set default_text_model <model ID>` avec un identifiant du catalogue, ou tapez `/model` dans Codewhale (la documentation de Codewhale indique `/model` pour choisir le modèle pendant une session).

### Dépannage

**`codewhale: command not found` après l'installation.** Ce qui s'est passé : le shell depuis lequel vous avez installé n'a pas pris en compte la ligne PATH. Cause probable : l'installateur a ajouté `~/.local/bin` au fichier de démarrage de votre shell, que les shells déjà ouverts ne relisent pas. Solution : ouvrez un nouveau terminal, ou exécutez `export PATH="$HOME/.local/bin:$PATH"; hash -r` dans le même shell, comme l'indique la page d'installation.

**Le pied de page affiche `model not connected` et les messages sont mis en file d'attente.** Ce qui s'est passé : Codewhale n'a pas de clé pour la route active. Cause probable : la clé a été enregistrée avec `codewhale auth set`, que n'utilise pas un point de terminaison personnalisé du fournisseur `openai`. Solution : enregistrez la clé dans le fichier de configuration avec `codewhale config set providers.openai.api_key "<your PayPerQ API key>"`, puis redémarrez Codewhale.

**`401 Invalid API key` après l'envoi d'une invite.** Ce qui s'est passé : PayPerQ a rejeté la clé. Cause probable : une clé mal saisie, ou une autre clé enregistrée dans une source de priorité supérieure (voir la remarque de l'étape 3). Solution : exécutez `codewhale auth status --provider openai` pour voir quelle source est active, puis enregistrez à nouveau la bonne clé ou effacez celle qui est stockée avec `codewhale auth clear --provider openai`.

## Un problème ?

Contactez-nous via le chatbot du service client en bas à droite du site PayPerQ, sur notre [canal Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou sur [Discord](https://discord.gg/BmMntEShYg).

Ce guide est open source. Si une étape ne fonctionne plus, ouvrez [le guide sur GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-codewhale-with-payperq.md) et utilisez l'icône en forme de crayon pour proposer une correction, ou [ouvrez une issue](https://github.com/PayPerQ/ppq-integration-guides/issues) ; les modifications sont mises en ligne après examen par un mainteneur de PayPerQ.
