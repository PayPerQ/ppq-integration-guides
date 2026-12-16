## Vercel AI SDK란?

AI SDK는 [Vercel](https://vercel.com)에서 만든 오픈 소스 TypeScript 툴킷으로, 언어 모델 기반 애플리케이션을 만들 때 사용합니다. `ai` 패키지는 `generateText`, `streamText` 같은 하나의 함수 세트를 제공하며, 이 함수들은 모델 공급자에 관계없이 동일하게 동작합니다.

공급자는 별도의 패키지로 제공됩니다. `@ai-sdk/openai-compatible` 패키지는 SDK를 OpenAI 채팅 형식을 사용하는 모든 서비스에 연결해 주며, PayPerQ에도 이 방식으로 연결됩니다.

## 단계별 설정

최신 Node.js 릴리스(`npm` 포함), 터미널, 그리고 크레딧이 충전된 PayPerQ 계정이 필요합니다.

### 1. 프로젝트 폴더 만들기

다음 명령을 실행하세요.

```bash
mkdir payperq-ai-sdk
```

```bash
cd payperq-ai-sdk
```

```bash
npm init -y
```

```bash
npm pkg set type=module
```

이제 폴더에 `package.json` 파일이 들어 있습니다.

### 2. 패키지 설치하기

다음을 실행하세요.

```bash
npm install ai @ai-sdk/openai-compatible
```

출력에는 `added`로 시작하고 그 뒤에 패키지 수가 이어지는 줄이 포함됩니다.

### 3. PayPerQ API 키 저장하기

[ppq.ai/api-docs](https://ppq.ai/api-docs)에서 API 키를 복사한 다음, 자리 표시자 대신 해당 키를 넣어 이 명령을 실행하세요.

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

이 명령은 아무것도 출력하지 않습니다. 이제 이 터미널에서 시작한 프로그램에서 키를 사용할 수 있습니다.

> **Windows:** PowerShell에서 `$env:PPQ_API_KEY = "<your PayPerQ API key>"` 명령은 현재 창에서만 변수를 설정합니다. 새 창에서도 유지하려면 `setx PPQ_API_KEY "<your PayPerQ API key>"` 명령을 실행한 뒤 새 터미널을 여세요.

### 4. 텍스트 생성하기

프로젝트 폴더에 `hello.mjs` 파일을 만들고 다음 내용을 넣으세요.

```javascript
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { generateText } from 'ai';

const payperq = createOpenAICompatible({
  name: 'payperq',
  baseURL: 'https://api.ppq.ai/v1',
  apiKey: process.env.PPQ_API_KEY,
});

const { text } = await generateText({
  model: payperq('claude-sonnet-5.5'),
  prompt: 'Say hello in one short sentence.',
});
console.log(text);
```

다음 명령으로 실행하세요.

```bash
node hello.mjs
```

프로그램이 모델이 보내는 한 문장짜리 인사말을 출력합니다. 예: `Hello, it's nice to meet you!`.

### 5. 답변 스트리밍하기

다음 내용으로 `stream.mjs` 파일을 만드세요.

```javascript
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { streamText } from 'ai';

const payperq = createOpenAICompatible({
  name: 'payperq',
  baseURL: 'https://api.ppq.ai/v1',
  apiKey: process.env.PPQ_API_KEY,
});

const result = streamText({
  model: payperq('gpt-6-luna'),
  prompt: 'Count from 1 to 5, one number per line.',
});
for await (const chunk of result.textStream) {
  process.stdout.write(chunk);
}
console.log();
```

다음 명령으로 실행하세요.

```bash
node stream.mjs
```

모델이 작성하는 대로 1부터 5까지의 숫자가 한 줄씩 나타납니다.

설정이 완료되었습니다. `payperq` 공급자는 [모델 목록](https://ppq.ai/models)에 있는 모든 채팅 모델 ID를 받으므로 단어 하나만 바꾸면 모델을 전환할 수 있으며, SDK의 `tools` 옵션을 통한 도구 호출도 다른 공급자와 같은 방식으로 동작합니다. 요청 내역과 비용은 [ppq.ai/account-activity](https://ppq.ai/account-activity)에서 확인할 수 있습니다.

### 문제 해결

**상태 코드 401과 함께 나타나는 `AI_APICallError: Unauthorized`.** 발생한 일: PayPerQ가 키를 인식하지 못했습니다. 가능성이 높은 원인: 키를 붙여넣을 때 문자가 빠졌거나, 이 터미널에 `PPQ_API_KEY` 변수가 설정되어 있지 않습니다. 해결 방법: [ppq.ai/api-docs](https://ppq.ai/api-docs)에서 키를 다시 복사하고 3단계를 반복하세요.

**상태 코드 400과 함께 나타나는 `AI_APICallError` 및 `is not a valid model ID`.** 발생한 일: PayPerQ에 해당 이름의 모델이 없습니다. 가능성이 높은 원인: 오타이거나 다른 공급자의 모델 ID를 사용했습니다. 해결 방법: [모델 목록](https://ppq.ai/models)에 표시된 ID를 정확히 그대로 사용하세요.

**`SyntaxError: Cannot use import statement outside a module`.** 발생한 일: Node.js가 파일을 이전 스크립트 형식으로 처리했습니다. 가능성이 높은 원인: 파일 이름이 `.mjs`로 끝나지 않는데 1단계의 `npm pkg set type=module` 명령도 건너뛰었습니다. 해결 방법: 프로젝트 폴더에서 해당 명령을 실행하거나, 파일 이름이 `.mjs`로 끝나도록 변경하세요.

## 문제가 있나요?

PayPerQ 사이트 오른쪽 하단의 고객 소통 챗봇, [Telegram 채널](https://t.me/+ZjJDTazIrV0zNDFh) 또는 [Discord](https://discord.gg/BmMntEShYg)로 문의해 주세요.

이 가이드는 오픈 소스입니다. 어떤 단계가 더 이상 작동하지 않으면 [GitHub의 가이드](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vercel-ai-sdk-with-payperq.md)를 열고 연필 아이콘을 눌러 수정을 제안하거나 [이슈를 등록](https://github.com/PayPerQ/ppq-integration-guides/issues)해 주세요. 변경 사항은 PayPerQ 관리자의 검토를 거쳐 반영됩니다.
