## Что такое LangChain?

[LangChain](https://www.langchain.com) — это фреймворк с открытым исходным кодом для создания приложений на основе языковых моделей. Он предоставляет типовые строительные блоки, такие как промпты, чат-модели, инструменты и парсеры вывода, которые вы соединяете в цепочки и агенты. Фреймворк доступен для Python и JavaScript.

LangChain взаимодействует с поставщиками моделей через интеграционные пакеты. Его интеграция с OpenAI, `langchain-openai`, принимает произвольный базовый URL, и именно так он подключается к PayPerQ. В этом руководстве используется Python.

## Пошаговая настройка

Вам понадобятся Python 3 с `pip`, терминал и аккаунт PayPerQ с кредитами.

### 1. Создайте папку проекта

Выполните эти команды, чтобы создать папку и виртуальное окружение в ней:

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

Теперь строка приглашения в вашем терминале начинается с `(.venv)`.

> **Windows:** в PowerShell активируйте окружение командой `.venv\Scripts\Activate.ps1` вместо команды `source`.

### 2. Установите интеграцию LangChain с OpenAI

Выполните:

```bash
pip install langchain-openai
```

В выводе будет строка, которая начинается с `Successfully installed` и содержит список `langchain-openai`.

### 3. Сохраните свой API-ключ PayPerQ

Скопируйте свой API-ключ на странице [ppq.ai/api-docs](https://ppq.ai/api-docs), затем выполните эту команду, подставив ключ вместо заполнителя:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Команда ничего не выводит. Теперь ключ доступен программам, запущенным из этого терминала.

> **Windows:** в PowerShell `$env:PPQ_API_KEY = "<your PayPerQ API key>"` задаёт переменную только для текущего окна. Чтобы сохранить её для новых окон, выполните `setx PPQ_API_KEY "<your PayPerQ API key>"` и откройте новый терминал.

### 4. Вызовите модель

Создайте в папке проекта файл с именем `hello.py` со следующим содержимым:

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

Запустите его:

```bash
python hello.py
```

Программа выведет приветствие от модели в одно предложение, например `Hello, it's nice to meet you!`.

> **Примечание:** `ChatOpenAI` — подходящий класс для любой чат-модели на PayPerQ, включая Claude и открытые модели, поскольку PayPerQ предоставляет их все в формате чата OpenAI.

> **Совет:** существующей программе, которая создаёт `ChatOpenAI` без базового URL, менять код не нужно. Задайте для `OPENAI_BASE_URL` значение `https://api.ppq.ai/v1`, а для `OPENAI_API_KEY` — ваш ключ PayPerQ в окружении, из которого она запускается.

> **Альтернатива:** в LangChain для JavaScript передайте адрес как `configuration: { baseURL: 'https://api.ppq.ai/v1' }` при создании `ChatOpenAI` из `@langchain/openai`.

### 5. Создайте потоковую цепочку

Создайте файл с именем `chain.py` со следующим содержимым:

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

Запустите его:

```bash
python chain.py
```

Программа выводит испанский перевод, `Buenos días, amigo.`, по мере того как модель его пишет.

Настройка завершена. Тот же объект `llm` работает с инструментами и агентами LangChain, а идентификатор любой чат-модели из [списка моделей](https://ppq.ai/models) можно подставить вместо указанного в коде. Ваши запросы и их стоимость отображаются на странице [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Устранение неполадок

**Ошибка аутентификации с `Error code: 401`.** Что произошло: PayPerQ не распознал ключ. Вероятная причина: при вставке ключа потерялся символ либо `PPQ_API_KEY` не задана в этом терминале. Решение: снова скопируйте ключ на странице [ppq.ai/api-docs](https://ppq.ai/api-docs) и повторите шаг 3.

**`Error code: 400` с `is not a valid model ID`.** Что произошло: в PayPerQ нет модели с таким названием. Вероятная причина: опечатка или идентификатор модели другого провайдера. Решение: используйте идентификатор в точности так, как он указан в [списке моделей](https://ppq.ai/models).

**`KeyError: 'PPQ_API_KEY'`.** Что произошло: программа не нашла ключ в окружении. Вероятная причина: программа запущена в новом терминале, где эта переменная не задана. Решение: повторите шаг 3 в том терминале, где вы запускаете программу.

## Возникли проблемы?

Пожалуйста, свяжитесь с нами через чат-бот поддержки клиентов в правом нижнем углу сайта PayPerQ, в нашем [канале в Telegram](https://t.me/+ZjJDTazIrV0zNDFh) или на [Discord](https://discord.gg/BmMntEShYg).

Это руководство имеет открытый исходный код. Если какой-то шаг перестал работать, откройте [руководство на GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-langchain-with-payperq.md) и с помощью значка карандаша предложите исправление или [создайте issue](https://github.com/PayPerQ/ppq-integration-guides/issues); изменения публикуются после проверки сопровождающим PayPerQ.
