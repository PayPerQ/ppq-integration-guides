## ¿Qué es Warp?

Warp es un terminal con agentes integrados, creado por Warp (https://www.warp.dev). Ejecutas comandos como en cualquier terminal y hablas con un agente en lenguaje natural desde la misma ventana.

La documentación de Warp describe un endpoint de inferencia personalizado: un ajuste que conecta las ejecuciones locales de los agentes de Warp con cualquier endpoint compatible con OpenAI. Las solicitudes se enrutan a través de los servidores de Warp, por lo que el endpoint debe ser accesible mediante una URL pública, algo que `https://api.ppq.ai` cumple.

## Configuración paso a paso

### 1. Requisitos previos

- Una cuenta de PayPerQ y una clave de API de [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Una cuenta de Warp. La documentación de Warp indica que son compatibles macOS (Intel y Apple silicon), Windows (x86_64 y ARM64) y Linux (x86_64 y ARM64).

### 2. Instalar Warp

Ejecuta un comando para instalar el paquete `.deb` en Debian o Ubuntu. Descarga el paquete x64 desde [app.warp.dev/download?package=deb](https://app.warp.dev/download?package=deb) y luego ejecuta, desde la carpeta que contiene el archivo:

```
sudo apt install ./<file>.deb
```

Resultado esperado: `warp-terminal` queda instalado y Warp aparece en tu menú de aplicaciones.

> **macOS:** según la documentación de Warp, descarga Warp desde [warp.dev/download](https://www.warp.dev/download) y arrástralo a Aplicaciones, o ejecuta `brew install --cask warp`.

> **Windows:** según la documentación de Warp, descarga el instalador desde [warp.dev/download](https://www.warp.dev/download), o ejecuta `winget install Warp.Warp` en PowerShell.

> **Linux:** para Fedora, Arch y otras distribuciones, consulta las opciones en la [página de instalación de Warp](https://docs.warp.dev/getting-started/quickstart/installation-and-setup/).

### 3. Iniciar Warp e iniciar sesión

Abre Warp desde tu menú de aplicaciones. Responde las pantallas del primer inicio en orden:

1. **Welcome to Warp:** haz clic en **Get started**.
2. **Customize your Warp:** muestra el estilo de las pestañas, el panel de herramientas y la revisión de código. Haz clic en **Next** en cada una de las dos primeras pantallas.
3. **Create an account:** haz clic en **Continue** e inicia sesión con tu cuenta de Warp.
   ![Pantalla Create an account de Warp con Skip y Continue](/blog-images/using-warp-with-payperq/03-create-account.png)

> **Nota:** si eliges **Skip**, aparece "Continue without signing in? Without an account, you won't have access to Warp's AI features." Inicia sesión para usar los agentes.

![El diálogo que aparece al omitir el inicio de sesión](/blog-images/using-warp-with-payperq/04-continue-without-signing-in.png)

Resultado esperado: se abre la ventana de Warp con una sesión. El siguiente paso, añadir PayPerQ como endpoint de inferencia personalizado, se describe en la [documentación de Warp sobre el endpoint de inferencia personalizado](https://docs.warp.dev/agents/inference/custom-inference-endpoint/). Cuando uses modelos de PayPerQ, el uso y los costes aparecerán en [ppq.ai/account-activity](https://ppq.ai/account-activity).

## Solución de problemas

### Warp no se inicia e indica que falta `libasound.so.2`

Causa: la biblioteca de sonido ALSA no está instalada, lo que puede ocurrir en instalaciones mínimas de Ubuntu o Debian. Solución: ejecuta `sudo apt install libasound2t64` (en versiones más antiguas el paquete se llama `libasound2`) y vuelve a iniciar Warp.

### Warp muestra "Without an account, you won't have access to Warp's AI features"

Causa: omitiste el inicio de sesión. Solución: inicia sesión con tu cuenta de Warp; los agentes y otras funciones de IA la necesitan.

## ¿Problemas?

Ponte en contacto con nosotros mediante el chatbot de atención al cliente situado en la esquina inferior derecha del sitio de PayPerQ, en nuestro [canal de Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o en [Discord](https://discord.gg/BmMntEShYg).

Esta guía es de código abierto. Si algún paso deja de funcionar, abre [la guía en GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-warp-with-payperq.md) y usa el icono del lápiz para proponer una corrección, o [abre una incidencia](https://github.com/PayPerQ/ppq-integration-guides/issues); los cambios se publican tras la revisión de un responsable de PayPerQ.
