## Makiとは?

Makiは、トークン消費を極力抑えるように作られた、Rust製のターミナル型コーディングエージェントです。ターミナルUIからリポジトリ内のコードを読み取り、検索、編集、実行でき、単一のバイナリとして提供されています。開発は [github.com/tontinton/maki](https://github.com/tontinton/maki) で公開されており、ドキュメントは [maki.sh](https://maki.sh) にあります。

MakiのREADMEによると、OpenAIまたはAnthropicのAPIに対応しているものであれば、カスタムプロバイダーとして追加できます。このガイドでは、その方法でPayPerQを追加します。使うのはPayPerQのAPIキーと、ベースURL `https://api.ppq.ai/v1` です。

## セットアップ手順

### 1. 前提条件

- PayPerQのアカウントとAPIキー: [ppq.ai](https://ppq.ai) にサインインし、[ppq.ai/api-docs](https://ppq.ai/api-docs) からキーをコピーします。
- macOS、LinuxまたはWindows: MakiのQuick Startに、それぞれ向けのインストーラーがあります。

### 2. Makiをインストールする

ターミナルで次のコマンドを実行します(macOSとLinux)。

```bash
curl -fsSL https://maki.sh/install.sh | sh
```

インストーラーがMakiをダウンロードし、`maki v<version> installed to` に続けてインストール先フォルダ(`~/.local/bin`)を表示します。

> **Windows:** Makiのドキュメントには次のPowerShellコマンドが記載されています。このコマンドは `%LOCALAPPDATA%\maki` にインストールし、ユーザーのPATHに追加します。
>
> `irm https://maki.sh/install.ps1 | iex`

新しいターミナルを開き、次のコマンドでインストールを確認します。

```bash
maki --version
```

期待される結果: `maki 0.7.4` のような行が表示されます。

![インストール後にmakiのバージョンを表示しているターミナル](/blog-images/using-maki-with-payperq/01-install-check.png)

### 3. PayPerQをカスタムプロバイダーとして追加する

ターミナルで次のコマンドを実行します。Makiの対話式ログインが始まります。

```bash
maki auth login
```

Makiが番号付きのプロバイダー一覧を表示します。プロンプトに順番に答えてください。

1. **Select [1-N]:** 一覧の最後は `Custom provider...` です。その番号(一覧の最後のもの)を入力し、Enterを押します。
2. **Provider name:** **payperq** と入力してEnterを押します。これがすべてのモデルIDの接頭辞になります(`payperq/<model>`)。
3. **Protocol:** **1**(`openai`、OpenAI互換のチャット補完)と入力してEnterを押します。
   ![3つの選択肢があるProtocolプロンプト](/blog-images/using-maki-with-payperq/05-custom-provider-protocol.png)
4. **Base URL:** **https://api.ppq.ai/v1** と入力してEnterを押します。
5. **API key (or Enter to skip):** `<your PayPerQ API key>` を貼り付けてEnterを押します。
   ![APIキーのプロンプト](/blog-images/using-maki-with-payperq/06-custom-provider-baseurl.png)

期待される結果: Makiが `✓ Configured: payperq`、エンドポイント `https://api.ppq.ai/v1`、認証情報ファイル `~/.local/state/maki/auth/payperq.json`、そして `Use with: maki -m payperq/<model>` を表示します。

![payperqプロバイダーが設定されたことを示すMaki](/blog-images/using-maki-with-payperq/07-custom-provider-configured.png)

> **注意:** キーのプロンプトでは、貼り付けた内容が平文で表示されます。画面が他人から見えない場所で入力してください。

> **別の方法:** ログインにより、プロバイダーの設定がMakiの設定ディレクトリ内の `providers.toml` に書き込まれます(ドキュメントによると、LinuxとmacOSでは `~/.config/maki/providers.toml`、Windowsでは `%APPDATA%\maki\providers.toml` です)。`protocol = "openai"` と `base_url = "https://api.ppq.ai/v1"` を使って、同じ内容を手作業で書くこともできます。すべてのフィールドは [Providersリファレンス](https://maki.sh/docs/providers/#providerstoml) に載っています。

### 4. PayPerQのモデルでMakiを起動する

作業したいフォルダで次のコマンドを実行します。`-m` には `provider/model-id` を指定します。

```bash
maki -m payperq/moonshotai/kimi-k3.1-pro
```

期待される結果: MakiのターミナルUIが開き、下部のステータスバーの末尾に `payperq/moonshotai/kimi-k3.1-pro` が表示されます。

> **注意:** `moonshotai/kimi-k3.1-pro` は一例です。執筆時点の料金は、入力100万トークンあたり $2.11、出力100万トークンあたり $10.55 です。最新の料金とモデルカタログ全体は [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) をご覧ください。

> **注意:** Makiでは、モデルを「自分で付けたプロバイダー名」と、[api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) のカタログにある `id` を組み合わせて指定します。たとえばカタログのエントリ `moonshotai/kimi-k3.1-pro` は `payperq/moonshotai/kimi-k3.1-pro` になります。ログインで `discover_models = true` が設定されるため、自分でモデル一覧を用意しなくても、Makiは `/model` にカタログのモデルを一覧表示します。

### 5. プロバイダーとモデルを確認する

Makiのプロンプトに次のように入力してEnterを押します。モデルピッカーが開きます。

```text
/model
```

期待される結果: `Custom (payperq)` という形式のエントリが並んだ一覧が表示され、`moonshotai/kimi-k3.1-pro` の横に `●` が付いています。

![有効なPayPerQモデルにマークが付いたモデルピッカー](/blog-images/using-maki-with-payperq/22-model-list-with-flag.png)

Escを押してピッカーを閉じます。

> **ヒント:** 後でモデルを切り替えるには、`/model` を開き、モデルIDの一部を入力して一覧を絞り込み、目的のモデルでEnterを押します。

### 6. テストプロンプトを送信する

1. Makiを起動したフォルダで、任意のテキストエディタを使い、1語(例: `pineapple`)だけを書いた `hello.txt` というテキストファイルを作成します。
2. Makiで次のプロンプトを入力してEnterを押します。

```text
Read hello.txt and reply with the word it contains
```

期待される結果: Makiが `hello.txt` に対する `read>` の行を表示し、続いてモデルがファイル内の単語で答えます。

![hello.txtを読み取り、pineappleと答えるMaki](/blog-images/using-maki-with-payperq/23-test-prompt-final.png)

これでセットアップは完了です。MakiはPayPerQ経由で応答しています。各リクエストの料金は [PayPerQアカウントのアクティビティページ](https://ppq.ai/account-activity) で確認できます。Maki内では、`/usage` でセッションのモデルごとのトークン数を確認できます。

### トラブルシューティング

**インストール後に `maki: command not found` と表示される。** 状況: インストール先フォルダが、このターミナルのPATHに含まれていません。その場合、インストーラーは `note: /home/<you>/.local/bin is not in PATH` と表示します。考えられる原因: インストール前にターミナルを開いていた。対処(macOSとLinux): 新しいターミナルを開きます。それでも失敗する場合は、`export PATH="$HOME/.local/bin:$PATH"` をシェルのプロファイルに追加し(インストーラーが示す行です)、新しいターミナルを開きます。

> **シェルのプロファイル:** macOSの既定のシェルはzshで、プロファイルは `~/.zshrc` です。ほとんどのLinuxディストリビューションではbashで、`~/.bashrc` です。Windowsでは、PowerShellは `$PROFILE` で指定されたファイルを読み込みます。編集後は新しいターミナルを開いてください。

**`/model` の `Custom (payperq)` 行に `no key` または `offline` と表示される。** 状況: Makiにそのプロバイダーのキーが保存されていないか、モデル一覧のリクエストが失敗しました。対処: ドキュメントによると、その行でEnterを押すと、そのプロバイダーのログインが開きます。最初にベースURL(`https://api.ppq.ai/v1`)が表示され、その後キーを尋ねられます。

## 問題が発生した場合

PayPerQサイト右下のカスタマーサポート用チャットボット、[Telegramチャンネル](https://t.me/+ZjJDTazIrV0zNDFh)、または [Discord](https://discord.gg/BmMntEShYg) からお問い合わせください。

このガイドはオープンソースです。手順が動作しなくなった場合は、[GitHubのガイド](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-maki-with-payperq.md) を開き、鉛筆アイコンから修正を提案するか、[issueを作成](https://github.com/PayPerQ/ppq-integration-guides/issues) してください。変更はPayPerQのメンテナーによるレビュー後に公開されます。
