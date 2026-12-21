## Codewhale이란?

[Codewhale](https://codewhale.net)은 데스크톱과 터미널에서 사용할 수 있는 Rust 기반의 오픈소스 코딩 에이전트입니다. Codewhale 사이트는 이 도구가 어떤 모델과도 함께 작동한다고 설명합니다. 내장 제공업체, OpenAI 호환 엔드포인트, 또는 내 컴퓨터에 있는 모델을 사용할 수 있고, 턴 사이에 모델을 바꿀 수도 있습니다. 내 저장소에서 실행되며 Codewhale 계정이 필요하지 않습니다.

PayPerQ는 OpenAI 호환 API를 제공하므로 Codewhale이 이를 모델 제공업체로 사용할 수 있습니다. 이 가이드는 터미널 앱과, `https://api.ppq.ai/v1`를 가리키도록 설정한 내장 `openai` 제공업체를 사용합니다.

## 단계별 설정

### 1. 사전 준비

- PayPerQ 계정과 API 키가 필요합니다. [ppq.ai/api-docs](https://ppq.ai/api-docs)를 열어 "Your API Key" 상자에서 키를 복사하세요.
- Codewhale의 [설치 페이지](https://codewhale.net/en/install)에 따르면 macOS 13 이상, Linux x64 또는 Windows(터미널 앱)에서 Codewhale을 사용할 수 있습니다.

### 2. Codewhale 설치

터미널에서 다음 명령을 실행하세요.

```bash
curl -fsSL https://codewhale.net/install.sh | sh
```

설치 프로그램은 `codewhale` 명령을 `~/.local/bin`에 설치합니다. 설치 후에도 명령을 찾을 수 없다면 문제 해결을 참고하세요.

> **셸 프로필:** macOS의 기본 셸은 zsh이며 프로필은 `~/.zshrc`입니다. 대부분의 Linux 배포판에서는 bash와 `~/.bashrc`를 사용합니다. Windows에서는 PowerShell이 `$PROFILE`이 가리키는 파일을 불러옵니다. 파일을 수정한 뒤에는 새 터미널을 여세요.

> **Windows:** Codewhale 설치 페이지는 PowerShell용으로 다음 명령을 안내합니다: `winget install --id HunterBown.CodeWhale --exact --source winget`. 창을 닫고 PowerShell을 다시 연 다음, 이어지는 명령을 계속 실행하세요.

새 터미널을 열고 다음 명령을 실행해 설치를 확인하세요.

```bash
codewhale --version
```

그러면 `codewhale 0.10.5` 뒤에 괄호로 감싼 짧은 커밋 ID가 출력됩니다(버전 번호는 더 높을 수 있습니다).

### 3. Codewhale이 PayPerQ를 사용하도록 설정

다음 명령을 차례로 실행하세요. 각 명령은 Codewhale의 설정 파일에 값을 하나씩 기록하고 `set <key>`를 출력합니다.

내장 OpenAI 호환 제공업체를 사용하도록 설정하는 명령을 실행하세요.

```bash
codewhale config set provider openai
```

PayPerQ 엔드포인트를 설정하는 명령을 실행하세요.

```bash
codewhale config set providers.openai.base_url https://api.ppq.ai/v1
```

모델을 설정하는 명령을 실행하세요.

```bash
codewhale config set default_text_model moonshotai/kimi-k3.1-pro
```

> **참고:** 이 글을 작성하는 시점에 `moonshotai/kimi-k3.1-pro`의 가격은 입력 토큰 100만 개당 $2.11, 출력 토큰 100만 개당 $10.55입니다. 현재 가격은 [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)에서 확인하세요.

> **참고:** 이는 예시 모델 하나일 뿐입니다. [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)의 카탈로그에는 `id` 필드에 사용할 수 있는 모든 모델 ID가 나와 있으며, Codewhale은 그 ID를 모델 이름으로 받습니다. Codewhale의 에이전트는 도구를 호출하므로 `supported_parameters`에 `tools`가 포함된 모델을 고르세요.

Codewhale의 설정 파일에 키를 저장하는 명령을 실행하세요. 자리 표시자는 내 키로 바꾸세요.

```bash
codewhale config set providers.openai.api_key "<your PayPerQ API key>"
```

이 명령은 키를 화면에 보여 주지 않고 `set providers.openai.api_key`를 출력합니다.

> **참고:** Codewhale은 다음 순서로 키를 찾으며, 가장 먼저 일치하는 것을 사용합니다. 명령줄의 `--api-key`, `~/.codewhale/config.toml`의 `api_key`, `codewhale auth set`이 기록한 비밀 저장소, 그리고 제공업체의 환경 변수(`OPENAI_API_KEY`) 순서입니다. 문서에 따르면 새 환경 변수를 export해도 이전에 저장된 키는 대체되지 않습니다.

### 4. 활성 제공업체와 모델 확인

Codewhale이 키를 어떤 출처에서 가져오는지 확인하는 명령을 실행하세요.

```bash
codewhale auth status --provider openai
```

`route: https://api.ppq.ai/v1`, `model: moonshotai/kimi-k3.1-pro`, `active source: config`이 표시되고 그 뒤에 키의 마지막 네 글자가 보여야 합니다.

### 5. Codewhale을 시작하고 테스트 프롬프트 보내기

프로젝트 폴더로 이동한 다음(git 저장소일 필요는 없습니다) Codewhale을 시작하는 명령을 실행하세요.

```bash
codewhale
```

Codewhale이 시작되면 다음 단계를 순서대로 따르세요.

1. **Trust this workspace?** Codewhale이 폴더 안의 지침과 파일을 사용해도 되는지 물으면 **1**(trust and continue)을 누르세요.
   ![작업 공간을 신뢰할지 묻는 Codewhale 화면](/blog-images/using-codewhale-with-payperq/19-trust-workspace.png)
2. 입력 상자가 열리고, 그 아래 하단 표시줄에 `OpenAI-compatible · moonshotai/kimi-k3.1-pro`가 표시됩니다. 입력 상자에 다음 명령을 입력하고 Enter를 누르세요.

   ```text
   /status
   ```

   `Route:` 줄에는 `openai · moonshotai/kimi-k3.1-pro`가 표시되어야 합니다.

   ![요청 경로를 보여 주는 Codewhale /status 화면](/blog-images/using-codewhale-with-payperq/21-status.png)
3. 입력 상자에 다음 프롬프트를 입력하고 Enter를 누르세요. `calc.py`는 폴더에 있는 작은 파일로 바꾸세요.

   ```text
   Read calc.py and tell me in one sentence what it does. Do not edit anything.
   ```

   Codewhale이 파일을 읽고 채팅에서 그 파일이 하는 일을 한 문장으로 설명해 줍니다.

   ![PayPerQ를 통해 응답하는 Codewhale 화면](/blog-images/using-codewhale-with-payperq/22-test-prompt-answer.png)

설정이 완료되었습니다. 각 요청의 사용량과 비용은 [ppq.ai/account-activity](https://ppq.ai/account-activity)에서 확인하세요. 다른 모델을 고르려면 카탈로그의 ID와 함께 `codewhale config set default_text_model <model ID>`를 실행하거나 Codewhale 안에서 `/model`를 입력하세요(Codewhale 문서는 세션 중 모델을 선택하는 명령으로 `/model`를 안내합니다).

### 문제 해결

**설치 후 `codewhale: command not found`가 나타납니다.** 상황: 설치할 때 사용한 셸이 PATH 줄을 아직 읽어 들이지 못했습니다. 가능한 원인: 설치 프로그램이 셸의 시작 파일에 `~/.local/bin`를 추가했지만, 이미 열려 있는 셸은 이 파일을 다시 읽지 않습니다. 해결 방법: 새 터미널을 열거나, 설치 페이지의 안내대로 같은 셸에서 `export PATH="$HOME/.local/bin:$PATH"; hash -r`를 실행하세요.

**하단 표시줄에 `model not connected`가 표시되고 메시지가 대기열에 쌓입니다.** 상황: Codewhale에 현재 경로에서 사용할 키가 없습니다. 가능한 원인: 키를 `codewhale auth set`로 저장했는데, `openai` 제공업체의 사용자 지정 엔드포인트는 이 키를 사용하지 않습니다. 해결 방법: `codewhale config set providers.openai.api_key "<your PayPerQ API key>"`로 설정 파일에 키를 저장한 다음 Codewhale을 다시 시작하세요.

**프롬프트를 보낸 뒤 `401 Invalid API key`가 나타납니다.** 상황: PayPerQ가 키를 거부했습니다. 가능한 원인: 키를 잘못 입력했거나, 우선순위가 더 높은 출처에 다른 키가 저장되어 있습니다(3단계의 참고 참조). 해결 방법: `codewhale auth status --provider openai`를 실행해 어떤 출처가 활성 상태인지 확인한 다음, 올바른 키를 다시 저장하거나 저장된 키를 `codewhale auth clear --provider openai`로 지우세요.

## 문제가 있나요?

PayPerQ 사이트 오른쪽 아래의 고객 문의 챗봇, [Telegram 채널](https://t.me/+ZjJDTazIrV0zNDFh) 또는 [Discord](https://discord.gg/BmMntEShYg)로 문의해 주세요.

이 가이드는 오픈소스입니다. 더 이상 작동하지 않는 단계가 있다면 [GitHub의 가이드](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-codewhale-with-payperq.md)를 열어 연필 아이콘으로 수정을 제안하거나 [이슈를 등록](https://github.com/PayPerQ/ppq-integration-guides/issues)해 주세요. 변경 사항은 PayPerQ 관리자의 검토를 거친 뒤 반영됩니다.
