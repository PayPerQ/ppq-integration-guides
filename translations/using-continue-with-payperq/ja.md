## Continue とは?

Continue は Continue Dev, Inc. が提供するオープンソースのコーディングエージェントです。CLI(`cn`)、VS Code 拡張機能、JetBrains プラグインとして利用でき、CLI は IDE 拡張機能を動かしているものと同じエージェントをターミナル上で実行します。ファイルの編集、コマンドの実行、複数ステップにわたるタスクの処理が可能です。

このガイドでは Continue CLI を使います。`~/.continue/config.yaml` で PayPerQ を OpenAI 互換のモデルプロバイダーとして追加すると、すべてのリクエストが PayPerQ の残高に課金されます。

## セットアップ手順

### 1. 前提条件

- PayPerQ のアカウントと API キー。キーは [ppq.ai/api-docs](https://ppq.ai/api-docs) からコピーしてください([ppq.ai/api-keys](https://ppq.ai/api-keys) でキーをさらに作成できます)。
- macOS、Linux、または Windows。Continue のドキュメントに各 OS 向けのインストールコマンドが記載されています。
- npm 経由でインストールする場合は Node.js 20 以降が必要です。次のステップのシェルインストーラーは、Node.js がない場合それ自体もインストールします。

### 2. Continue CLI をインストールする

ターミナルで次のコマンドを実行します。

```bash
curl -fsSL https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.sh | bash
```

完了すると `==> Continue CLI installation complete!` と `==> Ready! Run: cn --help` が表示されます。

![Continue CLI のインストーラーが完了した画面](/blog-images/using-continue-with-payperq/01-install-script.png)

> **シェルのプロファイル:** macOS の既定のシェルは zsh で、プロファイルは `~/.zshrc` です。ほとんどの Linux ディストリビューションでは bash で `~/.bashrc` です。Windows では PowerShell が `$PROFILE` で指定されたファイルを読み込みます。編集後は新しいターミナルを開いてください。

> **Windows:** Continue のドキュメントでは、代わりに次の PowerShell コマンドが案内されています: `irm https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.ps1 | iex`

> **別の方法:** すでに Node.js 20 以降がある場合は、`npm i -g @continuedev/cli` でどのプラットフォームでも同じ CLI をインストールできます。

新しいターミナルを開き、次を実行してインストールを確認します。

```bash
cn --version
```

バージョン番号が表示されます(例: `1.5.47`)。

![cn --version の出力](/blog-images/using-continue-with-payperq/02-cn-version.png)

### 3. PayPerQ の API キーを保存する

Continue は `.env` ファイルから `${{ secrets.NAME }}` の参照を読み込むため、キーを設定ファイルの外に置いておけます。まず、次を実行してフォルダーを作成します。

```bash
mkdir -p ~/.continue
```

続いて、次の内容でファイル `~/.continue/.env` を作成します。

```
PPQ_API_KEY=<your PayPerQ API key>
```

> **Windows:** `~` はユーザーフォルダーなので、このファイルは `%USERPROFILE%\.continue\.env` になります。

> **注意:** Continue のドキュメントによると、`${{ secrets.X }}` は次の順で解決されます。ワークスペースの `.env`、ワークスペースの `.continue/.env`、グローバルの `~/.continue/.env`、その後プロセスの環境変数です。先のソースで定義された `PPQ_API_KEY` が、このファイルより優先されます。

### 4. PayPerQ をモデルプロバイダーとして追加する

次の内容でファイル `~/.continue/config.yaml` を作成します。

```yaml
name: PayPerQ
version: 0.0.1
schema: v1

models:
  - name: Kimi K3.1 Pro
    provider: openai
    model: moonshotai/kimi-k3.1-pro
    apiBase: https://api.ppq.ai/v1
    apiKey: ${{ secrets.PPQ_API_KEY }}
```

> **Windows:** Continue のドキュメントでは、Windows での場所は `%USERPROFILE%\.continue\config.yaml` とされています。

`apiBase` を指定した `provider: openai` は、OpenAI API 互換プロバイダーを使うための Continue 公式の方法です。`model` は PayPerQ カタログのモデル ID で、`name` は Continue に表示されるラベルです。

> **注意:** `moonshotai/kimi-k3.1-pro` の料金は、執筆時点で入力 100 万トークンあたり $2.11、出力 100 万トークンあたり $10.55 です。最新の料金は [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) をご覧ください。

### 5. モデルを選ぶ

ステップ 4 の `model` 行が Continue で使われるモデルです。これは一例で、モデルの全一覧は [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) のカタログにあります。カタログの形式は Continue の形式とは異なります。カタログ項目の `id` を `model` に、その `name`(または任意のラベル)を `name` にコピーしてください。モデルを追加する場合は、`models:` の下に `- name:` ブロックをもう 1 つ追加します。

### 6. 設定を指定して Continue を起動する

プロジェクトフォルダーに移動して、次を実行します。

```bash
cd /path/to/your/project
```

続いて、設定ファイルを指定して Continue を起動します。

```bash
cn --config ~/.continue/config.yaml
```

Continue のバナーが開き、`Config: PayPerQ` と `Model: Kimi K3.1 Pro` が表示されます。

![PayPerQ の設定で起動した Continue CLI](/blog-images/using-continue-with-payperq/06-cn-mistral-nemo.png)

> **注意:** この PayPerQ の設定を読み込むには、`cn` を `--config ~/.continue/config.yaml` 付きで起動してください。単に `cn` と実行すると、代わりに Anthropic の API キーを求められます(トラブルシューティングを参照)。

### 7. 使用中のモデルを確認する

Continue のプロンプトで **/model** と入力し、Enter を押します。一覧に `Kimi K3.1 Pro ✔` が表示されます。Esc を押して閉じます。

![Mistral Nemo が表示された /model の一覧](/blog-images/using-continue-with-payperq/08-slash-model.png)

### 8. テストプロンプトを送る

次のプロンプトを入力して Enter を押します。

```
Reply with the word OK
```

モデルがチャットで `OK` と答えます。

![テストプロンプトに答える Mistral Nemo](/blog-images/using-continue-with-payperq/10-test-answer.png)

これでセットアップは完了です。Continue はプロンプトを PayPerQ に送信するようになりました。各リクエストの費用は [ppq.ai/account-activity](https://ppq.ai/account-activity) で確認できます。別のモデルを使うには、`~/.continue/config.yaml` の `model` を変更し、`cn` を再度起動してください。Continue を終了するには `/exit` と入力します。

### トラブルシューティング

**インストール中に `Missing required dependencies: unzip. Please install them first.` と表示される。** 状況: インストールスクリプトが `unzip` を必要とし、停止しました。考えられる原因: この Linux マシンに `unzip` がインストールされていません。対処: パッケージマネージャーで `unzip` をインストールし、インストールコマンドをもう一度実行してください。

**`cn` の起動時に `To get started, enter your Anthropic API key.` と表示される。** 状況: `cn` が PayPerQ の設定を読み込まず、初回起動のプロンプトを開始しました。考えられる原因: 単に `cn` と実行した。対処: Ctrl+C を押し、`cn --config ~/.continue/config.yaml` で起動してください。

**バナーの下に `Model Capability Warning`(「not recommended for use with cn」)と表示される。** 状況: `config.yaml` のモデルについて、推論能力とツール呼び出し能力が限られているため、`cn` が非推奨と警告しています。考えられる原因: 小さなモデルを選んだ(`upstage/solar-mini-4-5` で表示されました)。対処: `config.yaml` で `moonshotai/kimi-k3.1-pro` など別のモデルを選んでください。

**リクエストが 401 または「Invalid API key」エラーで失敗する。** 状況: PayPerQ がキーを拒否しました。考えられる原因: `~/.continue/.env` のキーに誤字や余分な文字がある、または Continue が先に読み込むソース(ワークスペースの `.env`、ワークスペースの `.continue/.env`、プロセスの環境変数)で定義された `PPQ_API_KEY` に上書きされています。対処: [ppq.ai/api-docs](https://ppq.ai/api-docs) からキーをもう一度コピーし、ほかの `PPQ_API_KEY` を削除または修正してください。

## お困りですか?

PayPerQ サイト右下のカスタマーサポートチャットボット、[Telegram チャンネル](https://t.me/+ZjJDTazIrV0zNDFh)、または [Discord](https://discord.gg/BmMntEShYg) からお問い合わせください。

このガイドはオープンソースです。手順が機能しなくなった場合は、[GitHub のガイド](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-continue-with-payperq.md)を開いて鉛筆アイコンから修正を提案するか、[issue を作成](https://github.com/PayPerQ/ppq-integration-guides/issues)してください。変更は PayPerQ のメンテナーによるレビュー後に公開されます。
