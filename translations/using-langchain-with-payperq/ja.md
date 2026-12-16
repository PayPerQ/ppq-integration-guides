## LangChainとは?

[LangChain](https://www.langchain.com)は、言語モデルを使ったアプリケーションを構築するためのオープンソースのフレームワークです。プロンプト、チャットモデル、ツール、出力パーサーといった共通のビルディングブロックを提供しており、これらをつなげてチェーンやエージェントを作成できます。PythonとJavaScriptの両方で利用できます。

LangChainは、統合パッケージを通じてモデルプロバイダーと通信します。OpenAI向けの統合パッケージである`langchain-openai`はカスタムのベースURLを指定できるため、これを使ってPayPerQに接続します。このガイドではPythonを使用します。

## セットアップ手順

必要なものは、`pip`が使えるPython 3、ターミナル、そしてクレジットのあるPayPerQアカウントです。

### 1. プロジェクトフォルダを作成する

次のコマンドを実行して、フォルダとその中の仮想環境を作成します。

```bash
mkdir payperq-langchain
```

```bash
cd payperq-langchain
```

```bash
python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

プロンプトの先頭に`(.venv)`と表示されます。

> **Windows:** PowerShellでは、`source`コマンドの代わりに`.venv\Scripts\Activate.ps1`で仮想環境を有効化してください。

### 2. LangChainのOpenAI統合パッケージをインストールする

次を実行します。

```bash
pip install langchain-openai
```

出力には、`Successfully installed`で始まり、`langchain-openai`が列挙されている行が表示されます。

### 3. PayPerQのAPIキーを保存する

[ppq.ai/api-docs](https://ppq.ai/api-docs)からAPIキーをコピーし、プレースホルダーの部分をそのキーに置き換えて次のコマンドを実行します。

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

コマンドは何も出力しません。これで、このターミナルから起動するプログラムでキーを利用できるようになります。

> **Windows:** PowerShellでは、`$env:PPQ_API_KEY = "<your PayPerQ API key>"`で設定した変数は現在のウィンドウでのみ有効です。新しいウィンドウでも使えるようにするには、`setx PPQ_API_KEY "<your PayPerQ API key>"`を実行してから新しいターミナルを開いてください。

### 4. モデルを呼び出す

プロジェクトフォルダに`hello.py`という名前のファイルを作成し、次の内容を記述します。

```python
import os
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="claude-sonnet-5.5",
    base_url="https://api.ppq.ai/v1",
    api_key=os.environ["PPQ_API_KEY"],
)

response = llm.invoke("Say hello in one short sentence.")
print(response.content)
```

実行します。

```bash
python hello.py
```

プログラムは、モデルからの1文のあいさつ(例: `Hello, it's nice to meet you!`)を出力します。

> **メモ:** PayPerQはClaudeやオープンモデルを含むすべてのモデルをOpenAIのチャット形式で提供しているため、PayPerQ上のどのチャットモデルでも`ChatOpenAI`が適切なクラスです。

> **ヒント:** ベースURLを指定せずに`ChatOpenAI`を作成している既存のプログラムは、コードを変更する必要がありません。プログラムを起動する環境で、`OPENAI_BASE_URL`を`https://api.ppq.ai/v1`に、`OPENAI_API_KEY`をPayPerQのキーに設定してください。

> **別の方法:** LangChain for JavaScriptでは、`@langchain/openai`から`ChatOpenAI`を作成するときに、アドレスを`configuration: { baseURL: 'https://api.ppq.ai/v1' }`として渡します。

### 5. ストリーミングチェーンを作成する

`chain.py`という名前のファイルを作成し、次の内容を記述します。

```python
import os
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-6-luna",
    base_url="https://api.ppq.ai/v1",
    api_key=os.environ["PPQ_API_KEY"],
)

prompt = ChatPromptTemplate.from_template("Translate to {language}: {text}")
chain = prompt | llm | StrOutputParser()

for chunk in chain.stream({"language": "Spanish", "text": "Good morning, friend."}):
    print(chunk, end="", flush=True)
print()
```

実行します。

```bash
python chain.py
```

プログラムは、モデルが文章を生成するのに合わせて、スペイン語訳の`Buenos días, amigo.`を少しずつ出力します。

これでセットアップは完了です。同じ`llm`オブジェクトはLangChainのツールやエージェントでも使え、コード内のモデルIDは[モデル一覧](https://ppq.ai/models)にある任意のチャットモデルIDに置き換えられます。リクエストとその料金は[ppq.ai/account-activity](https://ppq.ai/account-activity)で確認できます。

### トラブルシューティング

**`Error code: 401`を伴う認証エラー。** 状況: PayPerQがキーを認識しませんでした。考えられる原因: キーの貼り付け時に文字が欠けた、またはこのターミナルで`PPQ_API_KEY`が設定されていません。対処: [ppq.ai/api-docs](https://ppq.ai/api-docs)からキーをもう一度コピーし、手順3をやり直してください。

**`is not a valid model ID`を伴う`Error code: 400`。** 状況: その名前のモデルがPayPerQにはありません。考えられる原因: 入力ミス、または他のプロバイダーのモデルIDを使っています。対処: [モデル一覧](https://ppq.ai/models)に表示されているとおりのIDを使ってください。

**`KeyError: 'PPQ_API_KEY'`。** 状況: プログラムが環境内でキーを見つけられませんでした。考えられる原因: 変数が設定されていない新しいターミナルでプログラムを実行しています。対処: プログラムを実行するターミナルで手順3をやり直してください。

## 問題が発生した場合

PayPerQサイト右下のカスタマーサポート用チャットボット、[Telegramチャンネル](https://t.me/+ZjJDTazIrV0zNDFh)、または[Discord](https://discord.gg/BmMntEShYg)からお問い合わせください。

このガイドはオープンソースです。手順が動作しなくなった場合は、[GitHub上のガイド](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-langchain-with-payperq.md)を開いて鉛筆アイコンから修正を提案するか、[issueを作成](https://github.com/PayPerQ/ppq-integration-guides/issues)してください。変更はPayPerQのメンテナーによるレビュー後に公開されます。
