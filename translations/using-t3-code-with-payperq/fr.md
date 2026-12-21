## Qu'est-ce que T3 Code ?

[T3 Code](https://t3.codes) est un plan de contrôle open source pour agents de codage, développé par T3 Tools, Inc. Il exécute les agents installés sur votre machine (Claude Code, Codex, OpenCode, Pi et d'autres) et leur offre une interface commune : une application de bureau, une application web et des applications mobiles. Le code source est disponible sur [GitHub](https://github.com/pingdotgg/t3code) sous licence MIT.

T3 Code n'est pas un agent en lui-même : il pilote les agents que vous avez installés. Ce guide ajoute une seconde instance de fournisseur Claude Code à T3 Code, la fait pointer vers le point d'accès compatible Anthropic de PayPerQ et enregistre votre clé API PayPerQ dans les variables d'environnement de l'instance. Les threads de cette instance sont ainsi facturés à l'usage par PayPerQ.

## Configuration pas à pas

### 1. Prérequis

- Un compte PayPerQ et une clé API. Ouvrez [ppq.ai/api-docs](https://ppq.ai/api-docs) et copiez la clé depuis la zone « Your API Key ».
- macOS, Windows ou Linux : la documentation de T3 Code mentionne ces trois systèmes.

### 2. Installer T3 Code

**Exécutez cette commande** dans un terminal :

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

La sortie se termine par `Installed T3 Code <version>`, et la commande `t3` est placée dans `~/.local/bin`.

> **Windows :** la documentation de T3 Code donne cette commande pour PowerShell : `irm https://t3.codes/install.ps1 | iex`.

> **Alternative :** T3 Code existe aussi sous forme d'application de bureau : téléchargez-la sur [t3.codes/download](https://t3.codes/download), ou exécutez `brew install --cask t3-code` sur macOS ou `winget install T3Tools.T3Code` sur Windows. Les paramètres du fournisseur dans les étapes suivantes sont identiques dans l'application de bureau.

Si votre terminal indique par la suite que `t3` est introuvable, ajoutez `~/.local/bin` à votre PATH dans votre profil de shell, puis ouvrez un nouveau terminal.

> **Profil de shell :** sur macOS, le shell par défaut est zsh et le profil est `~/.zshrc` ; sur la plupart des distributions Linux, c'est bash et `~/.bashrc` ; sous Windows, PowerShell charge le fichier désigné par `$PROFILE`. Ouvrez un nouveau terminal après l'avoir modifié.

### 3. Démarrer T3 Code et ouvrir l'application web

**Exécutez cette commande** pour démarrer le serveur :

```bash
t3 serve
```

Le terminal affiche `T3 Code server is ready.` suivi d'une `Pairing URL`. **Ouvrez cette Pairing URL** dans votre navigateur. La page qui s'ouvre est la page d'accueil (Welcome), intitulée « Set up your agents ». Laissez le terminal en cours d'exécution.

> **Astuce :** exécuter `t3` sans `serve` démarre le serveur et ouvre automatiquement l'application web dans votre navigateur.

### 4. Installer Claude Code depuis la page Welcome

T3 Code a besoin d'un agent installé. Suivez ces invites sur la page Welcome :

1. **Set up Claude.** Cliquez sur **Set up** à côté de **Claude**. T3 Code installe Claude Code et affiche `Installed` avec sa version. Si Claude Code est déjà installé, cette étape d'installation est ignorée.
2. **Sign in to Claude.** L'étape suivante vous demande de vous connecter sur claude.com. Cliquez sur **Cancel** : la clé PayPerQ que vous ajoutez dans les étapes suivantes remplace cette connexion.
   ![Page Welcome avec Claude installé et l'étape de connexion affichée](/blog-images/using-t3-code-with-payperq/05-claude-installed.png)
3. **Accéder à l'application.** Cliquez sur **Start without an agent**. L'application s'ouvre sur « What should we work on? ».

> **Remarque :** la page Welcome peut aussi installer les outils en ligne de commande Codex et Antigravity. Vous n'en avez pas besoin pour ce guide.

### 5. Ajouter PayPerQ comme fournisseur

Ouvrez **Settings** avec l'icône en forme d'engrenage en bas de la barre latérale, puis choisissez **Providers**. À côté du titre **Providers**, ou sous la liste des fournisseurs, cliquez sur **Add provider**. Une boîte de dialogue en trois étapes s'ouvre :

1. **Provider.** Sélectionnez **Claude** et cliquez sur **Next**.
   ![Boîte de dialogue Add provider avec Claude sélectionné](/blog-images/using-t3-code-with-payperq/10-add-provider-claude-selected.png)
2. **Identity.** Dans **Label**, saisissez `PayPerQ`. Laissez **Instance ID** tel qu'il est rempli (`claudeAgent_payperq`) et cliquez sur **Next**.
   ![Étape Identity avec le libellé PayPerQ](/blog-images/using-t3-code-with-payperq/12-identity-label.png)
3. **Config.** Dans **CLAUDE_CONFIG_DIR path**, saisissez `~/.claude_payperq`. Laissez les autres champs vides et cliquez sur **Add instance**.
   ![Étape Config avec le chemin CLAUDE_CONFIG_DIR renseigné](/blog-images/using-t3-code-with-payperq/14-config-dir-filled.png)

Un message `Provider instance added` apparaît et **PayPerQ** s'affiche dans la liste des fournisseurs, avec le statut `Not authenticated` jusqu'à ce que vous ajoutiez la clé à l'étape suivante.

> **Remarque :** un répertoire de configuration distinct isole la connexion et les paramètres de cette instance de ceux de toute autre instance de Claude Code, comme le recommande la documentation de T3 Code pour des comptes et des points d'accès différents.

### 6. Saisir le point d'accès et la clé API PayPerQ

Sélectionnez **PayPerQ** dans la liste des fournisseurs, faites défiler jusqu'à **Environment** → **Variables**, puis saisissez deux variables. Chaque clic sur **Add variable** ajoute une ligne avec un champ de nom et un champ de valeur.

1. **Première variable.** Cliquez sur **Add variable**. Définissez le nom sur `ANTHROPIC_BASE_URL` et la valeur sur :

   ```text
   https://api.ppq.ai
   ```

2. **Seconde variable.** Cliquez de nouveau sur **Add variable**. Définissez le nom sur `ANTHROPIC_AUTH_TOKEN` et collez `<your PayPerQ API key>` comme valeur. La valeur est masquée pendant la saisie.
3. **Enregistrer la valeur.** Cliquez en dehors du champ de valeur (ou appuyez sur Tab) pour qu'elle soit enregistrée.
   ![Variables d'environnement avec la clé API masquée](/blog-images/using-t3-code-with-payperq/17-env-vars-filled.png)

Les deux lignes affichent désormais `Stored secret, enter a new value to replace`, et la carte **PayPerQ** passe à `Authenticated · Custom API endpoint`.

![Les deux variables enregistrées et PayPerQ affiché comme authentifié](/blog-images/using-t3-code-with-payperq/21-env-vars-saved.png)

> **Remarque :** T3 Code marque par défaut les nouvelles variables comme sensibles et stocke les valeurs sensibles séparément de ses paramètres. Conservez ce réglage par défaut pour les deux variables.

### 7. Vérifier le fournisseur et choisir un modèle

Fermez **Settings**. Sur la page d'accueil, cliquez sur **Start without a project** pour ouvrir un nouveau thread. Cliquez sur le bouton du modèle dans la zone de message (un nouveau thread démarre sur `Opus 5.5`).

Le sélecteur liste les modèles Claude de l'instance PayPerQ, chacun étiqueté `PayPerQ`, par exemple `Claude Sonnet 5.5`. **Sélectionnez `Claude Sonnet 5.5`** ; le bouton du modèle affiche alors `Sonnet 5.5`.

![Sélecteur de modèle listant les modèles de l'instance PayPerQ](/blog-images/using-t3-code-with-payperq/24-model-picker.png)

> **Remarque :** au moment de la rédaction, `Claude Sonnet 5.5` coûte $2.11 par million de tokens en entrée et $10.55 par million de tokens en sortie. Consultez [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) pour les prix actuels.

> **Remarque :** la liste de modèles du sélecteur est la propre liste de noms de modèles Claude de T3 Code, présentée ici à titre d'exemple. Le catalogue PayPerQ sur [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) a un format différent : le `id` de chaque entrée (par exemple `anthropic/claude-sonnet-5.5`) est le nom du modèle, et `pricing` contient les prix. Pour utiliser un modèle du catalogue que le sélecteur ne liste pas, ouvrez **Settings** → **Providers** → **PayPerQ**, cliquez sur **Add custom model** sous **Models**, saisissez le `id` du catalogue et cliquez sur **Add** ; il apparaît ensuite dans le sélecteur avec l'étiquette `PayPerQ`.

### 8. Envoyer une invite de test

**Saisissez cette invite** dans la zone de message et appuyez sur Entrée :

```text
Reply with the word OK
```

La réponse `OK` apparaît dans le thread, et T3 Code donne automatiquement un titre au thread.

![Thread avec la réponse OK du modèle PayPerQ](/blog-images/using-t3-code-with-payperq/26-test-answer.png)

La configuration est terminée. Consultez l'utilisation et le coût de ces requêtes sur [ppq.ai/account-activity](https://ppq.ai/account-activity). Pour utiliser un autre modèle, choisissez-le avec le bouton du modèle dans n'importe quel nouveau thread.

### Dépannage

**La carte PayPerQ affiche `Not authenticated · Claude could not authenticate`.** Ce qui s'est passé : l'instance n'a aucune clé enregistrée. Cause probable : la valeur `ANTHROPIC_AUTH_TOKEN` a été saisie, mais vous n'avez pas cliqué en dehors du champ, donc elle n'a pas été enregistrée. Solution : ouvrez **Settings** → **Providers** → **PayPerQ**, vérifiez les deux variables, saisissez de nouveau la clé dans la ligne `ANTHROPIC_AUTH_TOKEN`, cliquez en dehors du champ et vérifiez que la ligne affiche `Stored secret`.

**`t3: command not found` après l'installation.** Ce qui s'est passé : le terminal ne trouve pas la commande `t3`. Cause probable : `~/.local/bin`, où l'installateur place `t3`, n'est pas dans votre PATH. Solution : ajoutez `~/.local/bin` à votre PATH dans votre profil de shell et ouvrez un nouveau terminal.

**Un fournisseur n'apparaît pas ou signale que sa CLI est absente.** Ce qui s'est passé : T3 Code n'a pas trouvé la commande de l'agent sur la machine qui exécute le serveur. Cause probable : la CLI n'est pas installée ou ne figure pas dans le `PATH` de cette machine. Solution : installez-la, ou renseignez **Binary path** dans les paramètres du fournisseur sous **Settings** → **Providers**, comme le décrit la documentation de T3 Code.

**Un fournisseur qui fonctionne dépasse le délai lors de la vérification de disponibilité de T3 Code.** Ce qui s'est passé : la vérification a dépassé le temps imparti. Cause probable : une machine plus lente a besoin de plus de temps que le délai de sonde par défaut. Solution : arrêtez le serveur et relancez-le avec un délai de sonde plus long, comme le décrit la documentation de T3 Code pour Claude :

```bash
T3CODE_CLAUDE_PROBE_TIMEOUT_MS=60000 t3 serve
```

## Un problème ?

Contactez-nous via le chatbot du service client en bas à droite du site PayPerQ, sur notre [canal Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou sur [Discord](https://discord.gg/BmMntEShYg).

Ce guide est open source. Si une étape ne fonctionne plus, ouvrez [le guide sur GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-t3-code-with-payperq.md) et utilisez l'icône en forme de crayon pour proposer une correction, ou [ouvrez une issue](https://github.com/PayPerQ/ppq-integration-guides/issues) ; les modifications sont mises en ligne après relecture par un mainteneur de PayPerQ.
