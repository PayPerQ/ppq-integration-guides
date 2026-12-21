## Что такое Anthropic SDK?

Anthropic SDK — это официальная клиентская библиотека от [Anthropic](https://www.anthropic.com) для её Messages API. Она выпускается для Python как `anthropic` и для TypeScript и JavaScript как `@anthropic-ai/sdk` и берёт на себя запросы, потоковую передачу, повторные попытки и типизированные ответы.

PayPerQ предоставляет тот же Messages API по адресу `https://api.ppq.ai`, поэтому код, написанный для SDK, работает с PayPerQ после замены базового URL и API-ключа. В этом руководстве используется Python.

## Пошаговая настройка

Вам понадобятся Python 3 с `pip`, терминал и аккаунт PayPerQ с кредитами.

### 1. Создайте папку проекта

Выполните эти команды, чтобы создать папку и виртуальное окружение в ней:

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

Теперь приглашение командной строки начинается с `(.venv)`.

> **Windows:** в PowerShell активируйте окружение командой `.venv\Scripts\Activate.ps1` вместо команды `source`.

### 2. Установите SDK

Выполните:

```bash
pip install anthropic
```

В выводе будет строка, которая начинается с `Successfully installed` и содержит `anthropic`.

### 3. Сохраните свой API-ключ PayPerQ

Скопируйте свой API-ключ на странице [ppq.ai/api-docs](https://ppq.ai/api-docs), затем выполните эту команду, подставив ключ вместо заполнителя:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Команда ничего не выводит. Теперь ключ доступен программам, запущенным из этого терминала.

> **Windows:** в PowerShell `$env:PPQ_API_KEY = "<your PayPerQ API key>"` задаёт переменную только для текущего окна. Чтобы сохранить её для новых окон, выполните `setx PPQ_API_KEY "<your PayPerQ API key>"` и откройте новый терминал.

### 4. Отправьте сообщение

Создайте в папке проекта файл с именем `hello.py` со следующим содержимым:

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

Запустите его:

```bash
python hello.py
```

Программа выведет приветствие от модели в одно предложение, например `Hello, nice to meet you!`.

> **Примечание:** в конце базового URL нет `/v1`. SDK сам добавляет `/v1/messages`.

> **Альтернатива:** TypeScript SDK принимает те же две настройки: `new Anthropic({ baseURL: 'https://api.ppq.ai', apiKey: process.env.PPQ_API_KEY })`.

> **Совет:** существующей программе, которая создаёт клиент через `Anthropic()`, менять код не нужно. Задайте `ANTHROPIC_BASE_URL` равным `https://api.ppq.ai`, а `ANTHROPIC_API_KEY` — вашему ключу PayPerQ в окружении, из которого она запускается.

### 5. Получите ответ в потоке

Создайте файл с именем `stream.py` со следующим содержимым:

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

Запустите его:

```bash
python stream.py
```

Числа от 1 до 5 появляются по одному на строке по мере того, как модель их пишет.

Настройка завершена. Чтобы использовать другую модель Claude, замените `claude-sonnet-5.5` на идентификатор из [списка моделей](https://ppq.ai/models), например `claude-opus-5.5`. Ваши запросы и их стоимость перечислены на странице [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Устранение неполадок

**`NotFoundError: 404` с `Cannot POST /v1/v1/messages`.** Что произошло: запрос ушёл по несуществующему пути. Вероятная причина: базовый URL заканчивается на `/v1`. Решение: задайте базовый URL `https://api.ppq.ai`, ничего не добавляя после него.

**`AuthenticationError: 401 API key not found or has been revoked`.** Что произошло: PayPerQ не распознал ключ. Вероятная причина: при вставке потерялся символ ключа, либо `PPQ_API_KEY` не задана в этом терминале. Решение: заново скопируйте ключ на странице [ppq.ai/api-docs](https://ppq.ai/api-docs) и повторите шаг 3.

**`BadRequestError: 400` с `is not a valid model ID`.** Что произошло: в PayPerQ нет модели с таким названием. Вероятная причина: опечатка или идентификатор модели другого провайдера. Решение: используйте идентификатор точно так, как он указан в [списке моделей](https://ppq.ai/models).

**`KeyError: 'PPQ_API_KEY'`.** Что произошло: программа не нашла ключ в окружении. Вероятная причина: программа запущена в новом терминале, где этой переменной нет. Решение: повторите шаг 3 в том терминале, из которого запускаете программу.

## Проблемы?

Свяжитесь с нами через чат-бот поддержки клиентов в правом нижнем углу сайта PayPerQ, в нашем [канале Telegram](https://t.me/+ZjJDTazIrV0zNDFh) или на [Discord](https://discord.gg/BmMntEShYg).

Это руководство имеет открытый исходный код. Если какой-либо шаг перестал работать, откройте [руководство на GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-anthropic-sdk-with-payperq.md) и с помощью значка карандаша предложите исправление или [создайте issue](https://github.com/PayPerQ/ppq-integration-guides/issues); изменения вступают в силу после проверки сопровождающим PayPerQ.
