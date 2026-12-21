## ¿Qué es Open Interpreter?

Open Interpreter es un agente de programación de terminal de código abierto. Puede inspeccionar tu repositorio, editar archivos, ejecutar comandos, revisar diffs y retomar el trabajo más tarde.

Funciona con muchos proveedores de modelos. Eliges el proveedor y el modelo en su archivo de configuración o con el comando `/model`, y te pregunta antes de realizar acciones que necesiten más acceso que el espacio de trabajo. Esta guía añade PayPerQ como proveedor personalizado compatible con OpenAI, de modo que pagas por solicitud en lugar de mediante un plan.

## Configuración paso a paso

### 1. Requisitos previos

- Una cuenta de PayPerQ y una clave de API. Copia la clave desde [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux o Windows. La documentación indica macOS, una distribución Linux reciente de 64 bits y Windows con PowerShell (WSL también es compatible).

### 2. Instalar Open Interpreter

Ejecuta el instalador en una terminal:

```bash
curl -fsSL https://www.openinterpreter.com/install | sh
```

El instalador descarga la versión para tu plataforma y añade `~/.local/bin` a tu PATH mediante el perfil de tu shell.

> **Perfil del shell:** en macOS el shell predeterminado es zsh y el perfil es `~/.zshrc`; en la mayoría de las distribuciones de Linux es bash y `~/.bashrc`; en Windows, PowerShell carga el archivo indicado por `$PROFILE`. Abre una terminal nueva después de editarlo.

> **Windows:** la documentación oficial instala desde PowerShell con `irm https://www.openinterpreter.com/install.ps1 | iex`.

Abre una terminal nueva y ejecuta un comando para comprobar la instalación:

```bash
interpreter --version
```

Deberías ver `interpreter 0.0.71` (o una versión más reciente).

![Versión mostrada por interpreter --version](/blog-images/using-open-interpreter-with-payperq/01-install-version.png)

### 3. Añadir PayPerQ como proveedor

Open Interpreter lee su configuración de `~/.openinterpreter/config.toml`. Edita este archivo (créalo si no existe) y añade las líneas siguientes justo al principio, por encima de cualquier encabezado `[section]` que ya haya en el archivo:

```toml
model_provider = "ppq"
model = "moonshotai/kimi-k3.1-pro"

[model_providers.ppq]
name = "PayPerQ"
base_url = "https://api.ppq.ai"
env_key = "PPQ_API_KEY"
wire_api = "chat"
```

> **Windows:** `~` es tu carpeta de usuario, por lo que este archivo es `%USERPROFILE%\.openinterpreter\config.toml`.

> **Nota:** `moonshotai/kimi-k3.1-pro` es un ejemplo. El valor de `model` es el campo `id` de una entrada del catálogo completo en [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). El formato del catálogo es distinto del de Open Interpreter: solo copias su `id` en `model`. En el momento de redactar esta guía, este modelo cuesta $0.03165 por 1M de tokens de entrada y $0.13715 por 1M de tokens de salida; consulta el catálogo para ver los precios actuales.

`env_key` indica la variable de entorno de la que Open Interpreter lee la clave, y `wire_api = "chat"` es el ajuste que da la documentación para los proveedores compatibles con OpenAI de chat completions.

### 4. Configurar tu clave de API de PayPerQ

Ejecuta un comando que guarde tu clave en la variable `PPQ_API_KEY` indicada por `env_key`. Ejecútalo en la misma ventana de terminal desde la que iniciarás Open Interpreter en el paso siguiente:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

La variable ya está definida en esta ventana de terminal, y Open Interpreter la lee a través de `env_key` cuando lo inicies en el paso siguiente.

> **Windows:** en PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` define la variable solo para la ventana actual. Para conservarla en las ventanas nuevas, ejecuta `setx PPQ_API_KEY "<your PayPerQ API key>"` y abre una terminal nueva.

### 5. Iniciar Open Interpreter en una carpeta de proyecto

Ejecuta un comando para ir a una carpeta que contenga un archivo que puedas leer sin riesgo y luego inicia el agente:

```bash
cd /path/to/your/project
```

```bash
interpreter
```

Responde a las preguntas en orden:

1. **Trust this folder?** (¿Confiar en esta carpeta?) Elige **1. Trust and continue** y pulsa Enter.

Deberías llegar a la pantalla principal, cuyo encabezado indica `model:     ppq moonshotai/kimi-k3.1-pro`.

![Pantalla principal de Open Interpreter mostrando el proveedor ppq y el modelo](/blog-images/using-open-interpreter-with-payperq/06-main-screen.png)

> **Nota:** puede aparecer una línea al pie como `2 warnings · f2 to view` bajo el prompt; pulsa F2 para leer las advertencias.

### 6. Comprobar el proveedor y el modelo

Escribe esto en el prompt y pulsa Enter:

```text
/status
```

El cuadro de estado debe mostrar `Model: moonshotai/kimi-k3.1-pro` y `Model provider: ppq`.

![La salida de /status con el modelo y el proveedor](/blog-images/using-open-interpreter-with-payperq/09-status.png)

### 7. Enviar un prompt de prueba

Escribe una petición que haga que el agente lea un archivo de la carpeta. Este ejemplo supone que hay un archivo `hello.txt` en la carpeta del proyecto:

```text
Read hello.txt and tell me the secret word
```

Si Open Interpreter pregunta `Would you like to run the following command?` para leer el archivo, elige **1. Yes, proceed (y)**.

El agente lee el archivo y responde desde el modelo de PayPerQ, por ejemplo `The secret word is pineapple.` cuando `hello.txt` contiene esa frase.

![Open Interpreter leyendo hello.txt y respondiendo](/blog-images/using-open-interpreter-with-payperq/12-answer.png)

Tu configuración está completa. Ejecuta `/status` de nuevo para ver el uso de tokens de la sesión y abre [ppq.ai/account-activity](https://ppq.ai/account-activity) para ver el coste de cada solicitud. Cambia `model` en `~/.openinterpreter/config.toml` para usar otro modelo del catálogo.

### Solución de problemas

**`interpreter: command not found` después de la instalación.** Qué ocurrió: la terminal aún no tiene `~/.local/bin` en su PATH. Causa probable: la terminal se abrió antes de que el instalador editara el perfil de tu shell. Solución: abre una terminal nueva y ejecuta `interpreter --version` de nuevo.

**Aparece una pantalla de inicio de sesión ("Sign in with ChatGPT" / "Provide your own API key") en lugar de la pantalla principal.** Qué ocurrió: no se detectó el proveedor PayPerQ. Solución: abre `~/.openinterpreter/config.toml` y comprueba que contiene el bloque de proveedor del paso 3. En TOML, una clave escrita debajo de un encabezado `[section]` pertenece a esa sección, por lo que las líneas `model_provider` y `model` deben estar al principio del archivo, por encima de cualquier `[section]`. Luego inicia `interpreter` de nuevo.

## ¿Problemas?

Contáctanos a través del chatbot de atención al cliente en la esquina inferior derecha del sitio de PayPerQ, en nuestro [canal de Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o en [Discord](https://discord.gg/BmMntEShYg).

Esta guía es de código abierto. Si algún paso deja de funcionar, abre [la guía en GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-open-interpreter-with-payperq.md) y usa el icono del lápiz para proponer una corrección, o [abre una incidencia](https://github.com/PayPerQ/ppq-integration-guides/issues); los cambios se publican después de que un responsable de PayPerQ los revise.
