## Continue란?

Continue는 Continue Dev, Inc.에서 만든 오픈 소스 코딩 에이전트입니다. CLI(`cn`), VS Code 확장 프로그램, JetBrains 플러그인으로 제공되며, CLI는 IDE 확장 프로그램을 구동하는 것과 동일한 에이전트를 터미널에서 실행합니다. 파일 편집, 명령어 실행, 여러 단계로 이루어진 작업 처리가 가능합니다.

이 가이드에서는 Continue CLI를 사용합니다. `~/.continue/config.yaml`에 PayPerQ를 OpenAI 호환 모델 제공자로 추가하면, 모든 요청이 PayPerQ 잔액으로 청구됩니다.

## 단계별 설정

### 1. 사전 준비

- PayPerQ 계정과 API 키가 필요합니다. [ppq.ai/api-docs](https://ppq.ai/api-docs)에서 키를 복사하세요([ppq.ai/api-keys](https://ppq.ai/api-keys)에서 키를 더 만들 수 있습니다).
- macOS, Linux 또는 Windows. Continue 문서에 각 운영체제별 설치 명령어가 나와 있습니다.
- npm으로 설치하려면 Node.js 20 이상이 필요합니다. 다음 단계의 셸 설치 프로그램은 Node.js가 없으면 직접 설치해 줍니다.

### 2. Continue CLI 설치

터미널에서 다음 명령어를 실행하세요.

```bash
curl -fsSL https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.sh | bash
```

완료되면 `==> Continue CLI installation complete!`와 `==> Ready! Run: cn --help`가 표시됩니다.

![Continue CLI 설치 프로그램 완료 화면](/blog-images/using-continue-with-payperq/01-install-script.png)

> **셸 프로필:** macOS의 기본 셸은 zsh이며 프로필은 `~/.zshrc`입니다. 대부분의 Linux 배포판에서는 bash이며 `~/.bashrc`입니다. Windows에서는 PowerShell이 `$PROFILE`가 가리키는 파일을 불러옵니다. 파일을 편집한 뒤에는 새 터미널을 여세요.

> **Windows:** Continue 문서에서는 대신 다음 PowerShell 명령어를 안내합니다: `irm https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.ps1 | iex`

> **대안:** 이미 Node.js 20 이상이 설치되어 있다면 `npm i -g @continuedev/cli`로 어떤 플랫폼에서든 같은 CLI를 설치할 수 있습니다.

새 터미널을 열고 다음을 실행하여 설치를 확인하세요.

```bash
cn --version
```

버전 번호가 출력됩니다. 예: `1.5.47`.

![cn --version 출력 결과](/blog-images/using-continue-with-payperq/02-cn-version.png)

### 3. PayPerQ API 키 저장

Continue는 `.env` 파일에서 `${{ secrets.NAME }}` 참조를 읽기 때문에, 키를 설정 파일 밖에 둘 수 있습니다. 먼저 다음을 실행하여 폴더를 만드세요.

```bash
mkdir -p ~/.continue
```

그런 다음 `~/.continue/.env` 파일을 만들고 다음 내용을 넣으세요.

```
PPQ_API_KEY=<your PayPerQ API key>
```

> **Windows:** `~`는 사용자 폴더이므로 이 파일은 `%USERPROFILE%\.continue\.env`입니다.

> **참고:** Continue 문서에 따르면 `${{ secrets.X }}`는 다음 순서로 확인됩니다: 워크스페이스의 `.env`, 워크스페이스의 `.continue/.env`, 전역 `~/.continue/.env`, 그다음 프로세스 환경 변수. 앞선 소스에 정의된 `PPQ_API_KEY`가 이 파일보다 우선합니다.

### 4. PayPerQ를 모델 제공자로 추가

`~/.continue/config.yaml` 파일을 만들고 다음 내용을 넣으세요.

```yaml
name: PayPerQ
version: 0.0.1
schema: v1

models:
  - name: Kimi K3.1 Pro
    provider: openai
    model: moonshotai/kimi-k3.1-pro
    apiBase: https://api.ppq.ai/v1
    apiKey: ${{ secrets.PPQ_API_KEY }}
```

> **Windows:** Continue 문서에서는 Windows 위치를 `%USERPROFILE%\.continue\config.yaml`로 안내합니다.

`apiBase`와 함께 쓰는 `provider: openai`는 OpenAI API 호환 제공자를 사용하기 위해 Continue가 문서화한 방법입니다. `model`는 PayPerQ 카탈로그의 모델 ID이고 `name`는 Continue에 표시되는 이름입니다.

> **참고:** 작성 시점 기준 `moonshotai/kimi-k3.1-pro`의 가격은 입력 토큰 100만 개당 $2.11, 출력 토큰 100만 개당 $10.55입니다. 최신 가격은 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)에서 확인하세요.

### 5. 모델 선택

