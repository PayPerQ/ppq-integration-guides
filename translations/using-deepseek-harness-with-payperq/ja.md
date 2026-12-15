## DeepSeek Harness とは?

DeepSeek Harness(`dsh`)は、DeepSeek AI が開発したオープンソースのエージェントハーネスです。Cordis を基盤とした「すべてがプラグイン」というアーキテクチャで作られており、デスクトップアプリとして、またはコマンドラインから起動する Web UI として動作します。

セッション中、エージェントはあなたが選んだワークスペース内のファイルを読み書きし、コマンドを実行し、作業を委任し、計画を管理できます。このプロジェクトは開発者プレビュー段階にあり、README では互換性を損なう変更が入る可能性があると警告されています。

このガイドでは `npx` で Web UI を起動し、PayPerQ をカスタムモデルプロバイダーとして追加して、エージェントを PayPerQ のモデルで動かします。

## ステップバイステップのセットアップ

### 1. 前提条件

- PayPerQ アカウントと API キー。[ppq.ai](https://ppq.ai) にサインインし、[ppq.ai/api-docs](https://ppq.ai/api-docs) を開いて、「Your API Key」ボックスからキーをコピーします。追加のキーは [ppq.ai/api-keys](https://ppq.ai/api-keys) で作成できます。
- Node.js 24.22.3 以降、または 26.13.1 以降。これらは、npm 上で `@deepseek-ai/dsh` パッケージの `engines` フィールドに記載されているバージョンです。

ターミナルで次のコマンドを実行して、Node.js のバージョンを確認します。

```bash
node -v
```

出力が `v24.22.3` 以上(または `v26.13.1` 以上)であれば問題ありません。

> **注:** DeepSeek Harness の安全に関する注意書きによると、モデルが生成したコマンドを実行する可能性があるため、使い捨ての仮想マシン、コンテナ、または専用環境で、必要最小限の権限で実行することが推奨されています。

### 2. DeepSeek Harness を起動する

エージェントに作業させたいプロジェクトのフォルダーでターミナルを開き、次のコマンドを実行します。

```bash
npx @deepseek-ai/dsh web --no-open
```

1. **Ok to proceed? (y)** npx が `@deepseek-ai/dsh` のインストールを提案します。`y` と入力して Enter を押します。
   ![@deepseek-ai/dsh のインストールを確認する npx](/blog-images/using-deepseek-harness-with-payperq/01-npx-proceed-prompt.png)
2. サーバーが起動し、`dsh web: http://127.0.0.1:3080/?token=...` のような行が表示されます。このターミナルは開いたままにしておきます。
   ![Web UI のアドレスを表示している dsh](/blog-images/using-deepseek-harness-with-payperq/02-server-started.png)

表示されたアドレスをブラウザーで開きます。

> **ヒント:** `--no-open` を付けない場合、README によれば、ローカル起動ではこのコマンドがデフォルトのブラウザーで Web UI を開きます。

### 3. ウェルカムダイアログを閉じる

1. **Preview Notice.** **Continue** をクリックします。
   ![Preview Notice ダイアログ](/blog-images/using-deepseek-harness-with-payperq/04-preview-notice.png)
2. **Get started.** このダイアログには、DeepSeek アカウント用の **Add API Key** と **Sign in** が表示されます。**Add API Key** をクリックし、次のダイアログで **Configure later** をクリックします。PayPerQ は次のステップで追加します。
   ![Get started ダイアログ](/blog-images/using-deepseek-harness-with-payperq/05-get-started-dialog.png)

> **注:** 「Unable to create default workspace. Use Choose workspace to select a folder.」というトーストが表示されても無視してかまいません。ワークスペースはステップ 5 で選択します。

### 4. PayPerQ をモデルプロバイダーとして追加する

このステップでは Web UI を使います。入力したキーは DeepSeek Harness によって保存されるため(ドキュメントによると、キーは書き込み専用で `$DSH_HOME/.credentials.yaml` に保持されます)、環境変数は必要ありません。

1. 左サイドバー下部の **More** をクリックし、**Settings** を選びます。
   ![Settings がある More メニュー](/blog-images/using-deepseek-harness-with-payperq/07-settings-menu.png)
2. **Models** を開き、**Add model provider** をクリックします。
3. カードを **Custom model API** タブに切り替え、各フィールドを入力します。
   - **Provider ID:** `payperq`
   - **Display name:** `PayPerQ`
   - **API protocol:** **OpenAI Chat Completions**
   - **Base URL:** `https://api.ppq.ai/v1`
   - **API key:** `<your PayPerQ API key>`(フィールドはマスク表示されます)
   ![入力済みの Custom model API フォーム](/blog-images/using-deepseek-harness-with-payperq/09-custom-form-filled.png)
4. **Models** の下で **Fetch available models** をクリックします。PayPerQ カタログの検索可能なリストが開き、すべてのモデルにチェックが入っています。
5. **Deselect all** をクリックし、検索ボックスに `deepseek-v4-flash` と入力して、`deepseek/deepseek-v4-flash` にチェックを入れます。
   ![deepseek/deepseek-v4-flash にチェックが入った Choose models リスト](/blog-images/using-deepseek-harness-with-payperq/10-choose-models.png)
6. **Update list** をクリックします。フォームにモデル `deepseek/deepseek-v4-flash`(「DeepSeek V4 Flash 0423」)が表示されます。
7. **Create provider** をクリックします。Models ページの DeepSeek API カードの隣に、**Custom** ラベル付きで **PayPerQ** が表示されます。
   ![Models ページに表示された PayPerQ](/blog-images/using-deepseek-harness-with-payperq/12-provider-created.png)

> **注:** 執筆時点で、`deepseek/deepseek-v4-flash` の料金は入力 1M トークンあたり $0.09495、出力 1M トークンあたり $0.1899 です。最新の料金は [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) を参照してください。

> **注:** このモデルは一例です。PayPerQ のモデル一覧全体は [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) にあります。DeepSeek Harness は **Fetch available models** でそのカタログを読み込みます。そのリストでは、モデル `id` がチェックを入れるモデル名で、カタログの `name` がモデルピッカーに表示されるラベルです。**Add model** を使ってモデル ID を手動で追加することもできます。

### 5. ワークスペースを選ぶ

ワークスペースを選択するまで、セッションのメッセージボックスは使用できません。

1. Settings を閉じ、メッセージボックスの上にある **Choose workspace** をクリックします。
2. **Select Workspace Directory** でプロジェクトのフォルダーをクリックし、**Open** をクリックします。
   ![Select Workspace Directory ダイアログ](/blog-images/using-deepseek-harness-with-payperq/13-select-workspace.png)

### 6. PayPerQ モデルを選ぶ

メッセージボックス右下の **Select model** をクリックします。リストに、**DeepSeek V4 Flash 0423** を含む **PayPerQ** グループが表示されます。それをクリックします。

![PayPerQ と DeepSeek V4 Flash 0423 が表示されたモデルピッカー](/blog-images/using-deepseek-harness-with-payperq/14-model-picker.png)

ボタンの表示が **DeepSeek V4 Flash 0423** に変わります。モデルを選択すると、新しいセッションのデフォルトにもなります。

### 7. テストプロンプトを送信する

ワークスペースのフォルダーに `hello.txt` という名前のファイルを作成し、1 行のテキストを書き込みます。続いて、メッセージボックスに次のプロンプトを入力し、Enter を押します。

```text
Read hello.txt and tell me what it says.
```

エージェントがファイルを読み取り、回答にそのテキストが引用され、その上に「Completed」と表示されます。

![hello.txt を読み取って回答するエージェント](/blog-images/using-deepseek-harness-with-payperq/15-test-answer.png)

これでセットアップは完了です。各リクエストの料金は、[PayPerQ アカウントのアクティビティページ](https://ppq.ai/account-activity)で確認できます。別のモデルを使うには、**Settings → Models** で PayPerQ プロバイダーを編集してモデルを追加し、モデルピッカーで選択してください。

### トラブルシューティング

**プロンプト送信後に `Cannot find module '.../node_modules/openai/index.mjs'`(`PI_AI_ERROR`)が表示される。** 何が起きたか: リクエストが DeepSeek Harness から送信される前にターンが失敗しました。考えられる原因: `npx` のインストールが中断され、npm のキャッシュに不完全なパッケージが残った。対処: Ctrl+C でサーバーを停止し、npm のキャッシュディレクトリ内の `_npx` フォルダーを削除し、もう一度 `npx @deepseek-ai/dsh web --no-open` を実行して、新しいアドレスを開きます。

**Fetch available models が 401 を返す。** 何が起きたか: エンドポイントがキーを拒否しました。考えられる原因: キーの入力ミス、またはキーが無効化された。対処: [ppq.ai/api-docs](https://ppq.ai/api-docs) からキーをもう一度貼り付けます。DeepSeek Harness のドキュメントによると、モデル検出は Bearer キーを付けて `GET {baseURL}/models` を送信します。リストが空のままの場合は、**Add model** でモデル ID を手動で追加してください。

**`UNKNOWN_MODEL`。** 何が起きたか: 選択したモデルが設定されていません。対処: ピッカーで設定済みのモデルを選択するか、不足しているモデルを PayPerQ プロバイダーに追加します(DeepSeek Harness のドキュメントより)。

**メッセージボックスに「Select model」と表示され、入力できない。** 何が起きたか: デフォルトモデルが設定されていないか、そのプロバイダーが削除されました(DeepSeek Harness のドキュメントより)。対処: モデルピッカーでモデルを選択します。

## 問題が発生した場合

PayPerQ サイト右下のカスタマーサポートチャットボット、[Telegram チャンネル](https://t.me/+ZjJDTazIrV0zNDFh)、または [Discord](https://discord.gg/BmMntEShYg) からお問い合わせください。

このガイドはオープンソースです。手順がうまくいかなくなった場合は、[GitHub 上のガイド](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-deepseek-harness-with-payperq.md)を開いて鉛筆アイコンから修正を提案するか、[issue を作成](https://github.com/PayPerQ/ppq-integration-guides/issues)してください。変更は PayPerQ のメンテナーによるレビューの後に公開されます。
