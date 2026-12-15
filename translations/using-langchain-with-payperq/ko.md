## LangChain이란?

[LangChain](https://www.langchain.com)은 언어 모델 기반 애플리케이션을 만들기 위한 오픈 소스 프레임워크입니다. 프롬프트, 채팅 모델, 도구, 출력 파서 같은 공통 구성 요소를 제공하며, 이를 연결해 체인과 에이전트를 만들 수 있습니다. Python과 JavaScript에서 모두 사용할 수 있습니다.

LangChain은 연동 패키지를 통해 모델 제공업체와 통신합니다. OpenAI 연동 패키지인 `langchain-openai`는 사용자 지정 기본 URL(base URL)을 받을 수 있으며, 이를 통해 PayPerQ에 연결합니다. 이 가이드는 Python을 사용합니다.

## 단계별 설정

Python 3(`pip` 포함), 터미널, 그리고 크레딧이 있는 PayPerQ 계정이 필요합니다.

### 1. 프로젝트 폴더 만들기

다음 명령을 실행해 폴더와 그 안의 가상 환경을 만드세요.

```bash
mkdir payperq-langchain
```

```bash
cd payperq-langchain
```

```bash
python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

이제 프롬프트가 `(.venv)`로 시작합니다.

> **Windows:** PowerShell에서는 `source` 명령 대신 `.venv\Scripts\Activate.ps1`로 가상 환경을 활성화하세요.

### 2. LangChain의 OpenAI 연동 패키지 설치

다음을 실행하세요.

```bash
pip install langchain-openai
```

출력에는 `Successfully installed`로 시작하고 `langchain-openai`를 나열하는 줄이 포함됩니다.

### 3. PayPerQ API 키 저장

[ppq.ai/api-docs](https://ppq.ai/api-docs)에서 API 키를 복사한 뒤, 자리 표시자 대신 해당 키를 넣어 다음 명령을 실행하세요.

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

이 명령은 아무것도 출력하지 않습니다. 이제 이 터미널에서 시작한 프로그램에서 키를 사용할 수 있습니다.

> **Windows:** PowerShell에서 `$env:PPQ_API_KEY = "<your PayPerQ API key>"`는 현재 창에서만 변수를 설정합니다. 새 창에서도 유지하려면 `setx PPQ_API_KEY "<your PayPerQ API key>"`를 실행한 뒤 새 터미널을 여세요.

### 4. 모델 호출하기

프로젝트 폴더에 `hello.py` 파일을 만들고 다음 내용을 넣으세요.

```python
import os
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="claude-sonnet-5.5",
    base_url="https://api.ppq.ai/v1",
    api_key=os.environ["PPQ_API_KEY"],
)

response = llm.invoke("Say hello in one short sentence.")
print(response.content)
```

실행합니다.

```bash
python hello.py
```

프로그램이 모델의 한 문장짜리 인사말을 출력합니다. 예: `Hello, it's nice to meet you!`.

> **참고:** PayPerQ는 Claude와 오픈 모델을 포함한 모든 모델을 OpenAI 채팅 형식으로 제공하므로, `ChatOpenAI`는 PayPerQ의 모든 채팅 모델에 사용할 수 있는 올바른 클래스입니다.

> **팁:** 기본 URL 없이 `ChatOpenAI`를 생성하는 기존 프로그램은 코드를 바꿀 필요가 없습니다. 프로그램을 시작하는 환경에서 `OPENAI_BASE_URL`를 `https://api.ppq.ai/v1`로, `OPENAI_API_KEY`를 PayPerQ 키로 설정하세요.

> **대안:** JavaScript용 LangChain에서는 `@langchain/openai`의 `ChatOpenAI`를 생성할 때 주소를 `configuration: { baseURL: 'https://api.ppq.ai/v1' }`로 전달하세요.

### 5. 스트리밍 체인 만들기

`chain.py` 파일을 만들고 다음 내용을 넣으세요.

```python
import os
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-6-luna",
    base_url="https://api.ppq.ai/v1",
    api_key=os.environ["PPQ_API_KEY"],
)

prompt = ChatPromptTemplate.from_template("Translate to {language}: {text}")
chain = prompt | llm | StrOutputParser()

for chunk in chain.stream({"language": "Spanish", "text": "Good morning, friend."}):
    print(chunk, end="", flush=True)
print()
```

실행합니다.

```bash
python chain.py
```

프로그램이 모델이 작성하는 대로 스페인어 번역 `Buenos días, amigo.`를 출력합니다.

설정이 완료되었습니다. 동일한 `llm` 객체를 LangChain의 도구 및 에이전트와 함께 사용할 수 있으며, [모델 목록](https://ppq.ai/models)에 있는 어떤 채팅 모델 ID든 코드의 모델 ID를 대체할 수 있습니다. 요청 내역과 비용은 [ppq.ai/account-activity](https://ppq.ai/account-activity)에서 확인할 수 있습니다.

### 문제 해결

**`Error code: 401` 인증 오류.** 상황: PayPerQ가 키를 인식하지 못했습니다. 가능한 원인: 키를 붙여넣을 때 문자가 누락되었거나, 이 터미널에 `PPQ_API_KEY`가 설정되어 있지 않습니다. 해결: [ppq.ai/api-docs](https://ppq.ai/api-docs)에서 키를 다시 복사하고 3단계를 반복하세요.

**`Error code: 400`, `is not a valid model ID` 포함.** 상황: PayPerQ에 해당 이름의 모델이 없습니다. 가능한 원인: 오타이거나 다른 제공업체의 모델 ID입니다. 해결: [모델 목록](https://ppq.ai/models)에 표시된 ID를 그대로 사용하세요.

**`KeyError: 'PPQ_API_KEY'`.** 상황: 프로그램이 환경에서 키를 찾지 못했습니다. 가능한 원인: 변수가 없는 새 터미널에서 프로그램을 실행하고 있습니다. 해결: 프로그램을 실행하는 터미널에서 3단계를 반복하세요.

## 문제가 있나요?

PayPerQ 사이트 오른쪽 하단의 고객 문의 챗봇, [Telegram 채널](https://t.me/+ZjJDTazIrV0zNDFh) 또는 [Discord](https://discord.gg/BmMntEShYg)로 문의해 주세요.

이 가이드는 오픈 소스입니다. 더 이상 작동하지 않는 단계가 있다면 [GitHub의 가이드](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-langchain-with-payperq.md)를 열어 연필 아이콘으로 수정을 제안하거나 [이슈를 등록](https://github.com/PayPerQ/ppq-integration-guides/issues)해 주세요. 변경 사항은 PayPerQ 관리자가 검토한 후 반영됩니다.
