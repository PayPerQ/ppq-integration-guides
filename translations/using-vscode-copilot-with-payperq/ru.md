## Что такое VS Code с GitHub Copilot?

Visual Studio Code — бесплатный редактор кода от Microsoft (https://code.visualstudio.com) для Linux, macOS и Windows. Его представление Chat, работающее на базе GitHub Copilot, позволяет задавать вопросы о коде и запускать агентов прямо в редакторе.

Помимо моделей GitHub Copilot, VS Code может отправлять запросы чата поставщику моделей, которого вы настроили сами. В документации описан поставщик «Custom Endpoint» для любого API, совместимого с OpenAI. Именно его мы используем для подключения PayPerQ.

## Пошаговая настройка

### 1. Предварительные требования

- Аккаунт PayPerQ и API-ключ, которые можно получить на [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Visual Studio Code на Linux, macOS или Windows.

### 2. Установите VS Code

Скачайте VS Code с сайта [code.visualstudio.com](https://code.visualstudio.com) и установите его.

> **Linux:** в официальной документации перечислены пакеты Debian, RPM и Snap. В Debian или Ubuntu скачайте файл `.deb` и выполните команду:

```bash
sudo apt install ./<file>.deb
```

> **macOS / Windows:** воспользуйтесь установщиком со страницы [code.visualstudio.com/download](https://code.visualstudio.com/download).

Запустите VS Code и откройте представление Chat.

### 3. Ответьте на диалоги первого запуска

При первом запуске VS Code может показать два приветственных диалога. Аккаунт GitHub для работы с PayPerQ не нужен.

1. **Welcome to VS Code** предлагает войти в систему, чтобы использовать GitHub Copilot. Нажмите **Continue without Signing In**.
   ![Диалог приветствия с предложением войти](/blog-images/using-vscode-copilot-with-payperq/01-first-run-welcome-dialog.png)
2. **Make It Yours** предлагает выбрать цветовую тему. Выберите любую (или оставьте выделенную) и нажмите **Get Started**.

Теперь в представлении Chat отображается надпись «Choose how you want to use Copilot» с кнопками **Add Models** и **Sign In**.

![Представление Chat с кнопкой Add Models](/blog-images/using-vscode-copilot-with-payperq/02-welcome-chat-add-models.png)

### 4. Добавьте PayPerQ как пользовательскую конечную точку

Нажмите **Add Models** в представлении Chat (или выполните команду **Chat: Manage Language Models** из палитры команд). Откроется редактор Language Models, пока пустой.

Нажмите **Add Models** в этом редакторе, затем выберите **Custom Endpoint**. VS Code последовательно спросит о четырёх вещах:

1. **Group Name**: введите `PayPerQ` и нажмите Enter. Это имя будет отображаться в списке выбора модели.
   ![Запрос имени группы](/blog-images/using-vscode-copilot-with-payperq/06-group-name-typed.png)
2. **API Key** («PayPerQ: API Key»): вставьте `<your PayPerQ API key>` и нажмите Enter. VS Code сохранит ключ сам и поместит в файл конфигурации лишь ссылку на него, так что сам ключ в файле не записывается.
   ![Запрос API-ключа](/blog-images/using-vscode-copilot-with-payperq/07-api-key-prompt-empty.png)
3. **API Type**: выберите **Chat Completions** (первый, выделенный пункт).
   ![Запрос типа API](/blog-images/using-vscode-copilot-with-payperq/08-api-type-prompt.png)
4. VS Code откроет `chatLanguageModels.json` с шаблоном модели, который вы заполните на следующем шаге.

### 5. Заполните данные модели

В только что открывшемся файле `chatLanguageModels.json` задайте три пустых значения записи о модели: `id`, `name` и `url`. Остальные поля оставьте в том виде, в каком они были сгенерированы. Файл будет выглядеть так (ссылка `apiKey` генерируется VS Code и на вашем компьютере будет другой):

```json
[
	{
		"name": "PayPerQ",
		"vendor": "customendpoint",
		"apiKey": "${input:chat.lm.secret.<generated>}",
		"apiType": "chat-completions",
		"models": [
			{
				"id": "anthropic/claude-haiku-5.5",
				"name": "Claude Haiku 5.5",
				"url": "https://api.ppq.ai/v1/chat/completions",
				"toolCalling": true,
				"vision": true,
				"maxInputTokens": 128000,
				"maxOutputTokens": 16000
			}
		]
	}
]
```

Сохраните файл с помощью Ctrl+S (Cmd+S на macOS).

![chatLanguageModels.json с моделью PayPerQ](/blog-images/using-vscode-copilot-with-payperq/10-chatLanguageModels-json-filled.png)

> **Примечание:** `anthropic/claude-haiku-5.5` — это пример. На момент написания эта модель стоит $0.1055 за 1 млн входных токенов и $0.5275 за 1 млн выходных токенов; актуальные цены смотрите на [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Примечание:** полный каталог по адресу https://api.ppq.ai/v1/models использует другой формат. Для другой модели скопируйте её `id` в поле `id` записи, а в `name` укажите любую подпись. Оставьте тот же `url`. В документации VS Code сказано, что агентам нужны модели с поддержкой вызова инструментов, поэтому выберите модель, у которой в `supported_parameters` указано `tools`, и установите `toolCalling` в значение `true`.

> **Примечание:** по умолчанию VS Code отправляет `Authorization: Bearer <apiKey>`, а в документации сказано, что необходимо указывать полный URL конечной точки, включая путь API.

> **Совет:** этот файл можно открыть в любой момент командой **Chat: Open Language Models (JSON)** из палитры команд, так что его расположение знать не нужно.

### 6. Проверьте, что модель появилась в списке

Выполните команду **Chat: Manage Language Models** из палитры команд (Ctrl+Shift+P, на macOS Cmd+Shift+P). В списке должна быть **Claude Haiku 5.5** с метками **Tools** и **Vision**.

![Список Language Models с Claude Haiku 5.5](/blog-images/using-vscode-copilot-with-payperq/11-language-models-list.png)

### 7. Выберите модель и отправьте тестовый запрос

1. Нажмите на выбор модели в поле ввода Chat (значок справа от **Agent**). На вкладке **PayPerQ** выбрана модель **Claude Haiku 5.5**.
   ![Выбор модели с группой PayPerQ](/blog-images/using-vscode-copilot-with-payperq/12-model-picker-payperq.png)
2. Щёлкните в поле ввода Chat, введите приведённый ниже запрос и нажмите Enter:

```text
Reply with the word OK
```

Представление Chat ответит `OK`.

![Chat отвечает OK](/blog-images/using-vscode-copilot-with-payperq/13-test-prompt-answer.png)

Настройка завершена. Стоимость каждого запроса можно посмотреть на [ppq.ai/account-activity](https://ppq.ai/account-activity). Чтобы использовать другую модель, добавьте запись в список `models`, как на шаге 5, и выберите её в списке моделей.

### Устранение неполадок

**Модель не появляется в списке выбора.** Что произошло: VS Code не загрузил новую конфигурацию. Вероятная причина: файл не был сохранён. Решение: сохраните `chatLanguageModels.json`, а если модель всё равно не появилась, перезапустите VS Code, как советует документация VS Code.

**Ошибка аутентификации (401) после отправки запроса.** Что произошло: PayPerQ отклонил ключ («API key not found or has been revoked»). Вероятная причина: ключ вставлен неверно, недействителен или отозван. Решение: скопируйте актуальный ключ с [ppq.ai/api-docs](https://ppq.ai/api-docs), затем выполните **Chat: Manage Language Models** и введите его заново либо добавьте поставщика ещё раз.

**Агент сообщает о проблеме с моделью или вызовом инструментов.** Что произошло: в документации VS Code сказано, что агентам нужны модели с поддержкой вызова инструментов. Решение: выберите модель, у которой в каталоге в `supported_parameters` указано `tools`, и оставьте `toolCalling` равным `true`.

## Возникли проблемы?

Свяжитесь с нами через чат-бот поддержки клиентов в правом нижнем углу сайта PayPerQ, в нашем [канале Telegram](https://t.me/+ZjJDTazIrV0zNDFh) или в [Discord](https://discord.gg/BmMntEShYg).

Исходный код этого руководства открыт. Если какой-то шаг перестал работать, откройте [руководство на GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vscode-copilot-with-payperq.md) и с помощью значка карандаша предложите исправление или [создайте issue](https://github.com/PayPerQ/ppq-integration-guides/issues); изменения вступят в силу после проверки сопровождающим PayPerQ.
