## GitHub Copilot이 포함된 VS Code란?

Visual Studio Code는 Microsoft에서 제공하는 무료 코드 편집기(https://code.visualstudio.com)로, Linux, macOS, Windows에서 사용할 수 있습니다. GitHub Copilot을 기반으로 하는 Chat 보기에서는 코드에 대해 질문하고 편집기 안에서 에이전트를 실행할 수 있습니다.

VS Code는 GitHub Copilot 모델 외에도 사용자가 직접 설정한 모델 제공자로 채팅 요청을 보낼 수 있습니다. VS Code 문서에는 OpenAI 호환 API라면 무엇이든 연결할 수 있는 "Custom Endpoint" 제공자가 설명되어 있으며, 여기서는 이를 사용해 PayPerQ를 연결합니다.

## 단계별 설정 방법

### 1. 사전 준비

- [ppq.ai/api-docs](https://ppq.ai/api-docs)에서 발급받은 PayPerQ 계정과 API 키
- Linux, macOS 또는 Windows에 설치된 Visual Studio Code

### 2. VS Code 설치

[code.visualstudio.com](https://code.visualstudio.com)에서 VS Code를 내려받아 설치합니다.

> **Linux:** 공식 문서에는 Debian, RPM, Snap 패키지가 안내되어 있습니다. Debian 또는 Ubuntu에서는 `.deb` 파일을 내려받은 뒤 다음 명령을 실행합니다.

```bash
sudo apt install ./<file>.deb
```

> **macOS / Windows:** [code.visualstudio.com/download](https://code.visualstudio.com/download)의 설치 프로그램을 사용합니다.

VS Code를 실행하고 Chat 보기를 엽니다.

### 3. 첫 실행 대화상자에 응답하기

처음 실행하면 VS Code에 환영 대화상자가 두 개 나타날 수 있습니다. PayPerQ를 사용하는 데에는 GitHub 계정이 필요하지 않습니다.

1. **Welcome to VS Code** 대화상자는 GitHub Copilot을 사용하려면 로그인하라고 안내합니다. **Continue without Signing In**을 클릭합니다.
   ![로그인을 권하는 환영 대화상자](/blog-images/using-vscode-copilot-with-payperq/01-first-run-welcome-dialog.png)
2. **Make It Yours** 대화상자는 색 테마를 고르라고 합니다. 테마를 하나 선택하고(또는 강조 표시된 테마를 그대로 두고) **Get Started**를 클릭합니다.

이제 Chat 보기에 "Choose how you want to use Copilot"이라는 문구와 함께 **Add Models** 및 **Sign In** 버튼이 표시됩니다.

![Add Models 버튼이 있는 Chat 보기](/blog-images/using-vscode-copilot-with-payperq/02-welcome-chat-add-models.png)

### 4. PayPerQ를 사용자 지정 엔드포인트로 추가하기

Chat 보기에서 **Add Models**를 클릭합니다(또는 명령 팔레트에서 **Chat: Manage Language Models**를 실행합니다). 비어 있는 Language Models 편집기가 열립니다.

그 편집기에서 **Add Models**를 클릭한 다음 **Custom Endpoint**를 선택합니다. VS Code가 다음 네 가지를 순서대로 묻습니다.

1. **Group Name**: `PayPerQ` 를 입력하고 Enter를 누릅니다. 모델 선택기에 표시되는 이름입니다.
   ![그룹 이름 입력 창](/blog-images/using-vscode-copilot-with-payperq/06-group-name-typed.png)
2. **API Key**("PayPerQ: API Key"): `<your PayPerQ API key>` 를 붙여넣고 Enter를 누릅니다. VS Code가 키를 따로 저장하고 구성 파일에는 해당 키에 대한 참조만 기록하므로, 키 자체는 파일에 기록되지 않습니다.
   ![API 키 입력 창](/blog-images/using-vscode-copilot-with-payperq/07-api-key-prompt-empty.png)
3. **API Type**: **Chat Completions**(강조 표시된 첫 번째 항목)를 선택합니다.
   ![API 유형 선택 창](/blog-images/using-vscode-copilot-with-payperq/08-api-type-prompt.png)
4. VS Code가 모델 템플릿이 담긴 `chatLanguageModels.json` 파일을 엽니다. 이 템플릿은 다음 단계에서 채웁니다.

### 5. 모델 정보 입력하기

방금 열린 `chatLanguageModels.json` 파일에서 모델 항목의 비어 있는 세 값, 즉 `id`, `name`, `url` 를 설정합니다. 다른 필드는 생성된 그대로 둡니다. 그러면 파일은 다음과 같이 됩니다(`apiKey` 참조는 VS Code가 생성하므로 사용자의 컴퓨터에서는 다를 수 있습니다).

```json
[
	{
		"name": "PayPerQ",
		"vendor": "customendpoint",
		"apiKey": "${input:chat.lm.secret.<generated>}",
		"apiType": "chat-completions",
		"models": [
			{
				"id": "anthropic/claude-haiku-5.5",
				"name": "Claude Haiku 5.5",
				"url": "https://api.ppq.ai/v1/chat/completions",
				"toolCalling": true,
				"vision": true,
				"maxInputTokens": 128000,
				"maxOutputTokens": 16000
			}
		]
	}
]
```

Ctrl+S(macOS에서는 Cmd+S)로 파일을 저장합니다.

![PayPerQ 모델이 들어 있는 chatLanguageModels.json](/blog-images/using-vscode-copilot-with-payperq/10-chatLanguageModels-json-filled.png)

> **참고:** `anthropic/claude-haiku-5.5` 는 예시입니다. 작성 시점 기준으로 입력 토큰 100만 개당 $0.1055, 출력 토큰 100만 개당 $0.5275 의 비용이 듭니다. 최신 가격은 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)에서 확인하세요.

> **참고:** https://api.ppq.ai/v1/models 의 전체 카탈로그는 다른 형식을 사용합니다. 다른 모델을 사용하려면 해당 모델의 `id` 를 항목의 `id` 에 복사하고 `name` 은 원하는 이름으로 설정합니다. `url` 은 그대로 유지합니다. VS Code 문서에 따르면 에이전트에는 도구 호출(tool calling)을 지원하는 모델이 필요하므로, `supported_parameters` 에 `tools` 가 나열된 모델을 선택하고 `toolCalling` 을 `true` 로 설정하세요.

> **참고:** VS Code는 기본적으로 `Authorization: Bearer <apiKey>` 를 전송하며, 문서에 따르면 API 경로를 포함한 전체 엔드포인트 URL을 지정해야 합니다.

> **팁:** 명령 팔레트에서 **Chat: Open Language Models (JSON)**을 실행하면 언제든지 이 파일을 다시 열 수 있으므로 파일 위치를 알 필요가 없습니다.

### 6. 모델이 목록에 표시되는지 확인하기

명령 팔레트(Ctrl+Shift+P, macOS에서는 Cmd+Shift+P)에서 **Chat: Manage Language Models**를 실행합니다. 목록에 **Claude Haiku 5.5**가 **Tools** 및 **Vision** 레이블과 함께 표시되어야 합니다.

![Claude Haiku 5.5가 표시된 Language Models 목록](/blog-images/using-vscode-copilot-with-payperq/11-language-models-list.png)

### 7. 모델을 선택하고 테스트 프롬프트 보내기

1. Chat 입력란에서 모델 선택기(**Agent** 오른쪽의 아이콘)를 클릭합니다. **PayPerQ** 탭 아래에 **Claude Haiku 5.5**가 선택되어 있습니다.
   ![PayPerQ 그룹이 표시된 모델 선택기](/blog-images/using-vscode-copilot-with-payperq/12-model-picker-payperq.png)
2. Chat 입력란을 클릭하고 아래 프롬프트를 입력한 다음 Enter를 누릅니다.

```text
Reply with the word OK
```

Chat 보기가 `OK` 로 응답합니다.

![OK라고 응답하는 Chat](/blog-images/using-vscode-copilot-with-payperq/13-test-prompt-answer.png)

이것으로 설정이 완료되었습니다. 각 요청에 든 비용은 [ppq.ai/account-activity](https://ppq.ai/account-activity)에서 확인할 수 있습니다. 다른 모델을 사용하려면 5단계와 같이 `models` 목록에 항목을 추가하고 모델 선택기에서 해당 모델을 선택하세요.

### 문제 해결

**모델이 선택기에 나타나지 않습니다.** 발생한 상황: VS Code가 새 구성을 불러오지 않았습니다. 예상 원인: 파일을 저장하지 않았습니다. 해결 방법: `chatLanguageModels.json` 를 저장하고, 그래도 모델이 나타나지 않으면 VS Code 문서의 안내대로 VS Code를 다시 시작하세요.

**프롬프트를 보낸 뒤 인증 오류(401)가 발생합니다.** 발생한 상황: PayPerQ가 키를 거부했습니다("API key not found or has been revoked"). 예상 원인: 키를 잘못 붙여넣었거나, 키가 유효하지 않거나 폐기되었습니다. 해결 방법: [ppq.ai/api-docs](https://ppq.ai/api-docs)에서 현재 키를 복사한 다음 **Chat: Manage Language Models**를 실행하여 다시 입력하거나 제공자를 다시 추가하세요.

**에이전트가 모델/도구 호출 문제를 보고합니다.** 발생한 상황: VS Code 문서에 따르면 에이전트에는 도구 호출을 지원하는 모델이 필요합니다. 해결 방법: 카탈로그에서 `supported_parameters` 에 `tools` 가 포함된 모델을 선택하고 `toolCalling` 를 `true` 로 유지하세요.

## 문제가 있나요?

PayPerQ 사이트 오른쪽 하단의 고객 문의 챗봇, [Telegram 채널](https://t.me/+ZjJDTazIrV0zNDFh) 또는 [Discord](https://discord.gg/BmMntEShYg)로 문의해 주세요.

이 가이드는 오픈 소스입니다. 더 이상 작동하지 않는 단계가 있다면 [GitHub의 가이드](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vscode-copilot-with-payperq.md)를 열어 연필 아이콘으로 수정을 제안하거나 [이슈를 등록](https://github.com/PayPerQ/ppq-integration-guides/issues)해 주세요. 변경 사항은 PayPerQ 관리자가 검토한 후 반영됩니다.
