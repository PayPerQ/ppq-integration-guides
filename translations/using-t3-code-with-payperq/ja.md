## T3 Codeとは?

[T3 Code](https://t3.codes)は、T3 Tools, Inc.が開発したオープンソースのコーディングエージェント用コントロールプレーンです。お使いのマシンにインストールされたエージェント(Claude Code、Codex、OpenCode、Piなど)を実行し、デスクトップアプリ、Webアプリ、モバイルアプリという共通のインターフェースで操作できます。ソースコードはMITライセンスで[GitHub](https://github.com/pingdotgg/t3code)に公開されています。

T3 Code自体はエージェントではなく、インストール済みのエージェントを操作するツールです。このガイドでは、T3 Codeに2つ目のClaude Codeプロバイダーインスタンスを追加し、PayPerQのAnthropic互換エンドポイントに向け、PayPerQのAPIキーをそのインスタンスの環境変数に保存します。これにより、そのインスタンスのスレッドはPayPerQで従量課金されます。

## ステップバイステップのセットアップ

### 1. 前提条件

- PayPerQのアカウントとAPIキー。[ppq.ai/api-docs](https://ppq.ai/api-docs)を開き、「Your API Key」ボックスからキーをコピーします。
- macOS、Windows、またはLinux。T3 Codeのドキュメントでは3つすべてが記載されています。

### 2. T3 Codeをインストールする

ターミナルで**次のコマンドを実行**します。

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

出力の最後は`Installed T3 Code <version>`となり、`t3`コマンドは`~/.local/bin`に配置されます。

> **Windows:** T3 Codeのドキュメントでは、PowerShell用のコマンドとして次が示されています: `irm https://t3.codes/install.ps1 | iex`。

> **別の方法:** T3 Codeはデスクトップアプリとしても提供されています。[t3.codes/download](https://t3.codes/download)からダウンロードするか、macOSでは`brew install --cask t3-code`、Windowsでは`winget install T3Tools.T3Code`を実行してください。以降のステップのプロバイダー設定は、デスクトップアプリでも同じです。

後でターミナルに`t3`が見つからないと表示された場合は、シェルプロファイルで`~/.local/bin`をPATHに追加し、新しいターミナルを開いてください。

> **シェルプロファイル:** macOSのデフォルトシェルはzshで、プロファイルは`~/.zshrc`です。ほとんどのLinuxディストリビューションではbashで、`~/.bashrc`です。WindowsではPowerShellが`$PROFILE`で指定されたファイルを読み込みます。編集後は新しいターミナルを開いてください。

### 3. T3 Codeを起動してWebアプリを開く

サーバーを起動するために、**次のコマンドを実行**します。

```bash
t3 serve
```

ターミナルに`T3 Code server is ready.`と、それに続けて`Pairing URL`が表示されます。**そのPairing URLをブラウザで開いてください。** 開くページは「Set up your agents」というタイトルのWelcomeページです。ターミナルは起動したままにしておきます。

> **ヒント:** `serve`なしで`t3`を実行すると、サーバーが起動し、ブラウザでWebアプリも自動的に開きます。

### 4. WelcomeページからClaude Codeをインストールする

T3 Codeにはインストール済みのエージェントが必要です。Welcomeページで次の手順に従ってください。

1. **Claudeをセットアップする。** **Claude**の横にある**Set up**をクリックします。T3 CodeがClaude Codeをインストールし、バージョン付きで`Installed`と表示します。Claude Codeがすでにインストールされている場合、このインストール手順はスキップされます。
2. **Claudeにサインインする。** 次のステップでは、claude.comでのサインインを求められます。**Cancel**をクリックしてください。次のステップで追加するPayPerQのキーが、このサインインの代わりになります。
   ![Claudeがインストールされ、サインインのステップが表示されているWelcomeページ](/blog-images/using-t3-code-with-payperq/05-claude-installed.png)
3. **アプリに入る。** **Start without an agent**をクリックします。アプリが「What should we work on?」の画面で開きます。

> **注:** WelcomeページではCodexやAntigravityのコマンドラインツールもインストールされる場合があります。このガイドでは不要です。

### 5. PayPerQをプロバイダーとして追加する

サイドバー下部の歯車アイコンから**Settings**を開き、**Providers**を選びます。見出し**Providers**の横、またはプロバイダー一覧の下にある**Add provider**をクリックします。3ステップのダイアログが開きます。

1. **Provider.** **Claude**を選択し、**Next**をクリックします。
   ![Claudeを選択したAdd providerダイアログ](/blog-images/using-t3-code-with-payperq/10-add-provider-claude-selected.png)
2. **Identity.** **Label**に`PayPerQ`と入力します。**Instance ID**は入力済みの値(`claudeAgent_payperq`)のままにして、**Next**をクリックします。
   ![ラベルにPayPerQを入力したIdentityステップ](/blog-images/using-t3-code-with-payperq/12-identity-label.png)
3. **Config.** **CLAUDE_CONFIG_DIR path**に`~/.claude_payperq`と入力します。ほかのフィールドは空のままにして、**Add instance**をクリックします。
   ![CLAUDE_CONFIG_DIR pathを入力したConfigステップ](/blog-images/using-t3-code-with-payperq/14-config-dir-filled.png)

`Provider instance added`というメッセージが表示され、プロバイダー一覧に**PayPerQ**が追加されます。次のステップでキーを追加するまで、ステータスは`Not authenticated`です。

> **注:** T3 Codeのドキュメントが別アカウントや別エンドポイントに推奨しているとおり、設定ディレクトリを分けることで、このインスタンスのログインや設定がほかのClaude Codeインスタンスから分離されます。

### 6. PayPerQのエンドポイントとAPIキーを入力する

プロバイダー一覧で**PayPerQ**を選択し、**Environment** → **Variables**までスクロールして、2つの変数を入力します。**Add variable**をクリックするたびに、名前フィールドと値フィールドを持つ行が1つ追加されます。

1. **1つ目の変数。** **Add variable**をクリックします。名前を`ANTHROPIC_BASE_URL`に、値を次のように設定します。

   ```text
   https://api.ppq.ai
   ```

2. **2つ目の変数。** もう一度**Add variable**をクリックします。名前を`ANTHROPIC_AUTH_TOKEN`に設定し、値として`<your PayPerQ API key>`を貼り付けます。値は入力中、マスク表示されます。
3. **値を保存する。** 値フィールドの外をクリックする(またはTabキーを押す)と、値が保存されます。
   ![APIキーがマスク表示された環境変数](/blog-images/using-t3-code-with-payperq/17-env-vars-filled.png)

これで両方の行に`Stored secret, enter a new value to replace`と表示され、**PayPerQ**カードは`Authenticated · Custom API endpoint`に変わります。

![両方の変数が保存され、PayPerQが認証済みと表示されている](/blog-images/using-t3-code-with-payperq/21-env-vars-saved.png)

> **注:** T3 Codeは新しい変数をデフォルトで機密扱いとし、機密の値を設定とは別に保存します。両方の変数でこのデフォルトのままにしてください。

### 7. プロバイダーを確認してモデルを選ぶ

**Settings**を閉じます。ホームページで**Start without a project**をクリックして新しいスレッドを開きます。メッセージボックス内のモデルボタンをクリックします(新しいスレッドは`Opus 5.5`で始まります)。

ピッカーには、PayPerQインスタンスのClaudeモデルが、それぞれ`PayPerQ`というラベル付きで一覧表示されます(例: `Claude Sonnet 5.5`)。**`Claude Sonnet 5.5`を選択**します。モデルボタンの表示が`Sonnet 5.5`に変わります。

![PayPerQインスタンスのモデルを一覧表示したモデルピッカー](/blog-images/using-t3-code-with-payperq/24-model-picker.png)

> **注:** `Claude Sonnet 5.5`の料金は、執筆時点で入力100万トークンあたり$2.11、出力100万トークンあたり$10.55です。最新の料金は[api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)で確認してください。

> **注:** ピッカーのモデル一覧はT3 Code独自のClaudeモデル名のリストで、ここでは例として表示しています。[api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)にあるPayPerQのカタログは形式が異なります。各エントリの`id`(例: `anthropic/claude-sonnet-5.5`)がモデル名で、`pricing`に料金が入っています。ピッカーに表示されないカタログのモデルを使うには、**Settings** → **Providers** → **PayPerQ**を開き、**Models**の下にある**Add custom model**をクリックして、カタログの`id`を入力し、**Add**をクリックします。すると、そのモデルが`PayPerQ`ラベル付きでピッカーに表示されます。

### 8. テストプロンプトを送信する

メッセージボックスに**次のプロンプトを入力**して、Enterキーを押します。

```text
Reply with the word OK
```

スレッドに回答`OK`が表示され、T3 Codeがスレッドのタイトルを自動的に付けます。

![PayPerQのモデルからOKと回答が返ったスレッド](/blog-images/using-t3-code-with-payperq/26-test-answer.png)

これでセットアップは完了です。これらのリクエストの使用量とコストは[ppq.ai/account-activity](https://ppq.ai/account-activity)で確認できます。別のモデルを使うには、新しいスレッドのモデルボタンでそのモデルを選んでください。

### トラブルシューティング

**PayPerQカードに`Not authenticated · Claude could not authenticate`と表示される。** 何が起きたか: インスタンスに保存されたキーがありません。考えられる原因: `ANTHROPIC_AUTH_TOKEN`の値は入力したものの、フィールドの外をクリックしなかったため、保存されていません。対処: **Settings** → **Providers** → **PayPerQ**を開き、両方の変数を確認します。`ANTHROPIC_AUTH_TOKEN`の行にキーをもう一度入力し、フィールドの外をクリックして、その行に`Stored secret`と表示されることを確認してください。

**インストール後に`t3: command not found`と表示される。** 何が起きたか: ターミナルが`t3`コマンドを見つけられません。考えられる原因: インストーラーが`t3`を置く`~/.local/bin`が、PATHに含まれていません。対処: シェルプロファイルで`~/.local/bin`をPATHに追加し、新しいターミナルを開いてください。

**プロバイダーが表示されない、またはCLIが見つからないと報告される。** 何が起きたか: T3 Codeが、サーバーを実行しているマシン上でエージェントのコマンドを見つけられませんでした。考えられる原因: CLIがインストールされていないか、そのマシンの`PATH`に含まれていません。対処: CLIをインストールするか、T3 Codeのドキュメントに記載されているとおり、**Settings** → **Providers**にあるプロバイダーの設定で**Binary path**を指定してください。

**正常に動作するプロバイダーが、T3 Codeの準備状況チェック中にタイムアウトする。** 何が起きたか: チェックが時間切れになりました。考えられる原因: 処理の遅いマシンでは、デフォルトのプローブ期限より長い時間が必要です。対処: サーバーを停止し、T3 CodeのドキュメントにClaude向けとして記載されているとおり、より長いプローブ期限を指定して再起動してください。

```bash
T3CODE_CLAUDE_PROBE_TIMEOUT_MS=60000 t3 serve
```

## お困りですか?

PayPerQサイト右下のカスタマーサポートチャットボット、[Telegramチャンネル](https://t.me/+ZjJDTazIrV0zNDFh)、または[Discord](https://discord.gg/BmMntEShYg)からお問い合わせください。

このガイドはオープンソースです。手順が使えなくなっていた場合は、[GitHub上のガイド](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-t3-code-with-payperq.md)を開き、鉛筆アイコンから修正を提案するか、[issueを作成](https://github.com/PayPerQ/ppq-integration-guides/issues)してください。変更はPayPerQのメンテナーによるレビュー後に公開されます。
