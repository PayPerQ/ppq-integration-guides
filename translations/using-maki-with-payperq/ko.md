## Maki란?

Maki는 Rust로 작성된 터미널 코딩 에이전트로, 토큰을 최대한 적게 쓰도록 설계되었습니다. 터미널 UI에서 저장소의 코드를 읽고, 검색하고, 수정하고, 실행하며, 단일 바이너리로 제공됩니다. [github.com/tontinton/maki](https://github.com/tontinton/maki)에서 공개적으로 개발되고 있으며, 문서는 [maki.sh](https://maki.sh)에서 볼 수 있습니다.

Maki의 README에 따르면 OpenAI 또는 Anthropic API를 지원하는 서비스는 무엇이든 커스텀 프로바이더로 추가할 수 있습니다. 이 가이드에서는 PayPerQ API 키와 기본 URL `https://api.ppq.ai/v1`을(를) 사용해 같은 방식으로 PayPerQ를 추가합니다.

## 단계별 설정

### 1. 사전 준비

- PayPerQ 계정과 API 키: [ppq.ai](https://ppq.ai)에 로그인한 뒤 [ppq.ai/api-docs](https://ppq.ai/api-docs)에서 키를 복사하세요.
- macOS, Linux 또는 Windows: Maki의 Quick Start에 각 운영체제용 설치 프로그램이 있습니다.

### 2. Maki 설치

터미널에서 다음 명령을 실행하세요(macOS 및 Linux).

```bash
curl -fsSL https://maki.sh/install.sh | sh
```

설치 프로그램이 Maki를 내려받고 `maki v<version> installed to` 다음에 설치 폴더(`~/.local/bin`)를 출력합니다.

> **Windows:** Maki 문서에는 다음 PowerShell 명령이 안내되어 있으며, 이 명령은 `%LOCALAPPDATA%\maki`에 설치하고 사용자 PATH에 추가합니다.
>
> `irm https://maki.sh/install.ps1 | iex`

새 터미널을 열고 다음 명령으로 설치를 확인하세요.

```bash
maki --version
```

예상 결과: `maki 0.7.4` 같은 줄이 출력됩니다.

![설치 후 maki 버전을 보여 주는 터미널](/blog-images/using-maki-with-payperq/01-install-check.png)

### 3. PayPerQ를 커스텀 프로바이더로 추가

터미널에서 다음 명령을 실행하면 Maki의 대화형 로그인이 시작됩니다.

```bash
maki auth login
```

Maki가 번호가 매겨진 프로바이더 목록을 출력합니다. 프롬프트에 순서대로 답하세요.

1. **Select [1-N]:** 목록의 마지막 항목은 `Custom provider...`입니다. 그 번호(목록의 마지막 번호)를 입력하고 Enter를 누르세요.
2. **Provider name:** **payperq**를 입력하고 Enter를 누르세요. 이 이름이 모든 모델 ID의 접두사(`payperq/<model>`)가 됩니다.
3. **Protocol:** **1**(`openai`, OpenAI 호환 chat completions)을 입력하고 Enter를 누르세요.
   ![세 가지 옵션이 있는 Protocol 프롬프트](/blog-images/using-maki-with-payperq/05-custom-provider-protocol.png)
4. **Base URL:** **https://api.ppq.ai/v1**을 입력하고 Enter를 누르세요.
5. **API key (or Enter to skip):** `<your PayPerQ API key>`을(를) 붙여 넣고 Enter를 누르세요.
   ![API 키 프롬프트](/blog-images/using-maki-with-payperq/06-custom-provider-baseurl.png)

예상 결과: Maki가 `✓ Configured: payperq`, 엔드포인트 `https://api.ppq.ai/v1`, 자격 증명 파일 `~/.local/state/maki/auth/payperq.json`, 그리고 `Use with: maki -m payperq/<model>`을(를) 출력합니다.

![payperq 프로바이더가 구성되었음을 알려 주는 Maki](/blog-images/using-maki-with-payperq/07-custom-provider-configured.png)

> **참고:** 키 입력 프롬프트에는 붙여 넣은 내용이 그대로 표시되므로, 다른 사람이 화면을 볼 수 없는 곳에서 입력하세요.

> **대안:** 로그인은 Maki 설정 디렉터리의 `providers.toml`에 프로바이더를 기록합니다(문서에 따르면 Linux와 macOS에서는 `~/.config/maki/providers.toml`, Windows에서는 `%APPDATA%\maki\providers.toml`). `protocol = "openai"` 및 `base_url = "https://api.ppq.ai/v1"`을(를) 사용해 같은 항목을 직접 작성할 수도 있습니다. 모든 필드는 [Providers 레퍼런스](https://maki.sh/docs/providers/#providerstoml)에서 확인할 수 있습니다.

### 4. PayPerQ 모델로 Maki 시작

작업하려는 폴더에서 다음 명령을 실행하세요. `-m`은(는) `provider/model-id` 형식의 값을 받습니다.

```bash
maki -m payperq/moonshotai/kimi-k3.1-pro
```

예상 결과: Maki 터미널 UI가 열리고 하단 상태 표시줄이 `payperq/moonshotai/kimi-k3.1-pro`(으)로 끝납니다.

> **참고:** `moonshotai/kimi-k3.1-pro`은(는) 예시입니다. 작성 시점 기준으로 입력 토큰 100만 개당 $2.11, 출력 토큰 100만 개당 $10.55입니다. 최신 가격과 전체 모델 카탈로그는 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)에서 확인하세요.

> **참고:** Maki는 모델을 직접 정한 프로바이더 이름 뒤에 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)의 카탈로그 `id`을(를) 붙여 표기합니다. 따라서 카탈로그 항목 `moonshotai/kimi-k3.1-pro`은(는) `payperq/moonshotai/kimi-k3.1-pro`이(가) 됩니다. 로그인 시 `discover_models = true`이(가) 설정되므로, 별도의 모델 목록을 만들지 않아도 Maki가 `/model`에 카탈로그의 모델을 나열합니다.

### 5. 프로바이더와 모델 확인

Maki 프롬프트에 다음을 입력하고 Enter를 누르세요. 모델 선택기가 열립니다.

```text
/model
```

예상 결과: `Custom (payperq)` 형태의 항목이 나열되고, `moonshotai/kimi-k3.1-pro` 옆에 `●`이(가) 표시됩니다.

![활성 PayPerQ 모델이 표시된 모델 선택기](/blog-images/using-maki-with-payperq/22-model-list-with-flag.png)

Esc를 눌러 선택기를 닫으세요.

> **팁:** 나중에 모델을 바꾸려면 `/model`을(를) 열고 모델 ID의 일부를 입력해 목록을 필터링한 다음, 원하는 모델에서 Enter를 누르세요.

### 6. 테스트 프롬프트 보내기

1. Maki를 시작한 폴더에서 아무 텍스트 편집기로 `hello.txt`(이)라는 텍스트 파일을 만들고, 예를 들어 `pineapple`처럼 한 단어를 적어 넣으세요.
2. Maki에서 다음 프롬프트를 입력하고 Enter를 누르세요.

```text
Read hello.txt and reply with the word it contains
```

예상 결과: Maki가 `hello.txt`에 대한 `read>` 줄을 표시한 다음, 모델이 파일에 적힌 단어로 답합니다.

![hello.txt를 읽고 pineapple이라고 답하는 Maki](/blog-images/using-maki-with-payperq/23-test-prompt-final.png)

설정이 끝났습니다. 이제 Maki가 PayPerQ를 통해 응답합니다. 각 요청에 든 비용은 [PayPerQ 계정 활동 페이지](https://ppq.ai/account-activity)에서 확인하세요. Maki 안에서는 `/usage`이(가) 세션의 모델별 토큰 사용량을 보여 줍니다.

### 문제 해결

**설치 후 `maki: command not found` 메시지가 나옵니다.** 상황: 이 터미널의 PATH에 설치 폴더가 없습니다. 이런 경우 설치 프로그램이 `note: /home/<you>/.local/bin is not in PATH`을(를) 출력합니다. 가능성이 높은 원인: 설치 전에 터미널을 열었습니다. 해결 방법(macOS 및 Linux): 새 터미널을 여세요. 그래도 실패하면 셸 프로필에 `export PATH="$HOME/.local/bin:$PATH"`을(를) 추가(설치 프로그램이 안내하는 줄)하고 새 터미널을 여세요.

> **셸 프로필:** macOS의 기본 셸은 zsh이며 프로필은 `~/.zshrc`입니다. 대부분의 Linux 배포판에서는 bash이며 `~/.bashrc`입니다. Windows에서는 PowerShell이 `$PROFILE`이(가) 가리키는 파일을 불러옵니다. 편집한 뒤에는 새 터미널을 여세요.

**`/model`의 `Custom (payperq)` 행에 `no key` 또는 `offline`이(가) 표시됩니다.** 상황: Maki에 해당 프로바이더의 저장된 키가 없거나 모델 목록 요청이 실패했습니다. 해결 방법: 문서에 따르면 해당 행에서 Enter를 누르면 그 프로바이더의 로그인이 열립니다. 먼저 기본 URL(`https://api.ppq.ai/v1`)을 보여 준 다음 키를 묻습니다.

## 문제가 있나요?

PayPerQ 사이트 오른쪽 하단의 고객 지원 챗봇, [Telegram 채널](https://t.me/+ZjJDTazIrV0zNDFh) 또는 [Discord](https://discord.gg/BmMntEShYg)로 문의해 주세요.

이 가이드는 오픈 소스입니다. 더 이상 동작하지 않는 단계가 있다면 [GitHub의 가이드](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-maki-with-payperq.md)를 열어 연필 아이콘으로 수정을 제안하거나 [이슈를 등록](https://github.com/PayPerQ/ppq-integration-guides/issues)해 주세요. 변경 사항은 PayPerQ 메인테이너가 검토한 후 반영됩니다.
