## Что такое DeepSeek Harness?

DeepSeek Harness (`dsh`) — это агентная оболочка (agent harness) с открытым исходным кодом, разработанная DeepSeek AI. Она построена на архитектуре «всё есть плагин» на базе Cordis и работает как настольное приложение или как веб-интерфейс, который запускается из командной строки.

В ходе сессии агент может читать и редактировать файлы в выбранном вами рабочем каталоге, выполнять команды, делегировать задачи и вести план. Проект находится на стадии предварительной версии для разработчиков, и в его README предупреждают об изменениях, нарушающих совместимость.

В этом руководстве веб-интерфейс запускается командой `npx`, а PayPerQ добавляется как пользовательский провайдер моделей, чтобы агент работал на моделях PayPerQ.

## Пошаговая настройка

### 1. Предварительные требования

- Аккаунт PayPerQ и API-ключ. Войдите на [ppq.ai](https://ppq.ai), откройте [ppq.ai/api-docs](https://ppq.ai/api-docs) и скопируйте ключ из блока «Your API Key». Дополнительные ключи можно создать на [ppq.ai/api-keys](https://ppq.ai/api-keys).
- Node.js 24.22.3 или новее, либо 26.13.1 или новее. Именно эти версии указаны для пакета `@deepseek-ai/dsh` в поле `engines` на npm.

Проверьте версию Node.js, выполнив в терминале команду:

```bash
node -v
```

В выводе должна быть версия `v24.22.3` или выше (либо `v26.13.1` или выше).

> **Примечание:** в уведомлении о безопасности DeepSeek Harness сказано, что он может выполнять команды, сгенерированные моделью, и рекомендуется использовать одноразовую виртуальную машину, контейнер или выделенную среду с минимально необходимыми привилегиями.

### 2. Запустите DeepSeek Harness

Откройте терминал в папке проекта, в котором должен работать агент, и выполните команду:

```bash
npx @deepseek-ai/dsh web --no-open
```

1. **Ok to proceed? (y)** — npx предлагает установить `@deepseek-ai/dsh`. Введите `y` и нажмите Enter.
   ![npx предлагает установить @deepseek-ai/dsh](/blog-images/using-deepseek-harness-with-payperq/01-npx-proceed-prompt.png)
2. Сервер запустится и выведет строку вида `dsh web: http://127.0.0.1:3080/?token=...`. Не закрывайте этот терминал.
   ![dsh выводит адрес веб-интерфейса](/blog-images/using-deepseek-harness-with-payperq/02-server-started.png)

Откройте выведенный адрес в браузере.

> **Совет:** согласно README, без `--no-open` при локальном запуске команда открывает веб-интерфейс в браузере по умолчанию.

### 3. Закройте приветственные диалоги

1. **Preview Notice.** Нажмите **Continue**.
   ![Диалог Preview Notice](/blog-images/using-deepseek-harness-with-payperq/04-preview-notice.png)
2. **Get started.** В диалоге предлагается **Add API Key** или **Sign in** для аккаунта DeepSeek. Нажмите **Add API Key**, затем в следующем диалоге нажмите **Configure later**. PayPerQ вы добавите на следующем шаге.
   ![Диалог Get started](/blog-images/using-deepseek-harness-with-payperq/05-get-started-dialog.png)

> **Примечание:** если появится уведомление «Unable to create default workspace. Use Choose workspace to select a folder.», проигнорируйте его: рабочий каталог вы выберете на шаге 5.

### 4. Добавьте PayPerQ как провайдера моделей

На этом шаге работайте в веб-интерфейсе. Введённый вами ключ хранит сам DeepSeek Harness (в его документации сказано, что ключи доступны только для записи и хранятся в `$DSH_HOME/.credentials.yaml`), поэтому переменная окружения не нужна.

1. Нажмите **More** внизу левой боковой панели, затем **Settings**.
   ![Меню More с пунктом Settings](/blog-images/using-deepseek-harness-with-payperq/07-settings-menu.png)
2. Откройте **Models**, затем нажмите **Add model provider**.
3. Переключите карточку на вкладку **Custom model API** и заполните поля:
   - **Provider ID:** `payperq`
   - **Display name:** `PayPerQ`
   - **API protocol:** **OpenAI Chat Completions**
   - **Base URL:** `https://api.ppq.ai/v1`
   - **API key:** `<your PayPerQ API key>` (вводимые символы в поле скрыты)
   ![Заполненная форма Custom model API](/blog-images/using-deepseek-harness-with-payperq/09-custom-form-filled.png)
4. В разделе **Models** нажмите **Fetch available models**. Откроется список каталога PayPerQ с поиском, в котором отмечены все модели.
5. Нажмите **Deselect all**, введите `deepseek-v4-flash` в поле поиска и отметьте `deepseek/deepseek-v4-flash`.
   ![Список Choose models с отмеченной моделью deepseek/deepseek-v4-flash](/blog-images/using-deepseek-harness-with-payperq/10-choose-models.png)
6. Нажмите **Update list**. Теперь в форме указана модель `deepseek/deepseek-v4-flash` («DeepSeek V4 Flash 0423»).
7. Нажмите **Create provider**. На странице Models появится **PayPerQ** с меткой **Custom** рядом с карточкой DeepSeek API.
   ![PayPerQ в списке на странице Models](/blog-images/using-deepseek-harness-with-payperq/12-provider-created.png)

> **Примечание:** на момент написания `deepseek/deepseek-v4-flash` стоит $0.09495 за 1 млн входных токенов и $0.1899 за 1 млн выходных токенов. Актуальные цены смотрите на [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Примечание:** эта модель приведена как пример. Полный список моделей PayPerQ находится на [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). DeepSeek Harness читает этот каталог через **Fetch available models**; в его списке `id` — это имя модели, которую вы отмечаете, а `name` из каталога — подпись, показываемая в выборе модели. Идентификатор модели можно также добавить вручную через **Add model**.

### 5. Выберите рабочий каталог

Поле ввода сообщения остаётся недоступным, пока не выбран рабочий каталог.

1. Закройте Settings, затем нажмите **Choose workspace** над полем сообщения.
2. В окне **Select Workspace Directory** щёлкните папку вашего проекта, затем нажмите **Open**.
   ![Диалог Select Workspace Directory](/blog-images/using-deepseek-harness-with-payperq/13-select-workspace.png)

### 6. Выберите модель PayPerQ

Нажмите **Select model** в правом нижнем углу поля сообщения. В списке будет группа **PayPerQ** с моделью **DeepSeek V4 Flash 0423**. Нажмите на неё.

![Выбор модели с PayPerQ и DeepSeek V4 Flash 0423](/blog-images/using-deepseek-harness-with-payperq/14-model-picker.png)

Теперь на кнопке написано **DeepSeek V4 Flash 0423**. Выбранная модель также становится моделью по умолчанию для новых сессий.

### 7. Отправьте тестовый запрос

Создайте в папке рабочего каталога файл `hello.txt` с одной строкой текста. Затем введите в поле сообщения следующий запрос и нажмите Enter:

```text
Read hello.txt and tell me what it says.
```

Агент прочитает файл, а в ответе будет процитирован его текст; над ответом появится «Completed».

![Агент читает hello.txt и отвечает](/blog-images/using-deepseek-harness-with-payperq/15-test-answer.png)

Настройка завершена. Стоимость каждого запроса можно посмотреть на [странице активности вашего аккаунта PayPerQ](https://ppq.ai/account-activity). Чтобы использовать другую модель, добавьте её в **Settings → Models**, отредактировав провайдера PayPerQ, и выберите её в списке моделей.

### Устранение неполадок

**`Cannot find module '.../node_modules/openai/index.mjs'` с `PI_AI_ERROR` после отправки запроса.** Что произошло: ход агента завершился ошибкой ещё до того, как DeepSeek Harness отправил какой-либо запрос. Вероятная причина: прерванная установка `npx` оставила в кэше npm неполный пакет. Решение: остановите сервер сочетанием Ctrl+C, удалите папку `_npx` в каталоге кэша npm, снова выполните `npx @deepseek-ai/dsh web --no-open` и откройте новый адрес.

**Fetch available models возвращает 401.** Что произошло: конечная точка отклонила ключ. Вероятная причина: ключ введён с ошибкой или отозван. Решение: заново вставьте ключ с [ppq.ai/api-docs](https://ppq.ai/api-docs). В документации DeepSeek Harness сказано, что при обнаружении моделей отправляется `GET {baseURL}/models` с ключом в виде bearer-токена; если список остаётся пустым, добавьте идентификатор модели вручную через **Add model**.

**`UNKNOWN_MODEL`.** Что произошло: выбранная модель не настроена. Решение: выберите настроенную модель в списке или добавьте недостающую модель в провайдера PayPerQ (документация DeepSeek Harness).

**В поле сообщения отображается «Select model», и оно не принимает ввод.** Что произошло: модель по умолчанию не задана или её провайдер был удалён (документация DeepSeek Harness). Решение: выберите модель в списке моделей.

## Возникли проблемы?

Свяжитесь с нами через чат-бот поддержки клиентов в правом нижнем углу сайта PayPerQ, в нашем [канале Telegram](https://t.me/+ZjJDTazIrV0zNDFh) или в [Discord](https://discord.gg/BmMntEShYg).

Это руководство имеет открытый исходный код. Если какой-то шаг перестал работать, откройте [руководство на GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-deepseek-harness-with-payperq.md) и с помощью значка карандаша предложите исправление или [создайте issue](https://github.com/PayPerQ/ppq-integration-guides/issues); изменения вступают в силу после проверки сопровождающим PayPerQ.
