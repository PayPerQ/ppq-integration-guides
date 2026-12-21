## Что такое Continue?

Continue — это агент для программирования с открытым исходным кодом от Continue Dev, Inc. Он доступен как CLI (`cn`), расширение для VS Code и плагин для JetBrains. CLI — это тот же агент, который лежит в основе расширений для IDE, только он работает в вашем терминале. Он умеет редактировать файлы, выполнять команды и решать многошаговые задачи.

В этом руководстве используется Continue CLI. Вы добавляете PayPerQ как OpenAI-совместимого провайдера моделей в `~/.continue/config.yaml`, поэтому каждый запрос оплачивается с вашего баланса PayPerQ.

## Пошаговая настройка

### 1. Предварительные требования

- Аккаунт PayPerQ и API-ключ. Скопируйте ключ на [ppq.ai/api-docs](https://ppq.ai/api-docs) (дополнительные ключи можно создать на [ppq.ai/api-keys](https://ppq.ai/api-keys)).
- macOS, Linux или Windows. В документации Continue для каждой системы приведена своя команда установки.
- Для установки через npm нужен Node.js версии 20 или новее. Установочный скрипт для оболочки на следующем шаге сам устанавливает Node.js, если его нет.

### 2. Установите Continue CLI

Выполните эту команду в терминале:

```bash
curl -fsSL https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.sh | bash
```

После завершения вы увидите `==> Continue CLI installation complete!` и `==> Ready! Run: cn --help`.

![Установщик Continue CLI завершил работу](/blog-images/using-continue-with-payperq/01-install-script.png)

> **Профиль оболочки:** в macOS по умолчанию используется zsh, а профиль — `~/.zshrc`; в большинстве дистрибутивов Linux — bash и `~/.bashrc`; в Windows PowerShell загружает файл, указанный в `$PROFILE`. После редактирования откройте новый терминал.

> **Windows:** в документации Continue вместо этого приведена такая команда PowerShell: `irm https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.ps1 | iex`

> **Альтернатива:** если у вас уже установлен Node.js 20 или новее, `npm i -g @continuedev/cli` устанавливает тот же CLI на любой платформе.

Откройте новый терминал и проверьте установку командой:

```bash
cn --version
```

Она выведет номер версии, например `1.5.47`.

![Вывод cn --version](/blog-images/using-continue-with-payperq/02-cn-version.png)

### 3. Сохраните API-ключ PayPerQ

Continue читает ссылки `${{ secrets.NAME }}` из файла `.env`, поэтому ключ не попадает в конфигурационный файл. Сначала создайте папку командой:

```bash
mkdir -p ~/.continue
```

Затем создайте файл `~/.continue/.env` со следующим содержимым:

```
PPQ_API_KEY=<your PayPerQ API key>
```

> **Windows:** `~` — это ваша пользовательская папка, поэтому файл находится по пути `%USERPROFILE%\.continue\.env`.

> **Примечание:** в документации Continue сказано, что он определяет значение `${{ secrets.X }}` из следующих источников по порядку: `.env` рабочей области, `.continue/.env` рабочей области, глобальный `~/.continue/.env`, затем переменные окружения процесса. Значение `PPQ_API_KEY`, заданное в более раннем источнике, имеет приоритет над этим файлом.

### 4. Добавьте PayPerQ как провайдера моделей

Создайте файл `~/.continue/config.yaml` со следующим содержимым:

```yaml
name: PayPerQ
version: 0.0.1
schema: v1

models:
  - name: Kimi K3.1 Pro
    provider: openai
    model: moonshotai/kimi-k3.1-pro
    apiBase: https://api.ppq.ai/v1
    apiKey: ${{ secrets.PPQ_API_KEY }}
```

> **Windows:** в документации Continue расположение для Windows указано как `%USERPROFILE%\.continue\config.yaml`.

`provider: openai` с `apiBase` — это описанный в документации Continue способ подключить провайдера, совместимого с OpenAI API. `model` — это идентификатор модели из каталога PayPerQ, а `name` — название, которое показывает Continue.

> **Примечание:** на момент написания `moonshotai/kimi-k3.1-pro` стоит $2.11 за 1 млн входных токенов и $10.55 за 1 млн выходных токенов. Актуальные цены см. на [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

### 5. Выберите модель

Строка `model` на шаге 4 — это модель, которую использует Continue. Это пример записи; полный список моделей находится в каталоге [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). Формат каталога отличается от формата Continue: скопируйте `id` записи каталога в `model`, а её `name` (или любое удобное название) — в `name`. Для каждой дополнительной модели добавьте ещё один блок `- name:` в `models:`.

### 6. Запустите Continue с вашей конфигурацией

Перейдите в папку проекта и выполните:

```bash
cd /path/to/your/project
```

Затем запустите Continue с вашим конфигурационным файлом:

```bash
cn --config ~/.continue/config.yaml
```

Откроется баннер Continue, в котором отображаются `Config: PayPerQ` и `Model: Kimi K3.1 Pro`.

![Continue CLI запущен с конфигурацией PayPerQ](/blog-images/using-continue-with-payperq/06-cn-mistral-nemo.png)

> **Примечание:** запускайте `cn` с `--config ~/.continue/config.yaml`, чтобы загрузить эту настройку PayPerQ. Если запустить `cn` без параметров, он вместо этого запросит API-ключ Anthropic (см. раздел «Устранение неполадок»).

### 7. Проверьте активную модель

В строке ввода Continue введите **/model** и нажмите Enter. В списке отображается `Kimi K3.1 Pro ✔`. Нажмите Esc, чтобы закрыть список.

![Список /model с Mistral Nemo](/blog-images/using-continue-with-payperq/08-slash-model.png)

### 8. Отправьте тестовый запрос

Введите этот запрос и нажмите Enter:

```
Reply with the word OK
```

Модель ответит в чате: `OK`.

![Mistral Nemo отвечает на тестовый запрос](/blog-images/using-continue-with-payperq/10-test-answer.png)

Настройка завершена: теперь Continue отправляет ваши запросы в PayPerQ. Стоимость каждого запроса можно посмотреть на [ppq.ai/account-activity](https://ppq.ai/account-activity). Чтобы использовать другую модель, измените `model` в `~/.continue/config.yaml` и снова запустите `cn`. Введите `/exit`, чтобы выйти из Continue.

### Устранение неполадок

**`Missing required dependencies: unzip. Please install them first.` при установке.** Что произошло: скрипту установки нужен `unzip`, и он остановился. Вероятная причина: `unzip` не установлен на этом компьютере с Linux. Решение: установите `unzip` через менеджер пакетов и снова выполните команду установки.

**`To get started, enter your Anthropic API key.` при запуске `cn`.** Что произошло: `cn` показал приглашение первого запуска вместо загрузки вашей конфигурации PayPerQ. Вероятная причина: вы запустили `cn` без параметров. Решение: нажмите Ctrl+C, затем запустите с `cn --config ~/.continue/config.yaml`.

**`Model Capability Warning` («not recommended for use with cn») под баннером.** Что произошло: `cn` помечает модель из `config.yaml` как не рекомендуемую из-за ограниченных возможностей рассуждения и вызова инструментов. Вероятная причина: выбрана небольшая модель (это сообщение появилось для `upstage/solar-mini-4-5`). Решение: выберите другую модель в `config.yaml`, например `moonshotai/kimi-k3.1-pro`.

**Запрос завершается ошибкой 401 или «Invalid API key».** Что произошло: PayPerQ отклонил ключ. Вероятная причина: в ключе в `~/.continue/.env` опечатка или лишние символы, либо его переопределяет `PPQ_API_KEY`, заданный в источнике, который Continue читает раньше (`.env` рабочей области, `.continue/.env` рабочей области или окружение процесса). Решение: заново скопируйте ключ на [ppq.ai/api-docs](https://ppq.ai/api-docs) и удалите или исправьте любой другой `PPQ_API_KEY`.

## Проблемы?

Свяжитесь с нами через чат-бота службы поддержки в правом нижнем углу сайта PayPerQ, в нашем [канале Telegram](https://t.me/+ZjJDTazIrV0zNDFh) или в [Discord](https://discord.gg/BmMntEShYg).

Это руководство имеет открытый исходный код. Если какой-то шаг перестал работать, откройте [руководство на GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-continue-with-payperq.md) и с помощью значка карандаша предложите исправление или [создайте issue](https://github.com/PayPerQ/ppq-integration-guides/issues); изменения публикуются после проверки сопровождающим PayPerQ.
