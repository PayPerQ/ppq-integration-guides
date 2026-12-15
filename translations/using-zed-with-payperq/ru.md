## Что такое Zed?

[Zed](https://zed.dev) — редактор кода от Zed Industries, созданный для скорости и совместной работы в реальном времени. В нём есть встроенная Agent Panel, где ИИ-агент может читать и редактировать файлы открытого проекта.

Zed позволяет добавить собственного провайдера моделей: любой OpenAI-совместимый эндпоинт с базовым URL, идентификатором модели и API-ключом. В этом руководстве PayPerQ добавляется именно так, чтобы Agent Panel работала на моделях PayPerQ.

## Пошаговая настройка

### Предварительные требования

- Аккаунт PayPerQ и API-ключ, который можно получить на [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Согласно официальной документации Zed, поддерживаются macOS 12.0 и новее, Windows 10 (1903+) или 11 и Linux. В Linux документация требует GPU с поддержкой Vulkan и Secret desktop portal (системную связку ключей, в которой Zed хранит ключ).

### 1. Установите Zed

Выполните команду в терминале:

```
curl -f https://zed.dev/install.sh | sh
```

Установщик скачивает Zed и выводит `To run Zed from your terminal, you must add ~/.local/bin to your PATH`. Следующие шаги запускают Zed по полному пути, поэтому эту строку можно игнорировать.

> **macOS:** в документации Zed предлагается скачать приложение с [zed.dev/download](https://zed.dev/download) или через `brew install --cask zed`.

> **Windows:** в документации Zed предлагается скачать приложение с [zed.dev/download](https://zed.dev/download) или через `winget install -e --id ZedIndustries.Zed`.

Проверьте установку, выполнив команду:

```
~/.local/bin/zed --version
```

Она выведет строку, начинающуюся с `Zed`, и номер версии.

### 2. Откройте проект в Zed

Создайте в домашней папке папку с именем `demo`, а в ней текстовый файл `notes.txt` со строкой `The secret word is pineapple.` Он понадобится для тестового запроса на шаге 6.

> **Windows:** `~` — это папка вашего пользователя, поэтому путь к файлу будет `%USERPROFILE%\demo\notes.txt`.

Выполните команду, чтобы открыть папку в Zed:

```
~/.local/bin/zed ~/demo
```

> **macOS / Windows:** запустите Zed из установленного приложения и выберите **Open Project** на экране приветствия, затем укажите папку `demo`.

Ответьте на появляющиеся запросы:

1. **Welcome to Zed (только при первом запуске).** Выберите тему и раскладку клавиш или оставьте значения по умолчанию, затем нажмите **Finish Setup**.
2. **Unrecognized Project / Restricted Mode.** Нажмите **Trust and Continue**.
   ![Запрос Restricted Mode для демонстрационной папки](/blog-images/using-zed-with-payperq/evidence-10-restricted-mode-prompt.png)

Zed откроет проект `demo`, и в списке файлов появится `notes.txt`.

### 3. Добавьте PayPerQ как провайдера

Откройте палитру команд, выполните **`agent: open settings`** и по порядку заполните экраны:

1. **Settings → AI.** Рядом с **LLM Providers** нажмите **Configure**.
   ![Страница Settings AI со строкой LLM Providers](/blog-images/using-zed-with-payperq/01-settings-ai-page.png)
2. **LLM Providers.** Нажмите **Add Provider** в правом верхнем углу и выберите **OpenAI** в разделе *Compatible APIs*.
   ![Меню Add Provider со списком OpenAI и Anthropic](/blog-images/using-zed-with-payperq/03-add-provider-menu.png)
3. **Add OpenAI-Compatible Provider.** Заполните поля:
   - **Provider Name:** `PayPerQ`
   - **API URL:** `https://api.ppq.ai/v1`
   - **API Key:** `<your PayPerQ API key>`. Поле скрыто маской, а форма сообщает, что ключ хранится в системной связке ключей, а не в `settings.json`.
   - **Model Name:** `deepseek/deepseek-v4-flash`
   ![Заполненная форма добавления провайдера, ключ скрыт](/blog-images/using-zed-with-payperq/05-add-provider-form-filled.png)
4. **Остальные поля оставьте как есть.** Прокрутите вниз: по умолчанию в форме отмечены **Supports tools** и **Supports /chat/completions**.
5. **Нажмите Save Provider.** PayPerQ появится в списке LLM Providers.
   ![Список LLM Providers с PayPerQ](/blog-images/using-zed-with-payperq/07-provider-saved.png)

> **Примечание:** `deepseek/deepseek-v4-flash` — это пример. В каталоге PayPerQ на [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) перечислены все модели, причём в формате, отличающемся от формата Zed: значение `id` из каталога — это **Model Name** в Zed. На момент написания цена составляет $0.09495 за 1 млн входных токенов и $0.1899 за 1 млн выходных токенов; актуальные цены смотрите в каталоге.

> **Примечание:** в документации Zed сказано: «Non-empty environment variables take precedence over keychain values» (непустые переменные окружения имеют приоритет над значениями из связки ключей), а для OpenAI-совместимых провайдеров такая переменная называется как идентификатор провайдера в верхнем регистре плюс `_API_KEY`. Если задана переменная `PAYPERQ_API_KEY`, Zed будет использовать её вместо введённого вами ключа.

### 4. Откройте Agent Panel и проверьте модель

Откройте Agent Panel: нажмите **Open Agent Panel** на экране приветствия. Нажмите на название модели в правом нижнем углу панели.

В списке будет **PayPerQ** с `deepseek/deepseek-v4-flash` и галочкой рядом. Если выбрана другая модель, нажмите `deepseek/deepseek-v4-flash`.

![Выбор модели: выбраны PayPerQ и deepseek/deepseek-v4-flash](/blog-images/using-zed-with-payperq/08-model-picker.png)

### 5. Отправьте тестовый запрос

Нажмите на поле сообщения в Agent Panel, введите этот запрос и нажмите Enter:

```
Read notes.txt and tell me the secret word.
```

В диалоге появятся строки с инструментами (поиск `notes.txt`, затем **Read file** `notes.txt`), а завершится он ответом **The secret word is pineapple.**

![Agent Panel отвечает: «The secret word is pineapple.»](/blog-images/using-zed-with-payperq/09-test-answer.png)

Настройка завершена: Agent Panel в Zed теперь работает на PayPerQ. Стоимость каждого запроса можно посмотреть на [ppq.ai/account-activity](https://ppq.ai/account-activity). Модели и их цены указаны в каталоге на [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

### Устранение неполадок

**При запуске Zed появляется диалог «Unsupported GPU».** Что произошло: Zed сообщает «Zed uses Vulkan for rendering and requires a compatible GPU» и что вы используете программно эмулируемый GPU. Вероятная причина: на компьютере нет GPU или драйвера с поддержкой Vulkan (в документации Zed для Linux GPU с поддержкой Vulkan указан как требование). Решение: установите Vulkan-драйвер для вашего GPU; кнопка **Skip** в диалоге продолжает работу с программным рендерингом, который, как предупреждает диалог, будет медленным.

**Agent Panel показывает «Thinking» и строку инструмента и останавливается после неё.** Что произошло: модель начала ход, вызвала инструмент, и диалог завершился без ответа. Вероятная причина: выбранная модель не завершает ход с вызовом инструментов в Zed (замечено с `qwen/qwen3.7-flash`). Решение: нажмите кнопку остановки, затем выберите другую модель, у которой в каталоге в поле `supported_parameters` указано `tools`, например `deepseek/deepseek-v4-flash`.

**Ошибка 401 «Invalid API key» после отправки запроса.** Что произошло: PayPerQ отклонил ключ. Вероятная причина: ключ был неправильно введён в форме или сохранённый ключ переопределяется переменной окружения `PAYPERQ_API_KEY`. Решение: заново скопируйте ключ на [ppq.ai/api-docs](https://ppq.ai/api-docs), введите его снова в **Settings → AI → LLM Providers → PayPerQ** и удалите переменную, если вы её задавали.

## Возникли проблемы?

Свяжитесь с нами через чат-бот поддержки клиентов в правом нижнем углу сайта PayPerQ, в нашем [канале Telegram](https://t.me/+ZjJDTazIrV0zNDFh) или на [Discord](https://discord.gg/BmMntEShYg).

Это руководство имеет открытый исходный код. Если какой-то шаг перестал работать, откройте [руководство на GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-zed-with-payperq.md) и предложите исправление с помощью значка карандаша или [создайте issue](https://github.com/PayPerQ/ppq-integration-guides/issues); изменения вступают в силу после проверки сопровождающим PayPerQ.
