## Zed란?

[Zed](https://zed.dev)는 Zed Industries에서 만든 코드 에디터로, 속도와 멀티플레이어 협업에 초점을 맞춰 만들어졌습니다. 내장된 Agent Panel에서는 AI 에이전트가 열려 있는 프로젝트의 파일을 읽고 편집할 수 있습니다.

Zed에서는 기본 URL, 모델 ID, API 키만 있으면 OpenAI 호환 엔드포인트를 직접 모델 제공자로 추가할 수 있습니다. 이 가이드는 그 방식으로 PayPerQ를 추가해서 Agent Panel이 PayPerQ 모델로 동작하게 합니다.

## 단계별 설정

### 사전 준비

- PayPerQ 계정과 API 키 ([ppq.ai/api-docs](https://ppq.ai/api-docs)에서 발급).
- Zed 공식 문서에 따르면 지원 플랫폼은 macOS 12.0 이상, Windows 10(1903 이상) 또는 11, Linux입니다. Linux에서는 문서상 Vulkan 호환 GPU와 Secret 데스크톱 포털(Zed가 키를 저장하는 시스템 키체인)이 필요합니다.

### 1. Zed 설치

터미널에서 명령을 실행합니다.

```
curl -f https://zed.dev/install.sh | sh
```

설치 프로그램이 Zed를 다운로드하고 `To run Zed from your terminal, you must add ~/.local/bin to your PATH`을(를) 출력합니다. 다음 단계에서는 Zed를 전체 경로로 실행하므로 이 줄은 무시해도 됩니다.

> **macOS:** Zed 문서에서는 [zed.dev/download](https://zed.dev/download)에서 다운로드하거나 `brew install --cask zed`을(를) 사용하도록 안내합니다.

> **Windows:** Zed 문서에서는 [zed.dev/download](https://zed.dev/download)에서 다운로드하거나 `winget install -e --id ZedIndustries.Zed`을(를) 사용하도록 안내합니다.

명령을 실행해 설치를 확인합니다.

```
~/.local/bin/zed --version
```

`Zed`(으)로 시작하고 버전 번호가 이어지는 줄이 출력됩니다.

### 2. Zed에서 프로젝트 열기

홈 폴더에 `demo` 폴더를 만들고, 그 안에 `notes.txt` 텍스트 파일을 만든 뒤 다음 줄을 넣습니다: `The secret word is pineapple.` 이 파일은 6단계의 테스트 프롬프트에 사용합니다.

> **Windows:** `~`은(는) 사용자 폴더이므로 이 파일의 경로는 `%USERPROFILE%\demo\notes.txt`입니다.

명령을 실행해 Zed에서 폴더를 엽니다.

```
~/.local/bin/zed ~/demo
```

> **macOS / Windows:** 설치된 앱에서 Zed를 실행하고 시작 화면에서 **Open Project**를 선택한 다음 `demo` 폴더를 고르세요.

나타나는 안내에 차례로 응답합니다.

1. **Welcome to Zed (최초 실행 시에만 표시).** 테마와 키맵을 고르거나 기본값을 그대로 두고 **Finish Setup**을 클릭합니다.
2. **Unrecognized Project / Restricted Mode.** **Trust and Continue**를 클릭합니다.
   ![데모 폴더에 대한 Restricted Mode 안내](/blog-images/using-zed-with-payperq/evidence-10-restricted-mode-prompt.png)

Zed가 파일 목록에 `notes.txt`이(가) 보이는 `demo` 프로젝트를 엽니다.

### 3. PayPerQ를 제공자로 추가

명령 팔레트를 열어 **`agent: open settings`**을(를) 실행하고, 화면을 순서대로 채웁니다.

1. **Settings → AI.** **LLM Providers** 옆의 **Configure**를 클릭합니다.
   ![LLM Providers 행이 있는 Settings AI 페이지](/blog-images/using-zed-with-payperq/01-settings-ai-page.png)
2. **LLM Providers.** 오른쪽 상단의 **Add Provider**를 클릭하고 *Compatible APIs* 아래의 **OpenAI**를 선택합니다.
   ![OpenAI와 Anthropic이 나열된 Add Provider 메뉴](/blog-images/using-zed-with-payperq/03-add-provider-menu.png)
3. **Add OpenAI-Compatible Provider.** 각 필드를 채웁니다.
   - **Provider Name:** `PayPerQ`
   - **API URL:** `https://api.ppq.ai/v1`
   - **API Key:** `<your PayPerQ API key>`. 이 필드는 가려져 표시되며, 폼에는 키가 `settings.json`이(가) 아니라 시스템 키체인에 저장된다고 안내됩니다.
   - **Model Name:** `deepseek/deepseek-v4-flash`
   ![키가 가려진 상태로 채워진 제공자 추가 폼](/blog-images/using-zed-with-payperq/05-add-provider-form-filled.png)
4. **나머지 필드는 그대로 둡니다.** 아래로 스크롤하면 폼의 기본값으로 **Supports tools**와 **Supports /chat/completions**가 체크되어 있습니다.
5. **Save Provider를 클릭합니다.** 이제 LLM Providers 목록에 PayPerQ가 나타납니다.
   ![PayPerQ가 표시된 LLM Providers 목록](/blog-images/using-zed-with-payperq/07-provider-saved.png)

> **참고:** `deepseek/deepseek-v4-flash`은(는) 예시입니다. PayPerQ의 카탈로그 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)에 모든 모델이 나열되어 있으며, 형식은 Zed와 다릅니다. 카탈로그의 `id`이(가) Zed의 **Model Name**입니다. 작성 시점 기준 가격은 입력 토큰 100만 개당 $0.09495, 출력 토큰 100만 개당 $0.1899입니다. 최신 가격은 카탈로그를 확인하세요.

> **참고:** Zed 문서에는 "Non-empty environment variables take precedence over keychain values"(비어 있지 않은 환경 변수가 키체인 값보다 우선한다)라고 나와 있으며, OpenAI 호환 제공자의 경우 이 변수는 대문자로 쓴 제공자 ID 뒤에 `_API_KEY`을(를) 붙인 이름입니다. `PAYPERQ_API_KEY` 변수가 설정되어 있으면 Zed는 입력한 키 대신 그 값을 사용합니다.

### 4. Agent Panel을 열고 모델 확인

Agent Panel을 엽니다. 시작 화면에서 **Open Agent Panel**을 클릭하세요. 패널 오른쪽 하단의 모델 이름을 클릭합니다.

선택기에는 **PayPerQ**와 `deepseek/deepseek-v4-flash` 항목이 나열되고, 그 옆에 체크 표시가 있습니다. 다른 모델이 선택되어 있다면 `deepseek/deepseek-v4-flash`을(를) 클릭하세요.

![PayPerQ와 deepseek/deepseek-v4-flash가 선택된 모델 선택기](/blog-images/using-zed-with-payperq/08-model-picker.png)

### 5. 테스트 프롬프트 보내기

Agent Panel의 메시지 입력창을 클릭하고 다음 프롬프트를 입력한 뒤 Enter를 누릅니다.

```
Read notes.txt and tell me the secret word.
```

스레드에 도구 행(`notes.txt` 검색, 이어서 **Read file** `notes.txt`)이 표시되고 **The secret word is pineapple.**라는 답변으로 끝납니다.

!["The secret word is pineapple."라고 답하는 Agent Panel](/blog-images/using-zed-with-payperq/09-test-answer.png)

설정이 완료되었습니다. 이제 Zed의 Agent Panel이 PayPerQ로 실행됩니다. 각 요청의 비용은 [ppq.ai/account-activity](https://ppq.ai/account-activity)에서 확인하세요. 모델과 가격은 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)의 카탈로그에서 볼 수 있습니다.

### 문제 해결

**Zed를 시작할 때 "Unsupported GPU" 대화상자가 나타납니다.** 상황: Zed가 "Zed uses Vulkan for rendering and requires a compatible GPU"라고 알리며 소프트웨어 에뮬레이션 GPU를 사용 중이라고 표시합니다. 추정 원인: 컴퓨터에 Vulkan을 지원하는 GPU나 드라이버가 없습니다(Zed의 Linux 문서는 Vulkan 호환 GPU를 요구 사항으로 명시합니다). 해결: 사용 중인 GPU용 Vulkan 드라이버를 설치하세요. 대화상자의 **Skip** 버튼을 누르면 소프트웨어 렌더링으로 계속 진행할 수 있지만, 이 경우 속도가 느릴 것이라고 경고합니다.

**Agent Panel에 "Thinking"과 도구 행이 표시된 뒤 도구 행에서 멈춥니다.** 상황: 모델이 턴을 시작하고 도구를 호출했지만 응답 없이 스레드가 끝났습니다. 추정 원인: 선택한 모델이 Zed에서 도구 호출 턴을 끝까지 완료하지 못합니다(`qwen/qwen3.7-flash`에서 확인됨). 해결: 중지 버튼을 클릭한 다음, 카탈로그의 `supported_parameters`에 `tools`이(가) 나열된 다른 모델(예: `deepseek/deepseek-v4-flash`)을 선택하세요.

**프롬프트를 보낸 뒤 401 "Invalid API key" 오류가 발생합니다.** 상황: PayPerQ가 키를 거부했습니다. 추정 원인: 폼에 키를 잘못 입력했거나, `PAYPERQ_API_KEY` 환경 변수가 저장된 키를 덮어쓰고 있습니다. 해결: [ppq.ai/api-docs](https://ppq.ai/api-docs)에서 키를 다시 복사해 **Settings → AI → LLM Providers → PayPerQ**에 다시 입력하고, 환경 변수를 설정했다면 해제하세요.

## 문제가 있나요?

PayPerQ 사이트 오른쪽 하단의 고객 소통 챗봇, [Telegram 채널](https://t.me/+ZjJDTazIrV0zNDFh) 또는 [Discord](https://discord.gg/BmMntEShYg)로 문의해 주세요.

이 가이드는 오픈 소스입니다. 더 이상 작동하지 않는 단계가 있다면 [GitHub의 가이드](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-zed-with-payperq.md)를 열어 연필 아이콘으로 수정을 제안하거나 [이슈를 등록](https://github.com/PayPerQ/ppq-integration-guides/issues)해 주세요. 변경 사항은 PayPerQ 관리자의 검토를 거친 뒤 반영됩니다.
