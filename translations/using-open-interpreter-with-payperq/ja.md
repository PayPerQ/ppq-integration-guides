## Open Interpreter とは?

Open Interpreter は、オープンソースのターミナル型コーディングエージェントです。リポジトリの調査、ファイルの編集、コマンドの実行、差分のレビュー、後からの作業再開ができます。

多くのモデルプロバイダーに対応しています。プロバイダーとモデルは設定ファイルか `/model` コマンドで選びます。ワークスペースの範囲を超えるアクセスが必要な操作の前には、確認を求められます。このガイドでは、PayPerQ を OpenAI 互換のカスタムプロバイダーとして追加します。これにより、プランではなくリクエストごとの支払いで利用できます。

## セットアップ手順

### 1. 前提条件

- PayPerQ アカウントと API キー。キーは [ppq.ai/api-docs](https://ppq.ai/api-docs) からコピーしてください。
- macOS、Linux、または Windows。ドキュメントでは、macOS、最近の 64 ビット Linux ディストリビューション、PowerShell を使う Windows が対象とされています（WSL にも対応しています）。

### 2. Open Interpreter をインストールする

ターミナルでインストーラーを実行します。

```bash
curl -fsSL https://www.openinterpreter.com/install | sh
```

インストーラーは、お使いのプラットフォーム向けのリリースをダウンロードし、シェルプロファイルを通じて `~/.local/bin` を PATH に追加します。

> **シェルプロファイル:** macOS の標準シェルは zsh で、プロファイルは `~/.zshrc` です。ほとんどの Linux ディストリビューションでは bash で、`~/.bashrc` です。Windows の PowerShell は `$PROFILE` が指すファイルを読み込みます。編集後は新しいターミナルを開いてください。

> **Windows:** 公式ドキュメントでは、PowerShell から `irm https://www.openinterpreter.com/install.ps1 | iex` でインストールします。

新しいターミナルを開き、コマンドを実行してインストールを確認します。

```bash
interpreter --version
```

`interpreter 0.0.71`（またはそれより新しいバージョン）と表示されるはずです。

![interpreter --version で表示されたバージョン](/blog-images/using-open-interpreter-with-payperq/01-install-version.png)

### 3. PayPerQ をプロバイダーとして追加する

Open Interpreter は `~/.openinterpreter/config.toml` から設定を読み込みます。このファイルを編集し（存在しない場合は作成してください）、ファイルにすでにある `[section]` ヘッダーよりも前、つまり一番上に、次の行を追加します。

```toml
model_provider = "ppq"
model = "moonshotai/kimi-k3.1-pro"

[model_providers.ppq]
name = "PayPerQ"
base_url = "https://api.ppq.ai"
env_key = "PPQ_API_KEY"
wire_api = "chat"
```

> **Windows:** `~` はユーザーフォルダーなので、このファイルは `%USERPROFILE%\.openinterpreter\config.toml` になります。

> **注:** `moonshotai/kimi-k3.1-pro` は一例です。`model` の値は、[api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) の完全なカタログにあるエントリーの `id` フィールドです。カタログの形式は Open Interpreter のものとは異なります。コピーするのは `id` だけで、それを `model` に入れます。執筆時点で、このモデルの料金は入力 100 万トークンあたり $0.03165、出力 100 万トークンあたり $0.13715 です。最新の料金はカタログで確認してください。

`env_key` は、Open Interpreter がキーを読み取る環境変数の名前です。`wire_api = "chat"` は、OpenAI 互換の chat-completions プロバイダー向けにドキュメントで示されている設定です。

### 4. PayPerQ の API キーを設定する

`env_key` で指定された `PPQ_API_KEY` 変数にキーを保存するコマンドを実行します。次の手順で Open Interpreter を起動するのと同じターミナルウィンドウで実行してください。

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

これでこのターミナルウィンドウに変数が設定されました。次の手順で Open Interpreter を起動すると、`env_key` を通じてこの変数が読み取られます。

> **Windows:** PowerShell では、`$env:PPQ_API_KEY = "<your PayPerQ API key>"` は現在のウィンドウに対してのみ変数を設定します。新しいウィンドウでも保持するには `setx PPQ_API_KEY "<your PayPerQ API key>"` を実行し、新しいターミナルを開いてください。

### 5. プロジェクトフォルダーで Open Interpreter を起動する

安全に読み取れるファイルがあるフォルダーへ移動するコマンドを実行し、エージェントを起動します。

```bash
cd /path/to/your/project
```

```bash
interpreter
```

表示されるプロンプトに順に答えます。

1. **Trust this folder?** **1. Trust and continue** を選び、Enter を押します。

メイン画面が表示されるはずです。ヘッダーには `model:     ppq moonshotai/kimi-k3.1-pro` と表示されます。

![ppq プロバイダーとモデルを表示している Open Interpreter のメイン画面](/blog-images/using-open-interpreter-with-payperq/06-main-screen.png)

> **注:** プロンプトの下に `2 warnings · f2 to view` のようなフッター行が表示されることがあります。F2 を押すと警告を確認できます。

### 6. プロバイダーとモデルを確認する

プロンプトに次のように入力し、Enter を押します。

```text
/status
```

ステータスボックスには `Model: moonshotai/kimi-k3.1-pro` と `Model provider: ppq` が表示されている必要があります。

![モデルとプロバイダーを示す /status の出力](/blog-images/using-open-interpreter-with-payperq/09-status.png)

### 7. テストプロンプトを送信する

フォルダー内のファイルをエージェントに読ませる依頼を入力します。この例では、プロジェクトフォルダーに `hello.txt` ファイルがあるものとします。

```text
Read hello.txt and tell me the secret word
```

ファイルの読み取りについて Open Interpreter が `Would you like to run the following command?` と尋ねてきたら、**1. Yes, proceed (y)** を選びます。

エージェントはファイルを読み取り、PayPerQ のモデルとして回答します。たとえば `hello.txt` にその文が含まれている場合、`The secret word is pineapple.` と答えます。

![hello.txt を読み取って回答する Open Interpreter](/blog-images/using-open-interpreter-with-payperq/12-answer.png)

これでセットアップは完了です。もう一度 `/status` を実行すると、セッションのトークン使用量を確認できます。[ppq.ai/account-activity](https://ppq.ai/account-activity) を開くと、各リクエストのコストを確認できます。別のモデルを使うには、`~/.openinterpreter/config.toml` の `model` をカタログ内の別のモデルに変更してください。

### トラブルシューティング

**インストール後に `interpreter: command not found` と表示される。** 何が起きたか: ターミナルの PATH にまだ `~/.local/bin` が含まれていません。考えられる原因: インストーラーがシェルプロファイルを編集する前にターミナルを開いた。対処: 新しいターミナルを開き、もう一度 `interpreter --version` を実行してください。

**メイン画面ではなく、サインイン画面（"Sign in with ChatGPT" / "Provide your own API key"）が表示される。** 何が起きたか: PayPerQ プロバイダーが読み込まれていません。対処: `~/.openinterpreter/config.toml` を開き、手順 3 のプロバイダーブロックが含まれているか確認してください。TOML では、`[section]` ヘッダーの下に書かれたキーはそのセクションに属します。そのため、`model_provider` と `model` の行は、すべての `[section]` よりも前、ファイルの先頭に置く必要があります。その後、もう一度 `interpreter` を起動してください。

## 問題が発生した場合

PayPerQ サイト右下のカスタマーコミュニケーション用チャットボット、[Telegram チャンネル](https://t.me/+ZjJDTazIrV0zNDFh)、または [Discord](https://discord.gg/BmMntEShYg) からお問い合わせください。

このガイドはオープンソースです。手順が機能しなくなった場合は、[GitHub 上のガイド](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-open-interpreter-with-payperq.md)を開き、鉛筆アイコンから修正を提案するか、[issue を作成](https://github.com/PayPerQ/ppq-integration-guides/issues)してください。変更は PayPerQ のメンテナーによるレビュー後に公開されます。
