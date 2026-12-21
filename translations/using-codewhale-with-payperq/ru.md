## Что такое Codewhale?

[Codewhale](https://codewhale.net) — это кодовый агент с открытым исходным кодом, написанный на Rust, для вашего рабочего стола и терминала. На его сайте сказано, что он работает с любой моделью: можно использовать встроенного провайдера, любую OpenAI-совместимую конечную точку или модель на вашем компьютере, а также менять модели между ходами диалога. Он работает в вашем репозитории и не требует учётной записи Codewhale.

PayPerQ предоставляет OpenAI-совместимый API, поэтому Codewhale может использовать его как поставщика моделей. В этом руководстве используется терминальное приложение и его встроенный провайдер `openai`, направленный на `https://api.ppq.ai/v1`.

## Пошаговая настройка

### 1. Предварительные требования

- Учётная запись PayPerQ и API-ключ. Откройте [ppq.ai/api-docs](https://ppq.ai/api-docs) и скопируйте ключ из блока «Your API Key».
- macOS 13 или новее, Linux x64 или Windows (терминальное приложение) для Codewhale согласно его [странице установки](https://codewhale.net/en/install).

### 2. Установите Codewhale

Выполните эту команду в терминале:

```bash
curl -fsSL https://codewhale.net/install.sh | sh
```

Установщик помещает команду `codewhale` в `~/.local/bin`. Если после этого команда не находится, см. раздел «Устранение неполадок».

> **Профиль оболочки:** в macOS оболочка по умолчанию — zsh, а профиль — `~/.zshrc`; в большинстве дистрибутивов Linux это bash и `~/.bashrc`; в Windows PowerShell загружает файл, указанный в `$PROFILE`. После редактирования откройте новый терминал.

> **Windows:** на странице установки Codewhale для PowerShell приведена такая команда: `winget install --id HunterBown.CodeWhale --exact --source winget`. Закройте окно, снова откройте PowerShell и переходите к следующей команде.

Откройте новый терминал, затем выполните эту команду, чтобы проверить установку:

```bash
codewhale --version
```

Она выводит `codewhale 0.10.5`, а затем короткий идентификатор коммита в скобках (номер версии может быть новее).

### 3. Направьте Codewhale на PayPerQ

Выполняйте эти команды одну за другой. Каждая записывает настройку в конфигурационный файл Codewhale и выводит `set <key>`.

Выполните команду, чтобы использовать встроенного OpenAI-совместимого провайдера:

```bash
codewhale config set provider openai
```

Выполните команду, чтобы задать конечную точку PayPerQ:

```bash
codewhale config set providers.openai.base_url https://api.ppq.ai/v1
```

Выполните команду, чтобы задать модель:

```bash
codewhale config set default_text_model moonshotai/kimi-k3.1-pro
```

> **Примечание:** на момент написания `moonshotai/kimi-k3.1-pro` стоит $2.11 за 1 млн входных токенов и $10.55 за 1 млн выходных токенов. Актуальные цены смотрите на [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Примечание:** это лишь один пример модели. Каталог на [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) перечисляет все идентификаторы моделей, которые можно использовать, в поле `id`; Codewhale принимает этот идентификатор как имя модели. Выбирайте модель, у которой `supported_parameters` включают `tools`, потому что агент Codewhale вызывает инструменты.

Выполните команду, чтобы сохранить ключ в конфигурационном файле Codewhale. Замените заполнитель своим ключом:

```bash
codewhale config set providers.openai.api_key "<your PayPerQ API key>"
```

Она выводит `set providers.openai.api_key`, не показывая ключ.

> **Примечание:** Codewhale ищет ключ в таком порядке, и побеждает первое совпадение: `--api-key` в командной строке, `api_key` в `~/.codewhale/config.toml`, хранилище секретов, записанное командой `codewhale auth set`, затем переменная окружения провайдера (`OPENAI_API_KEY`). Согласно документации, экспорт новой переменной окружения не заменяет ранее сохранённый ключ.

### 4. Проверьте активного провайдера и модель

Выполните команду, чтобы увидеть, какой источник Codewhale использует для ключа:

```bash
codewhale auth status --provider openai
```

Вы должны увидеть `route: https://api.ppq.ai/v1`, `model: moonshotai/kimi-k3.1-pro` и `active source: config`, а затем последние четыре символа вашего ключа.

### 5. Запустите Codewhale и отправьте тестовый запрос

Перейдите в папку проекта (git-репозиторий не обязателен) и выполните команду запуска Codewhale:

```bash
codewhale
```

После запуска Codewhale выполните следующие шаги по порядку:

1. **Trust this workspace?** Если Codewhale спрашивает, следует ли ему работать с инструкциями и файлами в этой папке, нажмите **1** (доверять и продолжить).
   ![Codewhale запрашивает доверие к рабочему пространству](/blog-images/using-codewhale-with-payperq/19-trust-workspace.png)
2. Откроется поле ввода, а нижняя строка под ним показывает `OpenAI-compatible · moonshotai/kimi-k3.1-pro`. Введите в поле ввода эту команду и нажмите Enter:

   ```text
   /status
   ```

   Строка `Route:` должна содержать `openai · moonshotai/kimi-k3.1-pro`.

   ![Команда /status в Codewhale показывает маршрут](/blog-images/using-codewhale-with-payperq/21-status.png)
3. Введите в поле ввода этот запрос и нажмите Enter, заменив `calc.py` небольшим файлом из вашей папки:

   ```text
   Read calc.py and tell me in one sentence what it does. Do not edit anything.
   ```

   Codewhale прочитает файл и ответит в чате одним предложением с его описанием.

   ![Codewhale отвечает через PayPerQ](/blog-images/using-codewhale-with-payperq/22-test-prompt-answer.png)

Настройка завершена. Использование и стоимость каждого запроса можно проверить на странице [ppq.ai/account-activity](https://ppq.ai/account-activity). Чтобы выбрать другую модель, выполните `codewhale config set default_text_model <model ID>` с идентификатором из каталога или введите `/model` внутри Codewhale (в документации Codewhale для выбора модели в сессии указано `/model`).

### Устранение неполадок

**`codewhale: command not found` после установки.** Что произошло: оболочка, из которой вы выполняли установку, не подхватила строку PATH. Вероятная причина: установщик добавил `~/.local/bin` в файл запуска вашей оболочки, который уже открытые оболочки не перечитывают. Решение: откройте новый терминал или выполните `export PATH="$HOME/.local/bin:$PATH"; hash -r` в той же оболочке, как сказано на странице установки.

**В нижней строке отображается `model not connected`, а сообщения стоят в очереди.** Что произошло: у Codewhale нет ключа для активного маршрута. Вероятная причина: ключ был сохранён с помощью `codewhale auth set`, а пользовательская конечная точка у провайдера `openai` его не использует. Решение: сохраните ключ в конфигурационном файле с помощью `codewhale config set providers.openai.api_key "<your PayPerQ API key>"`, затем перезапустите Codewhale.

**`401 Invalid API key` после отправки запроса.** Что произошло: PayPerQ отклонил ключ. Вероятная причина: ключ введён с ошибкой либо другой ключ сохранён в источнике с более высоким приоритетом (см. примечание в шаге 3). Решение: выполните `codewhale auth status --provider openai`, чтобы увидеть, какой источник активен, затем сохраните правильный ключ заново или удалите сохранённый с помощью `codewhale auth clear --provider openai`.

## Возникли проблемы?

Свяжитесь с нами через чат-бот поддержки клиентов в правом нижнем углу сайта PayPerQ, в нашем [канале Telegram](https://t.me/+ZjJDTazIrV0zNDFh) или в [Discord](https://discord.gg/BmMntEShYg).

Это руководство имеет открытый исходный код. Если какой-то шаг перестал работать, откройте [руководство на GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-codewhale-with-payperq.md) и с помощью значка карандаша предложите исправление или [создайте issue](https://github.com/PayPerQ/ppq-integration-guides/issues); изменения вступают в силу после проверки сопровождающим PayPerQ.
