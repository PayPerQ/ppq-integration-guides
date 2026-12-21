## Qu'est-ce que Buzz ?

Buzz est un espace de travail de Block où les personnes et les agents d'IA partagent les mêmes canaux, messages directs et projets. Son application de bureau permet de rejoindre une communauté, de discuter dans des canaux et d'exécuter sur votre propre ordinateur des agents tels que Claude, Codex, Goose ou Pi, qui vous répondent directement dans la conversation.

Buzz intègre le harness d'agent Goose. Dans ses paramètres, vous choisissez un fournisseur de modèle et saisissez sa clé : c'est ainsi que ce guide relie Buzz à PayPerQ. Le code de Buzz est open source sur [github.com/block/buzz](https://github.com/block/buzz) et [github.com/block/buzz-app](https://github.com/block/buzz-app).

## Configuration étape par étape

### 1. Prérequis

- Un compte PayPerQ et une clé API. Copiez la clé depuis [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux ou Windows. L'agent Goose fonctionne sur les trois.
- Une communauté Buzz à rejoindre : un lien d'invitation ou l'adresse de la communauté, et une clé privée existante (`nsec1…`). Les étapes ci-dessous utilisent cette clé pour rejoindre la communauté.

### 2. Installer Buzz

Exécutez une commande : téléchargez le paquet `.deb` depuis la [page des versions de Buzz](https://github.com/block/buzz-app/releases) (le fichier s'appelle `Buzz_<version>_amd64.deb`), puis installez-le depuis le dossier dans lequel vous l'avez téléchargé :

```bash
sudo apt install ./Buzz_<version>_amd64.deb
```

Le paquet installe une commande `Buzz`. Lancez-la :

```bash
Buzz
```

La fenêtre Buzz s'ouvre sur un écran de bienvenue jaune avec trois options : **I'm new to Buzz**, **I've used Buzz before** et **Join with an invite link**.

![Écran de premier lancement de Buzz](/blog-images/using-buzz-with-payperq/01-first-launch.png)

> **macOS :** téléchargez le `.dmg` correspondant à votre Mac depuis [buzz.xyz](https://buzz.xyz) ou la page des versions, puis ouvrez-le.

> **Windows :** téléchargez `Buzz_<version>_x64_unsigned.exe` depuis la page des versions et exécutez-le. Le README de Buzz indique que l'installateur Windows n'est pas signé.

> **Autre solution :** les versions Linux incluent également un AppImage (`Buzz_<version>_x86_64.AppImage`).

### 3. Rejoindre une communauté

Suivez les étapes dans l'ordre :

1. **Écran de bienvenue.** Cliquez sur **Join with an invite link**.
2. **Rejoindre une communauté.** Collez le lien d'invitation ou l'adresse de votre communauté dans **Community address or invite link** et cliquez sur **Continue**.
3. **Se connecter à votre communauté.** Cliquez sur **Use an existing key** pour continuer avec une clé privée.
   ![Se connecter à votre communauté avec une clé existante](/blog-images/using-buzz-with-payperq/05-connect-community-options.png)
4. **Saisir votre clé privée.** Collez votre clé `nsec1…` dans **Private key (nsec)** et cliquez sur **Continue with this key**.
   ![Écran de saisie de la clé privée](/blog-images/using-buzz-with-payperq/06-private-key-field.png)
5. **Rejoindre la communauté.** La carte affiche le nom et l'adresse de la communauté. Cliquez sur **Join**.
6. **Configurer votre profil.** Saisissez un **Display name** et cliquez sur **Continue**.
7. **Fenêtre principale.** Si une visite « Meet the new sidebar » s'ouvre, fermez-la avec le bouton **×**. La barre latérale liste désormais **Activity**, **Agents** et **Create an agent**.

> **Remarque :** Le README de Buzz indique qu'une communauté hébergée par Buzz vous mène à la page de connexion, et que toute autre communauté permet également de passer outre le compte avec **Use an existing key**. **Sign in with Builderlab** connecte pour sa part avec un compte e-mail. Sur l'écran de bienvenue, **I'm new to Buzz** est le parcours à suivre pour créer ce compte.

### 4. Ajouter PayPerQ comme fournisseur Goose

L'agent Goose de Buzz tire son fournisseur de modèle et sa clé de **Settings → Agent setup → Harness defaults → Goose**. Suivez les étapes dans l'ordre :

1. Cliquez sur votre avatar dans le coin supérieur droit, puis sur **Settings**, puis sur **Agent setup** dans la liste de gauche.
   ![Page Agent setup avec la ligne Goose](/blog-images/using-buzz-with-payperq/12-agent-setup-harness-defaults.png)
2. Dans la ligne **Goose**, cliquez sur **Set up Goose**.
3. Ouvrez la liste **Provider**, tapez `openai` dans son champ de recherche et choisissez **OpenAI**.
4. **API key.** Collez `<your PayPerQ API key>`. Le champ affiche des points, et non la clé.
   ![Champ API key masqué](/blog-images/using-buzz-with-payperq/19-key-masked.png)
5. **Host.** Tapez `https://api.ppq.ai`. Laissez **Base URL** et les autres champs facultatifs vides.
   ![Champs du fournisseur OpenAI](/blog-images/using-buzz-with-payperq/16-openai-provider-fields.png)
6. Cliquez sur **Save defaults**. La boîte de dialogue se ferme et la ligne **Goose** affiche désormais un **Default model**.
   ![Paramètres par défaut de Goose enregistrés](/blog-images/using-buzz-with-payperq/20-goose-defaults-saved.png)

> **Remarque :** Le champ **Host** correspond à l'adresse du fournisseur, `https://api.openai.com` par défaut. Le remplacer par `https://api.ppq.ai` envoie les requêtes de l'agent vers PayPerQ.

### 5. Créer un agent

1. Fermez **Settings**, ouvrez **Agents** dans la barre latérale et cliquez sur **Create your first agent**. La boîte de dialogue **Create agent** s'ouvre.
   ![Boîte de dialogue Create agent](/blog-images/using-buzz-with-payperq/26-create-agent-dialog.png)
2. **Name.** Tapez `PPQ Goose`.
3. **Harness.** La boîte de dialogue s'ouvre avec **Builderlab** sélectionné. Ouvrez le menu **Harness** et choisissez **Goose** sous **Local**. La ligne **Model** affiche un modèle par défaut.
   ![Goose sélectionné comme harness](/blog-images/using-buzz-with-payperq/29-goose-harness-selected.png)
4. Cliquez sur **Create agent**. Le profil de l'agent s'ouvre à droite.

### 6. Choisir un modèle

Dans le profil de l'agent, sous l'onglet **Identity** :

1. Ouvrez le menu **Model** et choisissez **Custom model**.
2. Tapez l'ID de modèle `moonshotai/kimi-k3.1-pro` et cliquez sur **Use model**.
3. Cliquez sur **Save**, qui apparaît en bas du profil.

> **Remarque :** Au moment de la rédaction, `moonshotai/kimi-k3.1-pro` coûte $2.11 par million de tokens en entrée et $10.55 par million de tokens en sortie. Consultez [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) pour les prix actuels.

> **Remarque :** Les ID du menu **Model** proviennent du catalogue de PayPerQ à l'adresse [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) ; le champ `id` d'une entrée du catalogue est l'ID de modèle que vous tapez. Un agent Goose publie sa réponse dans le chat en appelant l'outil `send` de Buzz ; choisissez donc un modèle dont l'entrée de catalogue liste `tools` dans `supported_parameters`.

### 7. Vérifier le fournisseur et le modèle de l'agent

Dans le profil de l'agent, consultez l'onglet **Identity**. Il doit afficher **Harness: Goose**, **Provider: OpenAI** et **Model: moonshotai/kimi-k3.1-pro**.

![Profil de l'agent affichant Goose, OpenAI et le modèle](/blog-images/using-buzz-with-payperq/54-profile-gpt-5.4-mini-saved.png)

### 8. Envoyer une invite de test

1. Cliquez sur **+** en bas de la barre latérale gauche et choisissez **New chat**. **PPQ Goose** est mentionné dans la zone de message.
2. Saisissez l'invite, puis appuyez sur Entrée :

```text
Reply with the word OK
```

3. Attendez la réponse. **PPQ Goose** répond **OK** dans le chat.

![Réponse dans le chat de l'agent PPQ Goose](/blog-images/using-buzz-with-payperq/55-new-chat-answer-ok.png)

La configuration est terminée : l'agent Goose de Buzz fonctionne désormais sur PayPerQ. Consultez le coût de chaque requête sur [ppq.ai/account-activity](https://ppq.ai/account-activity). Pour utiliser un autre modèle, modifiez **Model** sur le profil de l'agent, cliquez sur **Save** et démarrez un **New chat**.

### Dépannage

**`Couldn't sign in. Sign-in did not finish. Try again.` après avoir cliqué sur **I'm new to Buzz**.** Ce qui s'est passé : la connexion pour un nouveau compte ne s'est pas terminée. Cause probable : la connexion s'effectue dans un navigateur et aucun navigateur ne l'a menée à terme. Correction : revenez en arrière, terminez la connexion dans un navigateur, ou utilisez **Join with an invite link** et **Use an existing key** comme à l'étape 3.

**Le chat affiche votre message mais aucune réponse de l'agent n'apparaît.** Ce qui s'est passé : le modèle a renvoyé du texte brut sans appeler l'outil `send` de Buzz, si bien que rien n'a été publié dans le chat. Cause probable : le modèle sélectionné n'appelle pas les outils de manière fiable. Correction : définissez **Model** sur `moonshotai/kimi-k3.1-pro` dans le profil de l'agent, cliquez sur **Save** et démarrez un **New chat**. Une conversation déjà existante peut continuer d'utiliser le modèle avec lequel elle a commencé.

**`Goose's provider rejected its API key or sign-in.` apparaît dans la conversation, ou Buzz indique que Goose n'a pas de clé API.** Ce qui s'est passé : Goose n'a pas pu s'authentifier auprès du fournisseur. Cause probable : la clé dans **Settings → Agent setup → Goose** est absente ou comporte une faute de frappe. Correction : rouvrez cette boîte de dialogue, collez `<your PayPerQ API key>` depuis [ppq.ai/api-docs](https://ppq.ai/api-docs) dans **API key** et cliquez sur **Save defaults**.

## Des problèmes ?

Contactez-nous via le chatbot du service client, en bas à droite du site PayPerQ, sur notre [canal Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou sur [Discord](https://discord.gg/BmMntEShYg).

Ce guide est open source. Si une étape ne fonctionne plus, ouvrez [le guide sur GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-buzz-with-payperq.md) et utilisez l'icône en forme de crayon pour proposer une correction, ou [ouvrez une issue](https://github.com/PayPerQ/ppq-integration-guides/issues) ; les modifications sont mises en ligne après examen par un mainteneur PayPerQ.
