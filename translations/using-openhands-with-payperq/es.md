## ¿Qué es OpenHands?

OpenHands es una plataforma abierta para ejecutar agentes de programación con IA en trabajo de ingeniería real. Según su [documentación](https://docs.openhands.dev/overview/introduction.md), puedes ejecutar agentes en conversaciones, automatizarlos con programaciones y eventos, ampliarlos con skills, plugins y servidores MCP, y usar cualquier LLM.

Agent Canvas es el espacio de trabajo de OpenHands, gratuito y de código abierto, que ejecutas en tu propia máquina. Lo abres en el navegador, eliges una carpeta como espacio de trabajo y chateas con el agente de OpenHands, que puede leer y editar los archivos de esa carpeta. Esta guía instala Agent Canvas con npm y conecta su agente a PayPerQ.

## Configuración paso a paso

### 1. Comprueba los requisitos previos

Necesitas:

- Una cuenta de PayPerQ y una clave de API. Copia la clave desde [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Node.js 24 o posterior y [`uv`](https://docs.astral.sh/uv/getting-started/installation/). La documentación de OpenHands indica que el entorno de ejecución del servidor de agentes local usa `uv`.
- macOS, Linux o Windows con PowerShell o WSL2, que son las configuraciones que la documentación de OpenHands menciona para la instalación con npm.

Comprueba Node.js con este comando:

```bash
node --version
```

La versión que se muestra empieza por `v24` o es superior.

Comprueba `uv` con este comando:

```bash
uv --version
```

Muestra una versión como `uv 0.13.15`.

### 2. Instala Agent Canvas

Instala el paquete de forma global con este comando:

```bash
npm install -g @openhands/agent-canvas
```

npm termina con una línea como `added 468 packages`.

> **Nota:** Es posible que npm muestre advertencias `install-scripts` después del número de paquetes. El paquete está instalado.

### 3. Inicia Agent Canvas

Inicia toda la pila local con este comando:

```bash
agent-canvas
```

La terminal muestra un recuadro titulado `Agent Canvas + Automation Stack` con `Main UI: http://localhost:8000/`. El primer inicio descarga algunas dependencias, así que puede tardar un minuto.

![Banner de inicio de Agent Canvas con la dirección de la interfaz principal](/blog-images/using-openhands-with-payperq/02-agent-canvas-start.png)

Mantén abierta esta terminal mientras uses Agent Canvas. Abre `http://localhost:8000` en tu navegador.

### 4. Crea una carpeta para la prueba

Crea una carpeta llamada `project` en tu carpeta personal y, dentro de ella, un archivo de texto llamado `hello.txt` con esta única línea:

```text
The PayPerQ test file says: pineapple-42
```

Seleccionarás esta carpeta como espacio de trabajo en el paso 6, y el prompt de prueba del paso 8 le pide al agente que lea el archivo.

### 5. Añade PayPerQ en la configuración de primer uso

La primera vez que abres Agent Canvas aparece un asistente de configuración. Responde a sus indicaciones en orden:

1. **Help improve OpenHands.** La pantalla pregunta si quieres enviar datos de uso anónimos y tiene la casilla marcada. Deja la casilla marcada o desmárcala, y haz clic en **Confirm preferences**.
2. **Choose your agent.** **OpenHands** está seleccionado. Haz clic en **Next**.
3. **Set up your LLM.** El formulario se abre en la pestaña **Basic**. Haz clic en la pestaña **Advanced**.
   ![Pantalla Set up your LLM con la pestaña Advanced seleccionada](/blog-images/using-openhands-with-payperq/05-set-up-llm-advanced-empty.png)
4. **Authentication.** Deja **API key**.
5. **Custom Model.** Sustituye el texto por `openai/moonshotai/kimi-k3.1-pro`.
6. **Base URL.** Escribe `https://api.ppq.ai/v1`.
7. **API Key.** Pega `<your PayPerQ API key>`. El campo muestra puntos, no la clave.
   ![Pestaña Advanced completada con el modelo de PayPerQ, la URL base y una clave de API enmascarada](/blog-images/using-openhands-with-payperq/06-set-up-llm-advanced-filled.png)
8. Haz clic en **Next**.
9. **Say hello.** La última pantalla ofrece un primer mensaje y plantillas de flujo de trabajo. Haz clic en **Close**. Enviarás tu primer mensaje en el paso 8.

Aparece la pantalla de inicio con el texto "What do you want to work on?".

![Pantalla de inicio de Agent Canvas](/blog-images/using-openhands-with-payperq/08-home-screen.png)

> **Nota:** El ID del modelo tiene dos partes. `openai/` le indica a Agent Canvas que se comunique con un endpoint compatible con OpenAI. `moonshotai/kimi-k3.1-pro` es el `id` del modelo en el catálogo de PayPerQ en [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Nota:** En el JSON del catálogo, el campo `id` es la parte posterior a `openai/`; revisa los campos `pricing` y `supported_parameters`. `kimi-k3.1-pro` es un ejemplo; cualquier modelo del catálogo que incluya `tools` en `supported_parameters` se puede usar de la misma manera.

> **Nota:** En el momento de escribir esto, `moonshotai/kimi-k3.1-pro` cuesta $2.11 por cada 1M de tokens de entrada y $10.55 por cada 1M de tokens de salida. Consulta [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para ver los precios actuales.

### 6. Selecciona el espacio de trabajo

El agente trabaja en la carpeta que abres como su espacio de trabajo. Elige una opción del menú y responde a los cuadros de diálogo en orden:

1. Debajo del cuadro de mensajes de la pantalla de inicio, haz clic en **Open Workspace**.
2. En el cuadro de diálogo **Open Workspace**, abre la lista **Select a workspace** y elige **+ Add Workspace**.
3. En el cuadro de diálogo **Add workspaces**, haz doble clic en la carpeta `project` del paso 4 para abrirla.
   ![Cuadro de diálogo Add workspaces con la lista de carpetas de la carpeta personal](/blog-images/using-openhands-with-payperq/09-add-workspace-dialog.png)
4. Haz clic en **Add this directory**.
5. De vuelta en **Open Workspace**, la lista ahora muestra `project`. Selecciónalo y haz clic en **Confirm**.

Aparece un chip `project` debajo del cuadro de mensajes.

![Pantalla de inicio con el espacio de trabajo del proyecto seleccionado](/blog-images/using-openhands-with-payperq/10-workspace-selected.png)

### 7. Comprueba el modelo activo

Haz clic en el nombre del modelo dentro del cuadro de mensajes (`kimi-k3.1-pro`). Se abre un menú con **LLM PROFILE** a la derecha. Debe mostrar `kimi-k3.1-pro` con `openai/moonshotai/kimi-k3.1-pro` debajo y una marca de verificación.

![Menú de modelos con el perfil solar-mini-4-5 y openai/upstage/solar-mini-4-5](/blog-images/using-openhands-with-payperq/11-llm-profile-check.png)

Pulsa Escape para cerrar el menú.

### 8. Envía un prompt de prueba

Haz clic en el cuadro de mensajes, escribe este prompt y pulsa el botón de la flecha para enviarlo:

```text
Read the file hello.txt and tell me exactly what it says.
```

Se abre una conversación. El agente muestra una acción `Read hello.txt` y responde con la línea `The PayPerQ test file says: pineapple-42`.

![Conversación en la que el agente leyó hello.txt y respondió con su contenido](/blog-images/using-openhands-with-payperq/13-test-answer.png)

La configuración está completa: OpenHands responde a través de PayPerQ. Consulta cuánto cuestan las solicitudes en [ppq.ai/account-activity](https://ppq.ai/account-activity).

> **Consejo:** Para usar otro modelo de PayPerQ, abre **Agents**, haz clic en **Edit** en el perfil `default`, haz clic en el lápiz junto al perfil de LLM y cambia **Custom Model** en la pestaña **Advanced**. La documentación de OpenHands aconseja usar "the strongest model you can afford for long-running or high-stakes tasks" (el modelo más potente que puedas permitirte para tareas de larga duración o de alto riesgo).

### Solución de problemas

**`agent-canvas: command not found` después de la instalación.** Qué ocurrió: el shell no encuentra el comando que instaló npm. Causa probable: la terminal se abrió antes de la instalación, o el directorio global `bin` de npm no está en tu `PATH`. Solución: abre una terminal nueva y vuelve a ejecutar `agent-canvas`.

**El inicio falla y menciona `uv` o `uvx`.** Qué ocurrió: Agent Canvas usa `uv` para ejecutar su servidor de agentes local. Causa probable: `uv` no está instalado. Solución: instálalo desde la [guía de instalación de uv](https://docs.astral.sh/uv/getting-started/installation/), abre una terminal nueva, comprueba `uv --version` y vuelve a ejecutar `agent-canvas`.

**El inicio indica que el puerto 8000 ya está en uso.** Qué ocurrió: otro programa usa el puerto. Solución: ejecuta `agent-canvas --port 3000` y abre `http://localhost:3000`.

**Una conversación falla antes de que el agente responda, con un error de autenticación o de modelo.** Qué ocurrió: el perfil de LLM envió una solicitud que PayPerQ o Agent Canvas rechazaron. Causa probable: falta la clave de API o está mal escrita, el ID del modelo no empieza por `openai/`, o la Base URL es incorrecta. Solución: abre **Agents**, haz clic en **Edit** en el perfil `default`, haz clic en el lápiz junto al perfil de LLM y comprueba **Custom Model** (`openai/moonshotai/kimi-k3.1-pro`), **Base URL** (`https://api.ppq.ai/v1`) y la clave de [ppq.ai/api-docs](https://ppq.ai/api-docs). Inicia una conversación nueva después de guardar.

**`LLM Provider NOT provided`.** Qué ocurrió: el nombre del modelo no incluye información del proveedor. Causa probable: a **Custom Model** le falta el prefijo `openai/`. Solución: configúralo como `openai/` seguido del ID del modelo de PayPerQ, por ejemplo `openai/moonshotai/kimi-k3.1-pro`.

## ¿Tienes problemas?

Contáctanos a través del chatbot de atención al cliente que aparece en la esquina inferior derecha del sitio de PayPerQ, en nuestro [canal de Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o en [Discord](https://discord.gg/BmMntEShYg).

Esta guía es de código abierto. Si un paso deja de funcionar, abre [la guía en GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-openhands-with-payperq.md) y usa el icono del lápiz para proponer una corrección, o [abre un issue](https://github.com/PayPerQ/ppq-integration-guides/issues); los cambios se publican después de que un responsable de PayPerQ los revise.
