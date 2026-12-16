## Что такое Vercel AI SDK?

AI SDK — это набор инструментов с открытым исходным кодом на TypeScript от [Vercel](https://vercel.com) для создания приложений на основе языковых моделей. Его пакет `ai` предоставляет единый набор функций, таких как `generateText` и `streamText`, которые одинаково работают с разными провайдерами моделей.

Провайдеры поставляются отдельными пакетами. Пакет `@ai-sdk/openai-compatible` подключает SDK к любому сервису, поддерживающему формат чата OpenAI, и именно так SDK подключается к PayPerQ.

## Пошаговая настройка

Вам понадобятся актуальная версия Node.js с `npm`, терминал и аккаунт PayPerQ с кредитами.

### 1. Создайте папку проекта

Выполните следующие команды:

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

Теперь в папке есть файл `package.json`.

### 2. Установите пакеты

Выполните:

```bash
npm install ai @ai-sdk/openai-compatible
```

В выводе будет строка, которая начинается с `added` и содержит количество пакетов.

### 3. Сохраните свой API-ключ PayPerQ

Скопируйте свой API-ключ на странице [ppq.ai/api-docs](https://ppq.ai/api-docs), затем выполните эту команду, подставив ключ вместо заполнителя:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Команда ничего не выводит. Теперь ключ доступен программам, запущенным из этого терминала.

> **Windows:** в PowerShell команда `$env:PPQ_API_KEY = "<your PayPerQ API key>"` задаёт переменную только для текущего окна. Чтобы сохранить её для новых окон, выполните `setx PPQ_API_KEY "<your PayPerQ API key>"` и откройте новый терминал.

### 4. Сгенерируйте текст

Создайте в папке проекта файл с именем `hello.mjs` со следующим содержимым:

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

Запустите его:

```bash
node hello.mjs
```

Программа выведет приветствие из одного предложения от модели, например `Hello, it's nice to meet you!`.

### 5. Выведите ответ потоком

Создайте файл с именем `stream.mjs` со следующим содержимым:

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

Запустите его:

```bash
node stream.mjs
```

Числа от 1 до 5 появляются по одному на строке по мере того, как модель их пишет.

Настройка завершена. Провайдер `payperq` принимает любой идентификатор чат-модели из [списка моделей](https://ppq.ai/models), поэтому смена модели сводится к замене одного слова, а вызов инструментов через параметр SDK `tools` работает так же, как и с другими провайдерами. Ваши запросы и их стоимость отображаются на странице [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Устранение неполадок

**`AI_APICallError: Unauthorized` со статусом 401.** Что произошло: PayPerQ не распознал ключ. Вероятная причина: при вставке ключа потерян символ, либо `PPQ_API_KEY` не задана в этом терминале. Решение: снова скопируйте ключ на [ppq.ai/api-docs](https://ppq.ai/api-docs) и повторите шаг 3.

**`AI_APICallError` с `is not a valid model ID` и статусом 400.** Что произошло: в PayPerQ нет модели с таким названием. Вероятная причина: опечатка или идентификатор модели другого провайдера. Решение: используйте идентификатор в точности так, как он указан в [списке моделей](https://ppq.ai/models).

**`SyntaxError: Cannot use import statement outside a module`.** Что произошло: Node.js воспринял файл как скрипт в старом формате. Вероятная причина: имя файла не заканчивается на `.mjs`, а команда `npm pkg set type=module` из шага 1 была пропущена. Решение: выполните эту команду в папке проекта или переименуйте файл так, чтобы его имя заканчивалось на `.mjs`.

## Есть проблемы?

Свяжитесь с нами через чат-бот службы поддержки в правом нижнем углу сайта PayPerQ, в нашем [канале Telegram](https://t.me/+ZjJDTazIrV0zNDFh) или на [Discord](https://discord.gg/BmMntEShYg).

Это руководство имеет открытый исходный код. Если какой-то шаг перестал работать, откройте [руководство на GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vercel-ai-sdk-with-payperq.md) и с помощью значка карандаша предложите исправление или [создайте issue](https://github.com/PayPerQ/ppq-integration-guides/issues); изменения публикуются после проверки сопровождающим PayPerQ.
