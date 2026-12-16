## Warp란?

Warp는 에이전트가 내장된 터미널로, Warp(https://www.warp.dev)에서 만들었습니다. 다른 터미널처럼 명령어를 실행할 수 있고, 같은 창에서 자연어로 에이전트와 대화할 수 있습니다.

Warp 문서에는 커스텀 추론 엔드포인트(custom inference endpoint)가 설명되어 있습니다. 이는 로컬 Warp 에이전트 실행을 OpenAI 호환 엔드포인트에 연결해 주는 설정입니다. 요청은 Warp 서버를 거쳐 전달되므로 엔드포인트가 공개 URL로 접근 가능해야 하는데, `https://api.ppq.ai`는 이 조건을 충족합니다.

## 단계별 설정 방법

### 1. 사전 준비 사항

- PayPerQ 계정과 [ppq.ai/api-docs](https://ppq.ai/api-docs)에서 발급받은 API 키.
- Warp 계정. Warp 문서에는 macOS(Intel 및 Apple silicon), Windows(x86_64 및 ARM64), Linux(x86_64 및 ARM64)가 지원 대상으로 나와 있습니다.

### 2. Warp 설치

Debian 또는 Ubuntu에서 `.deb` 패키지를 설치하는 명령어를 실행합니다. [app.warp.dev/download?package=deb](https://app.warp.dev/download?package=deb)에서 x64 패키지를 내려받은 다음, 파일이 있는 폴더에서 아래 명령어를 실행하세요.

```
sudo apt install ./<file>.deb
```

예상 결과: `warp-terminal` 설치가 완료되고 애플리케이션 메뉴에 Warp가 나타납니다.

> **macOS:** Warp 문서에 따르면 [warp.dev/download](https://www.warp.dev/download)에서 Warp를 내려받아 Applications 폴더로 끌어다 놓거나, 다음 명령어를 실행하세요: `brew install --cask warp`

> **Windows:** Warp 문서에 따르면 [warp.dev/download](https://www.warp.dev/download)에서 설치 프로그램을 내려받거나, PowerShell에서 다음 명령어를 실행하세요: `winget install Warp.Warp`

> **Linux:** Fedora, Arch 및 기타 배포판은 [Warp 설치 페이지](https://docs.warp.dev/getting-started/quickstart/installation-and-setup/)의 옵션을 참고하세요.

### 3. Warp 시작 및 로그인

애플리케이션 메뉴에서 Warp를 실행합니다. 처음 실행 시 나오는 화면에 순서대로 응답하세요.

1. **Welcome to Warp:** **Get started**를 클릭합니다.
2. **Customize your Warp:** 탭 스타일, 도구 패널, 코드 리뷰 설정이 표시됩니다. 처음 두 화면에서 각각 **Next**를 클릭합니다.
3. **Create an account:** **Continue**를 클릭하고 Warp 계정으로 로그인합니다.
   ![Skip과 Continue 버튼이 있는 Warp의 Create an account 화면](/blog-images/using-warp-with-payperq/03-create-account.png)

> **참고:** **Skip**을 선택하면 "Continue without signing in? Without an account, you won't have access to Warp's AI features."라는 메시지가 표시됩니다. 에이전트를 사용하려면 로그인하세요.

![로그인을 건너뛸 때 표시되는 대화 상자](/blog-images/using-warp-with-payperq/04-continue-without-signing-in.png)

예상 결과: 세션이 열린 Warp 창이 나타납니다. 다음 단계인 PayPerQ를 커스텀 추론 엔드포인트로 추가하는 방법은 [Warp의 커스텀 추론 엔드포인트 문서](https://docs.warp.dev/agents/inference/custom-inference-endpoint/)에 설명되어 있습니다. PayPerQ 모델을 사용하기 시작하면 사용량과 비용은 [ppq.ai/account-activity](https://ppq.ai/account-activity)에서 확인할 수 있습니다.

## 문제 해결

### Warp가 시작되지 않고 `libasound.so.2` 누락이 보고됨

원인: ALSA 사운드 라이브러리가 설치되어 있지 않은 경우로, 최소 설치된 Ubuntu 또는 Debian에서 발생할 수 있습니다. 해결 방법: `sudo apt install libasound2t64` 명령을 실행한 뒤(이전 릴리스에서는 패키지 이름이 `libasound2`입니다) Warp를 다시 시작하세요.

### Warp에서 "Without an account, you won't have access to Warp's AI features"라고 표시됨

원인: 로그인을 건너뛰었기 때문입니다. 해결 방법: Warp 계정으로 로그인하세요. 에이전트와 기타 AI 기능을 사용하려면 로그인이 필요합니다.

## 문제가 있나요?

PayPerQ 사이트 오른쪽 하단의 고객 지원 챗봇, [텔레그램 채널](https://t.me/+ZjJDTazIrV0zNDFh) 또는 [Discord](https://discord.gg/BmMntEShYg)로 문의해 주세요.

이 가이드는 오픈 소스입니다. 더 이상 작동하지 않는 단계가 있다면 [GitHub의 가이드](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-warp-with-payperq.md)를 열어 연필 아이콘으로 수정을 제안하거나 [이슈를 등록](https://github.com/PayPerQ/ppq-integration-guides/issues)해 주세요. 변경 사항은 PayPerQ 메인테이너의 검토를 거친 후 반영됩니다.
