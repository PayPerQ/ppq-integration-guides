## Buzz とは？

Buzz は Block が提供するワークスペースで、人と AI エージェントが同じチャンネル、ダイレクトメッセージ、プロジェクトを共有します。デスクトップアプリでは、コミュニティに参加してチャンネルでチャットしたり、Claude、Codex、Goose、Pi などのエージェントを自分のコンピューターで実行して、会話の中で直接回答を受け取ったりできます。

Buzz には Goose エージェントハーネスが含まれています。設定でモデルプロバイダーを選び、そのキーを入力します。このガイドでは、その手順で Buzz を PayPerQ に接続します。Buzz のコードは [github.com/block/buzz](https://github.com/block/buzz) と [github.com/block/buzz-app](https://github.com/block/buzz-app) でオープンソースとして公開されています。

## ステップ別セットアップ

### 1. 前提条件

- PayPerQ のアカウントと API キー。[ppq.ai/api-docs](https://ppq.ai/api-docs) からキーをコピーします。
- macOS、Linux、または Windows。Goose エージェントは 3 つすべてで動作します。
- 参加する Buzz コミュニティ：招待リンクまたはコミュニティのアドレス、および既存の秘密キー（`nsec1…`）。以下の手順では、そのキーを使って参加します。

### 2. Buzz をインストールする

次のコマンドを実行します。[Buzz のリリースページ](https://github.com/block/buzz-app/releases) から `.deb` パッケージをダウンロードし（ファイル名は `Buzz_<version>_amd64.deb`）、ダウンロード先のフォルダーからインストールします：

```bash
sudo apt install ./Buzz_<version>_amd64.deb
```

パッケージをインストールすると `Buzz` コマンドが使えるようになります。起動します：

```bash
Buzz
```

Buzz のウィンドウが黄色いウェルカム画面で開き、**I'm new to Buzz**、**I've used Buzz before**、**Join with an invite link** の 3 つのオプションが表示されます。

![Buzz の初回起動画面](/blog-images/using-buzz-with-payperq/01-first-launch.png)

> **macOS：** [buzz.xyz](https://buzz.xyz) またはリリースページから、お使いの Mac 用の `.dmg` をダウンロードして開きます。

> **Windows：** リリースページから `Buzz_<version>_x64_unsigned.exe` をダウンロードして実行します。Buzz の README によると、Windows 用インストーラーは署名されていません。

> **代替手段：** Linux リリースには AppImage（`Buzz_<version>_x86_64.AppImage`）も含まれています。

### 3. コミュニティに参加する

プロンプトに順番に答えていきます：

1. **Welcome screen。** **Join with an invite link** をクリックします。
2. **Join a community。** コミュニティの招待リンクまたはアドレスを **Community address or invite link** に貼り付けて、**Continue** をクリックします。
3. **Connect to your community。** 秘密キーで続行するには **Use an existing key** をクリックします。
   ![既存のキーでコミュニティに接続する](/blog-images/using-buzz-with-payperq/05-connect-community-options.png)
4. **Enter your private key。** `nsec1…` キーを **Private key (nsec)** に貼り付けて、**Continue with this key** をクリックします。
   ![秘密キー入力画面](/blog-images/using-buzz-with-payperq/06-private-key-field.png)
5. **Join Community。** カードにコミュニティ名とアドレスが表示されます。**Join** をクリックします。
6. **Set up your profile。** **Display name** を入力して **Continue** をクリックします。
7. **Main window。** 「Meet the new sidebar」ツアーが開いた場合は、**×** ボタンで閉じます。サイドバーには **Activity**、**Agents**、**Create an agent** が表示されます。

> **注：** Buzz の README によると、Buzz がホストするコミュニティではサインイン画面に移動し、その他のコミュニティでも **Use an existing key** でアカウントをスキップできます。**Sign in with Builderlab** は代わりにメールアカウントでサインインします。ウェルカム画面の **I'm new to Buzz** は、そのアカウントを作成するためのルートです。

### 4. Goose のプロバイダーとして PayPerQ を追加する

Buzz の Goose エージェントは、**Settings → Agent setup → Harness defaults → Goose** からモデルプロバイダーとキーを取得します。プロンプトに順番に答えていきます：

1. 右上隅のアバターをクリックし、**Settings**、左のリストの **Agent setup** の順にクリックします。
   ![Goose の行がある Agent setup ページ](/blog-images/using-buzz-with-payperq/12-agent-setup-harness-defaults.png)
2. **Goose** の行で **Set up Goose** をクリックします。
3. **Provider** リストを開き、検索ボックスに `openai` と入力して **OpenAI** を選択します。
4. **API key。** `<your PayPerQ API key>` を貼り付けます。フィールドにはキーではなくドットが表示されます。
   ![API キーフィールドがマスクされている](/blog-images/using-buzz-with-payperq/19-key-masked.png)
5. **Host。** `https://api.ppq.ai` と入力します。**Base URL** とその他の任意フィールドは空のままにします。
   ![OpenAI プロバイダーのフィールド](/blog-images/using-buzz-with-payperq/16-openai-provider-fields.png)
6. **Save defaults** をクリックします。ダイアログが閉じ、**Goose** の行に **Default model** が表示されます。
   ![Goose のデフォルト設定が保存された](/blog-images/using-buzz-with-payperq/20-goose-defaults-saved.png)

> **注：** **Host** フィールドはプロバイダーのアドレスで、デフォルトでは `https://api.openai.com` です。これを `https://api.ppq.ai` に置き換えると、エージェントのリクエストが PayPerQ に送られます。

### 5. エージェントを作成する

1. **Settings** を閉じ、サイドバーの **Agents** を開いて **Create your first agent** をクリックします。**Create agent** ダイアログが開きます。
   ![Create agent ダイアログ](/blog-images/using-buzz-with-payperq/26-create-agent-dialog.png)
2. **Name。** `PPQ Goose` と入力します。
3. **Harness。** ダイアログは最初 **Builderlab** が選択された状態です。**Harness** メニューを開き、**Local** の下の **Goose** を選択します。**Model** の行にデフォルトモデルが表示されます。
   ![ハーネスとして Goose を選択](/blog-images/using-buzz-with-payperq/29-goose-harness-selected.png)
4. **Create agent** をクリックします。エージェントのプロフィールが右側に開きます。

### 6. モデルを選ぶ

エージェントのプロフィールの **Identity** タブで：

1. **Model** メニューを開き、**Custom model** を選択します。
2. モデル ID `moonshotai/kimi-k3.1-pro` を入力して **Use model** をクリックします。
3. プロフィールの下部に表示される **Save** をクリックします。

> **注：** 執筆時点で、`moonshotai/kimi-k3.1-pro` のコストは 100 万入力トークンあたり $2.11、100 万出力トークンあたり $10.55 です。最新の価格は [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) をご覧ください。

> **注：** **Model** メニューの ID は [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) の PayPerQ カタログに由来します。カタログエントリの `id` フィールドが、入力するモデル ID です。Goose エージェントは Buzz の `send` ツールを呼び出してチャットに返信を投稿するので、カタログエントリの `supported_parameters` に `tools` が記載されているモデルを選んでください。

### 7. エージェントのプロバイダーとモデルを確認する

エージェントのプロフィールで **Identity** タブを確認します。**Harness: Goose**、**Provider: OpenAI**、**Model: moonshotai/kimi-k3.1-pro** と表示されている必要があります。

![Goose、OpenAI、モデルを表示するエージェントプロフィール](/blog-images/using-buzz-with-payperq/54-profile-gpt-5.4-mini-saved.png)

### 8. テストプロンプトを送信する

1. 左サイドバーの下部にある **+** をクリックし、**New chat** を選択します。メッセージボックスで **PPQ Goose** がタグ付けされます。
2. プロンプトを入力して Enter を押します：

```text
Reply with the word OK
```

3. 回答を待ちます。**PPQ Goose** がチャットで **OK** と返信します。

![PPQ Goose エージェントからのチャット回答](/blog-images/using-buzz-with-payperq/55-new-chat-answer-ok.png)

セットアップは完了です。Buzz の Goose エージェントが PayPerQ 上で動作しています。各リクエストのコストは [ppq.ai/account-activity](https://ppq.ai/account-activity) で確認できます。別のモデルを使うには、エージェントのプロフィールの **Model** を変更して **Save** をクリックし、**New chat** を開始します。

### トラブルシューティング

**I'm new to Buzz をクリックした後に `Couldn't sign in. Sign-in did not finish. Try again.` が表示される。** 発生したこと：新規アカウントのサインインが完了しませんでした。考えられる原因：サインインはブラウザーで実行され、それを完了したブラウザーがありませんでした。修正：戻ってブラウザーでサインインを完了するか、手順 3 のように **Join with an invite link** と **Use an existing key** を使用します。

**チャットに自分のメッセージは表示されるが、エージェントの返信が現れない。** 発生したこと：モデルが Buzz の `send` ツールを呼び出さずにプレーンテキストを返したため、チャットに何も投稿されませんでした。考えられる原因：選択したモデルがツールを確実に呼び出さない。修正：エージェントのプロフィールで **Model** を `moonshotai/kimi-k3.1-pro` に設定し、**Save** をクリックして **New chat** を開始します。すでに存在する会話は、開始時に使っていたモデルを使い続ける場合があります。

**会話に `Goose's provider rejected its API key or sign-in.` が表示される、または Buzz が Goose に API キーがないと表示する。** 発生したこと：Goose がプロバイダーで認証できませんでした。考えられる原因：**Settings → Agent setup → Goose** のキーが欠落しているか、誤字があります。修正：そのダイアログを再度開き、[ppq.ai/api-docs](https://ppq.ai/api-docs) の `<your PayPerQ API key>` を **API key** に貼り付けて **Save defaults** をクリックします。

## 問題がありますか？

PayPerQ サイト右下のカスタマーコミュニケーションチャットボット、[Telegram チャンネル](https://t.me/+ZjJDTazIrV0zNDFh)、または [Discord](https://discord.gg/BmMntEShYg) からお問い合わせください。

このガイドはオープンソースです。手順が動作しなくなった場合は、[GitHub のガイド](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-buzz-with-payperq.md) を開いて鉛筆アイコンから修正を提案するか、[issue を作成](https://github.com/PayPerQ/ppq-integration-guides/issues) してください。変更は PayPerQ のメンテナーがレビューした後に公開されます。
