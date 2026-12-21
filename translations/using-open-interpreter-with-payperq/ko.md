## Open Interpreter란?

Open Interpreter는 오픈 소스 터미널 코딩 에이전트입니다. 저장소를 살펴보고, 파일을 수정하고, 명령을 실행하고, diff를 검토하고, 나중에 작업을 이어서 진행할 수 있습니다.

여러 모델 provider와 함께 사용할 수 있습니다. provider와 모델은 설정 파일이나 `/model` 명령으로 선택하며, 워크스페이스를 넘어서는 접근 권한이 필요한 작업을 하기 전에는 먼저 확인을 요청합니다. 이 가이드에서는 PayPerQ를 사용자 지정 OpenAI 호환 provider로 추가하여, 요금제 대신 요청별로 비용을 지불하도록 설정합니다.

## 단계별 설정 방법

### 1. 사전 준비

- PayPerQ 계정과 API 키가 필요합니다. [ppq.ai/api-docs](https://ppq.ai/api-docs)에서 키를 복사하세요.
- macOS, Linux 또는 Windows를 사용할 수 있습니다. 공식 문서에는 macOS, 최신 64비트 Linux 배포판, PowerShell이 있는 Windows가 안내되어 있습니다(WSL도 지원됩니다).

### 2. Open Interpreter 설치

터미널에서 설치 프로그램을 실행합니다.

```bash
curl -fsSL https://www.openinterpreter.com/install | sh
```

설치 프로그램은 사용 중인 플랫폼에 맞는 릴리스를 내려받고, 셸 프로필을 통해 PATH에 `~/.local/bin`를 추가합니다.

> **셸 프로필:** macOS의 기본 셸은 zsh이며 프로필은 `~/.zshrc`입니다. 대부분의 Linux 배포판에서는 bash를 사용하며 `~/.bashrc`입니다. Windows에서는 PowerShell이 `$PROFILE`가 가리키는 파일을 불러옵니다. 파일을 수정한 후에는 새 터미널을 여세요.

> **Windows:** 공식 문서에서는 PowerShell에서 `irm https://www.openinterpreter.com/install.ps1 | iex`로 설치하도록 안내합니다.

새 터미널을 연 다음, 명령을 실행해 설치를 확인합니다.

```bash
interpreter --version
```

`interpreter 0.0.71`(또는 더 최신 버전)이 표시되어야 합니다.

![interpreter --version이 출력한 버전](/blog-images/using-open-interpreter-with-payperq/01-install-version.png)

### 3. PayPerQ를 provider로 추가

Open Interpreter는 `~/.openinterpreter/config.toml`에서 설정을 읽습니다. 이 파일을 편집하고(없으면 새로 만드세요), 아래 줄을 파일 맨 위, 이미 있는 `[section]` 헤더보다 위에 추가합니다.

```toml
model_provider = "ppq"
model = "moonshotai/kimi-k3.1-pro"

[model_providers.ppq]
name = "PayPerQ"
base_url = "https://api.ppq.ai"
env_key = "PPQ_API_KEY"
wire_api = "chat"
```

> **Windows:** `~`는 사용자 폴더이므로 이 파일은 `%USERPROFILE%\.openinterpreter\config.toml`입니다.

> **참고:** `moonshotai/kimi-k3.1-pro`는 예시입니다. `model` 값은 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)의 전체 카탈로그에 있는 항목의 `id` 필드입니다. 카탈로그의 형식은 Open Interpreter의 형식과 다르므로, `id`만 복사하여 `model`에 넣으면 됩니다. 이 글을 작성하는 시점에 이 모델의 가격은 입력 토큰 100만 개당 $0.03165, 출력 토큰 100만 개당 $0.13715입니다. 최신 가격은 카탈로그에서 확인하세요.

`env_key`는 Open Interpreter가 키를 읽어 올 환경 변수의 이름이며, `wire_api = "chat"`는 공식 문서에서 OpenAI 호환 chat-completions provider용으로 안내하는 설정입니다.

### 4. PayPerQ API 키 설정

`env_key`가 가리키는 `PPQ_API_KEY` 변수에 키를 저장하는 명령을 실행합니다. 다음 단계에서 Open Interpreter를 시작할 터미널 창과 같은 창에서 실행하세요.

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

이제 이 터미널 창에 변수가 설정되었고, 다음 단계에서 Open Interpreter를 시작하면 `env_key`를 통해 이 변수를 읽습니다.

