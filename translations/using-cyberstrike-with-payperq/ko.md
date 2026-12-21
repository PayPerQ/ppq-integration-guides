## CyberStrike란?

CyberStrike는 [cyberstrike.io](https://cyberstrike.io)에서 제공하는 오픈 소스 AI 기반 공격 보안(offensive security) 하네스입니다. 터미널 인터페이스(TUI)에서 대상을 설명하면 에이전트가 정찰, 취약점 테스트, 보고서 작성까지 평가를 수행합니다. 소스 코드는 [github.com/CyberStrikeus/CyberStrike](https://github.com/CyberStrikeus/CyberStrike)에, 문서는 [docs.cyberstrike.io](https://docs.cyberstrike.io)에 있습니다.

CyberStrike는 다양한 모델 공급자와 함께 작동하며, 문서에는 설정 파일의 `provider` 아래에 OpenAI 호환 엔드포인트를 정의하는 방법이 설명되어 있습니다. 이 가이드는 같은 방법으로 CyberStrike를 PayPerQ에 연결합니다.

## 단계별 설정 방법

### 1. 사전 준비

- PayPerQ 계정과 API 키. [ppq.ai/api-docs](https://ppq.ai/api-docs)를 열고 "Your API Key" 상자에서 키를 복사하세요.
- Node.js 18.0 이상. CyberStrike 문서에 최소 요구 버전으로 나와 있습니다(20.0 이상 권장).
- macOS 12 이상, Ubuntu 20.04 이상 또는 Windows 10 이상. CyberStrike 문서에 명시된 운영체제입니다.

### 2. CyberStrike 설치

터미널에서 다음 명령어를 실행하세요.

```bash
npm install -g @cyberstrike-io/cyberstrike@latest
```

그런 다음 설치를 확인합니다.

```bash
cyberstrike --version
```

그러면 `2.0.0` 같은 버전 번호가 출력됩니다.

> **참고:** 설치가 `EACCES` 및 `mkdir /usr/local/lib/node_modules`와 함께 중단되면 이 가이드 끝의 문제 해결 부분을 참고하세요.

### 3. PayPerQ를 공급자로 추가

CyberStrike에는 설정 파일을 만드는 init 명령어가 없으므로 파일을 직접 만들어야 합니다. 먼저 명령어를 실행하여 폴더를 만드세요.

```bash
mkdir -p ~/.config/cyberstrike
```

그런 다음 `~/.config/cyberstrike/cyberstrike.json` 파일을 만들고 다음 내용을 넣으세요.

```json
{
  "provider": {
    "payperq": {
      "name": "PayPerQ",
      "api": "https://api.ppq.ai",
      "models": {
        "moonshotai/kimi-k3.1-pro": { "name": "Kimi K3.1 Pro" }
      }
    }
  },
  "model": "payperq/moonshotai/kimi-k3.1-pro"
}
```

> **Windows:** `~`는 사용자 폴더이므로, 이 파일의 경로는 `%USERPROFILE%\.config\cyberstrike\cyberstrike.json`입니다.

`api` 필드는 기본 URL이며, CyberStrike가 `payperq`를 공급자로 불러오게 합니다. `payperq`는 4단계에서 다시 입력할 공급자 ID입니다. `models` 아래의 키는 카탈로그에 있는 모델 ID이며, `"model"`는 `provider-id/model-id` 형식으로 이를 기본 모델로 선택합니다.

> **참고:** 작성 시점 기준으로 `moonshotai/kimi-k3.1-pro`의 가격은 입력 토큰 100만 개당 $2.11, 출력 토큰 100만 개당 $10.55입니다. 가격은 변동될 수 있으니 최신 가격은 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)에서 확인하세요.

> **참고:** 모델 목록은 예시입니다. 전체 카탈로그는 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)에 있으며, 그 형식은 CyberStrike의 형식과 다릅니다. 카탈로그의 `id`가 `models` 아래에 넣는 키(그리고 `provider-id/model-id` 값)입니다.

### 4. PayPerQ API 키 저장

터미널에서 다음 명령어를 실행하세요.

```bash
cyberstrike auth login
```

CyberStrike가 일련의 질문을 합니다.

1. **Select provider.** `Other`를 입력하고 Enter를 누르세요.
2. **Enter provider id.** `payperq`를 입력하고 Enter를 누르세요. 3단계 설정 파일의 `provider` 안에 있는 공급자 ID(여기서는 `payperq`)와 일치해야 합니다.
   ![공급자 ID 입력 프롬프트](/blog-images/using-cyberstrike-with-payperq/07-auth-login-key-prompt.png)
3. **Warning.** CyberStrike가 해당 공급자를 `cyberstrike.json`에서도 설정해야 한다는 안내를 출력합니다. 3단계에서 이미 설정했으므로 계속 진행하세요.
4. **Enter your API key.** `<your PayPerQ API key>`를 붙여넣고 Enter를 누르세요. 입력란에는 키가 마스킹된 사각형으로 표시됩니다.
   ![마스킹된 API 키 입력란](/blog-images/using-cyberstrike-with-payperq/08-auth-login-key-entered.png)
5. **완료.** 명령어가 `Done`를 출력하고 셸로 돌아갑니다.
   ![auth login 완료 화면](/blog-images/using-cyberstrike-with-payperq/09-auth-login-done.png)

