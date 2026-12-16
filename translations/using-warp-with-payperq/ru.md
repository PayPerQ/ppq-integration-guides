## Что такое Warp?

Warp — это терминал со встроенными агентами, разработанный компанией Warp (https://www.warp.dev). Вы выполняете команды, как в любом терминале, и общаетесь с агентом на естественном языке из того же окна.

В документации Warp описана пользовательская конечная точка инференса (custom inference endpoint): настройка, которая подключает локальные запуски агентов Warp к любой OpenAI-совместимой конечной точке. Запросы маршрутизируются через серверы Warp, поэтому конечная точка должна быть доступна по публичному URL. `https://api.ppq.ai` этому требованию удовлетворяет.

## Пошаговая настройка

### 1. Предварительные требования

- Аккаунт PayPerQ и API-ключ со страницы [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Аккаунт Warp. В документации Warp в списке поддерживаемых систем указаны macOS (Intel и Apple silicon), Windows (x86_64 и ARM64) и Linux (x86_64 и ARM64).

### 2. Установите Warp

Выполните команду, которая установит пакет `.deb` в Debian или Ubuntu. Скачайте пакет для x64 по ссылке [app.warp.dev/download?package=deb](https://app.warp.dev/download?package=deb), затем выполните из папки с файлом:

```
sudo apt install ./<file>.deb
```

Ожидаемый результат: `warp-terminal` установлен, а Warp появился в меню приложений.

> **macOS:** согласно документации Warp, скачайте Warp на [warp.dev/download](https://www.warp.dev/download) и перетащите его в «Программы» (Applications) либо выполните `brew install --cask warp`.

> **Windows:** согласно документации Warp, скачайте установщик на [warp.dev/download](https://www.warp.dev/download) либо выполните `winget install Warp.Warp` в PowerShell.

> **Linux:** для Fedora, Arch и других дистрибутивов см. варианты на [странице установки Warp](https://docs.warp.dev/getting-started/quickstart/installation-and-setup/).

### 3. Запустите Warp и войдите в аккаунт

Запустите Warp из меню приложений. Пройдите экраны первого запуска по порядку:

1. **Welcome to Warp:** нажмите **Get started**.
2. **Customize your Warp:** на этом экране показаны оформление вкладок, панель инструментов и просмотр кода. На каждом из первых двух экранов нажмите **Next**.
3. **Create an account:** нажмите **Continue** и войдите в свой аккаунт Warp.
   ![Экран Create an account в Warp с кнопками Skip и Continue](/blog-images/using-warp-with-payperq/03-create-account.png)

> **Примечание:** если выбрать **Skip**, появится сообщение «Continue without signing in? Without an account, you won't have access to Warp's AI features.» Чтобы пользоваться агентами, войдите в аккаунт.

![Диалог, который появляется при пропуске входа в аккаунт](/blog-images/using-warp-with-payperq/04-continue-without-signing-in.png)

Ожидаемый результат: откроется окно Warp с сессией. Следующий шаг — добавление PayPerQ в качестве пользовательской конечной точки инференса — описан в [документации Warp о пользовательской конечной точке инференса](https://docs.warp.dev/agents/inference/custom-inference-endpoint/). Когда вы начнёте использовать модели PayPerQ, статистику использования и расходы можно будет посмотреть на странице [ppq.ai/account-activity](https://ppq.ai/account-activity).

## Устранение неполадок

### Warp не запускается и сообщает, что отсутствует `libasound.so.2`

Причина: не установлена звуковая библиотека ALSA, что может случиться на минимальных установках Ubuntu или Debian. Решение: выполните `sudo apt install libasound2t64` (в более старых релизах пакет называется `libasound2`), затем снова запустите Warp.

### Warp сообщает «Without an account, you won't have access to Warp's AI features»

Причина: вы пропустили вход в аккаунт. Решение: войдите в свой аккаунт Warp; для работы агентов и других ИИ-функций он необходим.

## Возникли проблемы?

Свяжитесь с нами через чат-бота для обращений клиентов в правом нижнем углу сайта PayPerQ, в нашем [канале в Telegram](https://t.me/+ZjJDTazIrV0zNDFh) или в [Discord](https://discord.gg/BmMntEShYg).

Это руководство имеет открытый исходный код. Если какой-либо шаг перестал работать, откройте [руководство на GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-warp-with-payperq.md) и с помощью значка карандаша предложите исправление или [создайте issue](https://github.com/PayPerQ/ppq-integration-guides/issues); изменения публикуются после проверки сопровождающим PayPerQ.
