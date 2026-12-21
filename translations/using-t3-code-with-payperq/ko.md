## T3 Code란?

[T3 Code](https://t3.codes)는 T3 Tools, Inc.에서 만든 오픈소스 코딩 에이전트 컨트롤 플레인입니다. 내 컴퓨터에 설치된 에이전트(Claude Code, Codex, OpenCode, Pi 등)를 실행하고, 데스크톱 앱, 웹 앱, 모바일 앱이라는 하나의 인터페이스로 제공합니다. 소스 코드는 MIT 라이선스로 [GitHub](https://github.com/pingdotgg/t3code)에 공개되어 있습니다.

T3 Code는 에이전트 자체가 아니라, 설치해 둔 에이전트를 구동하는 도구입니다. 이 가이드에서는 T3 Code에 두 번째 Claude Code 프로바이더 인스턴스를 추가하고, PayPerQ의 Anthropic 호환 엔드포인트로 연결한 뒤, PayPerQ API 키를 인스턴스의 환경 변수에 저장합니다. 이렇게 하면 해당 인스턴스의 스레드는 PayPerQ에서 사용량에 따라 과금됩니다.

## 단계별 설정 방법

### 1. 사전 준비

- PayPerQ 계정과 API 키가 필요합니다. [ppq.ai/api-docs](https://ppq.ai/api-docs)를 열고 "Your API Key" 상자에서 키를 복사하세요.
- macOS, Windows 또는 Linux: T3 Code 문서에는 세 가지 운영체제가 모두 나와 있습니다.

### 2. T3 Code 설치

터미널에서 **다음 명령을 실행하세요**:

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

출력은 `Installed T3 Code <version>`(으)로 끝나며, `t3` 명령은 `~/.local/bin`에 설치됩니다.

> **Windows:** T3 Code 문서는 PowerShell용으로 다음 명령을 안내합니다: `irm https://t3.codes/install.ps1 | iex`.

> **대안:** T3 Code는 데스크톱 앱으로도 제공됩니다. [t3.codes/download](https://t3.codes/download)에서 다운로드하거나, macOS에서는 `brew install --cask t3-code`, Windows에서는 `winget install T3Tools.T3Code`을(를) 실행하세요. 이후 단계의 프로바이더 설정은 데스크톱 앱에서도 동일합니다.

나중에 터미널에서 `t3`을(를) 찾을 수 없다고 나오면, 셸 프로필에서 `~/.local/bin`을(를) PATH에 추가한 다음 새 터미널을 여세요.

> **셸 프로필:** macOS의 기본 셸은 zsh이고 프로필은 `~/.zshrc`입니다. 대부분의 Linux 배포판에서는 bash와 `~/.bashrc`를 사용합니다. Windows에서는 PowerShell이 `$PROFILE`이(가) 가리키는 파일을 불러옵니다. 파일을 수정한 뒤에는 새 터미널을 여세요.

### 3. T3 Code 시작 및 웹 앱 열기

서버를 시작하려면 **다음 명령을 실행하세요**:

```bash
t3 serve
```

터미널에 `T3 Code server is ready.`이(가) 출력되고 이어서 `Pairing URL`이(가) 표시됩니다. **해당 Pairing URL을 브라우저에서 여세요.** 열리는 페이지는 "Set up your agents"라는 제목의 Welcome 페이지입니다. 터미널은 계속 실행해 두세요.

> **팁:** `serve` 없이 `t3`을(를) 실행하면 서버가 시작되고 브라우저에서 웹 앱이 자동으로 열립니다.

### 4. Welcome 페이지에서 Claude Code 설치

T3 Code에는 설치된 에이전트가 필요합니다. Welcome 페이지에서 다음 안내를 따르세요:

1. **Set up Claude.** **Claude** 옆의 **Set up**을 클릭합니다. T3 Code가 Claude Code를 설치하고 버전과 함께 `Installed`을(를) 표시합니다. Claude Code가 이미 설치되어 있다면 이 설치 단계는 건너뜁니다.
2. **Claude에 로그인.** 다음 단계에서 claude.com에 로그인하라고 요구합니다. **Cancel**을 클릭하세요. 다음 단계에서 추가할 PayPerQ 키가 이 로그인을 대신합니다.
   ![Claude가 설치되고 로그인 단계가 표시된 Welcome 페이지](/blog-images/using-t3-code-with-payperq/05-claude-installed.png)
3. **앱 진입.** **Start without an agent**를 클릭합니다. 앱이 "What should we work on?" 화면으로 열립니다.

> **참고:** Welcome 페이지에서 Codex와 Antigravity 명령줄 도구도 함께 설치될 수 있습니다. 이 가이드에서는 필요하지 않습니다.

### 5. PayPerQ를 프로바이더로 추가

사이드바 하단의 톱니바퀴 아이콘으로 **Settings**를 열고 **Providers**를 선택합니다. **Providers** 제목 옆이나 프로바이더 목록 아래의 **Add provider**를 클릭합니다. 3단계 대화상자가 열립니다:

1. **Provider.** **Claude**를 선택하고 **Next**를 클릭합니다.
   ![Claude가 선택된 Add provider 대화상자](/blog-images/using-t3-code-with-payperq/10-add-provider-claude-selected.png)
2. **Identity.** **Label**에 `PayPerQ`을(를) 입력합니다. **Instance ID**는 자동으로 채워진 값(`claudeAgent_payperq`) 그대로 두고 **Next**를 클릭합니다.
   ![레이블이 PayPerQ로 입력된 Identity 단계](/blog-images/using-t3-code-with-payperq/12-identity-label.png)
3. **Config.** **CLAUDE_CONFIG_DIR path**에 `~/.claude_payperq`을(를) 입력합니다. 나머지 필드는 비워 두고 **Add instance**를 클릭합니다.
   ![CLAUDE_CONFIG_DIR path가 입력된 Config 단계](/blog-images/using-t3-code-with-payperq/14-config-dir-filled.png)

`Provider instance added` 메시지가 나타나고 프로바이더 목록에 **PayPerQ**가 표시됩니다. 다음 단계에서 키를 추가하기 전까지 상태는 `Not authenticated`입니다.

> **참고:** T3 Code 문서에서 별도의 계정이나 엔드포인트에 권장하는 것처럼, 별도의 설정 디렉터리를 사용하면 이 인스턴스의 로그인과 설정이 다른 Claude Code 인스턴스와 분리됩니다.

### 6. PayPerQ 엔드포인트와 API 키 입력

프로바이더 목록에서 **PayPerQ**를 선택하고 **Environment** → **Variables**까지 스크롤한 다음 두 개의 변수를 입력합니다. **Add variable**을 클릭할 때마다 이름 필드와 값 필드가 있는 행이 추가됩니다.

1. **첫 번째 변수.** **Add variable**을 클릭합니다. 이름을 `ANTHROPIC_BASE_URL`(으)로, 값을 다음과 같이 설정합니다:

   ```text
   https://api.ppq.ai
   ```

2. **두 번째 변수.** **Add variable**을 다시 클릭합니다. 이름을 `ANTHROPIC_AUTH_TOKEN`(으)로 설정하고 값으로 `<your PayPerQ API key>`을(를) 붙여 넣습니다. 입력하는 값은 마스킹되어 표시됩니다.
3. **값 저장.** 값이 저장되도록 값 필드 바깥을 클릭하거나 Tab 키를 누릅니다.
   ![API 키가 마스킹된 환경 변수](/blog-images/using-t3-code-with-payperq/17-env-vars-filled.png)

이제 두 행 모두 `Stored secret, enter a new value to replace`이(가) 표시되고, **PayPerQ** 카드는 `Authenticated · Custom API endpoint`(으)로 바뀝니다.

![두 변수가 모두 저장되고 PayPerQ가 인증됨으로 표시된 화면](/blog-images/using-t3-code-with-payperq/21-env-vars-saved.png)

> **참고:** T3 Code는 새 변수를 기본적으로 민감 정보로 표시하며, 민감한 값은 설정과 별도로 저장합니다. 두 변수 모두 이 기본값을 그대로 두세요.

### 7. 프로바이더 확인 및 모델 선택

**Settings**를 닫습니다. 홈 페이지에서 **Start without a project**를 클릭해 새 스레드를 엽니다. 메시지 입력창의 모델 버튼을 클릭합니다(새 스레드는 `Opus 5.5`에서 시작합니다).

선택기에는 PayPerQ 인스턴스의 Claude 모델이 각각 `PayPerQ` 레이블과 함께 나열됩니다. 예: `Claude Sonnet 5.5`. **`Claude Sonnet 5.5`을(를) 선택하세요.** 그러면 모델 버튼에 `Sonnet 5.5`이(가) 표시됩니다.

![PayPerQ 인스턴스의 모델이 나열된 모델 선택기](/blog-images/using-t3-code-with-payperq/24-model-picker.png)

> **참고:** `Claude Sonnet 5.5`의 가격은 작성 시점 기준으로 입력 토큰 100만 개당 $2.11, 출력 토큰 100만 개당 $10.55입니다. 현재 가격은 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)에서 확인하세요.

> **참고:** 선택기의 모델 목록은 T3 Code 자체의 Claude 모델 이름 목록이며, 여기에는 예시로 표시했습니다. [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)의 PayPerQ 카탈로그는 형식이 다릅니다. 각 항목의 `id`(예: `anthropic/claude-sonnet-5.5`)가 모델 이름이고, `pricing`에 가격이 들어 있습니다. 선택기에 없는 카탈로그 모델을 사용하려면 **Settings** → **Providers** → **PayPerQ**를 열고 **Models** 아래의 **Add custom model**을 클릭한 뒤 카탈로그의 `id`을(를) 입력하고 **Add**를 클릭하세요. 그러면 해당 모델이 `PayPerQ` 레이블과 함께 선택기에 나타납니다.

### 8. 테스트 프롬프트 보내기

메시지 입력창에 **다음 프롬프트를 입력**하고 Enter를 누르세요:

```text
Reply with the word OK
```

스레드에 `OK`(이)라는 답변이 나타나고, T3 Code가 스레드 제목을 자동으로 지정합니다.

![PayPerQ 모델이 OK라고 답한 스레드](/blog-images/using-t3-code-with-payperq/26-test-answer.png)

설정이 완료되었습니다. 이 요청들의 사용량과 비용은 [ppq.ai/account-activity](https://ppq.ai/account-activity)에서 확인하세요. 다른 모델을 사용하려면 새 스레드의 모델 버튼에서 해당 모델을 선택하세요.

### 문제 해결

**PayPerQ 카드에 `Not authenticated · Claude could not authenticate`이(가) 표시됩니다.** 상황: 인스턴스에 저장된 키가 없습니다. 가능한 원인: `ANTHROPIC_AUTH_TOKEN` 값을 입력했지만 필드 바깥을 클릭하지 않아 저장되지 않았습니다. 해결 방법: **Settings** → **Providers** → **PayPerQ**를 열어 두 변수를 확인하고, `ANTHROPIC_AUTH_TOKEN` 행에 키를 다시 입력한 뒤 필드 바깥을 클릭하여 해당 행에 `Stored secret`이(가) 표시되는지 확인하세요.

**설치 후 `t3: command not found`이(가) 나타납니다.** 상황: 터미널에서 `t3` 명령을 찾을 수 없습니다. 가능한 원인: 설치 프로그램이 `t3`을(를) 설치하는 위치인 `~/.local/bin`이(가) PATH에 없습니다. 해결 방법: 셸 프로필에서 `~/.local/bin`을(를) PATH에 추가하고 새 터미널을 여세요.

**프로바이더가 표시되지 않거나 CLI가 없다고 나옵니다.** 상황: T3 Code가 서버를 실행하는 컴퓨터에서 에이전트의 명령을 찾지 못했습니다. 가능한 원인: CLI가 설치되어 있지 않거나 해당 컴퓨터의 `PATH`에 없습니다. 해결 방법: CLI를 설치하거나, T3 Code 문서에 설명된 대로 **Settings** → **Providers**의 프로바이더 설정에서 **Binary path**를 지정하세요.

**정상 작동하는 프로바이더가 T3 Code의 준비 상태 확인 중 시간 초과됩니다.** 상황: 확인 작업이 제한 시간을 초과했습니다. 가능한 원인: 성능이 낮은 컴퓨터는 기본 프로브 제한 시간보다 더 많은 시간이 필요합니다. 해결 방법: 서버를 중지한 뒤, T3 Code 문서가 Claude에 대해 설명하는 대로 더 긴 프로브 제한 시간을 지정하여 다시 시작하세요:

```bash
T3CODE_CLAUDE_PROBE_TIMEOUT_MS=60000 t3 serve
```

## 문제가 있나요?

PayPerQ 사이트 오른쪽 하단의 고객 상담 챗봇, [Telegram 채널](https://t.me/+ZjJDTazIrV0zNDFh) 또는 [Discord](https://discord.gg/BmMntEShYg)로 문의해 주세요.

이 가이드는 오픈소스입니다. 더 이상 작동하지 않는 단계가 있다면 [GitHub의 가이드](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-t3-code-with-payperq.md)를 열어 연필 아이콘으로 수정을 제안하거나 [이슈를 등록](https://github.com/PayPerQ/ppq-integration-guides/issues)해 주세요. 변경 사항은 PayPerQ 메인테이너가 검토한 후 반영됩니다.
