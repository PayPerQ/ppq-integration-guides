## Warpとは?

Warpは、Warp社(https://www.warp.dev)が提供する、エージェントを内蔵したターミナルです。通常のターミナルと同じようにコマンドを実行でき、同じウィンドウ内で自然言語を使ってエージェントと対話できます。

Warpのドキュメントには、カスタム推論エンドポイントについての説明があります。これは、ローカルで実行されるWarpエージェントを、OpenAI互換の任意のエンドポイントに接続するための設定です。リクエストはWarpのサーバー経由でルーティングされるため、エンドポイントは公開URLで到達可能である必要があります。`https://api.ppq.ai`はこの条件を満たしています。

## セットアップ手順

### 1. 前提条件

- PayPerQのアカウントとAPIキー([ppq.ai/api-docs](https://ppq.ai/api-docs)で取得できます)。
- Warpのアカウント。Warpのドキュメントでは、macOS(IntelおよびApple silicon)、Windows(x86_64およびARM64)、Linux(x86_64およびARM64)がサポート対象として記載されています。

### 2. Warpをインストールする

DebianまたはUbuntuで、`.deb`パッケージをインストールするコマンドを実行します。[app.warp.dev/download?package=deb](https://app.warp.dev/download?package=deb)からx64パッケージをダウンロードし、ファイルがあるフォルダで次を実行してください。

```
sudo apt install ./<file>.deb
```

期待される結果:`warp-terminal`がインストールされ、アプリケーションメニューにWarpが表示されます。

> **macOS:** Warpのドキュメントによると、[warp.dev/download](https://www.warp.dev/download)からWarpをダウンロードして「アプリケーション」フォルダにドラッグするか、`brew install --cask warp`を実行します。

> **Windows:** Warpのドキュメントによると、[warp.dev/download](https://www.warp.dev/download)からインストーラーをダウンロードするか、PowerShellで`winget install Warp.Warp`を実行します。

> **Linux:** Fedora、Arch、その他のディストリビューションについては、[Warpのインストールページ](https://docs.warp.dev/getting-started/quickstart/installation-and-setup/)にある選択肢をご覧ください。

### 3. Warpを起動してサインインする

アプリケーションメニューからWarpを起動します。初回起動時の画面には、次の順番で対応してください。

1. **Welcome to Warp:** **Get started**をクリックします。
2. **Customize your Warp:** タブのスタイル、ツールパネル、コードレビューが表示されます。最初の2つの画面でそれぞれ**Next**をクリックします。
3. **Create an account:** **Continue**をクリックし、Warpアカウントでサインインします。
   ![SkipとContinueが表示されているWarpのCreate an account画面](/blog-images/using-warp-with-payperq/03-create-account.png)

> **注意:** **Skip**を選ぶと、「Continue without signing in? Without an account, you won't have access to Warp's AI features.」(サインインせずに続行しますか?アカウントがないと、WarpのAI機能は利用できません。)と表示されます。エージェントを使うにはサインインしてください。

![サインインをスキップしたときに表示されるダイアログ](/blog-images/using-warp-with-payperq/04-continue-without-signing-in.png)

期待される結果:Warpのウィンドウが開き、セッションが始まります。次のステップである、PayPerQをカスタム推論エンドポイントとして追加する方法は、[Warpのカスタム推論エンドポイントのドキュメント](https://docs.warp.dev/agents/inference/custom-inference-endpoint/)で説明されています。PayPerQのモデルを使い始めると、利用状況とコストは[ppq.ai/account-activity](https://ppq.ai/account-activity)で確認できます。

## トラブルシューティング

### Warpが起動せず、`libasound.so.2`が見つからないと表示される

原因:ALSAサウンドライブラリがインストールされていません。最小構成のUbuntuやDebianでは起こることがあります。対処:`sudo apt install libasound2t64`を実行し(古いリリースではパッケージ名が`libasound2`です)、その後Warpを再度起動してください。

### Warpに「Without an account, you won't have access to Warp's AI features」と表示される

原因:サインインをスキップしました。対処:Warpアカウントでサインインしてください。エージェントなどのAI機能を使うにはサインインが必要です。

## お困りですか?

PayPerQサイト右下のカスタマーサポート用チャットボット、[Telegramチャンネル](https://t.me/+ZjJDTazIrV0zNDFh)、または[Discord](https://discord.gg/BmMntEShYg)からお問い合わせください。

このガイドはオープンソースです。手順が動作しなくなった場合は、[GitHub上のガイド](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-warp-with-payperq.md)を開き、鉛筆アイコンから修正を提案するか、[issueを作成](https://github.com/PayPerQ/ppq-integration-guides/issues)してください。変更は、PayPerQのメンテナーがレビューした後に公開されます。
