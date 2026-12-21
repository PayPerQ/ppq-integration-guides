## OpenHandsとは?

OpenHandsは、実際のエンジニアリング業務でAIコーディングエージェントを動かすためのオープンなプラットフォームです。[ドキュメント](https://docs.openhands.dev/overview/introduction.md)によると、会話の中でエージェントを実行し、スケジュールやイベントで自動化し、スキル、プラグイン、MCPサーバーで拡張でき、任意のLLMを利用できます。

Agent Canvasは、自分のマシン上で動かす無料のオープンソースのOpenHandsワークスペースです。ブラウザで開き、フォルダをワークスペースとして選択して、そのフォルダ内のファイルを読み書きできるOpenHandsエージェントとチャットします。このガイドでは、npmでAgent Canvasをインストールし、そのエージェントをPayPerQに接続します。

## セットアップ手順

### 1. 前提条件を確認する

必要なもの:

- PayPerQアカウントとAPIキー。キーは[ppq.ai/api-docs](https://ppq.ai/api-docs)からコピーします。
- Node.js 24以降と[`uv`](https://docs.astral.sh/uv/getting-started/installation/)。OpenHandsのドキュメントによると、ローカルのエージェントサーバーランタイムは`uv`を使用します。
- macOS、Linux、またはPowerShellもしくはWSL2を使用するWindows。これらはOpenHandsのドキュメントがnpmインストールの対象として挙げている環境です。

Node.jsを確認するコマンドを実行します:

```bash
node --version
```

表示されるバージョンは`v24`以上の番号で始まります。

`uv`を確認するコマンドを実行します:

```bash
uv --version
```

`uv 0.13.15`のようなバージョンが表示されます。

### 2. Agent Canvasをインストールする

パッケージをグローバルにインストールするコマンドを実行します:

```bash
npm install -g @openhands/agent-canvas
```

npmの出力は`added 468 packages`のような行で終わります。

> **注:** パッケージ数の表示のあとに、npmが`install-scripts`の警告を表示することがあります。パッケージはインストールされています。

### 3. Agent Canvasを起動する

ローカルのスタック一式を起動するコマンドを実行します:

```bash
agent-canvas
```

ターミナルに、`Agent Canvas + Automation Stack`というタイトルのボックスが表示され、その中に`Main UI: http://localhost:8000/`が出力されます。初回の起動では依存関係をいくつかダウンロードするため、1分ほどかかることがあります。

![メインUIのアドレスが表示されたAgent Canvasの起動バナー](/blog-images/using-openhands-with-payperq/02-agent-canvas-start.png)

Agent Canvasを使っている間は、このターミナルを開いたままにしてください。ブラウザで`http://localhost:8000`を開きます。

### 4. テスト用のフォルダを作成する

ホームフォルダに`project`という名前のフォルダを作成し、その中に`hello.txt`という名前のテキストファイルを、次の1行だけの内容で作成します:

```text
The PayPerQ test file says: pineapple-42
```

このフォルダはステップ6でワークスペースとして選択し、ステップ8のテストプロンプトでエージェントにこのファイルを読み取らせます。

### 5. 初回セットアップでPayPerQを追加する

Agent Canvasを初めて開くと、セットアップウィザードが表示されます。表示される順に回答してください:

1. **Help improve OpenHands.** 匿名の利用データを送信するかどうかを尋ねる画面で、チェックボックスはオンになっています。チェックボックスはそのままでもオフにしても構いません。そのうえで**Confirm preferences**をクリックします。
2. **Choose your agent.** **OpenHands**が選択されています。**Next**をクリックします。
3. **Set up your LLM.** フォームは**Basic**タブで開きます。**Advanced**タブをクリックします。
   ![Advancedタブを選択した「Set up your LLM」画面](/blog-images/using-openhands-with-payperq/05-set-up-llm-advanced-empty.png)
4. **Authentication.** **API key**のままにします。
5. **Custom Model.** テキストを`openai/moonshotai/kimi-k3.1-pro`に置き換えます。
6. **Base URL.** `https://api.ppq.ai/v1`を入力します。
7. **API Key.** `<your PayPerQ API key>`を貼り付けます。フィールドにはキーではなくドットが表示されます。
   ![PayPerQのモデル、ベースURL、マスクされたAPIキーを入力したAdvancedタブ](/blog-images/using-openhands-with-payperq/06-set-up-llm-advanced-filled.png)
8. **Next**をクリックします。
9. **Say hello.** 最後の画面には最初のメッセージとワークフローテンプレートが表示されます。**Close**をクリックします。最初のメッセージはステップ8で送信します。

ホーム画面に「What do you want to work on?」というテキストが表示されます。

![Agent Canvasのホーム画面](/blog-images/using-openhands-with-payperq/08-home-screen.png)

> **注:** モデルIDは2つの部分で構成されます。`openai/`は、Agent CanvasにOpenAI互換のエンドポイントと通信するよう指示します。`moonshotai/kimi-k3.1-pro`は、[api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)にあるPayPerQカタログ内のモデルの`id`です。

> **注:** カタログのJSONでは、`id`フィールドは`openai/`の後ろの部分です。`pricing`フィールドと`supported_parameters`フィールドを確認してください。`kimi-k3.1-pro`は一例です。`supported_parameters`に`tools`が記載されているカタログ内のモデルなら、同じ方法で使えます。

> **注:** 執筆時点で、`moonshotai/kimi-k3.1-pro`の料金は入力100万トークンあたり$2.11、出力100万トークンあたり$10.55です。最新の料金は[api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)をご覧ください。

### 6. ワークスペースを選択する

エージェントは、ワークスペースとして開いたフォルダ内で作業します。メニュー項目を選び、表示されるダイアログに沿って順に操作してください:

1. ホーム画面のメッセージボックスの下にある**Open Workspace**をクリックします。
2. **Open Workspace**ダイアログで**Select a workspace**のリストを開き、**+ Add Workspace**を選択します。
3. **Add workspaces**ダイアログで、ステップ4で作成した`project`フォルダをダブルクリックして開きます。
   ![ホームフォルダ内のフォルダを一覧表示したAdd workspacesダイアログ](/blog-images/using-openhands-with-payperq/09-add-workspace-dialog.png)
4. **Add this directory**をクリックします。
5. **Open Workspace**に戻ると、リストに`project`が表示されています。それを選択して**Confirm**をクリックします。

メッセージボックスの下に`project`チップが表示されます。

![プロジェクトのワークスペースを選択したホーム画面](/blog-images/using-openhands-with-payperq/10-workspace-selected.png)

### 7. 使用中のモデルを確認する

メッセージボックス内のモデル名(`kimi-k3.1-pro`)をクリックします。右側に**LLM PROFILE**のメニューが開きます。そこに`kimi-k3.1-pro`が表示され、その下に`openai/moonshotai/kimi-k3.1-pro`が表示されて、チェックマークが付いている必要があります。

![openai/upstage/solar-mini-4-5を使うsolar-mini-4-5プロファイルを一覧表示したモデルメニュー](/blog-images/using-openhands-with-payperq/11-llm-profile-check.png)

Escapeキーを押してメニューを閉じます。

### 8. テストプロンプトを送信する

メッセージボックスをクリックして次のプロンプトを入力し、矢印ボタンを押して送信します:

```text
Read the file hello.txt and tell me exactly what it says.
```

会話が開きます。エージェントが`Read hello.txt`アクションを表示し、`The PayPerQ test file says: pineapple-42`という行で回答します。

![エージェントがhello.txtを読み取り、その内容で回答した会話](/blog-images/using-openhands-with-payperq/13-test-answer.png)

これでセットアップは完了です。OpenHandsはPayPerQ経由で応答しています。リクエストの料金は[ppq.ai/account-activity](https://ppq.ai/account-activity)で確認できます。

> **ヒント:** 別のPayPerQモデルを使うには、**Agents**を開き、`default`プロファイルの**Edit**をクリックし、LLMプロファイルの横の鉛筆アイコンをクリックして、**Advanced**タブの**Custom Model**を変更します。OpenHandsのドキュメントでは、「長時間実行されるタスクや重要度の高いタスクには、予算の許す限り最も強力なモデルを使う」ことを勧めています。

### トラブルシューティング

**インストール後の`agent-canvas: command not found`。** 何が起きたか: シェルがnpmのインストールしたコマンドを見つけられません。考えられる原因: インストール前にターミナルを開いた、またはnpmのグローバル`bin`ディレクトリが`PATH`に含まれていません。対処: 新しいターミナルを開き、`agent-canvas`をもう一度実行します。

**起動に失敗し、`uv`または`uvx`に言及している。** 何が起きたか: Agent Canvasはローカルのエージェントサーバーを実行するために`uv`を使用します。考えられる原因: `uv`がインストールされていません。対処: [uvのインストールガイド](https://docs.astral.sh/uv/getting-started/installation/)に従ってインストールし、新しいターミナルを開いて`uv --version`を確認し、`agent-canvas`をもう一度実行します。

**起動時に、ポート8000がすでに使用中と表示される。** 何が起きたか: 別のプログラムがそのポートを使用しています。対処: `agent-canvas --port 3000`を実行し、`http://localhost:3000`を開きます。

**エージェントが応答する前に会話が失敗し、認証エラーまたはモデルエラーが表示される。** 何が起きたか: LLMプロファイルが送信したリクエストを、PayPerQまたはAgent Canvasが拒否しました。考えられる原因: APIキーが未設定または入力ミス、モデルIDが`openai/`で始まっていない、またはBase URLが間違っています。対処: **Agents**を開き、`default`プロファイルの**Edit**をクリックし、LLMプロファイルの横の鉛筆アイコンをクリックして、**Custom Model**(`openai/moonshotai/kimi-k3.1-pro`)、**Base URL**(`https://api.ppq.ai/v1`)、および[ppq.ai/api-docs](https://ppq.ai/api-docs)のキーを確認します。保存後は新しい会話を開始してください。

**`LLM Provider NOT provided`。** 何が起きたか: モデル名にプロバイダー情報がありません。考えられる原因: **Custom Model**に`openai/`プレフィックスがありません。対処: `openai/`の後ろにPayPerQのモデルIDを続けて設定します。例: `openai/moonshotai/kimi-k3.1-pro`。

## お困りの場合

PayPerQサイト右下のカスタマーサポート用チャットボット、[Telegramチャンネル](https://t.me/+ZjJDTazIrV0zNDFh)、または[Discord](https://discord.gg/BmMntEShYg)からお問い合わせください。

このガイドはオープンソースです。手順が動作しなくなった場合は、[GitHub上のガイド](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-openhands-with-payperq.md)を開き、鉛筆アイコンから修正を提案するか、[issueを作成](https://github.com/PayPerQ/ppq-integration-guides/issues)してください。変更はPayPerQのメンテナーがレビューした後に公開されます。
