## OpenHands란?

OpenHands는 실제 엔지니어링 작업 전반에서 AI 코딩 에이전트를 실행할 수 있는 오픈 플랫폼입니다. [문서](https://docs.openhands.dev/overview/introduction.md)에 따르면 대화 안에서 에이전트를 실행하고, 일정과 이벤트로 자동화하고, 스킬·플러그인·MCP 서버로 확장할 수 있으며, 어떤 LLM이든 사용할 수 있습니다.

Agent Canvas는 내 컴퓨터에서 실행하는 무료 오픈소스 OpenHands 작업 공간입니다. 브라우저에서 열고, 폴더를 작업 공간으로 선택한 뒤 OpenHands 에이전트와 대화하면 에이전트가 그 폴더의 파일을 읽고 수정할 수 있습니다. 이 가이드에서는 npm으로 Agent Canvas를 설치하고 에이전트를 PayPerQ에 연결합니다.

## 단계별 설정

### 1. 사전 요구 사항 확인

다음이 필요합니다.

- PayPerQ 계정과 API 키. 키는 [ppq.ai/api-docs](https://ppq.ai/api-docs)에서 복사하세요.
- Node.js 24 이상과 [`uv`](https://docs.astral.sh/uv/getting-started/installation/). OpenHands 문서에 따르면 로컬 에이전트 서버 런타임은 `uv`를 사용합니다.
- macOS, Linux, 또는 PowerShell 혹은 WSL2가 있는 Windows. OpenHands 문서가 npm 설치 환경으로 명시한 구성입니다.

명령을 실행해 Node.js를 확인합니다.

```bash
node --version
```

출력된 버전이 `v24` 이상으로 시작해야 합니다.

명령을 실행해 `uv`를 확인합니다.

```bash
uv --version
```

`uv 0.13.15`와 같은 버전이 출력됩니다.

### 2. Agent Canvas 설치

명령을 실행해 패키지를 전역으로 설치합니다.

```bash
npm install -g @openhands/agent-canvas
```

npm은 `added 468 packages`와 같은 줄로 끝납니다.

> **참고:** 패키지 개수 뒤에 npm이 `install-scripts` 경고를 출력할 수 있습니다. 패키지는 정상적으로 설치된 것입니다.

### 3. Agent Canvas 시작

명령을 실행해 전체 로컬 스택을 시작합니다.

```bash
agent-canvas
```

터미널에 `Agent Canvas + Automation Stack`라는 제목의 상자가 나타나고 `Main UI: http://localhost:8000/`가 표시됩니다. 처음 시작할 때는 일부 의존성을 내려받으므로 1분 정도 걸릴 수 있습니다.

![Main UI 주소가 표시된 Agent Canvas 시작 배너](/blog-images/using-openhands-with-payperq/02-agent-canvas-start.png)

Agent Canvas를 사용하는 동안에는 이 터미널을 열어 두세요. 브라우저에서 `http://localhost:8000`를 엽니다.

### 4. 테스트용 폴더 만들기

홈 폴더에 `project`라는 폴더를 만들고, 그 안에 `hello.txt`라는 텍스트 파일을 만들어 다음 한 줄을 넣습니다.

```text
The PayPerQ test file says: pineapple-42
```

6단계에서 이 폴더를 작업 공간으로 선택하고, 8단계의 테스트 프롬프트에서 에이전트에게 이 파일을 읽도록 요청합니다.

### 5. 첫 실행 설정에서 PayPerQ 추가

Agent Canvas를 처음 열면 설정 마법사가 나타납니다. 안내에 따라 순서대로 답하세요.

1. **Help improve OpenHands.** 익명 사용 데이터를 보낼지 묻는 화면이며 체크박스가 선택되어 있습니다. 체크박스를 그대로 두거나 해제한 뒤 **Confirm preferences**를 클릭합니다.
2. **Choose your agent.** **OpenHands**가 선택되어 있습니다. **Next**를 클릭합니다.
3. **Set up your LLM.** 양식은 **Basic** 탭에서 열립니다. **Advanced** 탭을 클릭합니다.
   ![Advanced 탭이 선택된 Set up your LLM 화면](/blog-images/using-openhands-with-payperq/05-set-up-llm-advanced-empty.png)
4. **Authentication.** **API key**를 그대로 둡니다.
5. **Custom Model.** 기존 텍스트를 `openai/moonshotai/kimi-k3.1-pro`로 바꿉니다.
6. **Base URL.** `https://api.ppq.ai/v1`를 입력합니다.
7. **API Key.** `<your PayPerQ API key>`를 붙여넣습니다. 필드에는 키 대신 점이 표시됩니다.
   ![PayPerQ 모델, Base URL, 마스킹된 API 키가 입력된 Advanced 탭](/blog-images/using-openhands-with-payperq/06-set-up-llm-advanced-filled.png)
8. **Next**를 클릭합니다.
9. **Say hello.** 마지막 화면에서는 첫 메시지와 워크플로 템플릿을 제안합니다. **Close**를 클릭합니다. 첫 메시지는 8단계에서 보냅니다.

홈 화면에 "What do you want to work on?"라는 문구가 나타납니다.

![Agent Canvas 홈 화면](/blog-images/using-openhands-with-payperq/08-home-screen.png)

> **참고:** 모델 ID는 두 부분으로 이루어져 있습니다. `openai/`는 Agent Canvas가 OpenAI 호환 엔드포인트와 통신하도록 지정합니다. `moonshotai/kimi-k3.1-pro`는 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)의 PayPerQ 카탈로그에 있는 모델의 `id`입니다.

> **참고:** 카탈로그 JSON에서 `id` 필드는 `openai/` 뒤에 오는 부분입니다. `pricing` 및 `supported_parameters` 필드를 확인하세요. `kimi-k3.1-pro`는 예시일 뿐이며, `supported_parameters`에 `tools`가 나열된 카탈로그 모델이라면 같은 방식으로 사용할 수 있습니다.

> **참고:** 작성 시점에 `moonshotai/kimi-k3.1-pro`의 가격은 입력 토큰 100만 개당 $2.11, 출력 토큰 100만 개당 $10.55입니다. 현재 가격은 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)에서 확인하세요.

### 6. 작업 공간 선택

에이전트는 작업 공간으로 연 폴더 안에서 작업합니다. 메뉴 항목을 선택한 뒤 아래 순서대로 대화 상자를 진행하세요.

1. 홈 화면의 메시지 입력창 아래에서 **Open Workspace**를 클릭합니다.
2. **Open Workspace** 대화 상자에서 **Select a workspace** 목록을 열고 **+ Add Workspace**를 선택합니다.
3. **Add workspaces** 대화 상자에서 4단계에서 만든 `project` 폴더를 더블클릭해 엽니다.
   ![홈 폴더의 폴더 목록이 표시된 Add workspaces 대화 상자](/blog-images/using-openhands-with-payperq/09-add-workspace-dialog.png)
4. **Add this directory**를 클릭합니다.
5. **Open Workspace**로 돌아오면 목록에 `project`가 표시됩니다. 이를 선택하고 **Confirm**을 클릭합니다.

메시지 입력창 아래에 `project` 칩이 나타납니다.

![project 작업 공간이 선택된 홈 화면](/blog-images/using-openhands-with-payperq/10-workspace-selected.png)

### 7. 활성 모델 확인

메시지 입력창 안의 모델 이름(`kimi-k3.1-pro`)을 클릭합니다. 오른쪽에 **LLM PROFILE**이 있는 메뉴가 열립니다. 여기에 `kimi-k3.1-pro`가 나열되고 그 아래에 `openai/moonshotai/kimi-k3.1-pro`와 체크 표시가 있어야 합니다.

![solar-mini-4-5 프로필과 그 아래의 openai/upstage/solar-mini-4-5가 나열된 모델 메뉴](/blog-images/using-openhands-with-payperq/11-llm-profile-check.png)

Escape 키를 눌러 메뉴를 닫습니다.

### 8. 테스트 프롬프트 보내기

메시지 입력창을 클릭하고 다음 프롬프트를 입력한 뒤 화살표 버튼을 눌러 전송합니다.

```text
Read the file hello.txt and tell me exactly what it says.
```

대화가 열립니다. 에이전트가 `Read hello.txt` 동작을 보여 주고 `The PayPerQ test file says: pineapple-42` 줄로 답합니다.

![에이전트가 hello.txt를 읽고 그 내용으로 답한 대화](/blog-images/using-openhands-with-payperq/13-test-answer.png)

설정이 완료되었습니다. OpenHands가 PayPerQ를 통해 응답하고 있습니다. 요청에 든 비용은 [ppq.ai/account-activity](https://ppq.ai/account-activity)에서 확인하세요.

> **팁:** 다른 PayPerQ 모델을 사용하려면 **Agents**를 열고 `default` 프로필에서 **Edit**를 클릭한 다음, LLM 프로필 옆의 연필 아이콘을 클릭하고 **Advanced** 탭에서 **Custom Model**을 변경하세요. OpenHands 문서는 "장시간 실행되거나 중요도가 높은 작업에는 감당할 수 있는 가장 강력한 모델을 사용하라"고 권장합니다.

### 문제 해결

**설치 후 `agent-canvas: command not found` 오류가 나타남.** 무슨 일인가: 셸이 npm이 설치한 명령을 찾지 못합니다. 가능한 원인: 설치 전에 터미널을 열었거나, npm의 전역 `bin` 디렉터리가 `PATH`에 없습니다. 해결: 새 터미널을 열고 `agent-canvas`을 다시 실행하세요.

**시작이 실패하며 `uv` 또는 `uvx`가 언급됨.** 무슨 일인가: Agent Canvas는 로컬 에이전트 서버를 실행하기 위해 `uv`를 사용합니다. 가능한 원인: `uv`가 설치되어 있지 않습니다. 해결: [uv 설치 가이드](https://docs.astral.sh/uv/getting-started/installation/)를 보고 설치한 뒤 새 터미널을 열어 `uv --version`를 확인하고 `agent-canvas`을 다시 실행하세요.

**시작할 때 8000번 포트가 이미 사용 중이라고 나옴.** 무슨 일인가: 다른 프로그램이 해당 포트를 사용하고 있습니다. 해결: `agent-canvas --port 3000`을 실행하고 `http://localhost:3000`를 여세요.

**에이전트가 답하기 전에 대화가 인증 또는 모델 오류와 함께 실패함.** 무슨 일인가: LLM 프로필이 보낸 요청을 PayPerQ 또는 Agent Canvas가 거부했습니다. 가능한 원인: API 키가 없거나 잘못 입력되었거나, 모델 ID가 `openai/`로 시작하지 않거나, Base URL이 잘못되었습니다. 해결: **Agents**를 열고 `default` 프로필에서 **Edit**를 클릭한 다음 LLM 프로필 옆의 연필 아이콘을 클릭하여 **Custom Model**(`openai/moonshotai/kimi-k3.1-pro`), **Base URL**(`https://api.ppq.ai/v1`), 그리고 [ppq.ai/api-docs](https://ppq.ai/api-docs)의 키를 확인하세요. 저장한 뒤에는 새 대화를 시작하세요.

**`LLM Provider NOT provided` 오류가 나타남.** 무슨 일인가: 모델 이름에 제공자 정보가 없습니다. 가능한 원인: **Custom Model**에 `openai/` 접두사가 빠져 있습니다. 해결: `openai/` 뒤에 PayPerQ 모델 ID를 붙여 설정하세요. 예: `openai/moonshotai/kimi-k3.1-pro`.

## 문제가 있나요?

PayPerQ 사이트 오른쪽 아래의 고객 문의 챗봇, [Telegram 채널](https://t.me/+ZjJDTazIrV0zNDFh) 또는 [Discord](https://discord.gg/BmMntEShYg)로 문의해 주세요.

이 가이드는 오픈소스입니다. 더 이상 동작하지 않는 단계가 있다면 [GitHub의 가이드](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-openhands-with-payperq.md)를 열어 연필 아이콘으로 수정을 제안하거나 [이슈를 등록](https://github.com/PayPerQ/ppq-integration-guides/issues)해 주세요. 변경 사항은 PayPerQ 담당자의 검토를 거쳐 반영됩니다.