4단계의 `model` 줄이 Continue가 사용하는 모델입니다. 이는 예시 항목이며, 전체 모델 목록은 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) 카탈로그에서 볼 수 있습니다. 카탈로그의 형식은 Continue와 다릅니다. 카탈로그 항목의 `id`를 `model`에, `name`(또는 원하는 이름)를 `name`에 복사하세요. 모델을 더 추가하려면 `models:` 아래에 `- name:` 블록을 하나씩 더 추가하세요.

### 6. 설정 파일로 Continue 시작

프로젝트 폴더로 이동하여 다음을 실행하세요.

```bash
cd /path/to/your/project
```

그런 다음 설정 파일을 지정하여 Continue를 시작하세요.

```bash
cn --config ~/.continue/config.yaml
```

Continue 배너가 열리고 `Config: PayPerQ`와 `Model: Kimi K3.1 Pro`가 표시됩니다.

![PayPerQ 설정으로 시작된 Continue CLI](/blog-images/using-continue-with-payperq/06-cn-mistral-nemo.png)

> **참고:** 이 PayPerQ 설정을 불러오려면 `cn`를 `--config ~/.continue/config.yaml`와 함께 시작하세요. 그냥 `cn`만 실행하면 Anthropic API 키를 요구합니다(문제 해결 참조).

### 7. 활성 모델 확인

Continue 프롬프트에 **/model**을 입력하고 Enter를 누르세요. 목록에 `Kimi K3.1 Pro ✔`가 표시됩니다. Esc를 눌러 닫으세요.

![Mistral Nemo가 표시된 /model 목록](/blog-images/using-continue-with-payperq/08-slash-model.png)

### 8. 테스트 프롬프트 보내기

다음 프롬프트를 입력하고 Enter를 누르세요.

```
Reply with the word OK
```

모델이 채팅에서 `OK`라고 답합니다.

![테스트 프롬프트에 답하는 Mistral Nemo](/blog-images/using-continue-with-payperq/10-test-answer.png)

설정이 완료되었습니다. 이제 Continue가 프롬프트를 PayPerQ로 보냅니다. 각 요청에 든 비용은 [ppq.ai/account-activity](https://ppq.ai/account-activity)에서 확인하세요. 다른 모델을 사용하려면 `~/.continue/config.yaml`에서 `model`를 바꾸고 `cn`를 다시 시작하세요. Continue를 종료하려면 `/exit`를 입력하세요.

### 문제 해결

**설치 중 `Missing required dependencies: unzip. Please install them first.` 오류.** 상황: 설치 스크립트에 `unzip`가 필요한데 중단되었습니다. 예상 원인: 이 Linux 컴퓨터에 `unzip`가 설치되어 있지 않습니다. 해결: 패키지 관리자로 `unzip`를 설치한 뒤 설치 명령어를 다시 실행하세요.

**`cn` 시작 시 `To get started, enter your Anthropic API key.`.** 상황: `cn`가 PayPerQ 설정을 불러오는 대신 최초 실행 프롬프트를 시작했습니다. 예상 원인: 그냥 `cn`만 실행했습니다. 해결: Ctrl+C를 누른 다음 `cn --config ~/.continue/config.yaml`로 시작하세요.

**배너 아래에 `Model Capability Warning`("not recommended for use with cn")가 표시됨.** 상황: `cn`가 추론 및 도구 호출 능력이 제한적이라는 이유로 `config.yaml`에 지정된 모델을 권장하지 않는다고 표시합니다. 예상 원인: 소형 모델을 선택했습니다(`upstage/solar-mini-4-5`에서 이 메시지가 나타났습니다). 해결: `config.yaml`에서 `moonshotai/kimi-k3.1-pro` 같은 다른 모델을 선택하세요.

**요청이 401 또는 "Invalid API key" 오류로 실패함.** 상황: PayPerQ가 키를 거부했습니다. 예상 원인: `~/.continue/.env`의 키에 오타나 불필요한 문자가 있거나, Continue가 먼저 읽는 소스(워크스페이스 `.env`, 워크스페이스 `.continue/.env` 또는 프로세스 환경)에 정의된 `PPQ_API_KEY`가 이 값을 덮어쓰고 있습니다. 해결: [ppq.ai/api-docs](https://ppq.ai/api-docs)에서 키를 다시 복사하고, 다른 `PPQ_API_KEY`가 있다면 삭제하거나 수정하세요.

## 문제가 있나요?

PayPerQ 사이트 오른쪽 하단의 고객 문의 챗봇, [텔레그램 채널](https://t.me/+ZjJDTazIrV0zNDFh) 또는 [Discord](https://discord.gg/BmMntEShYg)로 문의해 주세요.

이 가이드는 오픈 소스입니다. 더 이상 작동하지 않는 단계가 있다면 [GitHub의 가이드](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-continue-with-payperq.md)를 열어 연필 아이콘으로 수정을 제안하거나 [이슈를 등록](https://github.com/PayPerQ/ppq-integration-guides/issues)해 주세요. 변경 사항은 PayPerQ 관리자의 검토를 거쳐 반영됩니다.
