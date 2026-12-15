## ¿Qué es DeepSeek Harness?

DeepSeek Harness (`dsh`) es un arnés de agentes de código abierto desarrollado por DeepSeek AI. Está construido sobre una arquitectura de «todo es un plugin» basada en Cordis y se ejecuta como aplicación de escritorio o como una interfaz web que se inicia desde la línea de comandos.

En una sesión, el agente puede leer y editar archivos en un espacio de trabajo que elijas, ejecutar comandos, delegar tareas y mantener un plan. El proyecto está en versión preliminar para desarrolladores y su README advierte de cambios que rompen la compatibilidad.

Esta guía inicia la interfaz web con `npx` y añade PayPerQ como proveedor de modelos personalizado, de modo que el agente funcione con modelos de PayPerQ.

## Configuración paso a paso

### 1. Requisitos previos

- Una cuenta de PayPerQ y una clave de API. Inicia sesión en [ppq.ai](https://ppq.ai), abre [ppq.ai/api-docs](https://ppq.ai/api-docs) y copia la clave del recuadro «Your API Key». Puedes crear más claves en [ppq.ai/api-keys](https://ppq.ai/api-keys).
- Node.js 24.22.3 o posterior, o 26.13.1 o posterior. Estas son las versiones que el paquete `@deepseek-ai/dsh` indica en su campo `engines` en npm.

Comprueba tu versión de Node.js ejecutando este comando en una terminal:

```bash
node -v
```

La salida es `v24.22.3` o superior (o `v26.13.1` o superior).

> **Nota:** el aviso de seguridad de DeepSeek Harness indica que puede ejecutar comandos generados por el modelo y recomienda usar una máquina virtual desechable, un contenedor o un entorno dedicado, con los mínimos privilegios necesarios.

### 2. Inicia DeepSeek Harness

Abre una terminal en la carpeta del proyecto en el que quieres que trabaje el agente y ejecuta un comando:

```bash
npx @deepseek-ai/dsh web --no-open
```

1. **Ok to proceed? (y)** npx se ofrece a instalar `@deepseek-ai/dsh`. Escribe `y` y pulsa Enter.
   ![npx pidiendo instalar @deepseek-ai/dsh](/blog-images/using-deepseek-harness-with-payperq/01-npx-proceed-prompt.png)
2. El servidor se inicia e imprime una línea como `dsh web: http://127.0.0.1:3080/?token=...`. Deja esta terminal abierta.
   ![dsh mostrando la dirección de la interfaz web](/blog-images/using-deepseek-harness-with-payperq/02-server-started.png)

Abre la dirección impresa en tu navegador.

> **Consejo:** sin `--no-open`, el README indica que el comando abre la interfaz web en tu navegador predeterminado en un lanzamiento local.

### 3. Cierra los cuadros de diálogo de bienvenida

1. **Preview Notice.** Haz clic en **Continue**.
   ![Cuadro de diálogo Preview Notice](/blog-images/using-deepseek-harness-with-payperq/04-preview-notice.png)
2. **Get started.** El cuadro de diálogo ofrece **Add API Key** o **Sign in** con una cuenta de DeepSeek. Haz clic en **Add API Key** y luego en **Configure later** en el siguiente cuadro. Añadirás PayPerQ en el paso siguiente.
   ![Cuadro de diálogo Get started](/blog-images/using-deepseek-harness-with-payperq/05-get-started-dialog.png)

> **Nota:** si aparece un aviso con el texto «Unable to create default workspace. Use Choose workspace to select a folder.», ignóralo: elegirás el espacio de trabajo en el paso 5.

### 4. Añade PayPerQ como proveedor de modelos

En este paso, usa la interfaz web. La clave que introduces la almacena DeepSeek Harness (su documentación indica que las claves son de solo escritura y se guardan en `$DSH_HOME/.credentials.yaml`), así que no necesitas una variable de entorno.

1. Haz clic en **More**, en la parte inferior de la barra lateral izquierda, y luego en **Settings**.
   ![Menú More con Settings](/blog-images/using-deepseek-harness-with-payperq/07-settings-menu.png)
2. Abre **Models** y haz clic en **Add model provider**.
3. Cambia la tarjeta a la pestaña **Custom model API** y rellena los campos:
   - **Provider ID:** `payperq`
   - **Display name:** `PayPerQ`
   - **API protocol:** **OpenAI Chat Completions**
   - **Base URL:** `https://api.ppq.ai/v1`
   - **API key:** `<your PayPerQ API key>` (el campo está enmascarado)
   ![Formulario Custom model API rellenado](/blog-images/using-deepseek-harness-with-payperq/09-custom-form-filled.png)
4. En **Models**, haz clic en **Fetch available models**. Se abre una lista con buscador del catálogo de PayPerQ con todos los modelos marcados.
5. Haz clic en **Deselect all**, escribe `deepseek-v4-flash` en el cuadro de búsqueda y marca `deepseek/deepseek-v4-flash`.
   ![Lista Choose models con deepseek/deepseek-v4-flash marcado](/blog-images/using-deepseek-harness-with-payperq/10-choose-models.png)
6. Haz clic en **Update list**. El formulario ahora muestra el modelo `deepseek/deepseek-v4-flash` («DeepSeek V4 Flash 0423»).
7. Haz clic en **Create provider**. La página Models muestra **PayPerQ** con la etiqueta **Custom** junto a la tarjeta de DeepSeek API.
   ![PayPerQ en la página Models](/blog-images/using-deepseek-harness-with-payperq/12-provider-created.png)

> **Nota:** `deepseek/deepseek-v4-flash` cuesta $0.09495 por cada 1M de tokens de entrada y $0.1899 por cada 1M de tokens de salida en el momento de escribir esto. Consulta [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para ver los precios actuales.

> **Nota:** el modelo es un ejemplo. La lista completa de modelos de PayPerQ está en [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). DeepSeek Harness lee ese catálogo mediante **Fetch available models**; en su lista, el modelo `id` es el nombre del modelo que marcas y el `name` del catálogo es la etiqueta que aparece en el selector de modelos. También puedes añadir un ID de modelo manualmente con **Add model**.

### 5. Elige un espacio de trabajo

El cuadro de la sesión no está disponible hasta que se selecciona un espacio de trabajo.

1. Cierra Settings y haz clic en **Choose workspace**, encima del cuadro de mensajes.
2. En **Select Workspace Directory**, haz clic en la carpeta de tu proyecto y luego en **Open**.
   ![Cuadro de diálogo Select Workspace Directory](/blog-images/using-deepseek-harness-with-payperq/13-select-workspace.png)

### 6. Elige el modelo de PayPerQ

Haz clic en **Select model**, en la parte inferior derecha del cuadro de mensajes. La lista muestra un grupo **PayPerQ** con **DeepSeek V4 Flash 0423**. Haz clic en él.

![Selector de modelos mostrando PayPerQ y DeepSeek V4 Flash 0423](/blog-images/using-deepseek-harness-with-payperq/14-model-picker.png)

Ahora el botón muestra **DeepSeek V4 Flash 0423**. Al seleccionar un modelo, este también pasa a ser el predeterminado para las nuevas sesiones.

### 7. Envía un prompt de prueba

Crea un archivo llamado `hello.txt` en la carpeta de tu espacio de trabajo con una línea de texto. Luego escribe este prompt en el cuadro de mensajes y pulsa Enter:

```text
Read hello.txt and tell me what it says.
```

El agente lee el archivo y la respuesta cita su texto, con «Completed» encima.

![El agente lee hello.txt y responde](/blog-images/using-deepseek-harness-with-payperq/15-test-answer.png)

La configuración está completa. Consulta lo que costó cada solicitud en la [página de actividad de tu cuenta de PayPerQ](https://ppq.ai/account-activity). Para usar otro modelo, añádelo en **Settings → Models** editando el proveedor PayPerQ y elígelo en el selector de modelos.

### Solución de problemas

**`Cannot find module '.../node_modules/openai/index.mjs'` con `PI_AI_ERROR` tras enviar un prompt.** Qué ocurrió: el turno falló antes de que saliera ninguna solicitud de DeepSeek Harness. Causa probable: una instalación interrumpida de `npx` dejó un paquete incompleto en la caché de npm. Solución: detén el servidor con Ctrl+C, elimina la carpeta `_npx` en el directorio de caché de npm, ejecuta `npx @deepseek-ai/dsh web --no-open` de nuevo y abre la nueva dirección.

**Fetch available models devuelve 401.** Qué ocurrió: el endpoint rechazó la clave. Causa probable: la clave se escribió mal o fue revocada. Solución: vuelve a pegar la clave desde [ppq.ai/api-docs](https://ppq.ai/api-docs). La documentación de DeepSeek Harness indica que la detección envía `GET {baseURL}/models` con una clave bearer; si la lista sigue vacía, añade el ID del modelo manualmente con **Add model**.

**`UNKNOWN_MODEL`.** Qué ocurrió: el modelo seleccionado no está configurado. Solución: selecciona un modelo configurado en el selector, o añade el modelo que falta al proveedor PayPerQ (documentación de DeepSeek Harness).

**El cuadro de mensajes muestra «Select model» y no acepta texto.** Qué ocurrió: no hay un modelo predeterminado o se eliminó su proveedor (documentación de DeepSeek Harness). Solución: elige un modelo en el selector de modelos.

## ¿Problemas?

Ponte en contacto con nosotros mediante el chatbot de atención al cliente en la esquina inferior derecha del sitio de PayPerQ, en nuestro [canal de Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o en [Discord](https://discord.gg/BmMntEShYg).

Esta guía es de código abierto. Si un paso deja de funcionar, abre [la guía en GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-deepseek-harness-with-payperq.md) y usa el icono del lápiz para proponer una corrección, o [abre una incidencia](https://github.com/PayPerQ/ppq-integration-guides/issues); los cambios se publican después de que un responsable de PayPerQ los revise.
