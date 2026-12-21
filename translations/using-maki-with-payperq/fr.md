## Qu'est-ce que Maki ?

Maki est un agent de codage en terminal écrit en Rust, conçu pour consommer le moins de jetons possible. Il lit, recherche, modifie et exécute le code de votre dépôt depuis une interface de terminal, et se présente sous la forme d'un binaire unique. Il est développé en open source sur [github.com/tontinton/maki](https://github.com/tontinton/maki), et sa documentation se trouve sur [maki.sh](https://maki.sh).

Le README de Maki indique que tout service compatible avec l'API OpenAI ou Anthropic peut être ajouté comme fournisseur personnalisé. Ce guide ajoute PayPerQ de cette manière, avec votre clé API PayPerQ et l'URL de base `https://api.ppq.ai/v1`.

## Configuration pas à pas

### 1. Prérequis

- Un compte PayPerQ et une clé API : connectez-vous sur [ppq.ai](https://ppq.ai) et copiez la clé depuis [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux ou Windows : le Quick Start de Maki propose un installateur pour chacun.

### 2. Installer Maki

Exécutez cette commande dans un terminal (macOS et Linux) :

```bash
curl -fsSL https://maki.sh/install.sh | sh
```

L'installateur télécharge Maki et affiche `maki v<version> installed to` suivi du dossier d'installation (`~/.local/bin`).

> **Windows :** la documentation de Maki donne cette commande PowerShell, qui installe Maki dans `%LOCALAPPDATA%\maki` et l'ajoute à votre PATH utilisateur :
>
> `irm https://maki.sh/install.ps1 | iex`

Ouvrez un nouveau terminal et exécutez cette commande pour vérifier l'installation :

```bash
maki --version
```

Résultat attendu : une ligne du type `maki 0.7.4`.

![Terminal affichant la version de maki après l'installation](/blog-images/using-maki-with-payperq/01-install-check.png)

### 3. Ajouter PayPerQ comme fournisseur personnalisé

Exécutez cette commande dans un terminal. Elle lance la connexion interactive de Maki :

```bash
maki auth login
```

Maki affiche une liste numérotée de fournisseurs. Répondez aux invites dans l'ordre :

1. **Select [1-N] :** la liste se termine par `Custom provider...`. Saisissez son numéro (le dernier de la liste) et appuyez sur Entrée.
2. **Provider name :** saisissez **payperq** et appuyez sur Entrée. Ce nom devient le préfixe de chaque identifiant de modèle (`payperq/<model>`).
3. **Protocol :** saisissez **1** (`openai`, chat completions compatible OpenAI) et appuyez sur Entrée.
   ![Invite de protocole avec trois options](/blog-images/using-maki-with-payperq/05-custom-provider-protocol.png)
4. **Base URL :** saisissez **https://api.ppq.ai/v1** et appuyez sur Entrée.
5. **API key (or Enter to skip) :** collez `<your PayPerQ API key>` et appuyez sur Entrée.
   ![Invite de clé API](/blog-images/using-maki-with-payperq/06-custom-provider-baseurl.png)

Résultat attendu : Maki affiche `✓ Configured: payperq`, le point d'accès `https://api.ppq.ai/v1`, le fichier d'identifiants `~/.local/state/maki/auth/payperq.json` et `Use with: maki -m payperq/<model>`.

![Maki confirmant que le fournisseur payperq est configuré](/blog-images/using-maki-with-payperq/07-custom-provider-configured.png)

> **Remarque :** l'invite de la clé affiche en clair ce que vous collez ; saisissez-la donc à l'abri des regards.

> **Alternative :** la connexion écrit le fournisseur dans `providers.toml` dans le répertoire de configuration de Maki (`~/.config/maki/providers.toml` sous Linux et macOS, `%APPDATA%\maki\providers.toml` sous Windows, d'après la documentation). Vous pouvez écrire la même entrée à la main avec `protocol = "openai"` et `base_url = "https://api.ppq.ai/v1"` ; la [référence des fournisseurs](https://maki.sh/docs/providers/#providerstoml) liste tous les champs.

### 4. Démarrer Maki avec un modèle PayPerQ

Exécutez cette commande dans le dossier dans lequel vous voulez travailler. `-m` accepte `provider/model-id` :

```bash
maki -m payperq/moonshotai/kimi-k3.1-pro
```

Résultat attendu : l'interface de terminal de Maki s'ouvre et la barre d'état en bas se termine par `payperq/moonshotai/kimi-k3.1-pro`.

> **Remarque :** `moonshotai/kimi-k3.1-pro` est un exemple. Au moment de la rédaction, il coûte $2.11 par million de jetons d'entrée et $10.55 par million de jetons de sortie ; consultez [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) pour les prix actuels et le catalogue complet des modèles.

> **Remarque :** Maki désigne un modèle par le nom de fournisseur que vous avez choisi suivi du `id` du catalogue de [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) ; ainsi, l'entrée de catalogue `moonshotai/kimi-k3.1-pro` devient `payperq/moonshotai/kimi-k3.1-pro`. La connexion définit `discover_models = true`, donc Maki liste les modèles du catalogue dans `/model` sans que vous ayez à fournir votre propre liste de modèles.

### 5. Vérifier le fournisseur et le modèle

Saisissez ceci dans l'invite de Maki et appuyez sur Entrée. Cela ouvre le sélecteur de modèle :

```text
/model
```

Résultat attendu : une liste dont les entrées ressemblent à `Custom (payperq)`, avec un `●` à côté de `moonshotai/kimi-k3.1-pro`.

![Sélecteur de modèle avec le modèle PayPerQ actif marqué](/blog-images/using-maki-with-payperq/22-model-list-with-flag.png)

Appuyez sur Échap pour fermer le sélecteur.

> **Astuce :** pour changer de modèle plus tard, ouvrez `/model`, saisissez une partie d'un identifiant de modèle pour filtrer la liste, puis appuyez sur Entrée sur celui que vous voulez.

### 6. Envoyer un prompt de test

1. Dans le dossier où vous avez démarré Maki, créez avec n'importe quel éditeur de texte un fichier texte nommé `hello.txt` contenant un seul mot, par exemple `pineapple`.
2. Dans Maki, saisissez ce prompt et appuyez sur Entrée :

```text
Read hello.txt and reply with the word it contains
```

Résultat attendu : Maki affiche une ligne `read>` pour `hello.txt`, puis le modèle répond avec le mot contenu dans le fichier.

![Maki lisant hello.txt et répondant pineapple](/blog-images/using-maki-with-payperq/23-test-prompt-final.png)

La configuration est terminée : Maki répond désormais via PayPerQ. Vous pouvez consulter le coût de chaque requête sur votre [page d'activité du compte PayPerQ](https://ppq.ai/account-activity) ; dans Maki, `/usage` affiche les jetons par modèle pour la session.

### Dépannage

**`maki: command not found` après l'installation.** Ce qui s'est passé : le dossier d'installation ne figure pas dans le PATH de ce terminal. L'installateur affiche `note: /home/<you>/.local/bin is not in PATH` dans ce cas. Cause probable : le terminal a été ouvert avant l'installation. Solution (macOS et Linux) : ouvrez un nouveau terminal ; si l'erreur persiste, ajoutez `export PATH="$HOME/.local/bin:$PATH"` à votre profil de shell (la ligne suggérée par l'installateur) et ouvrez un nouveau terminal.

> **Profil de shell :** sous macOS, le shell par défaut est zsh et le profil est `~/.zshrc` ; sur la plupart des distributions Linux, c'est bash et `~/.bashrc` ; sous Windows, PowerShell charge le fichier désigné par `$PROFILE`. Ouvrez un nouveau terminal après l'avoir modifié.

**Une ligne `Custom (payperq)` dans `/model` affiche `no key` ou `offline`.** Ce qui s'est passé : Maki n'a pas de clé enregistrée pour ce fournisseur, ou la requête de liste des modèles a échoué. Solution : d'après la documentation, appuyez sur Entrée sur cette ligne pour ouvrir la connexion correspondante ; elle affiche d'abord l'URL de base (`https://api.ppq.ai/v1`), puis demande la clé.

## Un problème ?

Contactez-nous via le chatbot du service client en bas à droite du site PayPerQ, sur notre [canal Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou sur [Discord](https://discord.gg/BmMntEShYg).

Ce guide est open source. Si une étape ne fonctionne plus, ouvrez [le guide sur GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-maki-with-payperq.md) et utilisez l'icône en forme de crayon pour proposer une correction, ou [ouvrez une issue](https://github.com/PayPerQ/ppq-integration-guides/issues) ; les modifications sont publiées après examen par un mainteneur de PayPerQ.
