## ¿Qué es VS Code con GitHub Copilot?

Visual Studio Code es un editor de código gratuito de Microsoft (https://code.visualstudio.com) para Linux, macOS y Windows. Su vista Chat, respaldada por GitHub Copilot, te permite hacer preguntas sobre código y ejecutar agentes en el editor.

Además de los modelos de GitHub Copilot, VS Code puede enviar solicitudes de chat a un proveedor de modelos que configures tú mismo. Su documentación describe un proveedor "Custom Endpoint" para cualquier API compatible con OpenAI, que es lo que usarás aquí para conectar PayPerQ.

## Configuración paso a paso

### 1. Requisitos previos

- Una cuenta de PayPerQ y una clave de API, desde [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Visual Studio Code en Linux, macOS o Windows.

### 2. Instalar VS Code

Descarga VS Code desde [code.visualstudio.com](https://code.visualstudio.com) e instálalo.

> **Linux:** la documentación oficial incluye paquetes Debian, RPM y Snap. En Debian o Ubuntu, descarga el archivo `.deb` y ejecuta este comando:

```bash
sudo apt install ./<file>.deb
```

> **macOS / Windows:** usa el instalador de [code.visualstudio.com/download](https://code.visualstudio.com/download).

Inicia VS Code y abre la vista Chat.

### 3. Responder a los diálogos del primer inicio

En el primer inicio, VS Code puede mostrar dos diálogos de bienvenida. No necesitas una cuenta de GitHub para usar PayPerQ.

1. **Welcome to VS Code** te pide iniciar sesión para usar GitHub Copilot. Haz clic en **Continue without Signing In**.
   ![Diálogo de bienvenida que ofrece iniciar sesión](/blog-images/using-vscode-copilot-with-payperq/01-first-run-welcome-dialog.png)
2. **Make It Yours** te pide un tema de color. Elige uno (o conserva el resaltado) y haz clic en **Get Started**.

La vista Chat muestra ahora "Choose how you want to use Copilot" con los botones **Add Models** y **Sign In**.

![Vista Chat con el botón Add Models](/blog-images/using-vscode-copilot-with-payperq/02-welcome-chat-add-models.png)

### 4. Añadir PayPerQ como endpoint personalizado

Haz clic en **Add Models** en la vista Chat (o ejecuta **Chat: Manage Language Models** desde la Paleta de comandos). Se abre el editor Language Models, vacío.

Haz clic en **Add Models** en ese editor y luego elige **Custom Endpoint**. VS Code te pregunta cuatro cosas, en orden:

1. **Group Name**: escribe `PayPerQ` y pulsa Enter. Este es el nombre que aparece en el selector de modelos.
   ![Solicitud del nombre del grupo](/blog-images/using-vscode-copilot-with-payperq/06-group-name-typed.png)
2. **API Key** ("PayPerQ: API Key"): pega `<your PayPerQ API key>` y pulsa Enter. VS Code la guarda por ti y coloca una referencia a ella en el archivo de configuración, de modo que la clave en sí no se escribe allí.
   ![Solicitud de la clave de API](/blog-images/using-vscode-copilot-with-payperq/07-api-key-prompt-empty.png)
3. **API Type**: elige **Chat Completions** (la primera entrada, resaltada).
   ![Solicitud del tipo de API](/blog-images/using-vscode-copilot-with-payperq/08-api-type-prompt.png)
4. VS Code abre `chatLanguageModels.json` con una plantilla de modelo, que rellenarás a continuación.

### 5. Rellenar el modelo

En el archivo `chatLanguageModels.json` que acaba de abrirse, establece los tres valores vacíos de la entrada del modelo: `id`, `name` y `url`. Deja el resto de los campos tal como se generaron. El archivo queda así (la referencia `apiKey` la genera VS Code y será distinta en tu equipo):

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

Guarda el archivo con Ctrl+S (Cmd+S en macOS).

![chatLanguageModels.json con el modelo de PayPerQ](/blog-images/using-vscode-copilot-with-payperq/10-chatLanguageModels-json-filled.png)

> **Nota:** `anthropic/claude-haiku-5.5` es un ejemplo. En el momento de escribir esto cuesta $0.1055 por 1M de tokens de entrada y $0.5275 por 1M de tokens de salida; consulta [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para ver los precios actuales.

> **Nota:** el catálogo completo en https://api.ppq.ai/v1/models usa un formato diferente. Para otro modelo, copia su `id` en el `id` de la entrada y establece `name` con cualquier etiqueta. Mantén el mismo `url`. La documentación de VS Code indica que los agentes necesitan modelos compatibles con tool calling, así que elige un modelo cuyo `supported_parameters` incluya `tools` y establece `toolCalling` en `true`.

> **Nota:** VS Code envía `Authorization: Bearer <apiKey>` de forma predeterminada, y la documentación indica que debe indicarse la URL completa del endpoint, incluida la ruta de la API.

> **Consejo:** puedes reabrir este archivo en cualquier momento con **Chat: Open Language Models (JSON)** en la Paleta de comandos, así que no necesitas saber dónde se encuentra.

### 6. Comprobar que el modelo aparece en la lista

Ejecuta **Chat: Manage Language Models** desde la Paleta de comandos (Ctrl+Shift+P, Cmd+Shift+P en macOS). La lista debe mostrar **Claude Haiku 5.5** con las etiquetas **Tools** y **Vision**.

![Lista de Language Models con Claude Haiku 5.5](/blog-images/using-vscode-copilot-with-payperq/11-language-models-list.png)

### 7. Seleccionar el modelo y enviar un prompt de prueba

1. Haz clic en el selector de modelos de la entrada del Chat (el icono a la derecha de **Agent**). En la pestaña **PayPerQ**, **Claude Haiku 5.5** aparece seleccionado.
   ![Selector de modelos con el grupo PayPerQ](/blog-images/using-vscode-copilot-with-payperq/12-model-picker-payperq.png)
2. Haz clic en la entrada del Chat, escribe el siguiente prompt y pulsa Enter:

```text
Reply with the word OK
```

La vista Chat responde `OK`.

![El Chat responde OK](/blog-images/using-vscode-copilot-with-payperq/13-test-prompt-answer.png)

La configuración está completa. Consulta cuánto costó cada solicitud en [ppq.ai/account-activity](https://ppq.ai/account-activity). Para usar otro modelo, añade una entrada a la lista `models` como en el paso 5 y selecciónalo en el selector de modelos.

### Solución de problemas

**El modelo no aparece en el selector.** Qué ocurrió: VS Code no ha cargado la nueva configuración. Causa probable: el archivo no se guardó. Solución: guarda `chatLanguageModels.json` y, si el modelo sigue sin aparecer, reinicia VS Code, como aconseja la documentación de VS Code.

**Aparece un error de autenticación (401) tras enviar un prompt.** Qué ocurrió: PayPerQ rechazó la clave ("API key not found or has been revoked"). Causa probable: la clave se pegó de forma incorrecta, o no es válida o ha sido revocada. Solución: copia la clave actual desde [ppq.ai/api-docs](https://ppq.ai/api-docs), luego ejecuta **Chat: Manage Language Models** y vuelve a introducirla, o añade el proveedor de nuevo.

**Un agente informa de un problema de modelo o de tool calling.** Qué ocurrió: la documentación de VS Code indica que los agentes requieren modelos compatibles con tool calling. Solución: elige un modelo cuyo `supported_parameters` incluya `tools` en el catálogo y mantén `toolCalling` establecido en `true`.

## ¿Problemas?

Ponte en contacto con nosotros a través del chatbot de atención al cliente situado en la esquina inferior derecha del sitio de PayPerQ, en nuestro [canal de Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o en [Discord](https://discord.gg/BmMntEShYg).

Esta guía es de código abierto. Si un paso ya no funciona, abre [la guía en GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vscode-copilot-with-payperq.md) y usa el icono del lápiz para proponer una corrección, o [abre un issue](https://github.com/PayPerQ/ppq-integration-guides/issues); los cambios se publican después de que un mantenedor de PayPerQ los revise.
