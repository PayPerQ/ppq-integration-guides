## Что такое CyberStrike?

CyberStrike — это опенсорсный набор инструментов для наступательной безопасности с поддержкой ИИ от [cyberstrike.io](https://cyberstrike.io). Вы описываете цель в терминальном интерфейсе (TUI), а его агенты проводят оценку: разведку, тестирование уязвимостей и подготовку отчёта. Исходный код находится на [github.com/CyberStrikeus/CyberStrike](https://github.com/CyberStrikeus/CyberStrike), документация — на [docs.cyberstrike.io](https://docs.cyberstrike.io).

CyberStrike работает со многими провайдерами моделей, а его документация описывает, как задать OpenAI-совместимую конечную точку в разделе `provider` файла конфигурации. Именно так в этом руководстве он подключается к PayPerQ.

## Пошаговая настройка

### 1. Предварительные требования

- Аккаунт PayPerQ и API-ключ. Откройте [ppq.ai/api-docs](https://ppq.ai/api-docs) и скопируйте ключ из блока "Your API Key".
- Node.js 18.0 или новее. В документации CyberStrike это указано как минимум (рекомендуется 20.0+).
- macOS 12+, Ubuntu 20.04+ или Windows 10+ — операционные системы, которые перечислены в документации CyberStrike.

### 2. Установите CyberStrike

Выполните эту команду в терминале:

```bash
npm install -g @cyberstrike-io/cyberstrike@latest
```

Затем проверьте установку:

```bash
cyberstrike --version
```

Она выведет номер версии, например `2.0.0`.

> **Примечание:** Если установка останавливается с `EACCES` и `mkdir /usr/local/lib/node_modules`, см. раздел «Устранение неполадок» в конце этого руководства.

### 3. Добавьте PayPerQ как провайдера

У CyberStrike нет команды инициализации конфига, поэтому файл нужно создать самостоятельно. Сначала выполните команду, чтобы создать папку:

```bash
mkdir -p ~/.config/cyberstrike
```

Затем создайте файл `~/.config/cyberstrike/cyberstrike.json` со следующим содержимым:

```json
{
  "provider": {
    "payperq": {
      "name": "PayPerQ",
      "api": "https://api.ppq.ai",
      "models": {
        "moonshotai/kimi-k3.1-pro": { "name": "Kimi K3.1 Pro" }
      }
    }
  },
  "model": "payperq/moonshotai/kimi-k3.1-pro"
}
```

> **Windows:** `~` — это ваша пользовательская папка, поэтому путь к файлу: `%USERPROFILE%\.config\cyberstrike\cyberstrike.json`.

Поле `api` задаёт базовый URL и заставляет CyberStrike загрузить `payperq` как провайдера. `payperq` — это ID провайдера, который вы введёте ещё раз на шаге 4. Ключ в разделе `models` — это ID модели из каталога, а `"model"` выбирает её по умолчанию в формате `provider-id/model-id`.

> **Примечание:** На момент написания `moonshotai/kimi-k3.1-pro` стоит $2.11 за 1 млн входных токенов и $10.55 за 1 млн выходных токенов. Цены меняются; актуальные цены смотрите на [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Примечание:** Список моделей приведён как пример. Полный каталог находится на [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models), и его формат отличается от формата CyberStrike: `id` из каталога — это ключ, который вы указываете в разделе `models` (и значение `provider-id/model-id`).

### 4. Сохраните API-ключ PayPerQ

Выполните команду в терминале:

```bash
cyberstrike auth login
```

CyberStrike задаст несколько вопросов:

1. **Select provider.** Введите `Other` и нажмите Enter.
2. **Enter provider id.** Введите `payperq` и нажмите Enter. Он должен совпадать с ID провайдера в разделе `provider` файла конфигурации из шага 3 (здесь это `payperq`).
   ![Запрос идентификатора провайдера](/blog-images/using-cyberstrike-with-payperq/07-auth-login-key-prompt.png)
3. **Warning.** CyberStrike выведет уведомление о том, что провайдер также должен быть настроен в `cyberstrike.json`. Вы сделали это на шаге 3, поэтому продолжайте.
4. **Enter your API key.** Вставьте `<your PayPerQ API key>` и нажмите Enter. В поле ключ отображается в виде замаскированных квадратов.
   ![Поле API-ключа, ключ замаскирован](/blog-images/using-cyberstrike-with-payperq/08-auth-login-key-entered.png)
5. **Done.** Команда выведет `Done` и вернёт вас в оболочку.
   ![Команда auth login завершена](/blog-images/using-cyberstrike-with-payperq/09-auth-login-done.png)

Ключ сохраняется в `~/.local/share/cyberstrike/auth.json`, а не в файле конфигурации.

> **Windows:** `~` — это ваша пользовательская папка, поэтому путь к файлу: `%USERPROFILE%\.local\share\cyberstrike\auth.json`.

> **Примечание:** В документации CyberStrike перечислены три способа добавить учётные данные «в порядке приоритета: 1. Environment Variables 2. TUI Login ... 3. Configuration File». Если вы также задали ключ для этого провайдера в переменной окружения или в файле конфигурации, при отклонении запросов сначала проверьте его.

### 5. Запустите CyberStrike и проверьте модель

Выполните команду, чтобы запустить TUI:

```bash
cyberstrike
```

Откроется поле ввода, а строка под ним покажет `Cyberstrike  Kimi K3.1 Pro PayPerQ`. CyberStrike загрузил модель по умолчанию из вашего конфига.

Введите `/models` и нажмите Enter. Откроется диалог "Select model", в котором `Kimi K3.1 Pro` указана в группе `PayPerQ`. Нажмите Esc, чтобы закрыть его.

![Диалог Select model с группой PayPerQ](/blog-images/using-cyberstrike-with-payperq/12-models.png)

### 6. Отправьте тестовый запрос

Введите в поле ввода этот запрос и нажмите Enter:

```text
Reply with the word OK
```

Модель ответит `OK`, а строка под ответом покажет `Cyberstrike · moonshotai/kimi-k3.1-pro`.

![CyberStrike отвечает OK через PayPerQ](/blog-images/using-cyberstrike-with-payperq/13-test-prompt.png)

Настройка завершена. Стоимость каждого запроса можно посмотреть на [ppq.ai/account-activity](https://ppq.ai/account-activity). Чтобы использовать другую модель, добавьте её в раздел `models` файла `cyberstrike.json` с её ID из каталога и выберите командой `/models`.

### Устранение неполадок

**`npm ERR! code: 'EACCES'` с `mkdir /usr/local/lib/node_modules` при установке.** Что произошло: npm попытался записать данные в системную папку, к которой у вашего пользователя нет доступа на запись. Вероятная причина: Node.js был установлен для всей системы, например через пакетный менеджер Linux. Решение: выполните команду установки с `sudo` либо установите Node.js в свою пользовательскую папку и запустите установку снова.

**Поиск PayPerQ в `/connect` показывает "No results found".** Что произошло: диалог `/connect` искал по списку провайдеров CyberStrike и не нашёл записи PayPerQ. Решение: PayPerQ — пользовательский провайдер, поэтому добавьте его в `cyberstrike.json` (шаг 3) и сохраните ключ командой `cyberstrike auth login` (шаг 4).

**`401 Unauthorized` после отправки запроса.** Что произошло: провайдер отклонил ключ. Вероятная причина: ключ вставлен с пропущенным символом, либо другой ключ берётся из переменной окружения или файла конфигурации (см. примечание на шаге 4). Решение: снова выполните `cyberstrike auth login` с ключом со страницы [ppq.ai/api-docs](https://ppq.ai/api-docs). В документации CyberStrike также советуют проверить «the API key env var and that it's referenced with `{env:VAR}`».

**`Model not found`.** Что произошло: ID модели не был принят. Вероятная причина: согласно документации CyberStrike, «the model id must match the provider's format and be listed under `models`». Решение: скопируйте ID точно с [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) и перечислите его в разделе `models` файла `cyberstrike.json`.

**Странные или неполные ответы модели.** Что произошло: в документации CyberStrike сказано: «the endpoint may not be fully OpenAI-compatible; tool calling and streaming vary by provider». Решение: выберите другую модель командой `/models`.

## Возникли проблемы?

Свяжитесь с нами через чат-бот поддержки клиентов в правом нижнем углу сайта PayPerQ, в нашем [канале Telegram](https://t.me/+ZjJDTazIrV0zNDFh) или в [Discord](https://discord.gg/BmMntEShYg).

Это руководство имеет открытый исходный код. Если какой-то шаг перестал работать, откройте [руководство на GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-cyberstrike-with-payperq.md) и с помощью значка карандаша предложите исправление или [создайте issue](https://github.com/PayPerQ/ppq-integration-guides/issues); изменения вступают в силу после проверки сопровождающим PayPerQ.
