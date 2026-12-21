## Что такое Buzz?

Buzz — это рабочее пространство от Block, где люди и ИИ-агенты пользуются одними и теми же каналами, личными сообщениями и проектами. Настольное приложение позволяет присоединиться к сообществу, общаться в каналах и запускать на своём компьютере агентов, таких как Claude, Codex, Goose или Pi, которые отвечают вам прямо в разговоре.

В Buzz встроена агентная обвязка Goose. В её настройках вы выбираете провайдера модели и вводите его ключ — именно так это руководство подключает Buzz к PayPerQ. Исходный код Buzz открыт: [github.com/block/buzz](https://github.com/block/buzz) и [github.com/block/buzz-app](https://github.com/block/buzz-app).

## Пошаговая настройка

### 1. Что понадобится

- Аккаунт PayPerQ и API-ключ. Скопируйте ключ на [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux или Windows. Агент Goose работает на всех трёх.
- Сообщество Buzz, к которому нужно присоединиться: ссылка-приглашение или адрес сообщества и существующий приватный ключ (`nsec1…`). В шагах ниже этот ключ используется для входа.

### 2. Установите Buzz

Выполните команду: скачайте пакет `.deb` со [страницы релизов Buzz](https://github.com/block/buzz-app/releases) (файл называется `Buzz_<version>_amd64.deb`), а затем установите его из папки, куда вы его скачали:

```bash
sudo apt install ./Buzz_<version>_amd64.deb
```

Пакет устанавливает команду `Buzz`. Запустите её:

```bash
Buzz
```

Откроется окно Buzz с жёлтым приветственным экраном и тремя вариантами: **I'm new to Buzz**, **I've used Buzz before** и **Join with an invite link**.

![Экран первого запуска Buzz](/blog-images/using-buzz-with-payperq/01-first-launch.png)

> **macOS:** скачайте `.dmg` для вашего Mac с [buzz.xyz](https://buzz.xyz) или со страницы релизов и откройте его.

> **Windows:** скачайте `Buzz_<version>_x64_unsigned.exe` со страницы релизов и запустите. В README Buzz указано, что установщик для Windows не подписан.

> **Альтернатива:** в релизах для Linux также есть AppImage (`Buzz_<version>_x86_64.AppImage`).

### 3. Присоединитесь к сообществу

Отвечайте на запросы по порядку:

1. **Приветственный экран.** Нажмите **Join with an invite link**.
2. **Присоединение к сообществу.** Вставьте ссылку-приглашение или адрес вашего сообщества в поле **Community address or invite link** и нажмите **Continue**.
3. **Подключение к сообществу.** Нажмите **Use an existing key**, чтобы продолжить с приватным ключом.
   ![Подключение к сообществу с существующим ключом](/blog-images/using-buzz-with-payperq/05-connect-community-options.png)
4. **Ввод приватного ключа.** Вставьте ваш ключ `nsec1…` в поле **Private key (nsec)** и нажмите **Continue with this key**.
   ![Экран ввода приватного ключа](/blog-images/using-buzz-with-payperq/06-private-key-field.png)
5. **Вступление в сообщество.** Карточка показывает название и адрес сообщества. Нажмите **Join**.
6. **Настройка профиля.** Укажите **Display name** и нажмите **Continue**.
7. **Главное окно.** Если откроется тур «Meet the new sidebar», закройте его кнопкой **×**. Теперь в боковой панели перечислены **Activity**, **Agents** и **Create an agent**.

> **Примечание:** В README Buzz сказано, что сообщество, размещённое на Buzz, переводит на страницу входа, а в любом другом сообществе тоже можно пропустить создание аккаунта, выбрав **Use an existing key**. Кнопка **Sign in with Builderlab** выполняет вход через аккаунт с электронной почтой. **I'm new to Buzz** на приветственном экране — это способ создать такой аккаунт.

### 4. Добавьте PayPerQ как провайдера Goose

Агент Goose в Buzz берёт провайдера модели и ключ из раздела **Settings → Agent setup → Harness defaults → Goose**. Отвечайте на запросы по порядку:

1. Нажмите на аватар в правом верхнем углу, затем **Settings**, затем **Agent setup** в списке слева.
   ![Страница Agent setup со строкой Goose](/blog-images/using-buzz-with-payperq/12-agent-setup-harness-defaults.png)
2. В строке **Goose** нажмите **Set up Goose**.
3. Откройте список **Provider**, введите `openai` в поле поиска и выберите **OpenAI**.
4. **API key.** Вставьте `<your PayPerQ API key>`. В поле отображаются точки, а не сам ключ.
   ![Поле API-ключа скрыто точками](/blog-images/using-buzz-with-payperq/19-key-masked.png)
5. **Host.** Введите `https://api.ppq.ai`. Оставьте **Base URL** и остальные необязательные поля пустыми.
   ![Поля провайдера OpenAI](/blog-images/using-buzz-with-payperq/16-openai-provider-fields.png)
6. Нажмите **Save defaults**. Диалог закроется, и в строке **Goose** теперь отображается **Default model**.
   ![Сохранённые настройки Goose по умолчанию](/blog-images/using-buzz-with-payperq/20-goose-defaults-saved.png)

> **Примечание:** Поле **Host** — это адрес провайдера, по умолчанию `https://api.openai.com`. Если заменить его на `https://api.ppq.ai`, запросы агента будут отправляться в PayPerQ.

### 5. Создайте агента

1. Закройте **Settings**, откройте **Agents** в боковой панели и нажмите **Create your first agent**. Откроется диалог **Create agent**.
   ![Диалог Create agent](/blog-images/using-buzz-with-payperq/26-create-agent-dialog.png)
2. **Name.** Введите `PPQ Goose`.
3. **Harness.** В диалоге изначально выбран **Builderlab**. Откройте меню **Harness** и выберите **Goose** в разделе **Local**. В строке **Model** отобразится модель по умолчанию.
   ![Goose выбран в качестве harness](/blog-images/using-buzz-with-payperq/29-goose-harness-selected.png)
4. Нажмите **Create agent**. Справа откроется профиль агента.

### 6. Выберите модель

В профиле агента на вкладке **Identity**:

1. Откройте меню **Model** и выберите **Custom model**.
2. Введите ID модели `moonshotai/kimi-k3.1-pro` и нажмите **Use model**.
3. Нажмите **Save** — эта кнопка находится внизу профиля.

> **Примечание:** На момент написания `moonshotai/kimi-k3.1-pro` стоит $2.11 за 1 млн входных токенов и $10.55 за 1 млн выходных токенов. Актуальные цены смотрите на [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Примечание:** ID в меню **Model** берутся из каталога PayPerQ на [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models); поле `id` в записи каталога — это ID модели, который нужно ввести. Агент Goose публикует ответ в чате, вызывая инструмент Buzz `send`, поэтому выбирайте модель, в записи каталога которой `tools` указан в `supported_parameters`.

### 7. Проверьте провайдера и модель агента

В профиле агента проверьте вкладку **Identity**. Там должно быть указано: **Harness: Goose**, **Provider: OpenAI** и **Model: moonshotai/kimi-k3.1-pro**.

![Профиль агента с Goose, OpenAI и моделью](/blog-images/using-buzz-with-payperq/54-profile-gpt-5.4-mini-saved.png)

### 8. Отправьте тестовый запрос

1. Нажмите **+** внизу левой боковой панели и выберите **New chat**. В поле ввода сообщения уже отмечен **PPQ Goose**.
2. Введите запрос и нажмите Enter:

```text
Reply with the word OK
```

3. Дождитесь ответа. **PPQ Goose** ответит **OK** в чате.

![Ответ в чате от агента PPQ Goose](/blog-images/using-buzz-with-payperq/55-new-chat-answer-ok.png)

Настройка завершена: агент Goose в Buzz теперь работает на PayPerQ. Посмотреть стоимость каждого запроса можно на [ppq.ai/account-activity](https://ppq.ai/account-activity). Чтобы использовать другую модель, измените **Model** в профиле агента, нажмите **Save** и начните **New chat**.

### Устранение неполадок

**`Couldn't sign in. Sign-in did not finish. Try again.` после нажатия «I'm new to Buzz».** Что произошло: вход для нового аккаунта не завершился. Вероятная причина: вход выполняется в браузере, и ни один браузер его не завершил. Решение: вернитесь назад, завершите вход в браузере или воспользуйтесь **Join with an invite link** и **Use an existing key**, как в шаге 3.

**В чате видно ваше сообщение, но ответ агента не появляется.** Что произошло: модель вернула обычный текст, не вызвав инструмент Buzz `send`, поэтому в чат ничего не было опубликовано. Вероятная причина: выбранная модель не всегда надёжно вызывает инструменты. Решение: установите **Model** `moonshotai/kimi-k3.1-pro` в профиле агента, нажмите **Save** и начните **New chat**. Разговор, который уже существует, может продолжать использовать модель, с которой он начался.

**В разговоре появляется `Goose's provider rejected its API key or sign-in.` или Buzz сообщает, что у Goose нет API-ключа.** Что произошло: Goose не смог пройти аутентификацию у провайдера. Вероятная причина: ключ в **Settings → Agent setup → Goose** отсутствует или содержит опечатку. Решение: снова откройте этот диалог, вставьте `<your PayPerQ API key>` с [ppq.ai/api-docs](https://ppq.ai/api-docs) в поле **API key** и нажмите **Save defaults**.

## Возникли проблемы?

Свяжитесь с нами через чат-бот для общения с клиентами в правом нижнем углу сайта PayPerQ, в нашем [Telegram-канале](https://t.me/+ZjJDTazIrV0zNDFh) или в [Discord](https://discord.gg/BmMntEShYg).

Это руководство открытое. Если какой-то шаг перестал работать, откройте [руководство на GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-buzz-with-payperq.md) и с помощью значка карандаша предложите исправление или [создайте issue](https://github.com/PayPerQ/ppq-integration-guides/issues); изменения публикуются после проверки мейнтейнером PayPerQ.