> **Windows:** PowerShell에서 `$env:PPQ_API_KEY = "<your PayPerQ API key>"`는 현재 창에만 변수를 설정합니다. 새 창에서도 유지하려면 `setx PPQ_API_KEY "<your PayPerQ API key>"`를 실행한 뒤 새 터미널을 여세요.

### 5. 프로젝트 폴더에서 Open Interpreter 시작

안전하게 읽어도 되는 파일이 있는 폴더로 이동하는 명령을 실행한 다음, 에이전트를 시작합니다.

```bash
cd /path/to/your/project
```

```bash
interpreter
```

나타나는 프롬프트에 순서대로 답하세요.

1. **Trust this folder?** **1. Trust and continue**를 선택하고 Enter를 누릅니다.

헤더에 `model:     ppq moonshotai/kimi-k3.1-pro`가 표시된 메인 화면이 나타나야 합니다.

![ppq provider와 모델이 표시된 Open Interpreter 메인 화면](/blog-images/using-open-interpreter-with-payperq/06-main-screen.png)

> **참고:** 프롬프트 아래에 `2 warnings · f2 to view` 같은 푸터 줄이 나타날 수 있습니다. F2를 눌러 경고를 확인하세요.

### 6. provider와 모델 확인

프롬프트에 다음을 입력하고 Enter를 누릅니다.

```text
/status
```

상태 상자에 `Model: moonshotai/kimi-k3.1-pro`와 `Model provider: ppq`가 표시되어야 합니다.

![모델과 provider가 표시된 /status 출력](/blog-images/using-open-interpreter-with-payperq/09-status.png)

### 7. 테스트 프롬프트 보내기

에이전트가 폴더 안의 파일을 읽도록 요청을 입력합니다. 이 예시는 프로젝트 폴더에 `hello.txt` 파일이 있다고 가정합니다.

```text
Read hello.txt and tell me the secret word
```

Open Interpreter가 파일을 읽기 위해 `Would you like to run the following command?`라고 물으면 **1. Yes, proceed (y)**를 선택하세요.

에이전트가 파일을 읽고 PayPerQ 모델로 답변합니다. 예를 들어 `hello.txt`에 그 문장이 들어 있다면 `The secret word is pineapple.`라고 답합니다.

![hello.txt를 읽고 답변하는 Open Interpreter](/blog-images/using-open-interpreter-with-payperq/12-answer.png)

설정이 완료되었습니다. `/status`를 다시 실행하면 세션의 토큰 사용량을 볼 수 있고, [ppq.ai/account-activity](https://ppq.ai/account-activity)에서 각 요청의 비용을 확인할 수 있습니다. 카탈로그의 다른 모델을 사용하려면 `~/.openinterpreter/config.toml`의 `model`를 변경하세요.

### 문제 해결

**설치 후 `interpreter: command not found`.** 상황: 터미널의 PATH에 아직 `~/.local/bin`가 없습니다. 예상 원인: 설치 프로그램이 셸 프로필을 수정하기 전에 터미널을 열었습니다. 해결: 새 터미널을 열고 `interpreter --version`를 다시 실행하세요.

**메인 화면 대신 로그인 화면("Sign in with ChatGPT" / "Provide your own API key")이 나타납니다.** 상황: PayPerQ provider가 인식되지 않았습니다. 해결: `~/.openinterpreter/config.toml`를 열어 3단계의 provider 블록이 들어 있는지 확인하세요. TOML에서는 `[section]` 헤더 아래에 적은 키가 해당 섹션에 속하므로, `model_provider` 줄과 `model` 줄은 모든 `[section]` 위, 파일 맨 위에 있어야 합니다. 그런 다음 `interpreter`를 다시 시작하세요.

## 문제가 있나요?

PayPerQ 사이트 오른쪽 아래의 고객 문의 챗봇, [Telegram 채널](https://t.me/+ZjJDTazIrV0zNDFh) 또는 [Discord](https://discord.gg/BmMntEShYg)로 문의해 주세요.

이 가이드는 오픈 소스입니다. 어떤 단계가 더 이상 동작하지 않는다면 [GitHub의 가이드](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-open-interpreter-with-payperq.md)를 열어 연필 아이콘으로 수정을 제안하거나 [이슈를 등록](https://github.com/PayPerQ/ppq-integration-guides/issues)해 주세요. 변경 사항은 PayPerQ 담당자가 검토한 후 반영됩니다.
