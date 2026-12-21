## Anthropic SDK とは

Anthropic SDK は、[Anthropic](https://www.anthropic.com) が Messages API 向けに提供している公式クライアントライブラリです。Python 向けには `anthropic`、TypeScript および JavaScript 向けには `@anthropic-ai/sdk` として公開されており、リクエスト、ストリーミング、リトライ、型付きレスポンスを処理してくれます。

PayPerQ は同じ Messages API を `https://api.ppq.ai` で提供しているため、SDK 向けに書かれたコードは、ベース URL と API キーを変更するだけで PayPerQ 上で動作します。このガイドでは Python を使用します。

## セットアップ手順

必要なものは、`pip` を備えた Python 3、ターミナル、そしてクレジットのある PayPerQ アカウントです。

### 1. プロジェクトフォルダを作成する

次のコマンドを実行して、フォルダとその中の仮想環境を作成します。

```bash
mkdir payperq-anthropic
```

```bash
cd payperq-anthropic
```

```bash
python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

これでプロンプトの先頭に `(.venv)` が表示されます。

> **Windows:** PowerShell では、`source` コマンドの代わりに `.venv\Scripts\Activate.ps1` で環境を有効化します。

### 2. SDK をインストールする

次を実行します。

```bash
pip install anthropic
```

出力には、`Successfully installed` で始まり `anthropic` を含む行が表示されます。

### 3. PayPerQ の API キーを保存する

[ppq.ai/api-docs](https://ppq.ai/api-docs) から API キーをコピーし、プレースホルダーの部分をそのキーに置き換えて次のコマンドを実行します。

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

コマンドは何も出力しません。これで、このターミナルから起動するプログラムでキーを利用できるようになります。

> **Windows:** PowerShell では、`$env:PPQ_API_KEY = "<your PayPerQ API key>"` は現在のウィンドウに対してのみ変数を設定します。新しいウィンドウでも保持するには、`setx PPQ_API_KEY "<your PayPerQ API key>"` を実行してから新しいターミナルを開いてください。

### 4. メッセージを送信する

プロジェクトフォルダに `hello.py` という名前のファイルを作成し、次の内容を記述します。

```python
import os
from anthropic import Anthropic

client = Anthropic(
    base_url="https://api.ppq.ai",
    api_key=os.environ["PPQ_API_KEY"],
)

message = client.messages.create(
    model="claude-sonnet-5.5",
    max_tokens=200,
    messages=[{"role": "user", "content": "Say hello in one short sentence."}],
)
print(message.content[0].text)
```

実行します。

```bash
python hello.py
```

プログラムは、モデルからの 1 文のあいさつ（例: `Hello, nice to meet you!`）を出力します。

> **注意:** ベース URL の末尾に `/v1` は付けません。SDK が `/v1/messages` を自動的に追加します。

> **別の方法:** TypeScript SDK でも同じ 2 つの設定を使用します: `new Anthropic({ baseURL: 'https://api.ppq.ai', apiKey: process.env.PPQ_API_KEY })`。

> **ヒント:** `Anthropic()` でクライアントを作成している既存のプログラムは、コードを変更する必要がありません。プログラムを起動する環境で、`ANTHROPIC_BASE_URL` を `https://api.ppq.ai` に、`ANTHROPIC_API_KEY` をお使いの PayPerQ キーに設定してください。

### 5. 回答をストリーミングする

`stream.py` という名前のファイルを作成し、次の内容を記述します。

```python
import os
from anthropic import Anthropic

client = Anthropic(
    base_url="https://api.ppq.ai",
    api_key=os.environ["PPQ_API_KEY"],
)

with client.messages.stream(
    model="claude-sonnet-5.5",
    max_tokens=300,
    messages=[{"role": "user", "content": "Count from 1 to 5, one number per line."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
print()
```

実行します。

```bash
python stream.py
```

モデルが書き進めるのに合わせて、1 から 5 までの数字が 1 行ずつ表示されます。

これでセットアップは完了です。別の Claude モデルを使うには、`claude-sonnet-5.5` を[モデル一覧](https://ppq.ai/models)にある ID（例: `claude-opus-5.5`）に置き換えてください。リクエストとその費用は [ppq.ai/account-activity](https://ppq.ai/account-activity) で確認できます。

### トラブルシューティング

**`NotFoundError: 404`（`Cannot POST /v1/v1/messages` 付き）。** 何が起きたか: リクエストが存在しないパスに送られました。考えられる原因: ベース URL の末尾が `/v1` になっています。対処: ベース URL を `https://api.ppq.ai` に設定し、その後ろには何も付けないでください。

**`AuthenticationError: 401 API key not found or has been revoked`。** 何が起きたか: PayPerQ がキーを認識できませんでした。考えられる原因: キーの貼り付け時に文字が欠けたか、このターミナルで `PPQ_API_KEY` が設定されていません。対処: [ppq.ai/api-docs](https://ppq.ai/api-docs) からキーを再度コピーし、手順 3 をやり直してください。

**`BadRequestError: 400`（`is not a valid model ID` 付き）。** 何が起きたか: その名前のモデルは PayPerQ にありません。考えられる原因: 入力ミス、または他のプロバイダーのモデル ID を使っています。対処: [モデル一覧](https://ppq.ai/models)に表示されているとおりの ID を使用してください。

**`KeyError: 'PPQ_API_KEY'`。** 何が起きたか: プログラムが環境内でキーを見つけられませんでした。考えられる原因: その変数が設定されていない新しいターミナルでプログラムを実行しています。対処: プログラムを実行するターミナルで手順 3 をやり直してください。

## 問題がある場合

PayPerQ サイト右下のカスタマーサポートチャットボット、[Telegram チャンネル](https://t.me/+ZjJDTazIrV0zNDFh)、または [Discord](https://discord.gg/BmMntEShYg) からお問い合わせください。

このガイドはオープンソースです。動作しなくなった手順がある場合は、[GitHub 上のガイド](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-anthropic-sdk-with-payperq.md)を開き、鉛筆アイコンから修正を提案するか、[issue を作成](https://github.com/PayPerQ/ppq-integration-guides/issues)してください。変更は PayPerQ のメンテナーによるレビューを経て公開されます。
