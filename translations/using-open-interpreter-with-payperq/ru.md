## Что такое Open Interpreter?

Open Interpreter — это терминальный кодинговый агент с открытым исходным кодом. Он умеет изучать ваш репозиторий, редактировать файлы, выполнять команды, просматривать диффы и возобновлять работу позже.

Он работает со многими провайдерами моделей. Провайдера и модель вы выбираете в его конфигурационном файле или с помощью команды `/model`, а перед действиями, которым нужен более широкий доступ, чем к рабочей папке, он запрашивает разрешение. В этом руководстве PayPerQ добавляется как пользовательский провайдер, совместимый с OpenAI, так что вы платите за каждый запрос, а не по тарифному плану.

## Пошаговая настройка

### 1. Предварительные требования

- Аккаунт PayPerQ и API-ключ. Скопируйте ключ на странице [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux или Windows. В документации указаны macOS, современный 64-разрядный дистрибутив Linux и Windows с PowerShell (WSL также поддерживается).

### 2. Установите Open Interpreter

Запустите установщик в терминале:

```bash
curl -fsSL https://www.openinterpreter.com/install | sh
```

Установщик загружает релиз для вашей платформы и добавляет `~/.local/bin` в PATH через профиль вашей оболочки.

> **Профиль оболочки:** в macOS оболочка по умолчанию — zsh, а профиль — `~/.zshrc`; в большинстве дистрибутивов Linux это bash и `~/.bashrc`; в Windows PowerShell загружает файл, указанный в `$PROFILE`. После редактирования откройте новый терминал.

> **Windows:** согласно официальной документации, установка выполняется из PowerShell командой `irm https://www.openinterpreter.com/install.ps1 | iex`.

Откройте новый терминал и выполните команду, чтобы проверить установку:

```bash
interpreter --version
```

Вы должны увидеть `interpreter 0.0.71` (или более новую версию).

![Версия, выведенная командой interpreter --version](/blog-images/using-open-interpreter-with-payperq/01-install-version.png)

### 3. Добавьте PayPerQ как провайдера

Open Interpreter читает настройки из `~/.openinterpreter/config.toml`. Отредактируйте этот файл (создайте его, если он не существует) и добавьте приведённые ниже строки в самое начало, выше любого заголовка `[section]`, который уже есть в файле:

```toml
model_provider = "ppq"
model = "moonshotai/kimi-k3.1-pro"

[model_providers.ppq]
name = "PayPerQ"
base_url = "https://api.ppq.ai"
env_key = "PPQ_API_KEY"
wire_api = "chat"
```

> **Windows:** `~` — это ваша пользовательская папка, поэтому файл находится по пути `%USERPROFILE%\.openinterpreter\config.toml`.

> **Примечание:** `moonshotai/kimi-k3.1-pro` — это пример. Значение `model` — это поле `id` одной из записей в полном каталоге на [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). Формат каталога отличается от формата Open Interpreter: в `model` нужно скопировать только его `id`. На момент написания эта модель стоит $0.03165 за 1 млн входных токенов и $0.13715 за 1 млн выходных токенов; актуальные цены смотрите в каталоге.

`env_key` задаёт имя переменной окружения, из которой Open Interpreter читает ключ, а `wire_api = "chat"` — это параметр, который в документации указан для провайдеров, совместимых с OpenAI chat completions.

### 4. Задайте свой API-ключ PayPerQ

Выполните команду, которая сохранит ваш ключ в переменной `PPQ_API_KEY`, имя которой указано в `env_key`. Выполните её в том же окне терминала, из которого на следующем шаге будете запускать Open Interpreter:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Теперь переменная задана в этом окне терминала, и Open Interpreter прочитает её через `env_key` при запуске на следующем шаге.

> **Windows:** в PowerShell `$env:PPQ_API_KEY = "<your PayPerQ API key>"` задаёт переменную только для текущего окна. Чтобы она сохранялась и в новых окнах, выполните `setx PPQ_API_KEY "<your PayPerQ API key>"` и откройте новый терминал.

### 5. Запустите Open Interpreter в папке проекта

Выполните команду, чтобы перейти в папку с файлом, который можно безопасно читать, а затем запустите агента:

```bash
cd /path/to/your/project
```

```bash
interpreter
```

Ответьте на запросы по порядку:

1. **Trust this folder?** Выберите **1. Trust and continue** и нажмите Enter.

Вы должны попасть на главный экран, заголовок которого содержит `model:     ppq moonshotai/kimi-k3.1-pro`.

![Главный экран Open Interpreter с провайдером ppq и моделью](/blog-images/using-open-interpreter-with-payperq/06-main-screen.png)

> **Примечание:** под строкой ввода может появиться строка-подвал, например `2 warnings · f2 to view`; нажмите F2, чтобы прочитать предупреждения.

### 6. Проверьте провайдера и модель

Введите в строке ввода следующее и нажмите Enter:

```text
/status
```

В окне статуса должны отображаться `Model: moonshotai/kimi-k3.1-pro` и `Model provider: ppq`.

![Вывод /status с моделью и провайдером](/blog-images/using-open-interpreter-with-payperq/09-status.png)

### 7. Отправьте тестовый запрос

Введите запрос, который заставит агента прочитать файл в папке. В этом примере предполагается, что в папке проекта есть файл `hello.txt`:

```text
Read hello.txt and tell me the secret word
```

Если Open Interpreter запросит `Would you like to run the following command?` на чтение файла, выберите **1. Yes, proceed (y)**.

Агент прочитает файл и ответит с помощью модели PayPerQ, например `The secret word is pineapple.`, если `hello.txt` содержит это предложение.

![Open Interpreter читает hello.txt и отвечает](/blog-images/using-open-interpreter-with-payperq/12-answer.png)

Настройка завершена. Снова выполните `/status`, чтобы увидеть расход токенов за сессию, и откройте [ppq.ai/account-activity](https://ppq.ai/account-activity), чтобы увидеть стоимость каждого запроса. Чтобы использовать другую модель из каталога, измените `model` в `~/.openinterpreter/config.toml`.

### Устранение неполадок

**`interpreter: command not found` после установки.** Что произошло: в PATH терминала пока нет `~/.local/bin`. Вероятная причина: терминал был открыт до того, как установщик изменил профиль вашей оболочки. Решение: откройте новый терминал и снова выполните `interpreter --version`.

**Вместо главного экрана появляется экран входа («Sign in with ChatGPT» / «Provide your own API key»).** Что произошло: провайдер PayPerQ не был подхвачен. Решение: откройте `~/.openinterpreter/config.toml` и убедитесь, что в нём есть блок провайдера из шага 3. В TOML ключ, записанный под заголовком `[section]`, относится к этой секции, поэтому строки `model_provider` и `model` должны находиться в начале файла, выше любого `[section]`. Затем снова запустите `interpreter`.

## Возникли проблемы?

Пожалуйста, свяжитесь с нами через чат-бота поддержки клиентов в правом нижнем углу сайта PayPerQ, в нашем [Telegram-канале](https://t.me/+ZjJDTazIrV0zNDFh) или в [Discord](https://discord.gg/BmMntEShYg).

Это руководство имеет открытый исходный код. Если какой-либо шаг перестал работать, откройте [руководство на GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-open-interpreter-with-payperq.md) и с помощью значка карандаша предложите исправление или [создайте issue](https://github.com/PayPerQ/ppq-integration-guides/issues); изменения публикуются после проверки сопровождающим PayPerQ.
