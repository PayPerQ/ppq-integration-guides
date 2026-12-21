## Codewhale とは?

[Codewhale](https://codewhale.net) は、デスクトップとターミナルで動作する、Rust 製のオープンソースのコーディングエージェントです。公式サイトでは、あらゆるモデルで動作すると説明されています。組み込みのプロバイダー、OpenAI 互換のエンドポイント、お使いのマシン上のモデルのいずれかを選べ、ターン間でモデルを切り替えることもできます。リポジトリ内で動作し、Codewhale のアカウントは不要です。

PayPerQ は OpenAI 互換の API を提供しているため、Codewhale はそれをモデルプロバイダーとして使えます。このガイドでは、ターミナルアプリと、`https://api.ppq.ai/v1` を指定した組み込みの `openai` プロバイダーを使用します。

## セットアップ手順

### 1. 前提条件

- PayPerQ のアカウントと API キー。[ppq.ai/api-docs](https://ppq.ai/api-docs) を開き、「Your API Key」ボックスからキーをコピーしてください。
- Codewhale の [インストールページ](https://codewhale.net/en/install) によると、macOS 13 以降、Linux x64、または Windows(ターミナルアプリ)が必要です。

### 2. Codewhale をインストールする

ターミナルで次のコマンドを実行します。

```bash
curl -fsSL https://codewhale.net/install.sh | sh
```

インストーラーは `codewhale` コマンドを `~/.local/bin` に配置します。その後コマンドが見つからない場合は、トラブルシューティングを参照してください。

> **シェルプロファイル:** macOS ではデフォルトのシェルは zsh で、プロファイルは `~/.zshrc` です。ほとんどの Linux ディストリビューションでは bash で `~/.bashrc` です。Windows では、PowerShell が `$PROFILE` で指定されたファイルを読み込みます。編集後は新しいターミナルを開いてください。

> **Windows:** Codewhale のインストールページでは、PowerShell 用に次のコマンドが案内されています: `winget install --id HunterBown.CodeWhale --exact --source winget`。ウィンドウを閉じ、PowerShell を開き直してから、次のコマンドに進んでください。

新しいターミナルを開き、次のコマンドを実行してインストールを確認します。

```bash
codewhale --version
```

`codewhale 0.10.5` に続けて、括弧内に短いコミット ID が表示されます(バージョン番号はこれより新しい場合があります)。

### 3. Codewhale を PayPerQ に向ける

次のコマンドを順番に実行します。それぞれが Codewhale の設定ファイルに設定を書き込み、`set <key>` と表示します。

組み込みの OpenAI 互換プロバイダーを使うコマンドを実行します。

```bash
codewhale config set provider openai
```

PayPerQ のエンドポイントを設定するコマンドを実行します。

```bash
codewhale config set providers.openai.base_url https://api.ppq.ai/v1
```

モデルを設定するコマンドを実行します。

```bash
codewhale config set default_text_model moonshotai/kimi-k3.1-pro
```

> **注意:** `moonshotai/kimi-k3.1-pro` の料金は、執筆時点で入力 100 万トークンあたり $2.11、出力 100 万トークンあたり $10.55 です。最新の料金は [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) で確認してください。

> **注意:** これはあくまで 1 つのモデルの例です。[https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) のカタログには、`id` フィールドに使用できるすべてのモデル ID が掲載されており、Codewhale はその ID をモデル名として受け取ります。Codewhale のエージェントはツールを呼び出すため、`supported_parameters` に `tools` が含まれるモデルを選んでください。

キーを Codewhale の設定ファイルに保存するコマンドを実行します。プレースホルダーはご自身のキーに置き換えてください。

```bash
codewhale config set providers.openai.api_key "<your PayPerQ API key>"
```

キーは表示されず、`set providers.openai.api_key` と出力されます。

> **注意:** Codewhale は次の順序でキーを探し、最初に見つかったものが使われます。コマンドラインの `--api-key`、`~/.codewhale/config.toml` 内の `api_key`、`codewhale auth set` によって書き込まれたシークレットストア、最後にプロバイダーの環境変数(`OPENAI_API_KEY`)です。ドキュメントによると、新しい環境変数をエクスポートしても、以前に保存したキーは置き換わりません。

### 4. 有効なプロバイダーとモデルを確認する

Codewhale がキーにどのソースを使っているかを確認するコマンドを実行します。

```bash
codewhale auth status --provider openai
```

`route: https://api.ppq.ai/v1`、`model: moonshotai/kimi-k3.1-pro`、`active source: config` に続けて、キーの末尾 4 文字が表示されている必要があります。

### 5. Codewhale を起動してテストプロンプトを送る

プロジェクトフォルダーに移動し(git リポジトリは不要です)、Codewhale を起動するコマンドを実行します。

```bash
codewhale
```

Codewhale が起動したら、次の手順を順番に実行します。

1. **Trust this workspace?** フォルダー内の指示やファイルを使って作業してよいかを Codewhale が尋ねてきたら、**1**(信頼して続行)を押します。
   ![ワークスペースを信頼するか尋ねる Codewhale](/blog-images/using-codewhale-with-payperq/19-trust-workspace.png)
2. 入力ボックスが開き、その下のフッターに `OpenAI-compatible · moonshotai/kimi-k3.1-pro` と表示されます。入力ボックスに次のコマンドを入力して Enter を押します。

   ```text
   /status
   ```

   `Route:` の行が `openai · moonshotai/kimi-k3.1-pro` になっている必要があります。

   ![ルートを表示する Codewhale の /status](/blog-images/using-codewhale-with-payperq/21-status.png)
3. 入力ボックスに次のプロンプトを入力して Enter を押します。`calc.py` は、フォルダー内にある小さなファイルに置き換えてください。

   ```text
   Read calc.py and tell me in one sentence what it does. Do not edit anything.
   ```

   Codewhale がファイルを読み取り、その内容を 1 文で説明する回答をチャットに表示します。

   ![PayPerQ 経由で回答する Codewhale](/blog-images/using-codewhale-with-payperq/22-test-prompt-answer.png)

これでセットアップは完了です。各リクエストの使用量とコストは [ppq.ai/account-activity](https://ppq.ai/account-activity) で確認できます。別のモデルを選ぶには、カタログの ID を指定して `codewhale config set default_text_model <model ID>` を実行するか、Codewhale 内で `/model` と入力してください(Codewhale のドキュメントでは、セッション中にモデルを選ぶ方法として `/model` が挙げられています)。

### トラブルシューティング

**インストール後に `codewhale: command not found` と表示される。** 状況: インストールを実行したシェルが PATH の行を読み込んでいません。考えられる原因: インストーラーが `~/.local/bin` をシェルの起動ファイルに追加しましたが、すでに開いているシェルはそれを再読み込みしません。対処: 新しいターミナルを開くか、インストールページの案内どおり、同じシェルで `export PATH="$HOME/.local/bin:$PATH"; hash -r` を実行してください。

**フッターに `model not connected` と表示され、メッセージがキューに入る。** 状況: 有効なルートに対するキーが Codewhale にありません。考えられる原因: キーが `codewhale auth set` で保存されましたが、`openai` プロバイダー上のカスタムエンドポイントはこれを使いません。対処: `codewhale config set providers.openai.api_key "<your PayPerQ API key>"` でキーを設定ファイルに保存し、Codewhale を再起動してください。

**プロンプトの送信後に `401 Invalid API key` と表示される。** 状況: PayPerQ がキーを拒否しました。考えられる原因: キーの入力ミス、または優先順位の高いソースに別のキーが保存されていることです(手順 3 の注意を参照)。対処: `codewhale auth status --provider openai` を実行してどのソースが有効かを確認し、正しいキーを保存し直すか、保存済みのキーを `codewhale auth clear --provider openai` で削除してください。

## お困りですか?

PayPerQ サイト右下のカスタマーコミュニケーション用チャットボット、[Telegram チャンネル](https://t.me/+ZjJDTazIrV0zNDFh)、または [Discord](https://discord.gg/BmMntEShYg) からお問い合わせください。

このガイドはオープンソースです。手順が動作しなくなった場合は、[GitHub 上のガイド](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-codewhale-with-payperq.md) を開いて鉛筆アイコンから修正を提案するか、[Issue を作成](https://github.com/PayPerQ/ppq-integration-guides/issues) してください。変更は PayPerQ のメンテナーによるレビュー後に公開されます。
