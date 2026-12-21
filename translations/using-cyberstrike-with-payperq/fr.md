## Qu'est-ce que CyberStrike ?

CyberStrike est un environnement de sécurité offensive open source, augmenté par l'IA, proposé par [cyberstrike.io](https://cyberstrike.io). Vous décrivez une cible dans une interface de terminal (TUI) et ses agents réalisent l'évaluation : reconnaissance, tests de vulnérabilités et rapport. Le code source est disponible sur [github.com/CyberStrikeus/CyberStrike](https://github.com/CyberStrikeus/CyberStrike) et la documentation sur [docs.cyberstrike.io](https://docs.cyberstrike.io).

CyberStrike fonctionne avec de nombreux fournisseurs de modèles, et sa documentation explique comment définir un point de terminaison compatible OpenAI sous `provider` dans son fichier de configuration. C'est ainsi que ce guide le connecte à PayPerQ.

## Configuration pas à pas

### 1. Prérequis

- Un compte PayPerQ et une clé API. Ouvrez [ppq.ai/api-docs](https://ppq.ai/api-docs) et copiez la clé depuis la zone "Your API Key".
- Node.js 18.0 ou plus récent. La documentation de CyberStrike l'indique comme version minimale (20.0+ recommandée).
- macOS 12+, Ubuntu 20.04+ ou Windows 10+, les systèmes d'exploitation listés dans la documentation de CyberStrike.

### 2. Installer CyberStrike

Exécutez cette commande dans un terminal :

```bash
npm install -g @cyberstrike-io/cyberstrike@latest
```

Puis vérifiez l'installation :

```bash
cyberstrike --version
```

Elle affiche un numéro de version tel que `2.0.0`.

> **Remarque :** si l'installation s'arrête avec `EACCES` et `mkdir /usr/local/lib/node_modules`, consultez la section Dépannage à la fin de ce guide.

### 3. Ajouter PayPerQ comme fournisseur

CyberStrike n'a pas de commande d'initialisation pour sa configuration ; vous créez donc le fichier vous-même. Commencez par exécuter une commande pour créer le dossier :

```bash
mkdir -p ~/.config/cyberstrike
```

Créez ensuite le fichier `~/.config/cyberstrike/cyberstrike.json` avec ce contenu :

```json
{
  "provider": {
    "payperq": {
      "name": "PayPerQ",
      "api": "https://api.ppq.ai",
      "models": {
        "moonshotai/kimi-k3.1-pro": { "name": "Kimi K3.1 Pro" }
      }
    }
  },
  "model": "payperq/moonshotai/kimi-k3.1-pro"
}
```

> **Windows :** `~` correspond à votre dossier utilisateur ; ce fichier est donc `%USERPROFILE%\.config\cyberstrike\cyberstrike.json`.

Le champ `api` est l'URL de base et indique à CyberStrike de charger `payperq` comme fournisseur. `payperq` est l'identifiant du fournisseur que vous saisirez à nouveau à l'étape 4. La clé sous `models` est l'identifiant du modèle dans le catalogue, et `"model"` le sélectionne comme modèle par défaut, sous la forme `provider-id/model-id`.

> **Remarque :** `moonshotai/kimi-k3.1-pro` coûte $2.11 par million de jetons en entrée et $10.55 par million de jetons en sortie au moment de la rédaction. Les prix changent ; consultez [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) pour les prix actuels.

> **Remarque :** la liste de modèles est un exemple. Le catalogue complet se trouve sur [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models), et son format diffère de celui de CyberStrike : le `id` du catalogue est la clé que vous placez sous `models` (ainsi que la valeur de `provider-id/model-id`).

### 4. Enregistrer votre clé API PayPerQ

Exécutez une commande dans le terminal :

```bash
cyberstrike auth login
```

CyberStrike pose une série de questions :

1. **Select provider.** Tapez `Other` et appuyez sur Entrée.
2. **Enter provider id.** Tapez `payperq` et appuyez sur Entrée. Il doit correspondre à l'identifiant du fournisseur sous `provider` dans le fichier de configuration de l'étape 3 (ici `payperq`).
   ![Invite de saisie de l'identifiant du fournisseur](/blog-images/using-cyberstrike-with-payperq/07-auth-login-key-prompt.png)
3. **Avertissement.** CyberStrike affiche un message indiquant que le fournisseur doit aussi être configuré dans `cyberstrike.json`. Vous l'avez fait à l'étape 3 ; continuez donc.
4. **Enter your API key.** Collez `<your PayPerQ API key>` et appuyez sur Entrée. Le champ affiche la clé sous forme de carrés masqués.
   ![Champ de la clé API, masquée](/blog-images/using-cyberstrike-with-payperq/08-auth-login-key-entered.png)
5. **Terminé.** La commande affiche `Done` et vous ramène à votre shell.
   ![auth login terminé](/blog-images/using-cyberstrike-with-payperq/09-auth-login-done.png)

La clé est enregistrée dans `~/.local/share/cyberstrike/auth.json`, et non dans le fichier de configuration.

> **Windows :** `~` correspond à votre dossier utilisateur ; ce fichier est donc `%USERPROFILE%\.local\share\cyberstrike\auth.json`.

> **Remarque :** la documentation de CyberStrike indique trois façons d'ajouter des identifiants, « par ordre de priorité : 1. variables d'environnement 2. connexion via la TUI ... 3. fichier de configuration ». Si vous avez aussi défini une clé pour ce fournisseur dans une variable d'environnement ou dans le fichier de configuration, vérifiez d'abord celle-ci lorsque les requêtes sont rejetées.

### 5. Démarrer CyberStrike et vérifier le modèle

Exécutez une commande pour lancer la TUI :

```bash
cyberstrike
```

La zone de saisie s'ouvre et la ligne située en dessous affiche `Cyberstrike  Kimi K3.1 Pro PayPerQ`. CyberStrike a chargé le modèle par défaut de votre configuration.

Tapez `/models` et appuyez sur Entrée. La boîte de dialogue "Select model" s'ouvre et liste `Kimi K3.1 Pro` sous le groupe `PayPerQ`. Appuyez sur Échap pour la fermer.

![Boîte de dialogue Select model avec le groupe PayPerQ](/blog-images/using-cyberstrike-with-payperq/12-models.png)

### 6. Envoyer un prompt de test

Dans la zone de saisie, tapez ce prompt et appuyez sur Entrée :

```text
Reply with the word OK
```

Le modèle répond `OK`, et la ligne sous la réponse affiche `Cyberstrike · moonshotai/kimi-k3.1-pro`.

![CyberStrike répondant OK via PayPerQ](/blog-images/using-cyberstrike-with-payperq/13-test-prompt.png)

La configuration est terminée. Consultez le coût de chaque requête sur [ppq.ai/account-activity](https://ppq.ai/account-activity). Pour utiliser un autre modèle, ajoutez-le sous `models` dans `cyberstrike.json` avec son identifiant du catalogue, puis sélectionnez-le avec `/models`.

### Dépannage

**`npm ERR! code: 'EACCES'` avec `mkdir /usr/local/lib/node_modules` pendant l'installation.** Ce qui s'est passé : npm a tenté d'écrire dans un dossier système auquel votre utilisateur n'a pas accès en écriture. Cause probable : Node.js a été installé pour tout le système, par exemple depuis le gestionnaire de paquets Linux. Solution : exécutez la commande d'installation avec `sudo`, ou installez Node.js dans votre dossier utilisateur et relancez-la.

**La recherche de PayPerQ dans `/connect` affiche "No results found".** Ce qui s'est passé : la boîte de dialogue `/connect` a recherché dans la liste des fournisseurs de CyberStrike et n'a trouvé aucune entrée PayPerQ. Solution : PayPerQ est un fournisseur personnalisé ; ajoutez-le donc dans `cyberstrike.json` (étape 3) et enregistrez la clé avec `cyberstrike auth login` (étape 4).

**`401 Unauthorized` après l'envoi d'un prompt.** Ce qui s'est passé : le fournisseur a rejeté la clé. Cause probable : la clé a été collée avec un caractère manquant, ou une autre clé provient d'une variable d'environnement ou du fichier de configuration (voir la remarque de l'étape 4). Solution : relancez `cyberstrike auth login` avec la clé de [ppq.ai/api-docs](https://ppq.ai/api-docs). La documentation de CyberStrike recommande aussi de vérifier « la variable d'environnement de la clé API et qu'elle est référencée avec `{env:VAR}` ».

**`Model not found`.** Ce qui s'est passé : l'identifiant du modèle n'a pas été accepté. Cause probable : selon la documentation de CyberStrike, « l'identifiant du modèle doit correspondre au format du fournisseur et être listé sous `models` ». Solution : copiez l'identifiant exactement depuis [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) et listez-le sous `models` dans `cyberstrike.json`.

**Réponses étranges ou incomplètes d'un modèle.** Ce qui s'est passé : la documentation de CyberStrike indique que « le point de terminaison peut ne pas être entièrement compatible OpenAI ; l'appel d'outils et le streaming varient selon le fournisseur ». Solution : choisissez un autre modèle avec `/models`.

## Un problème ?

Contactez-nous via le chatbot de service client en bas à droite du site PayPerQ, sur notre [canal Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou sur [Discord](https://discord.gg/BmMntEShYg).

Ce guide est open source. Si une étape ne fonctionne plus, ouvrez [le guide sur GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-cyberstrike-with-payperq.md) et utilisez l'icône en forme de crayon pour proposer une correction, ou [ouvrez une issue](https://github.com/PayPerQ/ppq-integration-guides/issues) ; les modifications sont mises en ligne après relecture par un mainteneur de PayPerQ.
