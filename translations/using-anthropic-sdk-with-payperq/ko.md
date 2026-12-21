## Anthropic SDK란?

Anthropic SDK는 [Anthropic](https://www.anthropic.com)이 자사 Messages API용으로 제공하는 공식 클라이언트 라이브러리입니다. Python용 패키지는 `anthropic`, TypeScript 및 JavaScript용 패키지는 `@anthropic-ai/sdk`이며, 요청, 스트리밍, 재시도, 타입이 지정된 응답을 대신 처리해 줍니다.

PayPerQ는 `https://api.ppq.ai`에서 동일한 Messages API를 제공하므로, SDK용으로 작성한 코드는 base URL과 API 키만 바꾸면 PayPerQ에서 그대로 실행됩니다. 이 가이드에서는 Python을 사용합니다.

## 단계별 설정

Python 3(`pip` 포함), 터미널, 그리고 크레딧이 있는 PayPerQ 계정이 필요합니다.

### 1. 프로젝트 폴더 만들기

다음 명령을 실행하여 폴더를 만들고 그 안에 가상 환경을 만듭니다.

```bash
mkdir payperq-anthropic
```

```bash
cd payperq-anthropic
```

```bash
python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

이제 프롬프트가 다음으로 시작합니다: `(.venv)`

> **Windows:** PowerShell에서는 `source` 명령 대신 `.venv\Scripts\Activate.ps1` 명령으로 가상 환경을 활성화합니다.

### 2. SDK 설치하기

다음을 실행합니다.

```bash
pip install anthropic
```

출력에는 `Successfully installed` 로 시작하고 `anthropic` 를 나열하는 줄이 포함됩니다.

### 3. PayPerQ API 키 저장하기

[ppq.ai/api-docs](https://ppq.ai/api-docs)에서 API 키를 복사한 다음, 자리 표시자 대신 해당 키를 넣어 이 명령을 실행합니다.

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

이 명령은 아무것도 출력하지 않습니다. 이제 이 터미널에서 시작한 프로그램에서 키를 사용할 수 있습니다.

> **Windows:** PowerShell에서 `$env:PPQ_API_KEY = "<your PayPerQ API key>"` 명령은 현재 창에서만 변수를 설정합니다. 새 창에서도 유지하려면 `setx PPQ_API_KEY "<your PayPerQ API key>"` 명령을 실행한 뒤 새 터미널을 여세요.

### 4. 메시지 보내기

프로젝트 폴더에 `hello.py` 파일을 만들고 다음 내용을 넣습니다.

```python
import os
from anthropic import Anthropic

client = Anthropic(
    base_url="https://api.ppq.ai",
    api_key=os.environ["PPQ_API_KEY"],
)

message = client.messages.create(
    model="claude-sonnet-5.5",
    max_tokens=200,
    messages=[{"role": "user", "content": "Say hello in one short sentence."}],
)
print(message.content[0].text)
```

실행합니다.

```bash
python hello.py
```

프로그램이 모델의 한 문장짜리 인사를 출력합니다. 예: `Hello, nice to meet you!`

> **참고:** base URL 끝에는 `/v1` 를 붙이지 않습니다. SDK가 `/v1/messages` 를 자동으로 덧붙입니다.

> **대안:** TypeScript SDK도 같은 두 가지 설정을 받습니다: `new Anthropic({ baseURL: 'https://api.ppq.ai', apiKey: process.env.PPQ_API_KEY })`

> **팁:** `Anthropic()` 방식으로 클라이언트를 생성하는 기존 프로그램은 코드를 수정할 필요가 없습니다. 프로그램을 시작하는 환경에서 `ANTHROPIC_BASE_URL` 값은 `https://api.ppq.ai` 로, `ANTHROPIC_API_KEY` 값은 PayPerQ 키로 설정하세요.

### 5. 답변 스트리밍하기

`stream.py` 파일을 만들고 다음 내용을 넣습니다.

```python
import os
from anthropic import Anthropic

client = Anthropic(
    base_url="https://api.ppq.ai",
    api_key=os.environ["PPQ_API_KEY"],
)

with client.messages.stream(
    model="claude-sonnet-5.5",
    max_tokens=300,
    messages=[{"role": "user", "content": "Count from 1 to 5, one number per line."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
print()
```

실행합니다.

```bash
python stream.py
```

모델이 작성하는 대로 1부터 5까지의 숫자가 한 줄씩 나타납니다.

설정이 완료되었습니다. 다른 Claude 모델을 사용하려면 `claude-sonnet-5.5` 대신 [모델 목록](https://ppq.ai/models)에 있는 ID를 사용하세요. 예: `claude-opus-5.5` 요청 내역과 비용은 [ppq.ai/account-activity](https://ppq.ai/account-activity)에서 확인할 수 있습니다.

### 문제 해결

**`NotFoundError: 404`(`Cannot POST /v1/v1/messages` 포함).** 발생한 상황: 존재하지 않는 경로로 요청이 전송되었습니다. 예상 원인: base URL이 `/v1` 로 끝납니다. 해결 방법: base URL을 뒤에 아무것도 붙이지 않고 `https://api.ppq.ai` 로 설정하세요.

**`AuthenticationError: 401 API key not found or has been revoked`.** 발생한 상황: PayPerQ가 키를 인식하지 못했습니다. 예상 원인: 키를 붙여넣을 때 문자가 빠졌거나, 이 터미널에 `PPQ_API_KEY` 가 설정되어 있지 않습니다. 해결 방법: [ppq.ai/api-docs](https://ppq.ai/api-docs)에서 키를 다시 복사하고 3단계를 반복하세요.

**`BadRequestError: 400`(`is not a valid model ID` 포함).** 발생한 상황: PayPerQ에 해당 이름의 모델이 없습니다. 예상 원인: 오타이거나 다른 제공업체의 모델 ID입니다. 해결 방법: [모델 목록](https://ppq.ai/models)에 표시된 그대로 ID를 사용하세요.

**`KeyError: 'PPQ_API_KEY'`.** 발생한 상황: 프로그램이 환경에서 키를 찾지 못했습니다. 예상 원인: 변수가 없는 새 터미널에서 프로그램을 실행하고 있습니다. 해결 방법: 프로그램을 실행하는 터미널에서 3단계를 반복하세요.

## 문제가 있나요?

PayPerQ 사이트 오른쪽 아래의 고객 상담 챗봇, [Telegram 채널](https://t.me/+ZjJDTazIrV0zNDFh) 또는 [Discord](https://discord.gg/BmMntEShYg)로 문의해 주세요.

이 가이드는 오픈 소스입니다. 더 이상 작동하지 않는 단계가 있다면 [GitHub의 가이드](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-anthropic-sdk-with-payperq.md)를 열어 연필 아이콘으로 수정을 제안하거나 [이슈를 등록](https://github.com/PayPerQ/ppq-integration-guides/issues)해 주세요. 변경 사항은 PayPerQ 관리자의 검토를 거쳐 반영됩니다.
