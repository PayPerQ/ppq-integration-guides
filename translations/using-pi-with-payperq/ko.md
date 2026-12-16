## Pi란?

Pi는 Earendil Inc.에서 만든 터미널 기반 코딩 에이전트입니다(https://pi.dev). 프로젝트 폴더에서 Pi를 시작하고 작업을 입력하면, Pi가 각 동작을 보여 주면서 파일을 읽고, 검색하고, 명령을 실행하고, 파일을 수정합니다.

Pi는 프로바이더를 통해 모델에 연결합니다. 내장 프로바이더 외에도, OpenAI 호환 엔드포인트처럼 Pi가 이미 지원하는 API를 사용하는 엔드포인트라면 무엇이든 사용할 수 있습니다. 이 가이드는 바로 이 방식으로 Pi를 PayPerQ에 연결합니다.

## 단계별 설정

### 1. 사전 준비

- PayPerQ 계정과 API 키: [ppq.ai/api-docs](https://ppq.ai/api-docs)에서 키를 복사하세요.
- Node.js 22.19 이상. Pi 문서에 요구 사항으로 명시되어 있으며, Node.js가 없으면 다음 단계의 설치 프로그램이 설치해 줄 수 있습니다.
- macOS, Linux 또는 Windows: Pi 문서에 각 운영체제별 설치 프로그램이 안내되어 있습니다.

### 2. Pi 설치

터미널에서 설치 프로그램을 실행합니다.

```bash
curl -fsSL https://pi.dev/install.sh | sh
```

설치 프로그램이 몇 가지를 물어봅니다.

1. **Install Node.js?** Node.js 22.19 이상이 없으면 설치 프로그램이 설치를 제안합니다. Enter를 눌러 수락하세요.
2. **Install Pi?** 설치 경로가 표시됩니다: `Pi will install to ~/.pi/agent/bin/pi` (홈 폴더는 전체 경로로 표시됩니다). Enter를 눌러 기본값을 수락하세요: `y`
3. **Add Pi to your PATH?** 설치 프로그램이 셸 프로필에 다음 경로를 추가할지 묻습니다: `~/.pi/agent/bin` Enter를 눌러 수락하세요.
   ![Pi를 PATH에 추가할지 묻는 설치 프로그램](/blog-images/using-pi-with-payperq/05-installer-path-prompt.png)
4. **Start pi now?** **n**을 입력하고 Enter를 누르세요. 먼저 PayPerQ를 설정해야 합니다.

> **셸 프로필:** macOS의 기본 셸은 zsh이며 프로필은 `~/.zshrc`입니다. 대부분의 Linux 배포판에서는 bash를 사용하며 프로필은 `~/.bashrc`입니다. Windows에서는 PowerShell이 `$PROFILE`이 가리키는 파일을 불러옵니다. 파일을 수정한 후에는 새 터미널을 여세요.

> **Windows:** Pi 문서는 Windows용으로 다음 설치 프로그램을 안내합니다: `powershell -c "irm https://pi.dev/install.ps1 | iex"`

새 터미널을 열고 버전 확인 명령을 실행하세요.

```bash
pi --version
```

버전 번호가 출력됩니다. 예: `1.10.0`

> **대안:** Node.js 22.19 이상이 있다면 npm으로 설치할 수도 있습니다: `npm install -g --ignore-scripts @earendil-works/pi-coding-agent`

### 3. PayPerQ를 프로바이더로 추가

파일 `~/.pi/agent/models.json`을 만드세요(`~/.pi/agent` 폴더가 없으면 먼저 만드세요). 내용은 다음과 같습니다.

```json
{
  "providers": {
    "ppq": {
      "name": "PayPerQ",
      "baseUrl": "https://api.ppq.ai/v1",
      "api": "openai-completions",
      "models": [
        { "id": "upstage/solar-mini-4-5", "name": "Solar Mini 4.5" },
        { "id": "openai/gpt-oss-20b", "name": "GPT-OSS 20B" }
      ]
    }
  }
}
```

> **Windows:** `~`는 사용자 폴더이므로, 이 파일의 경로는 `%USERPROFILE%\.pi\agent\models.json`입니다.

> **참고:** 작성 시점 기준으로 `upstage/solar-mini-4-5`의 가격은 입력 토큰 100만 개당 $0.01055, 출력 토큰 100만 개당 $0.0422입니다. 최신 가격은 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)에서 확인하세요.

> **참고:** 이 두 모델은 예시입니다. Pi의 `models.json` 형식은 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)에 있는 PayPerQ 카탈로그와 다릅니다. 카탈로그에서 모델의 `id` 값을 `id` 항목에 복사하고, `name` 값은 원하는 대로 정하세요. Pi의 에이전트는 도구 호출을 사용하므로, `supported_parameters` 항목에 `tools`이 포함된 모델을 고르세요.

