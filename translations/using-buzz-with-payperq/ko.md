## Buzz란 무엇인가요?

Buzz는 Block이 만든 워크스페이스로, 사람과 AI 에이전트가 같은 채널, 다이렉트 메시지, 프로젝트를 함께 사용합니다. 데스크톱 앱에서 커뮤니티에 참여하고 채널에서 대화하며, Claude, Codex, Goose, Pi 같은 에이전트를 내 컴퓨터에서 실행해 대화 중에 바로 답을 받을 수 있습니다.

Buzz에는 Goose 에이전트 하네스가 포함되어 있습니다. 설정에서 모델 프로바이더를 선택하고 키를 입력할 수 있으며, 이 가이드는 그 방식으로 Buzz를 PayPerQ에 연결합니다. Buzz 코드는 [github.com/block/buzz](https://github.com/block/buzz)와 [github.com/block/buzz-app](https://github.com/block/buzz-app)에서 오픈 소스로 공개되어 있습니다.

## 단계별 설정

### 1. 사전 준비

- PayPerQ 계정과 API 키. [ppq.ai/api-docs](https://ppq.ai/api-docs)에서 키를 복사합니다.
- macOS, Linux 또는 Windows. Goose 에이전트는 세 운영체제 모두에서 동작합니다.
- 가입할 Buzz 커뮤니티: 초대 링크 또는 커뮤니티 주소, 그리고 이미 가지고 있는 프라이빗 키(`nsec1…`). 아래 단계에서는 이 키로 가입합니다.

### 2. Buzz 설치

명령으로 설치하려면, [Buzz releases 페이지](https://github.com/block/buzz-app/releases)에서 `.deb` 패키지를 내려받은 뒤(파일 이름은 `Buzz_<version>_amd64.deb`입니다), 내려받은 폴더에서 설치합니다:

```bash
sudo apt install ./Buzz_<version>_amd64.deb
```

패키지는 `Buzz` 명령을 설치합니다. 설치된 명령을 실행합니다:

```bash
Buzz
```

Buzz 창이 노란색 환영 화면과 함께 열리며, **I'm new to Buzz**, **I've used Buzz before**, **Join with an invite link** 세 가지 옵션이 표시됩니다.

![Buzz 첫 실행 화면](/blog-images/using-buzz-with-payperq/01-first-launch.png)

> **macOS:** [buzz.xyz](https://buzz.xyz) 또는 releases 페이지에서 Mac용 `.dmg`을 내려받아 엽니다.

> **Windows:** releases 페이지에서 `Buzz_<version>_x64_unsigned.exe`을 내려받아 실행합니다. Buzz README에 따르면 Windows 설치 프로그램에는 서명이 되어 있지 않습니다.

> **대안:** Linux 릴리스에는 AppImage(`Buzz_<version>_x86_64.AppImage`)도 포함되어 있습니다.

### 3. 커뮤니티 가입

안내에 따라 순서대로 진행합니다:

1. **환영 화면.** **Join with an invite link**를 클릭합니다.
2. **커뮤니티 가입.** 커뮤니티의 초대 링크나 주소를 **Community address or invite link**에 붙여 넣고 **Continue**를 클릭합니다.
3. **커뮤니티 연결.** 프라이빗 키로 계속하려면 **Use an existing key**를 클릭합니다.
   ![기존 키로 커뮤니티 연결](/blog-images/using-buzz-with-payperq/05-connect-community-options.png)
4. **프라이빗 키 입력.** `nsec1…` 키를 **Private key (nsec)**에 붙여 넣고 **Continue with this key**를 클릭합니다.
   ![프라이빗 키 입력 화면](/blog-images/using-buzz-with-payperq/06-private-key-field.png)
5. **Join Community.** 카드에 커뮤니티 이름과 주소가 표시됩니다. **Join**을 클릭합니다.
6. **프로필 설정.** **Display name**을 입력하고 **Continue**를 클릭합니다.
7. **메인 창.** "Meet the new sidebar" 투어가 열리면 **×** 버튼으로 닫습니다. 이제 사이드바에 **Activity**, **Agents**, **Create an agent**가 표시됩니다.

> **참고:** Buzz README에 따르면 Buzz가 호스팅하는 커뮤니티에서는 로그인 화면으로 이동하며, 다른 커뮤니티에서도 **Use an existing key**로 계정을 건너뛸 수 있습니다. **Sign in with Builderlab**은 대신 이메일 계정으로 로그인합니다. 그 계정을 만드는 경로는 환영 화면의 **I'm new to Buzz**입니다.

### 4. Goose 프로바이더로 PayPerQ 추가

Buzz의 Goose 에이전트는 **Settings → Agent setup → Harness defaults → Goose**에서 모델 프로바이더와 키를 가져옵니다. 안내에 따라 순서대로 진행합니다:

1. 오른쪽 위 모서리의 아바타를 클릭한 다음 **Settings**, 왼쪽 목록의 **Agent setup**을 클릭합니다.
   ![Goose 행이 있는 Agent setup 페이지](/blog-images/using-buzz-with-payperq/12-agent-setup-harness-defaults.png)
2. **Goose** 행에서 **Set up Goose**를 클릭합니다.
3. **Provider** 목록을 열고 검색 상자에 `openai`를 입력한 뒤 **OpenAI**를 선택합니다.
4. **API key.** `<your PayPerQ API key>`를 붙여 넣습니다. 입력 필드에는 키가 아니라 점으로 표시됩니다.
   ![가려진 API key 필드](/blog-images/using-buzz-with-payperq/19-key-masked.png)
5. **Host.** `https://api.ppq.ai`를 입력합니다. **Base URL**과 나머지 선택 입력 필드는 비워 둡니다.
   ![OpenAI 프로바이더 필드](/blog-images/using-buzz-with-payperq/16-openai-provider-fields.png)
6. **Save defaults**를 클릭합니다. 대화 상자가 닫히고 **Goose** 행에 **Default model**이 표시됩니다.
   ![저장된 Goose 기본값](/blog-images/using-buzz-with-payperq/20-goose-defaults-saved.png)

> **참고:** **Host** 필드는 프로바이더의 주소이며 기본값은 `https://api.openai.com`입니다. 이를 `https://api.ppq.ai`로 바꾸면 에이전트의 요청이 PayPerQ로 전송됩니다.

### 5. 에이전트 생성

1. **Settings**를 닫고 사이드바에서 **Agents**를 연 다음 **Create your first agent**를 클릭합니다. **Create agent** 대화 상자가 열립니다.
   ![Create agent 대화 상자](/blog-images/using-buzz-with-payperq/26-create-agent-dialog.png)
2. **Name.** `PPQ Goose`을 입력합니다.
3. **Harness.** 대화 상자는 **Builderlab**이 선택된 상태로 시작합니다. **Harness** 메뉴를 열고 **Local** 아래의 **Goose**를 선택합니다. **Model** 행에 기본 모델이 표시됩니다.
   ![하네스로 Goose 선택](/blog-images/using-buzz-with-payperq/29-goose-harness-selected.png)
4. **Create agent**를 클릭합니다. 오른쪽에 에이전트 프로필이 열립니다.

### 6. 모델 선택

에이전트 프로필의 **Identity** 탭에서:

1. **Model** 메뉴를 열고 **Custom model**을 선택합니다.
2. 모델 ID `moonshotai/kimi-k3.1-pro`을 입력하고 **Use model**을 클릭합니다.
3. 프로필 하단에 나타나는 **Save**를 클릭합니다.

> **참고:** 이 글을 작성한 시점에 `moonshotai/kimi-k3.1-pro`의 요금은 입력 토큰 1M당 $2.11, 출력 토큰 1M당 $10.55입니다. 최신 가격은 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)에서 확인하세요.

> **참고:** **Model** 메뉴의 ID는 [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models)에 있는 PayPerQ 카탈로그에서 가져옵니다. 카탈로그 항목의 `id` 필드가 바로 입력해야 하는 모델 ID입니다. Goose 에이전트는 Buzz의 `send` 도구를 호출해 채팅에 답을 게시하므로, 카탈로그 항목의 `supported_parameters`에 `tools`이 나열된 모델을 선택하세요.

### 7. 에이전트의 프로바이더와 모델 확인

에이전트 프로필의 **Identity** 탭을 확인합니다. **Harness: Goose**, **Provider: OpenAI**, **Model: moonshotai/kimi-k3.1-pro**로 표시되어야 합니다.

![Goose, OpenAI 및 모델이 표시된 에이전트 프로필](/blog-images/using-buzz-with-payperq/54-profile-gpt-5.4-mini-saved.png)

### 8. 테스트 프롬프트 보내기

1. 왼쪽 사이드바 하단의 **+**를 클릭하고 **New chat**을 선택합니다. 메시지 상자에 **PPQ Goose**가 태그됩니다.
2. 프롬프트를 입력한 다음 Enter를 누릅니다:

```text
Reply with the word OK
```

3. 답을 기다립니다. **PPQ Goose**가 채팅에 **OK**라고 답합니다.

![PPQ Goose 에이전트의 채팅 답변](/blog-images/using-buzz-with-payperq/55-new-chat-answer-ok.png)

설정이 완료되었습니다. 이제 Buzz의 Goose 에이전트가 PayPerQ에서 실행됩니다. 요청별 비용은 [ppq.ai/account-activity](https://ppq.ai/account-activity)에서 확인하세요. 다른 모델을 사용하려면 에이전트 프로필의 **Model**을 변경하고 **Save**를 클릭한 뒤 **New chat**을 시작합니다.

### 문제 해결

**I'm new to Buzz를 클릭한 뒤 `Couldn't sign in. Sign-in did not finish. Try again.`가 표시됨.** 발생한 일: 새 계정의 로그인이 완료되지 않았습니다. 가능한 원인: 로그인이 브라우저에서 진행되는데 어느 브라우저에서도 끝내지 않았습니다. 해결 방법: 뒤로 돌아가 브라우저에서 로그인을 마치거나, 3단계처럼 **Join with an invite link**와 **Use an existing key**를 사용합니다.

**채팅에 내 메시지는 표시되지만 에이전트의 답변이 나타나지 않음.** 발생한 일: 모델이 Buzz의 `send` 도구를 호출하지 않고 일반 텍스트만 반환해 채팅에 아무것도 게시되지 않았습니다. 가능한 원인: 선택한 모델이 도구 호출을 안정적으로 수행하지 못합니다. 해결 방법: 에이전트 프로필에서 **Model**을 `moonshotai/kimi-k3.1-pro`로 설정하고 **Save**를 클릭한 뒤 **New chat**을 시작합니다. 이미 열려 있는 대화는 처음 사용한 모델을 계속 사용할 수 있습니다.

**대화에 `Goose's provider rejected its API key or sign-in.`가 나타나거나 Buzz에서 Goose에 API 키가 없다고 표시됨.** 발생한 일: Goose가 프로바이더 인증을 하지 못했습니다. 가능한 원인: **Settings → Agent setup → Goose**의 키가 없거나 잘못 입력되었습니다. 해결 방법: 해당 대화 상자를 다시 열어 [ppq.ai/api-docs](https://ppq.ai/api-docs)에서 복사한 `<your PayPerQ API key>`를 **API key**에 붙여 넣고 **Save defaults**를 클릭합니다.

## 문제가 있나요?

PayPerQ 사이트 오른쪽 아래에 있는 고객 커뮤니케이션 챗봇, [Telegram 채널](https://t.me/+ZjJDTazIrV0zNDFh), [Discord](https://discord.gg/BmMntEShYg)를 통해 문의해 주세요.

이 가이드는 오픈 소스입니다. 더 이상 동작하지 않는 단계가 있다면 [GitHub의 가이드](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-buzz-with-payperq.md)를 열어 연필 아이콘으로 수정안을 제안하거나 [이슈를 등록](https://github.com/PayPerQ/ppq-integration-guides/issues)해 주세요. 변경 사항은 PayPerQ 관리자의 검토 후 반영됩니다.
