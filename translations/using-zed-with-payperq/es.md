## ¿Qué es Zed?

[Zed](https://zed.dev) es un editor de código de Zed Industries, diseñado para la velocidad y la colaboración multijugador. Incluye un Agent Panel integrado donde un agente de IA puede leer y editar los archivos de tu proyecto abierto.

Zed te permite añadir tu propio proveedor de modelos: cualquier endpoint compatible con OpenAI con una URL base, un ID de modelo y una clave de API. Esta guía añade PayPerQ de esa manera, para que el Agent Panel funcione con modelos de PayPerQ.

## Configuración paso a paso

### Requisitos previos

- Una cuenta de PayPerQ y una clave de API, que puedes obtener en [ppq.ai/api-docs](https://ppq.ai/api-docs).
- La documentación oficial de Zed indica como plataformas compatibles macOS 12.0 o posterior, Windows 10 (1903+) u 11, y Linux. En Linux, la documentación exige una GPU compatible con Vulkan y un portal de escritorio Secret (el llavero del sistema donde Zed guarda la clave).

### 1. Instalar Zed

Ejecuta un comando en una terminal:

```
curl -f https://zed.dev/install.sh | sh
```

El instalador descarga Zed e imprime `To run Zed from your terminal, you must add ~/.local/bin to your PATH`. Los siguientes pasos inician Zed por su ruta completa, así que puedes ignorar esa línea.

> **macOS:** la documentación de Zed ofrece una descarga desde [zed.dev/download](https://zed.dev/download) o `brew install --cask zed`.

> **Windows:** la documentación de Zed ofrece una descarga desde [zed.dev/download](https://zed.dev/download) o `winget install -e --id ZedIndustries.Zed`.

Comprueba la instalación ejecutando un comando:

```
~/.local/bin/zed --version
```

Imprime una línea que empieza por `Zed` y el número de versión.

### 2. Abrir un proyecto en Zed

Crea una carpeta llamada `demo` en tu carpeta personal y, dentro de ella, un archivo de texto `notes.txt` que contenga la línea `The secret word is pineapple.` Lo usarás para el prompt de prueba del paso 6.

> **Windows:** `~` es tu carpeta de usuario, así que este archivo es `%USERPROFILE%\demo\notes.txt`.

Ejecuta un comando para abrir la carpeta en Zed:

```
~/.local/bin/zed ~/demo
```

> **macOS / Windows:** inicia Zed desde la aplicación instalada y elige **Open Project** en la pantalla de bienvenida; después selecciona la carpeta `demo`.

Responde a los avisos que aparezcan:

1. **Welcome to Zed (solo en el primer inicio).** Elige un tema y un mapa de teclas, o deja los valores predeterminados, y haz clic en **Finish Setup**.
2. **Unrecognized Project / Restricted Mode.** Haz clic en **Trust and Continue**.
   ![Aviso de Restricted Mode para la carpeta de demostración](/blog-images/using-zed-with-payperq/evidence-10-restricted-mode-prompt.png)

Zed abre el proyecto `demo` con `notes.txt` en la lista de archivos.

### 3. Añadir PayPerQ como proveedor

Abre la paleta de comandos, ejecuta **`agent: open settings`** y rellena las pantallas en orden:

1. **Settings → AI.** Junto a **LLM Providers**, haz clic en **Configure**.
   ![Página AI de Settings con la fila LLM Providers](/blog-images/using-zed-with-payperq/01-settings-ai-page.png)
2. **LLM Providers.** Haz clic en **Add Provider** en la parte superior derecha y elige **OpenAI** en *Compatible APIs*.
   ![Menú Add Provider con OpenAI y Anthropic](/blog-images/using-zed-with-payperq/03-add-provider-menu.png)
3. **Add OpenAI-Compatible Provider.** Rellena los campos:
   - **Provider Name:** `PayPerQ`
   - **API URL:** `https://api.ppq.ai/v1`
   - **API Key:** `<your PayPerQ API key>`. El campo está oculto, y el formulario indica que la clave se guarda en el llavero del sistema, no en `settings.json`.
   - **Model Name:** `deepseek/deepseek-v4-flash`
   ![Formulario de proveedor rellenado, con la clave oculta](/blog-images/using-zed-with-payperq/05-add-provider-form-filled.png)
4. **Deja los demás campos como están.** Desplázate hacia abajo: los valores predeterminados del formulario incluyen **Supports tools** y **Supports /chat/completions** marcados.
5. **Haz clic en Save Provider.** PayPerQ aparece ahora en la lista de LLM Providers.
   ![Lista de LLM Providers mostrando PayPerQ](/blog-images/using-zed-with-payperq/07-provider-saved.png)

> **Nota:** `deepseek/deepseek-v4-flash` es un ejemplo. El catálogo de PayPerQ en [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) lista todos los modelos, en un formato distinto al de Zed: el `id` del catálogo es el **Model Name** de Zed. Su precio es $0.09495 por 1M de tokens de entrada y $0.1899 por 1M de tokens de salida en el momento de escribir esto; consulta el catálogo para ver los precios actuales.

> **Nota:** La documentación de Zed dice que "Non-empty environment variables take precedence over keychain values" (las variables de entorno no vacías tienen prioridad sobre los valores del llavero), y que para los proveedores compatibles con OpenAI la variable es el ID del proveedor en mayúsculas más `_API_KEY`. Si hay definida una variable `PAYPERQ_API_KEY`, Zed la usa en lugar de la clave que introdujiste.

### 4. Abrir el Agent Panel y comprobar el modelo

Abre el Agent Panel: haz clic en **Open Agent Panel** en la pantalla de bienvenida. Haz clic en el nombre del modelo en la parte inferior derecha del panel.

El selector lista **PayPerQ** con `deepseek/deepseek-v4-flash` y una marca de verificación al lado. Si hay otro modelo seleccionado, haz clic en `deepseek/deepseek-v4-flash`.

![Selector de modelo con PayPerQ y deepseek/deepseek-v4-flash seleccionados](/blog-images/using-zed-with-payperq/08-model-picker.png)

### 5. Enviar un prompt de prueba

Haz clic en el cuadro de mensaje del Agent Panel, escribe este prompt y pulsa Enter:

```
Read notes.txt and tell me the secret word.
```

El hilo muestra filas de herramientas (una búsqueda de `notes.txt` y luego **Read file** `notes.txt`) y termina con la respuesta **The secret word is pineapple.**

![Agent Panel respondiendo "The secret word is pineapple."](/blog-images/using-zed-with-payperq/09-test-answer.png)

La configuración está completa: el Agent Panel de Zed ahora funciona con PayPerQ. Consulta lo que costó cada solicitud en [ppq.ai/account-activity](https://ppq.ai/account-activity). Los modelos y sus precios están en el catálogo de [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

### Solución de problemas

**Aparece un cuadro de diálogo "Unsupported GPU" al iniciar Zed.** Qué pasó: Zed informa de que "Zed uses Vulkan for rendering and requires a compatible GPU" y de que estás usando una GPU emulada por software. Causa probable: el equipo no tiene una GPU ni un controlador compatibles con Vulkan (la documentación de Zed para Linux indica una GPU compatible con Vulkan como requisito). Solución: instala un controlador Vulkan para tu GPU; el botón **Skip** del cuadro de diálogo continúa con renderizado por software, que según advierte será lento.

**El Agent Panel muestra "Thinking" y una fila de herramienta, y se detiene tras esa fila.** Qué pasó: el modelo inició el turno, llamó a una herramienta y el hilo terminó sin respuesta. Causa probable: el modelo seleccionado no completa el turno de llamada a herramientas en Zed (observado con `qwen/qwen3.7-flash`). Solución: haz clic en el botón de detener y elige otro modelo que incluya `tools` en `supported_parameters` en el catálogo, como `deepseek/deepseek-v4-flash`.

**Aparece un error 401 "Invalid API key" tras enviar un prompt.** Qué pasó: PayPerQ rechazó la clave. Causa probable: la clave se escribió mal en el formulario, o una variable de entorno `PAYPERQ_API_KEY` está anulando la clave guardada. Solución: copia de nuevo la clave desde [ppq.ai/api-docs](https://ppq.ai/api-docs), vuelve a introducirla en **Settings → AI → LLM Providers → PayPerQ** y elimina la variable si la habías definido.

## ¿Problemas?

Ponte en contacto con nosotros a través del chatbot de atención al cliente en la esquina inferior derecha del sitio de PayPerQ, en nuestro [canal de Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o en [Discord](https://discord.gg/BmMntEShYg).

Esta guía es de código abierto. Si un paso deja de funcionar, abre [la guía en GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-zed-with-payperq.md) y usa el icono del lápiz para proponer una corrección, o [abre una incidencia](https://github.com/PayPerQ/ppq-integration-guides/issues); los cambios se publican después de que un responsable de PayPerQ los revise.
