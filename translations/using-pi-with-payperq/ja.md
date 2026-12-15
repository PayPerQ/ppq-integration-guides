## Pi とは?

Pi は Earendil Inc. (https://pi.dev) が提供する、ターミナル上で動くコーディングエージェントです。プロジェクトのフォルダで起動してタスクを入力すると、ファイルの読み取り、検索、コマンドの実行、ファイルの編集を行い、各操作を表示します。

Pi はプロバイダー経由でモデルに接続します。組み込みのプロバイダーのほか、OpenAI 互換のものなど Pi がすでに対応している API を話すエンドポイントであれば利用でき、このガイドではその方法で PayPerQ に接続します。

## セットアップ手順

### 1. 前提条件

- PayPerQ のアカウントと API キー: キーは [ppq.ai/api-docs](https://ppq.ai/api-docs) からコピーしてください。
- Node.js 22.19 以降。Pi のドキュメントで必須要件として挙げられています。インストールされていない場合は、次の手順のインストーラーでインストールできます。
- macOS、Linux、Windows: Pi のドキュメントには、それぞれ用のインストーラーが用意されています。

### 2. Pi をインストールする

ターミナルでインストーラーを実行します。

```bash
curl -fsSL https://pi.dev/install.sh | sh
```

インストーラーはいくつか質問をします。

1. **Install Node.js?** Node.js 22.19 以降がない場合、インストーラーがインストールを提案します。Enter を押して承諾してください。
2. **Install Pi?** `Pi will install to ~/.pi/agent/bin/pi`(ホームフォルダは実際のパスで表示されます)が表示されます。Enter を押して、デフォルトの `y` を承諾してください。
3. **Add Pi to your PATH?** インストーラーがシェルプロファイルに `~/.pi/agent/bin` を追加するか尋ねます。Enter を押して承諾してください。
   ![PATH に Pi を追加するか尋ねるインストーラー](/blog-images/using-pi-with-payperq/05-installer-path-prompt.png)
4. **Start pi now?** **n** を入力して Enter を押します。先に PayPerQ の設定を行います。

> **シェルプロファイル:** macOS ではデフォルトのシェルは zsh でプロファイルは `~/.zshrc` です。多くの Linux ディストリビューションでは bash で `~/.bashrc` です。Windows では PowerShell が `$PROFILE` で指定されたファイルを読み込みます。編集後は新しいターミナルを開いてください。

> **Windows:** Pi のドキュメントでは、Windows 用に次のインストーラーが案内されています: `powershell -c "irm https://pi.dev/install.ps1 | iex"`。

新しいターミナルを開き、バージョン確認コマンドを実行します。

```bash
pi --version
```

バージョン番号が表示されます。例: `1.10.0`。

> **別の方法:** Node.js 22.19 以降がある場合は、代わりに npm からインストールできます: `npm install -g --ignore-scripts @earendil-works/pi-coding-agent`。

### 3. PayPerQ をプロバイダーとして追加する

ファイル `~/.pi/agent/models.json` を作成します(`~/.pi/agent` フォルダがない場合は作成してください)。内容は次のとおりです。

```json
{
  "providers": {
    "ppq": {
      "name": "PayPerQ",
      "baseUrl": "https://api.ppq.ai/v1",
      "api": "openai-completions",
      "models": [
        { "id": "upstage/solar-mini-4-5", "name": "Solar Mini 4.5" },
        { "id": "openai/gpt-oss-20b", "name": "GPT-OSS 20B" }
      ]
    }
  }
}
```

> **Windows:** `~` はユーザーフォルダのことなので、このファイルは `%USERPROFILE%\.pi\agent\models.json` になります。

> **注:** 執筆時点で、`upstage/solar-mini-4-5` の料金は入力 100 万トークンあたり $0.01055、出力 100 万トークンあたり $0.0422 です。最新の料金は [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) をご覧ください。

> **注:** 2 つのモデルは例です。Pi の `models.json` の形式は、[api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) にある PayPerQ のカタログとは異なります。カタログからモデルの `id` を `id` にコピーし、`name` は任意に付けてください。Pi のエージェントはツール呼び出しを使うため、`supported_parameters` に `tools` が含まれるモデルを選んでください。

`ppq` は、次の手順で使うプロバイダー ID です。`api` は、OpenAI 形式のチャット補完リクエストを `baseUrl` に送るよう Pi に指示します。

### 4. PayPerQ の API キーを保存する

`ppq` プロバイダー用のキーを保存するコマンドを実行します。

```bash
pi auth login ppq --api-key
```

1. **Enter API key:** `<your PayPerQ API key>` を貼り付けて Enter を押します。入力や貼り付けの間、画面には何も表示されません。
   ![API キーの入力を求める Pi(入力は非表示)](/blog-images/using-pi-with-payperq/09-auth-login-key-entered.png)

保存されると、Pi は `Saved API key for PayPerQ. Credentials saved to ~/.pi/agent/auth.json` と表示して確認します(ホームフォルダは実際のパスで表示されます)。

![キーが保存されたことを確認する Pi](/blog-images/using-pi-with-payperq/10-auth-login-saved.png)

> **注:** Pi のドキュメントによると、複数の認証情報ソースが設定されている場合、Pi は実行時の `--api-key` を最初に使い、次に保存された `auth.json` 認証情報、`models.json` の `apiKey`、最後にプロバイダーの環境変数を使います。ここで保存したキーは、`models.json` 内の `apiKey` や環境変数よりも優先して使われます。

### 5. Pi がモデルを認識していることを確認する

`ppq` プロバイダーに絞り込んで、モデル一覧を表示します。

```bash
pi --list-models ppq
```

表に両方のモデルが表示され、`provider` 列に `ppq` と出ます: `upstage/solar-mini-4-5` と `openai/gpt-oss-20b`。

![2 つの PayPerQ モデルを表示した pi --list-models](/blog-images/using-pi-with-payperq/17-list-models-final.png)

### 6. Pi を起動してモデルを選ぶ

プロジェクトフォルダを作成するか、既存のフォルダに移動します。

```bash
cd /path/to/your/project
```

そのうえで Pi を起動します。

```bash
pi
```

Pi がターミナルインターフェースを開き、入力エディターと、フォルダおよび現在のモデルを示すフッターが表示されます。初回起動時に、Pi が `fd` と `ripgrep` のヘルパーツールをダウンロードすることがあります。

続いて `/model` と入力して Enter を押します。ピッカーには、両方の PayPerQ モデルが名前の後に `[ppq]` 付きで一覧表示されます。

1. **Select a model:** `solar` と入力して一覧を絞り込み、`upstage/solar-mini-4-5 [ppq]` で Enter を押します。フッターの右側に `upstage/solar-mini-4-5` と表示されます。
   ![Solar Mini に絞り込んだモデルピッカー](/blog-images/using-pi-with-payperq/15-model-picker-solar.png)

> **ヒント:** ピッカーでモデルにカーソルを合わせて `Ctrl+S` を押すと、そのモデルが新しいセッションのデフォルトとして保存されます。

### 7. テストプロンプトを送る

プロジェクトフォルダに `note.txt` というファイルがある状態で、Pi の入力エディターに次のプロンプトを入力して Enter を押します。

```text
Read note.txt and tell me the secret word.
```

Pi は `read note.txt` アクションを表示し、そのあとファイルの内容を使って回答します。ファイルが存在しない場合は、フォルダ内の任意のファイルを使ってください。

![ファイルを読み取り、PayPerQ モデルで回答する Pi](/blog-images/using-pi-with-payperq/16-solar-read-file.png)

これでセットアップは完了です。Pi が PayPerQ のモデルを使って応答します。利用額は [ppq.ai/account-activity](https://ppq.ai/account-activity) で確認できます。別のモデルを使うには、カタログの `id` を `models.json` に追加し、`/model` で選択してください。

### トラブルシューティング

**インストーラーが `installing xz-utils` で止まって待機する。** 状況: Node.js のインストールには `xz-utils` パッケージが必要で、インストーラーは `sudo apt-get` を実行します。このときパスワード待ちになることがあります。考えられる原因: `xz-utils` がなく、`sudo` がパスワードを求めているか、お使いのユーザーでは利用できません。対処: `Ctrl+C` を押し、管理者権限のあるアカウントで `xz-utils` をインストールするか(または Node.js 22.19 以降を自分でインストールして)、もう一度インストーラーを実行してください。

**インストーラーの後で `pi: command not found`。** 状況: ターミナルの PATH にまだ `~/.pi/agent/bin` が含まれていません。考えられる原因: インストーラーがシェルプロファイルを変更する前にターミナルを開いていました。対処: 新しいターミナルを開いてください。

**PayPerQ のモデルが `/model` や `pi --list-models ppq` に表示されない。** 状況: Pi は、プロバイダーに使用可能な認証情報があるモデルだけを一覧表示します。Pi のドキュメントには、カスタムモデルは「remains unavailable in `/model` until Pi can resolve credentials」とあります。考えられる原因: キーの手順を飛ばしたか、`models.json` に JSON のエラーがあります。対処: `pi auth login ppq --api-key` をもう一度実行し、ファイルの内容を手順 3 と照らし合わせてください。

**リクエストが `401 Invalid API key` で失敗する。** 状況: PayPerQ がキーを拒否しました。考えられる原因: キーが途中までしか貼り付けられていないか、別の認証情報ソースに古いキーが残っています。対処: [ppq.ai/api-docs](https://ppq.ai/api-docs) のキーで `pi auth login ppq --api-key` をもう一度実行し、`models.json` 内の `apiKey` やプロバイダーの環境変数がないか確認してください。

## 問題が発生した場合

PayPerQ サイト右下のカスタマーサポートチャットボット、[Telegram チャンネル](https://t.me/+ZjJDTazIrV0zNDFh)、または [Discord](https://discord.gg/BmMntEShYg) からお問い合わせください。

このガイドはオープンソースです。手順が使えなくなっている場合は、[GitHub 上のガイド](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-pi-with-payperq.md)を開き、鉛筆アイコンから修正を提案するか、[issue を作成](https://github.com/PayPerQ/ppq-integration-guides/issues)してください。変更は PayPerQ のメンテナーによるレビュー後に公開されます。
