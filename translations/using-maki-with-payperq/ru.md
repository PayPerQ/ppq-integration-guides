## Что такое Maki?

Maki — терминальный агент для программирования, написанный на Rust и созданный так, чтобы тратить как можно меньше токенов. Он читает, ищет, редактирует и запускает код в вашем репозитории из терминального интерфейса и поставляется в виде одного бинарного файла. Разработка ведётся открыто на [github.com/tontinton/maki](https://github.com/tontinton/maki), документация доступна на [maki.sh](https://maki.sh).

В README Maki сказано, что любой сервис, поддерживающий API OpenAI или Anthropic, можно добавить как пользовательский провайдер. В этом руководстве PayPerQ добавляется именно так: с вашим API-ключом PayPerQ и базовым URL `https://api.ppq.ai/v1`.

## Пошаговая настройка

### 1. Предварительные требования

- Аккаунт PayPerQ и API-ключ: войдите на [ppq.ai](https://ppq.ai) и скопируйте ключ на странице [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux или Windows: в разделе Quick Start документации Maki есть установщик для каждой из этих систем.

### 2. Установите Maki

Выполните эту команду в терминале (macOS и Linux):

```bash
curl -fsSL https://maki.sh/install.sh | sh
```

Установщик скачает Maki и выведет `maki v<version> installed to`, а следом — папку установки (`~/.local/bin`).

> **Windows:** в документации Maki приведена следующая команда PowerShell, которая устанавливает Maki в `%LOCALAPPDATA%\maki` и добавляет эту папку в PATH пользователя:
>
> `irm https://maki.sh/install.ps1 | iex`

Откройте новый терминал и выполните эту команду, чтобы проверить установку:

```bash
maki --version
```

Ожидаемый результат: строка вида `maki 0.7.4`.

![Терминал с версией maki после установки](/blog-images/using-maki-with-payperq/01-install-check.png)

### 3. Добавьте PayPerQ как пользовательский провайдер

Выполните эту команду в терминале. Она запускает интерактивный вход Maki:

```bash
maki auth login
```

Maki выведет нумерованный список провайдеров. Отвечайте на запросы по порядку:

1. **Select [1-N]:** список заканчивается пунктом `Custom provider...`. Введите его номер (последний в списке) и нажмите Enter.
2. **Provider name:** введите **payperq** и нажмите Enter. Это имя станет префиксом каждого идентификатора модели (`payperq/<model>`).
3. **Protocol:** введите **1** (`openai`, chat completions, совместимые с OpenAI) и нажмите Enter.
   ![Запрос протокола с тремя вариантами](/blog-images/using-maki-with-payperq/05-custom-provider-protocol.png)
4. **Base URL:** введите **https://api.ppq.ai/v1** и нажмите Enter.
5. **API key (or Enter to skip):** вставьте `<your PayPerQ API key>` и нажмите Enter.
   ![Запрос API-ключа](/blog-images/using-maki-with-payperq/06-custom-provider-baseurl.png)

Ожидаемый результат: Maki выведет `✓ Configured: payperq`, адрес эндпоинта `https://api.ppq.ai/v1`, файл с учётными данными `~/.local/state/maki/auth/payperq.json` и `Use with: maki -m payperq/<model>`.

![Maki подтверждает, что провайдер payperq настроен](/blog-images/using-maki-with-payperq/07-custom-provider-configured.png)

> **Примечание:** при вводе ключа он отображается открытым текстом, поэтому вводите его там, где никто не видит ваш экран.

> **Альтернатива:** команда входа записывает провайдера в `providers.toml` в каталоге конфигурации Maki (`~/.config/maki/providers.toml` в Linux и macOS, `%APPDATA%\maki\providers.toml` в Windows — согласно документации). Ту же запись можно создать вручную с помощью `protocol = "openai"` и `base_url = "https://api.ppq.ai/v1"`; все поля перечислены в [справочнике по провайдерам](https://maki.sh/docs/providers/#providerstoml).

### 4. Запустите Maki с моделью PayPerQ

Выполните эту команду в папке, в которой хотите работать. Параметр `-m` принимает `provider/model-id`:

```bash
maki -m payperq/moonshotai/kimi-k3.1-pro
```

Ожидаемый результат: откроется терминальный интерфейс Maki, а строка состояния внизу будет заканчиваться на `payperq/moonshotai/kimi-k3.1-pro`.

> **Примечание:** `moonshotai/kimi-k3.1-pro` приведена в качестве примера. На момент написания она стоит $2.11 за 1 млн входных токенов и $10.55 за 1 млн выходных токенов; актуальные цены и полный каталог моделей смотрите на [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Примечание:** Maki записывает модель как выбранное вами имя провайдера плюс `id` из каталога [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models), поэтому запись каталога `moonshotai/kimi-k3.1-pro` превращается в `payperq/moonshotai/kimi-k3.1-pro`. Команда входа задаёт `discover_models = true`, поэтому Maki показывает модели каталога в `/model` без собственного списка моделей.

### 5. Проверьте провайдера и модель

Введите это в строке ввода Maki и нажмите Enter. Откроется выбор модели:

```text
/model
```

Ожидаемый результат: список, записи которого выглядят как `Custom (payperq)`, с отметкой `●` рядом с `moonshotai/kimi-k3.1-pro`.

![Выбор модели с отмеченной активной моделью PayPerQ](/blog-images/using-maki-with-payperq/22-model-list-with-flag.png)

Нажмите Esc, чтобы закрыть выбор модели.

> **Совет:** чтобы позже сменить модель, откройте `/model`, введите часть идентификатора модели для фильтрации списка и нажмите Enter на нужной.

### 6. Отправьте тестовый запрос

1. В папке, где вы запустили Maki, создайте в любом текстовом редакторе текстовый файл с именем `hello.txt`, содержащий одно слово, например `pineapple`.
2. В Maki введите этот запрос и нажмите Enter:

```text
Read hello.txt and reply with the word it contains
```

Ожидаемый результат: Maki покажет строку `read>` для `hello.txt`, после чего модель ответит словом из файла.

![Maki читает hello.txt и отвечает pineapple](/blog-images/using-maki-with-payperq/23-test-prompt-final.png)

Настройка завершена: теперь Maki отвечает через PayPerQ. Стоимость каждого запроса можно посмотреть на [странице активности аккаунта PayPerQ](https://ppq.ai/account-activity); внутри Maki команда `/usage` показывает расход токенов по моделям за сессию.

### Устранение неполадок

**`maki: command not found` после установки.** Что произошло: папка установки отсутствует в PATH в этом терминале. В таком случае установщик выводит `note: /home/<you>/.local/bin is not in PATH`. Вероятная причина: терминал был открыт до установки. Решение (macOS и Linux): откройте новый терминал; если ошибка сохраняется, добавьте `export PATH="$HOME/.local/bin:$PATH"` в профиль вашей оболочки (строку, которую предлагает установщик) и снова откройте новый терминал.

> **Профиль оболочки:** в macOS по умолчанию используется zsh, и профиль — это `~/.zshrc`; в большинстве дистрибутивов Linux это bash и `~/.bashrc`; в Windows PowerShell загружает файл, указанный в `$PROFILE`. После редактирования откройте новый терминал.

**Строка `Custom (payperq)` в `/model` показывает `no key` или `offline`.** Что произошло: у Maki нет сохранённого ключа для этого провайдера, либо не удался запрос списка моделей. Решение: согласно документации, нажмите Enter на этой строке, чтобы открыть для неё вход; сначала он покажет базовый URL (`https://api.ppq.ai/v1`), а затем запросит ключ.

## Проблемы?

Свяжитесь с нами через чат-бот поддержки клиентов в правом нижнем углу сайта PayPerQ, в нашем [канале Telegram](https://t.me/+ZjJDTazIrV0zNDFh) или в [Discord](https://discord.gg/BmMntEShYg).

Это руководство имеет открытый исходный код. Если какой-то шаг перестал работать, откройте [руководство на GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-maki-with-payperq.md) и нажмите на значок карандаша, чтобы предложить исправление, либо [создайте issue](https://github.com/PayPerQ/ppq-integration-guides/issues); изменения публикуются после проверки сопровождающим PayPerQ.