`ppq`는 다음 단계에서 사용할 프로바이더 ID입니다. `api` 설정은 Pi가 OpenAI 방식의 chat completion 요청을 `baseUrl` 주소로 보내도록 지정합니다.

### 4. PayPerQ API 키 저장

`ppq` 프로바이더용 키를 저장하는 명령을 실행하세요.

```bash
pi auth login ppq --api-key
```

1. **Enter API key:** `<your PayPerQ API key>` 값을 붙여 넣고 Enter를 누르세요. 입력하거나 붙여 넣는 동안 화면에는 아무것도 표시되지 않습니다.
   ![API 키를 묻는 Pi, 입력 내용은 숨겨짐](/blog-images/using-pi-with-payperq/09-auth-login-key-entered.png)

저장이 끝나면 Pi가 다음 메시지로 확인해 줍니다: `Saved API key for PayPerQ. Credentials saved to ~/.pi/agent/auth.json` (홈 폴더는 전체 경로로 표시됩니다).

![키가 저장되었음을 확인해 주는 Pi](/blog-images/using-pi-with-payperq/10-auth-login-saved.png)

> **참고:** Pi 문서에 따르면 여러 인증 정보 소스가 설정된 경우 Pi는 런타임 `--api-key`을 가장 먼저 사용하고, 그다음 저장된 `auth.json` 인증 정보, `models.json`의 `apiKey`, 마지막으로 프로바이더의 환경 변수 순으로 사용합니다. 여기에 저장한 키는 `models.json`의 `apiKey`나 환경 변수보다 먼저 사용됩니다.

### 5. Pi가 모델을 인식하는지 확인

`ppq` 프로바이더로 필터링한 모델 목록을 실행하세요.

```bash
pi --list-models ppq
```

표의 `provider` 열에 `ppq` 값이 표시된 두 모델이 나타납니다: `upstage/solar-mini-4-5`, `openai/gpt-oss-20b`

![두 개의 PayPerQ 모델을 보여 주는 pi --list-models](/blog-images/using-pi-with-payperq/17-list-models-final.png)

### 6. Pi를 시작하고 모델 선택

프로젝트 폴더를 만들거나 해당 폴더로 이동하세요.

```bash
cd /path/to/your/project
```

그런 다음 Pi를 시작합니다.

```bash
pi
```

Pi가 입력 편집기와, 폴더 및 활성 모델을 보여 주는 푸터가 있는 터미널 인터페이스를 엽니다. 처음 시작할 때 Pi가 `fd` 및 `ripgrep` 보조 도구를 내려받을 수 있습니다.

그런 다음 `/model` 명령을 입력하고 Enter를 누르세요. 선택기에 두 PayPerQ 모델이 이름 뒤에 `[ppq]`와 함께 표시됩니다.

1. **Select a model:** `solar`를 입력해 목록을 필터링한 다음 `upstage/solar-mini-4-5 [ppq]` 항목에서 Enter를 누르세요. 이제 푸터 오른쪽에 `upstage/solar-mini-4-5`가 표시됩니다.
   ![Solar Mini로 필터링된 모델 선택기](/blog-images/using-pi-with-payperq/15-model-picker-solar.png)

