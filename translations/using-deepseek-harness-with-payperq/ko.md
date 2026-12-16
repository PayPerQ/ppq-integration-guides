## DeepSeek Harness란?

DeepSeek Harness(`dsh`)는 DeepSeek AI가 개발한 오픈소스 에이전트 하네스입니다. Cordis 기반의 "모든 것이 플러그인"이라는 아키텍처로 만들어졌으며, 데스크톱 앱으로 실행하거나 명령줄에서 시작하는 웹 UI로 실행할 수 있습니다.

세션에서 에이전트는 사용자가 선택한 작업 공간의 파일을 읽고 편집하고, 명령을 실행하고, 작업을 위임하고, 계획을 유지할 수 있습니다. 이 프로젝트는 개발자 프리뷰 단계이며, README는 호환성을 깨는 변경에 대해 경고합니다.

이 가이드는 `npx`로 웹 UI를 시작하고 PayPerQ를 사용자 지정 모델 제공자로 추가하여, 에이전트가 PayPerQ 모델로 실행되도록 합니다.

## 단계별 설정

### 1. 사전 준비

- PayPerQ 계정과 API 키. [ppq.ai](https://ppq.ai)에 로그인하고 [ppq.ai/api-docs](https://ppq.ai/api-docs)를 연 다음 "Your API Key" 상자에서 키를 복사합니다. [ppq.ai/api-keys](https://ppq.ai/api-keys)에서 키를 더 만들 수 있습니다.
- Node.js 24.22.3 이상 또는 26.13.1 이상. 이는 npm에서 `@deepseek-ai/dsh` 패키지가 `engines` 필드에 명시한 버전입니다.

터미널에서 다음 명령을 실행하여 Node.js 버전을 확인합니다.

```bash
node -v
```

출력이 `v24.22.3` 이상(또는 `v26.13.1` 이상)이어야 합니다.

> **참고:** DeepSeek Harness의 안전 공지에 따르면 모델이 생성한 명령을 실행할 수 있으므로, 일회용 가상 머신, 컨테이너 또는 전용 환경에서 필요한 최소한의 권한으로 사용할 것을 권장합니다.

### 2. DeepSeek Harness 시작하기

에이전트가 작업할 프로젝트 폴더에서 터미널을 열고 다음 명령을 실행합니다.

```bash
npx @deepseek-ai/dsh web --no-open
```

1. **Ok to proceed? (y)** npx가 `@deepseek-ai/dsh` 설치를 제안합니다. `y`를 입력하고 Enter를 누릅니다.
   ![@deepseek-ai/dsh 설치 여부를 묻는 npx](/blog-images/using-deepseek-harness-with-payperq/01-npx-proceed-prompt.png)
2. 서버가 시작되고 `dsh web: http://127.0.0.1:3080/?token=...`와 같은 줄이 출력됩니다. 이 터미널은 열어 두세요.
   ![웹 UI 주소를 출력하는 dsh](/blog-images/using-deepseek-harness-with-payperq/02-server-started.png)

출력된 주소를 브라우저에서 엽니다.

> **팁:** `--no-open` 없이 실행하면, README에 따르면 로컬 실행 시 이 명령이 기본 브라우저에서 웹 UI를 엽니다.

### 3. 시작 대화상자 닫기

1. **Preview Notice.** **Continue**를 클릭합니다.
   ![Preview Notice 대화상자](/blog-images/using-deepseek-harness-with-payperq/04-preview-notice.png)
2. **Get started.** 이 대화상자에서는 DeepSeek 계정용 **Add API Key** 또는 **Sign in**을 선택할 수 있습니다. **Add API Key**를 클릭한 다음, 다음 대화상자에서 **Configure later**를 클릭합니다. PayPerQ는 다음 단계에서 추가합니다.
   ![Get started 대화상자](/blog-images/using-deepseek-harness-with-payperq/05-get-started-dialog.png)

> **참고:** "Unable to create default workspace. Use Choose workspace to select a folder."라는 토스트 메시지가 나타나면 무시하세요. 작업 공간은 5단계에서 선택합니다.

### 4. PayPerQ를 모델 제공자로 추가하기

이 단계에서는 웹 UI를 사용합니다. 입력한 키는 DeepSeek Harness가 저장하므로(문서에 따르면 키는 쓰기 전용이며 `$DSH_HOME/.credentials.yaml`에 보관됩니다) 환경 변수는 필요하지 않습니다.

1. 왼쪽 사이드바 하단의 **More**를 클릭한 다음 **Settings**를 클릭합니다.
   ![Settings가 있는 More 메뉴](/blog-images/using-deepseek-harness-with-payperq/07-settings-menu.png)
2. **Models**를 연 다음 **Add model provider**를 클릭합니다.
3. 카드를 **Custom model API** 탭으로 전환하고 필드를 입력합니다.
   - **Provider ID:** `payperq`
   - **Display name:** `PayPerQ`
   - **API protocol:** **OpenAI Chat Completions**
   - **Base URL:** `https://api.ppq.ai/v1`
   - **API key:** `<your PayPerQ API key>` (필드는 마스킹됩니다)
   ![입력을 마친 Custom model API 양식](/blog-images/using-deepseek-harness-with-payperq/09-custom-form-filled.png)
4. **Models**에서 **Fetch available models**를 클릭합니다. 모든 모델이 선택된 상태로 PayPerQ 카탈로그의 검색 가능한 목록이 열립니다.
5. **Deselect all**을 클릭하고 검색창에 `deepseek-v4-flash`를 입력한 다음 `deepseek/deepseek-v4-flash`를 선택합니다.
   ![deepseek/deepseek-v4-flash가 선택된 Choose models 목록](/blog-images/using-deepseek-harness-with-payperq/10-choose-models.png)
6. **Update list**를 클릭합니다. 이제 양식에 모델 `deepseek/deepseek-v4-flash`("DeepSeek V4 Flash 0423")가 표시됩니다.
7. **Create provider**를 클릭합니다. Models 페이지의 DeepSeek API 카드 옆에 **Custom** 라벨이 붙은 **PayPerQ**가 표시됩니다.
   ![Models 페이지에 표시된 PayPerQ](/blog-images/using-deepseek-harness-with-payperq/12-provider-created.png)

> **참고:** 작성 시점 기준으로 `deepseek/deepseek-v4-flash`의 가격은 입력 토큰 100만 개당 $0.09495, 출력 토큰 100만 개당 $0.1899입니다. 최신 가격은 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)에서 확인하세요.

