## Vercel AI SDK とは?

AI SDK は、[Vercel](https://vercel.com) が提供するオープンソースの TypeScript ツールキットで、言語モデルを使ったアプリケーションを構築するためのものです。その `ai` パッケージは、`generateText` や `streamText` などの 1 組の関数を提供し、モデルプロバイダーが異なっても同じように動作します。

プロバイダーは個別のパッケージになっています。`@ai-sdk/openai-compatible` パッケージは、OpenAI のチャット形式に対応するあらゆるサービスに SDK を接続します。PayPerQ にもこの方法で接続します。

## セットアップ手順

`npm` を含む最新の Node.js リリース、ターミナル、そしてクレジットのある PayPerQ アカウントが必要です。

### 1. プロジェクトフォルダを作成する

次のコマンドを実行します。

```bash
mkdir payperq-ai-sdk
```

```bash
cd payperq-ai-sdk
```

```bash
npm init -y
```

```bash
npm pkg set type=module
```

これでフォルダに `package.json` ファイルができます。

### 2. パッケージをインストールする

次を実行します。

```bash
npm install ai @ai-sdk/openai-compatible
```

出力には、`added` で始まり、その後にパッケージ数が続く行が含まれます。

### 3. PayPerQ の API キーを保存する

[ppq.ai/api-docs](https://ppq.ai/api-docs) から API キーをコピーし、プレースホルダーの代わりにそのキーを入れて次のコマンドを実行します。

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

このコマンドは何も出力しません。キーは、このターミナルから起動するプログラムで使えるようになります。

> **Windows:** PowerShell では、`$env:PPQ_API_KEY = "<your PayPerQ API key>"` は現在のウィンドウに限って変数を設定します。新しいウィンドウでも保持するには、`setx PPQ_API_KEY "<your PayPerQ API key>"` を実行してから新しいターミナルを開いてください。

### 4. テキストを生成する

プロジェクトフォルダに `hello.mjs` という名前のファイルを作成し、次の内容を記述します。

```javascript
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { generateText } from 'ai';

const payperq = createOpenAICompatible({
  name: 'payperq',
  baseURL: 'https://api.ppq.ai/v1',
  apiKey: process.env.PPQ_API_KEY,
});

const { text } = await generateText({
  model: payperq('claude-sonnet-5.5'),
  prompt: 'Say hello in one short sentence.',
});
console.log(text);
```

実行します。

```bash
node hello.mjs
```

プログラムは、モデルからの 1 文の挨拶を出力します。たとえば `Hello, it's nice to meet you!` のようなものです。

### 5. 回答をストリーミングする

`stream.mjs` という名前のファイルを作成し、次の内容を記述します。

```javascript
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { streamText } from 'ai';

const payperq = createOpenAICompatible({
  name: 'payperq',
  baseURL: 'https://api.ppq.ai/v1',
  apiKey: process.env.PPQ_API_KEY,
});

const result = streamText({
  model: payperq('gpt-6-luna'),
  prompt: 'Count from 1 to 5, one number per line.',
});
for await (const chunk of result.textStream) {
  process.stdout.write(chunk);
}
console.log();
```

実行します。

```bash
node stream.mjs
```

モデルが書き進めるのに合わせて、1 から 5 までの数字が 1 行ずつ表示されます。

これでセットアップは完了です。`payperq` プロバイダーは、[モデル一覧](https://ppq.ai/models)にあるどのチャットモデル ID も受け付けるため、モデルの切り替えは 1 語を変えるだけで済みます。SDK の `tools` オプションによるツール呼び出しも、他のプロバイダーと同じように動作します。リクエストとその費用は [ppq.ai/account-activity](https://ppq.ai/account-activity) で確認できます。

### トラブルシューティング

**`AI_APICallError: Unauthorized`(ステータスコード 401)。** 何が起きたか: PayPerQ がキーを認識しませんでした。考えられる原因: キーを貼り付けた際に文字が欠けたか、このターミナルで `PPQ_API_KEY` が設定されていません。対処: [ppq.ai/api-docs](https://ppq.ai/api-docs) からキーをもう一度コピーし、手順 3 をやり直してください。

**`AI_APICallError`(`is not a valid model ID`、ステータスコード 400)。** 何が起きたか: PayPerQ にその名前のモデルがありません。考えられる原因: 入力ミス、または他のプロバイダーのモデル ID を使っています。対処: [モデル一覧](https://ppq.ai/models)に表示されているとおりの ID を使ってください。

**`SyntaxError: Cannot use import statement outside a module`。** 何が起きたか: Node.js がそのファイルを古い形式のスクリプトとして扱いました。考えられる原因: ファイル名が `.mjs` で終わっておらず、手順 1 の `npm pkg set type=module` コマンドを省略しています。対処: プロジェクトフォルダでそのコマンドを実行するか、ファイル名が `.mjs` で終わるように変更してください。

## お困りの場合

PayPerQ サイト右下にあるカスタマーサポート用チャットボット、[Telegram チャンネル](https://t.me/+ZjJDTazIrV0zNDFh)、または [Discord](https://discord.gg/BmMntEShYg) からご連絡ください。

このガイドはオープンソースです。手順が動作しなくなった場合は、[GitHub 上のガイド](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vercel-ai-sdk-with-payperq.md)を開いて鉛筆アイコンから修正を提案するか、[issue を作成](https://github.com/PayPerQ/ppq-integration-guides/issues)してください。変更は、PayPerQ のメンテナーがレビューした後に公開されます。
