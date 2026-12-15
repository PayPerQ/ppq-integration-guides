## VS Code と GitHub Copilot とは?

Visual Studio Code は、Microsoft が提供する Linux、macOS、Windows 向けの無料コードエディタです (https://code.visualstudio.com)。GitHub Copilot を基盤とする Chat ビューでは、コードについて質問したり、エディタ内でエージェントを実行したりできます。

VS Code では、GitHub Copilot のモデルのほかに、自分で設定したモデルプロバイダーにチャットリクエストを送ることもできます。VS Code のドキュメントには、OpenAI 互換の任意の API に対応する「Custom Endpoint」プロバイダーが記載されており、ここではこれを使って PayPerQ に接続します。

## ステップごとのセットアップ

### 1. 前提条件

- PayPerQ のアカウントと API キー ([ppq.ai/api-docs](https://ppq.ai/api-docs) で取得できます)。
- Linux、macOS、または Windows 上の Visual Studio Code。

### 2. VS Code をインストールする

[code.visualstudio.com](https://code.visualstudio.com) から VS Code をダウンロードしてインストールします。

> **Linux:** 公式ドキュメントでは Debian、RPM、Snap のパッケージが案内されています。Debian または Ubuntu では、`.deb` ファイルをダウンロードして次のコマンドを実行します。

```bash
sudo apt install ./<file>.deb
```

> **macOS / Windows:** [code.visualstudio.com/download](https://code.visualstudio.com/download) のインストーラーを使用します。

VS Code を起動し、Chat ビューを開きます。

### 3. 初回起動時のダイアログに応答する

初回起動時には、2 つのウェルカムダイアログが表示されることがあります。PayPerQ の利用に GitHub アカウントは必要ありません。

1. **Welcome to VS Code** では、GitHub Copilot を使うためのサインインを求められます。**Continue without Signing In** をクリックします。
   ![サインインを促すウェルカムダイアログ](/blog-images/using-vscode-copilot-with-payperq/01-first-run-welcome-dialog.png)
2. **Make It Yours** ではカラーテーマの選択を求められます。好きなテーマを選び (またはハイライトされているものをそのまま使い)、**Get Started** をクリックします。

Chat ビューに「Choose how you want to use Copilot」と表示され、**Add Models** と **Sign In** のボタンが現れます。

![Add Models ボタンのある Chat ビュー](/blog-images/using-vscode-copilot-with-payperq/02-welcome-chat-add-models.png)

### 4. PayPerQ をカスタムエンドポイントとして追加する

Chat ビューで **Add Models** をクリックします (またはコマンドパレットから **Chat: Manage Language Models** を実行します)。空の Language Models エディタが開きます。

そのエディタで **Add Models** をクリックし、**Custom Endpoint** を選択します。VS Code から次の 4 項目が順に尋ねられます。

1. **Group Name**: `PayPerQ` と入力して Enter を押します。これがモデルピッカーに表示される名前になります。
   ![グループ名のプロンプト](/blog-images/using-vscode-copilot-with-payperq/06-group-name-typed.png)
2. **API Key** (「PayPerQ: API Key」): `<your PayPerQ API key>` を貼り付けて Enter を押します。VS Code がキーを保存し、設定ファイルにはそのキーへの参照だけが書き込まれるため、キー自体はファイルに書かれません。
   ![API キーのプロンプト](/blog-images/using-vscode-copilot-with-payperq/07-api-key-prompt-empty.png)
3. **API Type**: **Chat Completions** (ハイライトされている最初の項目) を選択します。
   ![API タイプのプロンプト](/blog-images/using-vscode-copilot-with-payperq/08-api-type-prompt.png)
4. VS Code がモデルのテンプレート付きで `chatLanguageModels.json` を開きます。次のステップでこれを記入します。

### 5. モデルを記入する

開いた `chatLanguageModels.json` ファイルで、モデルエントリの 3 つの空欄 `id`、`name`、`url` を設定します。その他のフィールドは生成されたままにしてください。ファイルは次のようになります (`apiKey` の参照は VS Code が生成するもので、お使いのマシンでは異なります)。

```json
[
	{
		"name": "PayPerQ",
		"vendor": "customendpoint",
		"apiKey": "${input:chat.lm.secret.<generated>}",
		"apiType": "chat-completions",
		"models": [
			{
				"id": "anthropic/claude-haiku-5.5",
				"name": "Claude Haiku 5.5",
				"url": "https://api.ppq.ai/v1/chat/completions",
				"toolCalling": true,
				"vision": true,
				"maxInputTokens": 128000,
				"maxOutputTokens": 16000
			}
		]
	}
]
```

Ctrl+S (macOS では Cmd+S) でファイルを保存します。

![PayPerQ のモデルが入った chatLanguageModels.json](/blog-images/using-vscode-copilot-with-payperq/10-chatLanguageModels-json-filled.png)

> **注:** `anthropic/claude-haiku-5.5` は一例です。執筆時点の料金は、入力 100 万トークンあたり $0.1055、出力 100 万トークンあたり $0.5275 です。最新の料金は [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) をご確認ください。

> **注:** https://api.ppq.ai/v1/models の完全なカタログは別の形式です。別のモデルを使う場合は、その `id` をエントリの `id` にコピーし、`name` には任意のラベルを設定します。`url` は同じままにしてください。VS Code のドキュメントによると、エージェントにはツール呼び出しをサポートするモデルが必要なので、`supported_parameters` に `tools` が含まれるモデルを選び、`toolCalling` を `true` に設定してください。

> **注:** VS Code はデフォルトで `Authorization: Bearer <apiKey>` を送信します。また、ドキュメントによれば、API パスを含む完全なエンドポイント URL を指定する必要があります。

> **ヒント:** コマンドパレットの **Chat: Open Language Models (JSON)** を使えば、このファイルをいつでも開き直せるため、保存場所を覚えておく必要はありません。

### 6. モデルが一覧に表示されることを確認する

コマンドパレット (Ctrl+Shift+P、macOS では Cmd+Shift+P) から **Chat: Manage Language Models** を実行します。一覧に、**Tools** と **Vision** のラベルが付いた **Claude Haiku 5.5** が表示されている必要があります。

![Claude Haiku 5.5 を表示した Language Models の一覧](/blog-images/using-vscode-copilot-with-payperq/11-language-models-list.png)

### 7. モデルを選択してテストプロンプトを送信する

1. Chat 入力欄のモデルピッカー (**Agent** の右にあるアイコン) をクリックします。**PayPerQ** タブの下で **Claude Haiku 5.5** が選択されています。
   ![PayPerQ グループのあるモデルピッカー](/blog-images/using-vscode-copilot-with-payperq/12-model-picker-payperq.png)
2. Chat 入力欄をクリックし、下のプロンプトを入力して Enter を押します。

```text
Reply with the word OK
```

Chat ビューが `OK` と応答します。

![OK と応答する Chat](/blog-images/using-vscode-copilot-with-payperq/13-test-prompt-answer.png)

これでセットアップは完了です。各リクエストにかかった費用は [ppq.ai/account-activity](https://ppq.ai/account-activity) で確認できます。別のモデルを使うには、ステップ 5 と同様に `models` のリストにエントリを追加し、モデルピッカーで選択してください。

### トラブルシューティング

**モデルがピッカーに表示されない。** 発生した事象: VS Code が新しい設定を読み込んでいません。考えられる原因: ファイルが保存されていません。対処: `chatLanguageModels.json` を保存し、それでもモデルが表示されない場合は、VS Code のドキュメントの案内どおり VS Code を再起動します。

**プロンプト送信後に認証エラー (401) が出る。** 発生した事象: PayPerQ がキーを拒否しました (「API key not found or has been revoked」)。考えられる原因: キーが正しく貼り付けられていないか、無効または失効しています。対処: [ppq.ai/api-docs](https://ppq.ai/api-docs) から現在のキーをコピーし、**Chat: Manage Language Models** を実行して再入力するか、プロバイダーを追加し直します。

**エージェントがモデルまたはツール呼び出しの問題を報告する。** 発生した事象: VS Code のドキュメントによると、エージェントにはツール呼び出しをサポートするモデルが必要です。対処: カタログで `supported_parameters` に `tools` が含まれるモデルを選び、`toolCalling` を `true` のままにしてください。

## 問題がある場合は

PayPerQ サイト右下のカスタマーコミュニケーション用チャットボット、[Telegram チャンネル](https://t.me/+ZjJDTazIrV0zNDFh)、または [Discord](https://discord.gg/BmMntEShYg) からお問い合わせください。

このガイドはオープンソースです。手順が使えなくなっている場合は、[GitHub 上のガイド](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vscode-copilot-with-payperq.md)を開いて鉛筆アイコンから修正を提案するか、[issue を作成](https://github.com/PayPerQ/ppq-integration-guides/issues)してください。変更は PayPerQ のメンテナーがレビューした後に公開されます。