키는 설정 파일이 아니라 `~/.local/share/cyberstrike/auth.json`에 저장됩니다.

> **Windows:** `~`는 사용자 폴더이므로, 이 파일의 경로는 `%USERPROFILE%\.local\share\cyberstrike\auth.json`입니다.

> **참고:** CyberStrike 문서에는 자격 증명을 추가하는 세 가지 방법이 "우선순위 순서로: 1. 환경 변수 2. TUI 로그인 ... 3. 설정 파일"로 나와 있습니다. 이 공급자에 대해 환경 변수나 설정 파일에도 키를 설정했다면, 요청이 거부될 때 그 키를 먼저 확인하세요.

### 5. CyberStrike 시작 및 모델 확인

TUI를 시작하는 명령어를 실행하세요.

```bash
cyberstrike
```

입력 상자가 열리고 그 아래 줄에 `Cyberstrike  Kimi K3.1 Pro PayPerQ`가 표시됩니다. CyberStrike가 설정 파일의 기본 모델을 불러온 것입니다.

`/models`를 입력하고 Enter를 누르세요. "Select model" 대화 상자가 열리고 `PayPerQ` 그룹 아래에 `Kimi K3.1 Pro`가 표시됩니다. Esc를 눌러 닫으세요.

![PayPerQ 그룹이 보이는 Select model 대화 상자](/blog-images/using-cyberstrike-with-payperq/12-models.png)

### 6. 테스트 프롬프트 보내기

입력 상자에 다음 프롬프트를 입력하고 Enter를 누르세요.

```text
Reply with the word OK
```

모델이 `OK`라고 답하고, 답변 아래 줄에 `Cyberstrike · moonshotai/kimi-k3.1-pro`가 표시됩니다.

![PayPerQ를 통해 OK라고 답하는 CyberStrike](/blog-images/using-cyberstrike-with-payperq/13-test-prompt.png)

설정이 완료되었습니다. 각 요청에 든 비용은 [ppq.ai/account-activity](https://ppq.ai/account-activity)에서 확인하세요. 다른 모델을 사용하려면 카탈로그의 ID로 `cyberstrike.json`의 `models` 아래에 추가한 다음 `/models`로 선택하세요.

### 문제 해결

**설치 중 `npm ERR! code: 'EACCES'` 및 `mkdir /usr/local/lib/node_modules` 발생.** 무슨 일이 일어났나: npm이 사용자에게 쓰기 권한이 없는 시스템 폴더에 쓰려고 했습니다. 가능한 원인: Node.js가 예를 들어 Linux 패키지 관리자를 통해 시스템 전체에 설치되었습니다. 해결 방법: 설치 명령어를 `sudo`로 실행하거나, Node.js를 사용자 폴더에 설치한 뒤 다시 실행하세요.

**`/connect`에서 PayPerQ를 검색하면 "No results found"가 표시됨.** 무슨 일이 일어났나: `/connect` 대화 상자가 CyberStrike의 공급자 목록을 검색했지만 PayPerQ 항목을 찾지 못했습니다. 해결 방법: PayPerQ는 커스텀 공급자이므로 `cyberstrike.json`에 추가하고(3단계) `cyberstrike auth login`로 키를 저장하세요(4단계).

**프롬프트를 보낸 뒤 `401 Unauthorized` 발생.** 무슨 일이 일어났나: 공급자가 키를 거부했습니다. 가능한 원인: 키를 붙여넣을 때 문자가 누락되었거나, 환경 변수 또는 설정 파일의 다른 키가 사용되고 있습니다(4단계의 참고 참조). 해결 방법: [ppq.ai/api-docs](https://ppq.ai/api-docs)의 키로 `cyberstrike auth login`를 다시 실행하세요. CyberStrike 문서에서도 "API 키 환경 변수를 확인하고 `{env:VAR}`로 참조되고 있는지 확인"하라고 안내합니다.

**`Model not found`.** 무슨 일이 일어났나: 모델 ID가 받아들여지지 않았습니다. 가능한 원인: CyberStrike 문서에 따르면 "모델 ID는 공급자의 형식과 일치해야 하며 `models` 아래에 나열되어 있어야" 합니다. 해결 방법: [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)에서 ID를 정확히 복사하여 `cyberstrike.json`의 `models` 아래에 나열하세요.

**모델의 답변이 이상하거나 불완전함.** 무슨 일이 일어났나: CyberStrike 문서에 따르면 "엔드포인트가 OpenAI와 완전히 호환되지 않을 수 있으며, 도구 호출과 스트리밍은 공급자마다 다릅니다". 해결 방법: `/models`로 다른 모델을 선택하세요.

## 문제가 있나요?

PayPerQ 사이트 오른쪽 하단의 고객 지원 챗봇, [Telegram 채널](https://t.me/+ZjJDTazIrV0zNDFh) 또는 [Discord](https://discord.gg/BmMntEShYg)를 통해 문의해 주세요.

이 가이드는 오픈 소스입니다. 더 이상 작동하지 않는 단계가 있다면 [GitHub의 가이드](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-cyberstrike-with-payperq.md)를 열어 연필 아이콘으로 수정을 제안하거나 [이슈를 등록](https://github.com/PayPerQ/ppq-integration-guides/issues)해 주세요. 변경 사항은 PayPerQ 메인테이너가 검토한 후 반영됩니다.
