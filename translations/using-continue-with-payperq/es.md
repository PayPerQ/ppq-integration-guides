## ¿Qué es Continue?

Continue es un agente de programación de código abierto de Continue Dev, Inc. Está disponible como CLI (`cn`), como extensión de VS Code y como plugin de JetBrains, y la CLI es el mismo agente que impulsa las extensiones para IDE, pero se ejecuta en tu terminal. Puede editar archivos, ejecutar comandos y resolver tareas de varios pasos.

Esta guía usa la CLI de Continue. Añades PayPerQ como proveedor de modelos compatible con OpenAI en `~/.continue/config.yaml`, de modo que cada solicitud se factura a tu saldo de PayPerQ.

## Configuración paso a paso

### 1. Requisitos previos

- Una cuenta de PayPerQ y una clave de API. Copia la clave desde [ppq.ai/api-docs](https://ppq.ai/api-docs) (puedes crear más claves en [ppq.ai/api-keys](https://ppq.ai/api-keys)).
- macOS, Linux o Windows. La documentación de Continue ofrece un comando de instalación para cada sistema.
- Se necesita Node.js 20 o superior para la instalación mediante npm. El instalador de shell del siguiente paso instala el propio Node.js si no lo tienes.

### 2. Instala la CLI de Continue

Ejecuta este comando en una terminal:

```bash
curl -fsSL https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.sh | bash
```

Cuando termine, verás `==> Continue CLI installation complete!` y `==> Ready! Run: cn --help`.

![Instalador de Continue CLI finalizado](/blog-images/using-continue-with-payperq/01-install-script.png)

> **Perfil de shell:** en macOS el shell predeterminado es zsh y el perfil es `~/.zshrc`; en la mayoría de las distribuciones de Linux es bash y `~/.bashrc`; en Windows, PowerShell carga el archivo indicado por `$PROFILE`. Abre una nueva terminal después de editarlo.

> **Windows:** la documentación de Continue ofrece en su lugar este comando de PowerShell: `irm https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.ps1 | iex`

> **Alternativa:** si ya tienes Node.js 20 o superior, `npm i -g @continuedev/cli` instala la misma CLI en cualquier plataforma.

Abre una nueva terminal y comprueba la instalación ejecutando:

```bash
cn --version
```

Muestra un número de versión, por ejemplo `1.5.47`.

![Salida de cn --version](/blog-images/using-continue-with-payperq/02-cn-version.png)

### 3. Guarda tu clave de API de PayPerQ

Continue lee las referencias `${{ secrets.NAME }}` desde un archivo `.env`, de modo que la clave no queda en el archivo de configuración. Primero crea la carpeta ejecutando:

```bash
mkdir -p ~/.continue
```

Luego crea el archivo `~/.continue/.env` con este contenido:

```
PPQ_API_KEY=<your PayPerQ API key>
```

> **Windows:** `~` es tu carpeta de usuario, así que este archivo es `%USERPROFILE%\.continue\.env`.

> **Nota:** la documentación de Continue indica que resuelve `${{ secrets.X }}` a partir de estas fuentes, por orden: el `.env` del espacio de trabajo, el `.continue/.env` del espacio de trabajo, el `~/.continue/.env` global y, por último, las variables de entorno del proceso. Un `PPQ_API_KEY` definido en una fuente anterior tiene prioridad sobre este archivo.

### 4. Añade PayPerQ como proveedor de modelos

Crea el archivo `~/.continue/config.yaml` con este contenido:

```yaml
name: PayPerQ
version: 0.0.1
schema: v1

models:
  - name: Kimi K3.1 Pro
    provider: openai
    model: moonshotai/kimi-k3.1-pro
    apiBase: https://api.ppq.ai/v1
    apiKey: ${{ secrets.PPQ_API_KEY }}
```

> **Windows:** la documentación de Continue indica que la ubicación en Windows es `%USERPROFILE%\.continue\config.yaml`.

`provider: openai` con `apiBase` es la forma documentada por Continue de usar un proveedor compatible con la API de OpenAI. `model` es el ID del modelo del catálogo de PayPerQ y `name` es la etiqueta que muestra Continue.

> **Nota:** en el momento de escribir esto, `moonshotai/kimi-k3.1-pro` cuesta $2.11 por 1M de tokens de entrada y $10.55 por 1M de tokens de salida. Consulta [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para ver los precios actuales.

### 5. Elige un modelo

La línea `model` del paso 4 es el modelo que usa Continue. Es una entrada de ejemplo; la lista completa de modelos es el catálogo en [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). El formato del catálogo es distinto del de Continue: copia el `id` de una entrada del catálogo en `model` y su `name` (o cualquier etiqueta que prefieras) en `name`. Añade un bloque `- name:` más bajo `models:` por cada modelo adicional.

### 6. Inicia Continue con tu configuración

Ve a una carpeta de proyecto y ejecuta:

```bash
cd /path/to/your/project
```

Luego inicia Continue con tu archivo de configuración:

```bash
cn --config ~/.continue/config.yaml
```

Se abre el banner de Continue y muestra `Config: PayPerQ` y `Model: Kimi K3.1 Pro`.

![Continue CLI iniciado con la configuración de PayPerQ](/blog-images/using-continue-with-payperq/06-cn-mistral-nemo.png)

> **Nota:** inicia `cn` con `--config ~/.continue/config.yaml` para cargar esta configuración de PayPerQ. Si ejecutas solo `cn`, te pide una clave de API de Anthropic (consulta Solución de problemas).

### 7. Comprueba el modelo activo

En el prompt de Continue, escribe **/model** y pulsa Enter. La lista muestra `Kimi K3.1 Pro ✔`. Pulsa Esc para cerrarla.

![La lista de /model mostrando Mistral Nemo](/blog-images/using-continue-with-payperq/08-slash-model.png)

### 8. Envía un prompt de prueba

Escribe este prompt y pulsa Enter:

```
Reply with the word OK
```

El modelo responde `OK` en el chat.

![Mistral Nemo respondiendo al prompt de prueba](/blog-images/using-continue-with-payperq/10-test-answer.png)

La configuración está completa: Continue ahora envía tus prompts a PayPerQ. Consulta cuánto costó cada solicitud en [ppq.ai/account-activity](https://ppq.ai/account-activity). Para usar otro modelo, cambia `model` en `~/.continue/config.yaml` y vuelve a iniciar `cn`. Escribe `/exit` para salir de Continue.

### Solución de problemas

**`Missing required dependencies: unzip. Please install them first.` durante la instalación.** Qué pasó: el script de instalación necesita `unzip` y se detuvo. Causa probable: `unzip` no está instalado en esta máquina Linux. Solución: instala `unzip` con tu gestor de paquetes y vuelve a ejecutar el comando de instalación.

**`To get started, enter your Anthropic API key.` al iniciar `cn`.** Qué pasó: `cn` inició su prompt de primera ejecución en lugar de cargar tu configuración de PayPerQ. Causa probable: ejecutaste `cn` sin más. Solución: pulsa Ctrl+C y luego inícialo con `cn --config ~/.continue/config.yaml`.

**`Model Capability Warning` ("not recommended for use with cn") bajo el banner.** Qué pasó: `cn` marca el modelo de `config.yaml` como no recomendado por su razonamiento y su uso de herramientas limitados. Causa probable: se eligió un modelo pequeño (esto apareció con `upstage/solar-mini-4-5`). Solución: elige otro modelo en `config.yaml`, como `moonshotai/kimi-k3.1-pro`.

**Una solicitud falla con un error 401 o "Invalid API key".** Qué pasó: PayPerQ rechazó la clave. Causa probable: la clave en `~/.continue/.env` tiene un error tipográfico o caracteres de más, o la sobrescribe un `PPQ_API_KEY` definido en una fuente que Continue lee antes (un `.env` del espacio de trabajo, un `.continue/.env` del espacio de trabajo o el entorno de tu proceso). Solución: vuelve a copiar la clave desde [ppq.ai/api-docs](https://ppq.ai/api-docs) y elimina o corrige cualquier otro `PPQ_API_KEY`.

## ¿Problemas?

Contáctanos a través del chatbot de atención al cliente en la esquina inferior derecha del sitio de PayPerQ, en nuestro [canal de Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o en [Discord](https://discord.gg/BmMntEShYg).

Esta guía es de código abierto. Si algún paso deja de funcionar, abre [la guía en GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-continue-with-payperq.md) y usa el icono del lápiz para proponer una corrección, o [abre una incidencia](https://github.com/PayPerQ/ppq-integration-guides/issues); los cambios se publican después de que un responsable de PayPerQ los revise.
