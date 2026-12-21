## CyberStrike とは?

CyberStrike は、[cyberstrike.io](https://cyberstrike.io) が提供するオープンソースの AI 拡張型オフェンシブセキュリティハーネスです。ターミナルインターフェース (TUI) 上で対象を説明すると、エージェントが偵察、脆弱性テスト、レポート作成といった評価作業を実行します。ソースコードは [github.com/CyberStrikeus/CyberStrike](https://github.com/CyberStrikeus/CyberStrike) に、ドキュメントは [docs.cyberstrike.io](https://docs.cyberstrike.io) にあります。

CyberStrike は多くのモデルプロバイダーに対応しており、そのドキュメントには、設定ファイルの `provider` で OpenAI 互換のエンドポイントを定義する方法が説明されています。本ガイドでは、この方法で PayPerQ に接続します。

## ステップごとのセットアップ

### 1. 前提条件

- PayPerQ アカウントと API キー。[ppq.ai/api-docs](https://ppq.ai/api-docs) を開き、「Your API Key」ボックスからキーをコピーします。
- Node.js 18.0 以降。CyberStrike のドキュメントでは最低要件として記載されています (20.0 以降を推奨)。
- macOS 12 以降、Ubuntu 20.04 以降、または Windows 10 以降。CyberStrike のドキュメントに記載されている OS です。

### 2. CyberStrike をインストールする

ターミナルで次のコマンドを実行します。

```bash
npm install -g @cyberstrike-io/cyberstrike@latest
```

続いて、インストールを確認します。

```bash
cyberstrike --version
```

`2.0.0` のようなバージョン番号が表示されます。

> **注意:** インストールが `EACCES` と `mkdir /usr/local/lib/node_modules` で止まった場合は、このガイドの最後にあるトラブルシューティングを参照してください。

### 3. PayPerQ をプロバイダーとして追加する

CyberStrike には設定ファイルを作成する init コマンドがないため、ファイルは自分で作成します。まず次のコマンドを実行してフォルダーを作成します。

```bash
mkdir -p ~/.config/cyberstrike
```

次に、`~/.config/cyberstrike/cyberstrike.json` というファイルを作成し、次の内容を記述します。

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

> **Windows:** `~` はユーザーフォルダーを指すため、このファイルは `%USERPROFILE%\.config\cyberstrike\cyberstrike.json` になります。

`api` フィールドはベース URL で、CyberStrike に `payperq` をプロバイダーとして読み込ませます。`payperq` はプロバイダー ID で、手順 4 でもう一度入力します。`models` の下にあるキーはカタログのモデル ID で、`"model"` は `provider-id/model-id` の形式でそのモデルをデフォルトとして選択します。

> **注意:** `moonshotai/kimi-k3.1-pro` の料金は、執筆時点で入力 100 万トークンあたり $2.11、出力 100 万トークンあたり $10.55 です。料金は変動します。最新の料金は [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) で確認してください。

> **注意:** モデルの一覧は例です。完全なカタログは [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) にあり、その形式は CyberStrike のものとは異なります。カタログの `id` が、`models` の下に記述するキー (および `provider-id/model-id` の値) になります。

### 4. PayPerQ の API キーを保存する

ターミナルで次のコマンドを実行します。

```bash
cyberstrike auth login
```

CyberStrike からいくつか質問されます。

1. **Select provider.** `Other` と入力して Enter を押します。
2. **Enter provider id.** `payperq` と入力して Enter を押します。手順 3 の設定ファイルの `provider` にあるプロバイダー ID (ここでは `payperq`) と一致している必要があります。
   ![プロバイダー ID の入力プロンプト](/blog-images/using-cyberstrike-with-payperq/07-auth-login-key-prompt.png)
3. **警告。** プロバイダーは `cyberstrike.json` にも設定する必要がある、という通知が CyberStrike に表示されます。これは手順 3 で済んでいるので、そのまま続けます。
4. **Enter your API key.** `<your PayPerQ API key>` を貼り付けて Enter を押します。入力欄にはキーが四角でマスク表示されます。
   ![マスク表示された API キー入力欄](/blog-images/using-cyberstrike-with-payperq/08-auth-login-key-entered.png)
5. **完了。** コマンドが `Done` を表示し、シェルに戻ります。
   ![auth login の完了画面](/blog-images/using-cyberstrike-with-payperq/09-auth-login-done.png)

キーは設定ファイルではなく、`~/.local/share/cyberstrike/auth.json` に保存されます。

> **Windows:** `~` はユーザーフォルダーを指すため、このファイルは `%USERPROFILE%\.local\share\cyberstrike\auth.json` になります。

> **注意:** CyberStrike のドキュメントでは、認証情報を追加する方法として、「優先順位順に: 1. 環境変数 2. TUI ログイン ... 3. 設定ファイル」の 3 つが挙げられています。このプロバイダー用のキーを環境変数や設定ファイルにも設定している場合、リクエストが拒否されたときは、まずそちらを確認してください。

### 5. CyberStrike を起動してモデルを確認する

次のコマンドを実行して TUI を起動します。

```bash
cyberstrike
```

入力ボックスが開き、その下の行に `Cyberstrike  Kimi K3.1 Pro PayPerQ` と表示されます。CyberStrike が設定ファイルからデフォルトモデルを読み込んだことを示しています。

`/models` と入力して Enter を押します。「Select model」ダイアログが開き、`PayPerQ` グループの下に `Kimi K3.1 Pro` が表示されます。Esc を押して閉じます。

![PayPerQ グループが表示された Select model ダイアログ](/blog-images/using-cyberstrike-with-payperq/12-models.png)

### 6. テストプロンプトを送信する

入力ボックスに次のプロンプトを入力して Enter を押します。

```text
Reply with the word OK
```

モデルが `OK` と答え、回答の下の行に `Cyberstrike · moonshotai/kimi-k3.1-pro` が表示されます。

![PayPerQ 経由で OK と答える CyberStrike](/blog-images/using-cyberstrike-with-payperq/13-test-prompt.png)

これでセットアップは完了です。各リクエストの料金は [ppq.ai/account-activity](https://ppq.ai/account-activity) で確認できます。別のモデルを使うには、カタログのモデル ID を使って `cyberstrike.json` の `models` に追加し、`/models` で選択します。

### トラブルシューティング

**インストール中に `npm ERR! code: 'EACCES'` と `mkdir /usr/local/lib/node_modules` が表示される。** 何が起きたか: npm が、ユーザーに書き込み権限のないシステムフォルダーに書き込もうとしました。考えられる原因: Node.js が、たとえば Linux のパッケージマネージャーなどでシステム全体にインストールされています。対処: インストールコマンドを `sudo` 付きで実行するか、Node.js をユーザーフォルダーにインストールしてからもう一度実行してください。

**`/connect` で PayPerQ を検索すると "No results found" と表示される。** 何が起きたか: `/connect` ダイアログが CyberStrike のプロバイダー一覧を検索しましたが、PayPerQ の項目は見つかりませんでした。対処: PayPerQ はカスタムプロバイダーなので、`cyberstrike.json` に追加し (手順 3)、`cyberstrike auth login` でキーを保存してください (手順 4)。

**プロンプトを送信した後に `401 Unauthorized` が表示される。** 何が起きたか: プロバイダーがキーを拒否しました。考えられる原因: キーの貼り付け時に文字が欠けた、または環境変数や設定ファイルから別のキーが読み込まれています (手順 4 の注意を参照)。対処: [ppq.ai/api-docs](https://ppq.ai/api-docs) のキーで `cyberstrike auth login` をもう一度実行してください。CyberStrike のドキュメントには、「API キーの環境変数を確認し、それが `{env:VAR}` で参照されていることを確認する」とも書かれています。

**`Model not found`。** 何が起きたか: モデル ID が受け付けられませんでした。考えられる原因: CyberStrike のドキュメントによると、「モデル ID はプロバイダーの形式と一致し、`models` に記載されている必要がある」とのことです。対処: [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) から ID を正確にコピーし、`cyberstrike.json` の `models` に記載してください。

**モデルの回答が不自然、または途中で途切れる。** 何が起きたか: CyberStrike のドキュメントには、「エンドポイントが OpenAI と完全に互換ではない場合があり、ツール呼び出しやストリーミングの挙動はプロバイダーによって異なる」と書かれています。対処: `/models` で別のモデルを選んでください。

## 問題がある場合

PayPerQ サイト右下のカスタマーサポートチャットボット、[Telegram チャンネル](https://t.me/+ZjJDTazIrV0zNDFh)、または [Discord](https://discord.gg/BmMntEShYg) からお問い合わせください。

このガイドはオープンソースです。動作しなくなった手順がある場合は、[GitHub 上のガイド](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-cyberstrike-with-payperq.md)を開き、鉛筆アイコンから修正を提案するか、[issue を作成](https://github.com/PayPerQ/ppq-integration-guides/issues)してください。変更は PayPerQ のメンテナーによるレビュー後に公開されます。