> **팁:** 선택기에서 모델을 선택한 상태로 `Ctrl+S`를 누르면 새 세션의 기본 모델로 저장됩니다.

### 7. 테스트 프롬프트 보내기

프로젝트 폴더에 `note.txt` 파일이 있는 상태에서, Pi 입력 편집기에 다음 프롬프트를 입력하고 Enter를 누르세요.

```text
Read note.txt and tell me the secret word.
```

Pi가 `read note.txt` 동작을 표시한 다음 파일 내용을 바탕으로 답변합니다. 파일이 없다면 폴더 안의 아무 파일이나 사용하세요.

![파일을 읽고 PayPerQ 모델로 답변하는 Pi](/blog-images/using-pi-with-payperq/16-solar-read-file.png)

설정이 끝났습니다. 이제 Pi가 PayPerQ 모델로 답변합니다. 사용 금액은 [ppq.ai/account-activity](https://ppq.ai/account-activity)에서 확인하세요. 다른 모델을 사용하려면 카탈로그의 `id` 값을 `models.json`에 추가하고 `/model` 명령으로 선택하세요.

### 문제 해결

**설치 프로그램이 `installing xz-utils` 단계에서 멈추고 기다립니다.** 상황: Node.js 설치에는 `xz-utils` 패키지가 필요하고 설치 프로그램이 `sudo apt-get`를 실행하는데, 이때 비밀번호 입력을 기다릴 수 있습니다. 가능한 원인: `xz-utils`가 없고 `sudo`가 비밀번호를 요구하거나 현재 사용자가 사용할 수 없는 상태입니다. 해결: `Ctrl+C`를 누르고, 관리자 권한이 있는 계정으로 `xz-utils`를 설치하거나(또는 Node.js 22.19 이상을 직접 설치하고) 설치 프로그램을 다시 실행하세요.

**설치 후 `pi: command not found` 오류가 납니다.** 상황: 터미널의 PATH에 아직 `~/.pi/agent/bin`가 없습니다. 가능한 원인: 설치 프로그램이 셸 프로필을 변경하기 전에 터미널을 열었습니다. 해결: 새 터미널을 여세요.

**PayPerQ 모델이 `/model` 또는 `pi --list-models ppq`에 나타나지 않습니다.** 상황: Pi는 사용 가능한 인증 정보가 있는 프로바이더의 모델만 나열합니다. Pi 문서에는 커스텀 모델이 "Pi가 인증 정보를 확인할 수 있을 때까지 `/model`에서 사용할 수 없는 상태로 남아 있다"고 되어 있습니다. 가능한 원인: 키 저장 단계를 건너뛰었거나 `models.json`에 JSON 오류가 있습니다. 해결: `pi auth login ppq --api-key`를 다시 실행하고 파일 내용을 3단계와 비교해 확인하세요.

**요청이 `401 Invalid API key` 오류로 실패합니다.** 상황: PayPerQ가 키를 거부했습니다. 가능한 원인: 키가 불완전하게 붙여 넣어졌거나, 다른 인증 정보 소스에 이전 키가 남아 있습니다. 해결: [ppq.ai/api-docs](https://ppq.ai/api-docs)의 키로 `pi auth login ppq --api-key`를 다시 실행하고, `models.json`에 `apiKey`가 있는지, 또는 프로바이더 환경 변수가 설정되어 있는지 확인하세요.

## 문제가 있나요?

PayPerQ 사이트 오른쪽 아래의 고객 상담 챗봇, [텔레그램 채널](https://t.me/+ZjJDTazIrV0zNDFh) 또는 [Discord](https://discord.gg/BmMntEShYg)로 문의해 주세요.

이 가이드는 오픈 소스입니다. 더 이상 작동하지 않는 단계가 있다면 [GitHub의 가이드](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-pi-with-payperq.md)를 열고 연필 아이콘으로 수정을 제안하거나 [이슈를 등록](https://github.com/PayPerQ/ppq-integration-guides/issues)해 주세요. 변경 사항은 PayPerQ 관리자의 검토를 거친 후 반영됩니다.
