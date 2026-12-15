## Zedとは?

[Zed](https://zed.dev)は、Zed Industriesが開発したコードエディターで、速度とマルチプレイヤーでの共同作業を重視して作られています。組み込みのAgent Panelでは、AIエージェントが開いているプロジェクトのファイルを読み取り、編集できます。

Zedでは、ベースURL、モデルID、APIキーを指定して、OpenAI互換のエンドポイントを独自のモデルプロバイダーとして追加できます。このガイドではその方法でPayPerQを追加し、Agent PanelをPayPerQのモデルで動かします。

## 設定手順

### 前提条件

- PayPerQアカウントとAPIキー。[ppq.ai/api-docs](https://ppq.ai/api-docs)から取得できます。
- Zedの公式ドキュメントでは、対応プラットフォームとしてmacOS 12.0以降、Windows 10 (1903以降) または11、Linuxが挙げられています。Linuxでは、ドキュメントによりVulkan対応GPUと、Secretデスクトップポータル(Zedがキーを保存するシステムキーチェーン)が必要とされています。

### 1. Zedをインストールする

ターミナルでコマンドを実行します。

```
curl -f https://zed.dev/install.sh | sh
```

インストーラーがZedをダウンロードし、`To run Zed from your terminal, you must add ~/.local/bin to your PATH`を表示します。以降の手順ではZedをフルパスで起動するため、この行は無視して構いません。

> **macOS:** Zedのドキュメントでは、[zed.dev/download](https://zed.dev/download)からのダウンロード、または`brew install --cask zed`が案内されています。

> **Windows:** Zedのドキュメントでは、[zed.dev/download](https://zed.dev/download)からのダウンロード、または`winget install -e --id ZedIndustries.Zed`が案内されています。

コマンドを実行してインストールを確認します。

```
~/.local/bin/zed --version
```

`Zed`で始まり、バージョン番号が続く行が表示されます。

### 2. Zedでプロジェクトを開く

ホームフォルダに`demo`という名前のフォルダを作成し、その中に、`The secret word is pineapple.`という1行を含むテキストファイル`notes.txt`を作ります。このファイルは、手順6のテストプロンプトで使います。

> **Windows:** `~`はユーザーフォルダなので、このファイルは`%USERPROFILE%\demo\notes.txt`になります。

コマンドを実行して、フォルダをZedで開きます。

```
~/.local/bin/zed ~/demo
```

> **macOS / Windows:** インストールしたアプリからZedを起動し、ウェルカム画面で**Open Project**を選択してから、`demo`フォルダを選びます。

表示されるプロンプトに順に答えます。

1. **Welcome to Zed(初回起動時のみ)。** テーマとキーマップを選ぶか、デフォルトのままにして、**Finish Setup**をクリックします。
2. **Unrecognized Project / Restricted Mode。** **Trust and Continue**をクリックします。
   ![デモフォルダのRestricted Modeプロンプト](/blog-images/using-zed-with-payperq/evidence-10-restricted-mode-prompt.png)

Zedで`demo`プロジェクトが開き、ファイル一覧に`notes.txt`が表示されます。

### 3. PayPerQをプロバイダーとして追加する

コマンドパレットを開いて**`agent: open settings`**を実行し、次の画面を順に入力します。

1. **Settings → AI。** **LLM Providers**の横にある**Configure**をクリックします。
   ![LLM Providers行のあるSettings AIページ](/blog-images/using-zed-with-payperq/01-settings-ai-page.png)
2. **LLM Providers。** 右上の**Add Provider**をクリックし、*Compatible APIs*の下にある**OpenAI**を選びます。
   ![OpenAIとAnthropicが並ぶAdd Providerメニュー](/blog-images/using-zed-with-payperq/03-add-provider-menu.png)
3. **Add OpenAI-Compatible Provider。** 各フィールドを入力します。
   - **Provider Name:** `PayPerQ`
   - **API URL:** `https://api.ppq.ai/v1`
   - **API Key:** `<your PayPerQ API key>`。このフィールドはマスク表示され、キーは`settings.json`ではなくシステムキーチェーンに保存されると、フォーム上に注記されています。
   - **Model Name:** `deepseek/deepseek-v4-flash`
   ![入力済みのプロバイダー追加フォーム(キーはマスク表示)](/blog-images/using-zed-with-payperq/05-add-provider-form-filled.png)
4. **その他のフィールドはそのままにします。** 下にスクロールすると、フォームのデフォルトで**Supports tools**と**Supports /chat/completions**にチェックが入っています。
5. **Save Providerをクリックします。** PayPerQがLLM Providersの一覧に表示されます。
   ![PayPerQが表示されたLLM Providers一覧](/blog-images/using-zed-with-payperq/07-provider-saved.png)

> **注:** `deepseek/deepseek-v4-flash`は一例です。PayPerQのカタログ[api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)にはすべてのモデルが掲載されていますが、その形式はZedの入力形式とは異なります。カタログの`id`が、Zedの**Model Name**にあたります。執筆時点での価格は、入力トークン100万あたり$0.09495、出力トークン100万あたり$0.1899です。最新の価格はカタログをご確認ください。

> **注:** Zedのドキュメントには、"Non-empty environment variables take precedence over keychain values"(空でない環境変数はキーチェーンの値より優先される)と記載されています。また、OpenAI互換プロバイダーの場合、その変数はプロバイダーIDを大文字にしたものに`_API_KEY`を付けた名前になります。`PAYPERQ_API_KEY`変数が設定されていると、Zedは入力したキーの代わりにその変数を使います。

### 4. Agent Panelを開いてモデルを確認する

Agent Panelを開きます。ウェルカム画面の**Open Agent Panel**をクリックしてください。次に、パネル右下のモデル名をクリックします。

ピッカーに**PayPerQ**が表示され、`deepseek/deepseek-v4-flash`の横にチェックマークが付いています。別のモデルが選択されている場合は、`deepseek/deepseek-v4-flash`をクリックします。

![PayPerQとdeepseek/deepseek-v4-flashが選択されたモデルピッカー](/blog-images/using-zed-with-payperq/08-model-picker.png)

### 5. テストプロンプトを送信する

Agent Panelのメッセージ欄をクリックし、次のプロンプトを入力してEnterを押します。

```
Read notes.txt and tell me the secret word.
```

スレッドにはツールの行(`notes.txt`の検索に続いて**Read file** `notes.txt`)が表示され、最後に**The secret word is pineapple.**という回答が返ります。

![「The secret word is pineapple.」と答えるAgent Panel](/blog-images/using-zed-with-payperq/09-test-answer.png)

以上で設定は完了です。ZedのAgent PanelがPayPerQで動くようになりました。各リクエストの料金は[ppq.ai/account-activity](https://ppq.ai/account-activity)で確認できます。モデルとその価格は、[api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)のカタログに掲載されています。

### トラブルシューティング

**Zedの起動時に「Unsupported GPU」ダイアログが表示される。** 状況: Zedが「Zed uses Vulkan for rendering and requires a compatible GPU」と表示し、ソフトウェアエミュレーションのGPUを使用していると通知します。考えられる原因: マシンにVulkan対応のGPUまたはドライバーがありません(ZedのLinux向けドキュメントでは、Vulkan対応GPUが要件に挙げられています)。対処: お使いのGPU用のVulkanドライバーをインストールしてください。ダイアログの**Skip**ボタンを押すとソフトウェアレンダリングで続行できますが、速度が遅くなると警告されます。

**Agent Panelに「Thinking」とツール行が表示されたあと、ツール行で止まる。** 状況: モデルがターンを開始してツールを呼び出したあと、返信がないままスレッドが終了します。考えられる原因: 選択したモデルが、Zed上でツール呼び出しのターンを完了できていません(`qwen/qwen3.7-flash`で確認されています)。対処: 停止ボタンをクリックし、カタログの`supported_parameters`に`tools`が記載されている別のモデル(`deepseek/deepseek-v4-flash`など)を選んでください。

**プロンプトの送信後に401「Invalid API key」エラーが出る。** 状況: PayPerQがキーを拒否しています。考えられる原因: フォームでキーを入力し間違えたか、`PAYPERQ_API_KEY`環境変数が保存済みのキーを上書きしています。対処: [ppq.ai/api-docs](https://ppq.ai/api-docs)からキーをもう一度コピーし、**Settings → AI → LLM Providers → PayPerQ**で入力し直してください。環境変数を設定している場合は、設定を解除してください。

## お困りですか?

PayPerQサイト右下のカスタマーサポートチャットボット、[Telegramチャンネル](https://t.me/+ZjJDTazIrV0zNDFh)、または[Discord](https://discord.gg/BmMntEShYg)からお問い合わせください。

このガイドはオープンソースです。手順が動作しなくなった場合は、[GitHub上のガイド](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-zed-with-payperq.md)を開き、鉛筆アイコンから修正を提案するか、[issueを作成](https://github.com/PayPerQ/ppq-integration-guides/issues)してください。変更は、PayPerQのメンテナーによるレビュー後に公開されます。
