## Qu'est-ce que Warp ?

Warp est un terminal doté d'agents intégrés, développé par Warp (https://www.warp.dev). Vous exécutez des commandes comme dans n'importe quel terminal et vous dialoguez en langage naturel avec un agent depuis la même fenêtre.

La documentation de Warp décrit un endpoint d'inférence personnalisé : un paramètre qui connecte les exécutions locales des agents Warp à n'importe quel endpoint compatible OpenAI. Les requêtes transitent par les serveurs de Warp ; l'endpoint doit donc être accessible via une URL publique, ce qui est le cas de `https://api.ppq.ai`.

## Configuration pas à pas

### 1. Prérequis

- Un compte PayPerQ et une clé API disponible sur [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Un compte Warp. La documentation de Warp indique que macOS (Intel et Apple silicon), Windows (x86_64 et ARM64) et Linux (x86_64 et ARM64) sont pris en charge.

### 2. Installer Warp

Exécutez une commande pour installer le paquet `.deb` sur Debian ou Ubuntu. Téléchargez le paquet x64 depuis [app.warp.dev/download?package=deb](https://app.warp.dev/download?package=deb), puis exécutez, depuis le dossier contenant le fichier :

```
sudo apt install ./<file>.deb
```

Résultat attendu : `warp-terminal` est installé et Warp apparaît dans votre menu d'applications.

> **macOS :** d'après la documentation de Warp, téléchargez Warp depuis [warp.dev/download](https://www.warp.dev/download) et faites-le glisser dans Applications, ou exécutez `brew install --cask warp`.

> **Windows :** d'après la documentation de Warp, téléchargez le programme d'installation depuis [warp.dev/download](https://www.warp.dev/download), ou exécutez `winget install Warp.Warp` dans PowerShell.

> **Linux :** pour Fedora, Arch et les autres distributions, consultez les options sur [la page d'installation de Warp](https://docs.warp.dev/getting-started/quickstart/installation-and-setup/).

### 3. Démarrer Warp et se connecter

Lancez Warp depuis votre menu d'applications. Répondez aux écrans du premier lancement dans l'ordre :

1. **Welcome to Warp :** cliquez sur **Get started**.
2. **Customize your Warp :** cet écran présente le style des onglets, le panneau d'outils et la revue de code. Cliquez sur **Next** sur chacun des deux premiers écrans.
3. **Create an account :** cliquez sur **Continue** et connectez-vous avec votre compte Warp.
   ![L'écran Create an account de Warp avec Skip et Continue](/blog-images/using-warp-with-payperq/03-create-account.png)

> **Remarque :** si vous choisissez **Skip**, Warp affiche « Continue without signing in? Without an account, you won't have access to Warp's AI features. » Connectez-vous pour utiliser les agents.

![La boîte de dialogue affichée lorsque vous ignorez la connexion](/blog-images/using-warp-with-payperq/04-continue-without-signing-in.png)

Résultat attendu : la fenêtre Warp s'ouvre avec une session. L'étape suivante, l'ajout de PayPerQ comme endpoint d'inférence personnalisé, est décrite dans la [documentation de Warp sur l'endpoint d'inférence personnalisé](https://docs.warp.dev/agents/inference/custom-inference-endpoint/). Dès que vous utilisez des modèles PayPerQ, l'utilisation et les coûts sont consultables sur [ppq.ai/account-activity](https://ppq.ai/account-activity).

## Dépannage

### Warp ne démarre pas et signale que `libasound.so.2` est manquant

Cause : la bibliothèque audio ALSA n'est pas installée, ce qui peut arriver sur les installations minimales d'Ubuntu ou de Debian. Solution : exécutez `sudo apt install libasound2t64` (sur les versions plus anciennes, le paquet s'appelle `libasound2`), puis relancez Warp.

### Warp affiche « Without an account, you won't have access to Warp's AI features »

Cause : vous avez ignoré la connexion. Solution : connectez-vous avec votre compte Warp ; les agents et les autres fonctionnalités d'IA en ont besoin.

## Un problème ?

Contactez-nous via le chatbot de service client en bas à droite du site PayPerQ, sur notre [canal Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou sur [Discord](https://discord.gg/BmMntEShYg).

Ce guide est open source. Si une étape ne fonctionne plus, ouvrez [le guide sur GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-warp-with-payperq.md) et utilisez l'icône en forme de crayon pour proposer une correction, ou [ouvrez une issue](https://github.com/PayPerQ/ppq-integration-guides/issues) ; les modifications sont mises en ligne après relecture par un mainteneur de PayPerQ.
