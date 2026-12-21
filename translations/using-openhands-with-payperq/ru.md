## Что такое OpenHands?

OpenHands — это открытая платформа для запуска ИИ-агентов, которые помогают в реальной инженерной работе. Согласно её [документации](https://docs.openhands.dev/overview/introduction.md), агентов можно запускать в диалогах, автоматизировать по расписанию и событиям, расширять навыками, плагинами и MCP-серверами, а также использовать любую LLM.

Agent Canvas — это бесплатное open-source рабочее пространство OpenHands, которое вы запускаете на своём компьютере. Вы открываете его в браузере, выбираете папку в качестве рабочей области и общаетесь с агентом OpenHands, который может читать и редактировать файлы в этой папке. В этом руководстве Agent Canvas устанавливается через npm, а его агент подключается к PayPerQ.

## Пошаговая настройка

### 1. Проверьте требования

Вам понадобится:

- Аккаунт PayPerQ и API-ключ. Скопируйте ключ на странице [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Node.js 24 или новее и [`uv`](https://docs.astral.sh/uv/getting-started/installation/). В документации OpenHands сказано, что локальная среда выполнения сервера агента использует `uv`.
- macOS, Linux или Windows с PowerShell или WSL2 — именно эти конфигурации документация OpenHands называет для установки через npm.

Выполните команду, чтобы проверить Node.js:

```bash
node --version
```

Напечатанная версия начинается с `v24` или выше.

Выполните команду, чтобы проверить `uv`:

```bash
uv --version
```

Она выведет версию, например `uv 0.13.15`.

### 2. Установите Agent Canvas

Выполните команду, чтобы установить пакет глобально:

```bash
npm install -g @openhands/agent-canvas
```

npm завершает работу строкой вроде `added 468 packages`.

> **Примечание:** после количества пакетов npm может вывести предупреждения `install-scripts`. Пакет при этом установлен.

### 3. Запустите Agent Canvas

Выполните команду, чтобы запустить весь локальный стек:

```bash
agent-canvas
```

В терминале появится блок с заголовком `Agent Canvas + Automation Stack` и строкой `Main UI: http://localhost:8000/`. При первом запуске загружаются некоторые зависимости, поэтому он может занять минуту.

![Стартовый баннер Agent Canvas с адресом Main UI](/blog-images/using-openhands-with-payperq/02-agent-canvas-start.png)

Не закрывайте этот терминал, пока пользуетесь Agent Canvas. Откройте `http://localhost:8000` в браузере.

### 4. Создайте папку для теста

Создайте в домашней папке папку `project`, а в ней — текстовый файл `hello.txt` с одной строкой:

```text
The PayPerQ test file says: pineapple-42
```

Эту папку вы выберете рабочей областью на шаге 6, а тестовый запрос на шаге 8 попросит агента прочитать файл.

### 5. Добавьте PayPerQ в мастере первого запуска

При первом открытии Agent Canvas появляется мастер настройки. Отвечайте на его вопросы по порядку:

1. **Help improve OpenHands.** Экран спрашивает, отправлять ли анонимные данные об использовании; флажок уже установлен. Оставьте или снимите флажок, затем нажмите **Confirm preferences**.
2. **Choose your agent.** Выбран **OpenHands**. Нажмите **Next**.
3. **Set up your LLM.** Форма открывается на вкладке **Basic**. Перейдите на вкладку **Advanced**.
   ![Экран Set up your LLM с выбранной вкладкой Advanced](/blog-images/using-openhands-with-payperq/05-set-up-llm-advanced-empty.png)
4. **Authentication.** Оставьте **API key**.
5. **Custom Model.** Замените текст на `openai/moonshotai/kimi-k3.1-pro`.
6. **Base URL.** Введите `https://api.ppq.ai/v1`.
7. **API Key.** Вставьте `<your PayPerQ API key>`. В поле отображаются точки, а не сам ключ.
   ![Заполненная вкладка Advanced с моделью PayPerQ, базовым URL и скрытым API-ключом](/blog-images/using-openhands-with-payperq/06-set-up-llm-advanced-filled.png)
8. Нажмите **Next**.
9. **Say hello.** На последнем экране предлагаются первое сообщение и шаблоны рабочих процессов. Нажмите **Close**. Своё первое сообщение вы отправите на шаге 8.

Появится главный экран с надписью "What do you want to work on?".

![Главный экран Agent Canvas](/blog-images/using-openhands-with-payperq/08-home-screen.png)

> **Примечание:** идентификатор модели состоит из двух частей. `openai/` сообщает Agent Canvas, что нужно обращаться к OpenAI-совместимому эндпоинту. `moonshotai/kimi-k3.1-pro` — это `id` модели в каталоге PayPerQ по адресу [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Примечание:** в JSON каталога поле `id` — это часть после `openai/`; проверьте поля `pricing` и `supported_parameters`. `kimi-k3.1-pro` — лишь пример; таким же образом можно использовать любую модель каталога, у которой в `supported_parameters` указано `tools`.

> **Примечание:** на момент написания `moonshotai/kimi-k3.1-pro` стоит $2.11 за 1 млн входных токенов и $10.55 за 1 млн выходных токенов. Актуальные цены смотрите на [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

### 6. Выберите рабочую область

Агент работает в папке, которую вы открываете как его рабочую область. Выберите пункт меню и последовательно пройдите диалоги:

1. Под полем сообщения на главном экране нажмите **Open Workspace**.
2. В диалоге **Open Workspace** откройте список **Select a workspace** и выберите **+ Add Workspace**.
3. В диалоге **Add workspaces** дважды щёлкните папку `project` из шага 4, чтобы открыть её.
   ![Диалог Add workspaces со списком папок в домашней папке](/blog-images/using-openhands-with-payperq/09-add-workspace-dialog.png)
4. Нажмите **Add this directory**.
5. Вернувшись в **Open Workspace**, вы увидите в списке `project`. Выберите её и нажмите **Confirm**.

Под полем сообщения появится метка `project`.

![Главный экран с выбранной рабочей областью проекта](/blog-images/using-openhands-with-payperq/10-workspace-selected.png)

### 7. Проверьте активную модель

Нажмите на название модели внутри поля сообщения (`kimi-k3.1-pro`). Откроется меню, справа в котором находится раздел **LLM PROFILE**. В нём должен быть указан `kimi-k3.1-pro`, под ним — `openai/moonshotai/kimi-k3.1-pro`, а рядом — галочка.

![Меню моделей с профилем solar-mini-4-5 и openai/upstage/solar-mini-4-5](/blog-images/using-openhands-with-payperq/11-llm-profile-check.png)

Нажмите Escape, чтобы закрыть меню.

### 8. Отправьте тестовый запрос

Нажмите на поле сообщения, введите этот запрос и нажмите кнопку со стрелкой, чтобы отправить его:

```text
Read the file hello.txt and tell me exactly what it says.
```

Откроется диалог. Агент выполнит действие `Read hello.txt` и ответит строкой `The PayPerQ test file says: pineapple-42`.

![Диалог, в котором агент прочитал hello.txt и ответил его содержимым](/blog-images/using-openhands-with-payperq/13-test-answer.png)

Настройка завершена: OpenHands отвечает через PayPerQ. Стоимость запросов можно посмотреть на [ppq.ai/account-activity](https://ppq.ai/account-activity).

> **Совет:** чтобы использовать другую модель PayPerQ, откройте **Agents**, нажмите **Edit** у профиля `default`, нажмите на карандаш рядом с профилем LLM и измените **Custom Model** на вкладке **Advanced**. В документации OpenHands советуют использовать «самую сильную модель, какую вы можете себе позволить, для длительных или ответственных задач».

### Устранение неполадок

**`agent-canvas: command not found` после установки.** Что произошло: оболочка не находит команду, установленную npm. Вероятная причина: терминал был открыт до установки, или глобальный каталог `bin` npm не входит в ваш `PATH`. Решение: откройте новый терминал и снова выполните `agent-canvas`.

**Запуск завершается ошибкой, в которой упоминается `uv` или `uvx`.** Что произошло: Agent Canvas использует `uv` для запуска своего локального сервера агента. Вероятная причина: `uv` не установлен. Решение: установите его по [руководству по установке uv](https://docs.astral.sh/uv/getting-started/installation/), откройте новый терминал, проверьте `uv --version` и снова выполните `agent-canvas`.

**При запуске сообщается, что порт 8000 уже занят.** Что произошло: этот порт использует другая программа. Решение: выполните `agent-canvas --port 3000` и откройте `http://localhost:3000`.

**Диалог завершается ошибкой аутентификации или модели ещё до ответа агента.** Что произошло: профиль LLM отправил запрос, который отклонили PayPerQ или Agent Canvas. Вероятная причина: API-ключ отсутствует или введён с ошибкой, идентификатор модели не начинается с `openai/`, либо неверен Base URL. Решение: откройте **Agents**, нажмите **Edit** у профиля `default`, нажмите на карандаш рядом с профилем LLM и проверьте **Custom Model** (`openai/moonshotai/kimi-k3.1-pro`), **Base URL** (`https://api.ppq.ai/v1`) и ключ со страницы [ppq.ai/api-docs](https://ppq.ai/api-docs). После сохранения начните новый диалог.

**`LLM Provider NOT provided`.** Что произошло: в названии модели нет информации о провайдере. Вероятная причина: в **Custom Model** отсутствует префикс `openai/`. Решение: укажите `openai/`, а затем идентификатор модели PayPerQ, например `openai/moonshotai/kimi-k3.1-pro`.

## Возникли проблемы?

Свяжитесь с нами через чат-бот поддержки клиентов в правом нижнем углу сайта PayPerQ, в нашем [канале Telegram](https://t.me/+ZjJDTazIrV0zNDFh) или в [Discord](https://discord.gg/BmMntEShYg).

Это руководство имеет открытый исходный код. Если какой-то шаг перестал работать, откройте [руководство на GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-openhands-with-payperq.md) и с помощью значка карандаша предложите исправление или [создайте issue](https://github.com/PayPerQ/ppq-integration-guides/issues); изменения вступают в силу после проверки сотрудником PayPerQ.