> **참고:** 이 모델은 예시입니다. PayPerQ 모델의 전체 목록은 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)에 있습니다. DeepSeek Harness는 **Fetch available models**를 통해 이 카탈로그를 읽어 옵니다. 목록에서 모델 `id`는 선택하는 모델 이름이고, 카탈로그의 `name`는 모델 선택기에 표시되는 라벨입니다. **Add model**로 모델 ID를 직접 추가할 수도 있습니다.

### 5. 작업 공간 선택하기

작업 공간을 선택하기 전까지 세션 입력창은 사용할 수 없습니다.

1. Settings를 닫고 메시지 입력창 위의 **Choose workspace**를 클릭합니다.
2. **Select Workspace Directory**에서 프로젝트 폴더를 클릭한 다음 **Open**을 클릭합니다.
   ![Select Workspace Directory 대화상자](/blog-images/using-deepseek-harness-with-payperq/13-select-workspace.png)

### 6. PayPerQ 모델 선택하기

메시지 입력창 오른쪽 하단의 **Select model**을 클릭합니다. 목록에 **DeepSeek V4 Flash 0423**이 들어 있는 **PayPerQ** 그룹이 표시됩니다. 이를 클릭합니다.

![PayPerQ와 DeepSeek V4 Flash 0423이 표시된 모델 선택기](/blog-images/using-deepseek-harness-with-payperq/14-model-picker.png)

이제 버튼에 **DeepSeek V4 Flash 0423**이라고 표시됩니다. 모델을 선택하면 새 세션의 기본값으로도 설정됩니다.

### 7. 테스트 프롬프트 보내기

작업 공간 폴더에 한 줄짜리 텍스트가 들어 있는 `hello.txt` 파일을 만듭니다. 그런 다음 메시지 입력창에 다음 프롬프트를 입력하고 Enter를 누릅니다.

```text
Read hello.txt and tell me what it says.
```

에이전트가 파일을 읽고, 답변에 그 텍스트가 인용되며 그 위에 "Completed"가 표시됩니다.

![hello.txt를 읽고 답하는 에이전트](/blog-images/using-deepseek-harness-with-payperq/15-test-answer.png)

설정이 완료되었습니다. 각 요청에 든 비용은 [PayPerQ 계정 활동 페이지](https://ppq.ai/account-activity)에서 확인하세요. 다른 모델을 사용하려면 **Settings → Models**에서 PayPerQ 제공자를 편집해 모델을 추가한 다음 모델 선택기에서 선택하세요.

### 문제 해결

**프롬프트를 보낸 후 `Cannot find module '.../node_modules/openai/index.mjs'` 및 `PI_AI_ERROR` 표시.** 발생한 상황: DeepSeek Harness에서 요청이 나가기 전에 턴이 실패했습니다. 가능한 원인: 중단된 `npx` 설치로 인해 npm 캐시에 불완전한 패키지가 남았습니다. 해결: Ctrl+C로 서버를 중지하고, npm 캐시 디렉터리에서 `_npx` 폴더를 삭제한 다음 `npx @deepseek-ai/dsh web --no-open`를 다시 실행하고 새 주소를 엽니다.

**Fetch available models가 401을 반환함.** 발생한 상황: 엔드포인트가 키를 거부했습니다. 가능한 원인: 키를 잘못 입력했거나 키가 폐기되었습니다. 해결: [ppq.ai/api-docs](https://ppq.ai/api-docs)에서 키를 다시 붙여넣으세요. DeepSeek Harness 문서에 따르면 모델 탐색은 베어러 키와 함께 `GET {baseURL}/models`를 전송합니다. 목록이 계속 비어 있으면 **Add model**로 모델 ID를 직접 추가하세요.

**`UNKNOWN_MODEL`.** 발생한 상황: 선택한 모델이 구성되어 있지 않습니다. 해결: 모델 선택기에서 구성된 모델을 선택하거나, 누락된 모델을 PayPerQ 제공자에 추가하세요(DeepSeek Harness 문서).

**메시지 입력창에 "Select model"이 표시되고 입력을 받지 않음.** 발생한 상황: 기본 모델이 설정되지 않았거나 해당 제공자가 삭제되었습니다(DeepSeek Harness 문서). 해결: 모델 선택기에서 모델을 선택하세요.

## 문제가 있나요?

PayPerQ 사이트 오른쪽 하단의 고객 지원 챗봇, [Telegram 채널](https://t.me/+ZjJDTazIrV0zNDFh) 또는 [Discord](https://discord.gg/BmMntEShYg)로 문의해 주세요.

이 가이드는 오픈소스입니다. 어떤 단계가 더 이상 작동하지 않으면 [GitHub의 가이드](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-deepseek-harness-with-payperq.md)를 열어 연필 아이콘으로 수정을 제안하거나 [이슈를 등록](https://github.com/PayPerQ/ppq-integration-guides/issues)해 주세요. 변경 사항은 PayPerQ 관리자가 검토한 후 반영됩니다.
