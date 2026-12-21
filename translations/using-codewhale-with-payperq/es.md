## ¿Qué es Codewhale?

[Codewhale](https://codewhale.net) es un agente de programación de código abierto, escrito en Rust, para tu escritorio y tu terminal. Su sitio web lo describe como compatible con cualquier modelo: puedes usar un proveedor integrado, cualquier endpoint compatible con OpenAI o un modelo en tu propia máquina, y cambiar de modelo entre un turno y otro. Se ejecuta en tu repositorio y no necesita una cuenta de Codewhale.

PayPerQ expone una API compatible con OpenAI, así que Codewhale puede usarla como su proveedor de modelos. Esta guía usa la aplicación de terminal y su proveedor integrado `openai` apuntando a `https://api.ppq.ai/v1`.

## Configuración paso a paso

### 1. Requisitos previos

- Una cuenta de PayPerQ y una clave de API. Abre [ppq.ai/api-docs](https://ppq.ai/api-docs) para copiar la clave del cuadro "Your API Key".
- macOS 13 o posterior, Linux x64 o Windows (aplicación de terminal) para Codewhale, según su [página de instalación](https://codewhale.net/en/install).

### 2. Instalar Codewhale

Ejecuta este comando en una terminal:

```bash
curl -fsSL https://codewhale.net/install.sh | sh
```

El instalador coloca el comando `codewhale` en `~/.local/bin`. Si después no se encuentra el comando, consulta la sección Solución de problemas.

> **Perfil del shell:** en macOS el shell predeterminado es zsh y el perfil es `~/.zshrc`; en la mayoría de las distribuciones de Linux es bash y `~/.bashrc`; en Windows, PowerShell carga el archivo indicado por `$PROFILE`. Abre una terminal nueva después de editarlo.

> **Windows:** la página de instalación de Codewhale indica este comando para PowerShell: `winget install --id HunterBown.CodeWhale --exact --source winget`. Cierra la ventana, vuelve a abrir PowerShell y continúa con el siguiente comando.

Abre una terminal nueva y ejecuta este comando para comprobar la instalación:

```bash
codewhale --version
```

Imprime `codewhale 0.10.5` seguido de un identificador de commit corto entre paréntesis (el número puede ser más reciente).

### 3. Apuntar Codewhale a PayPerQ

Ejecuta estos comandos uno tras otro. Cada uno escribe un ajuste en el archivo de configuración de Codewhale e imprime `set <key>`.

Ejecuta un comando para usar el proveedor integrado compatible con OpenAI:

```bash
codewhale config set provider openai
```

Ejecuta un comando para establecer el endpoint de PayPerQ:

```bash
codewhale config set providers.openai.base_url https://api.ppq.ai/v1
```

Ejecuta un comando para establecer el modelo:

```bash
codewhale config set default_text_model moonshotai/kimi-k3.1-pro
```

> **Nota:** en el momento de escribir esto, `moonshotai/kimi-k3.1-pro` cuesta $2.11 por 1 M de tokens de entrada y $10.55 por 1 M de tokens de salida. Consulta [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para ver los precios actuales.

> **Nota:** este es solo un modelo de ejemplo. El catálogo en [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) lista en su campo `id` todos los ID de modelo que puedes usar; Codewhale toma ese ID como nombre del modelo. Elige uno cuyos `supported_parameters` incluyan `tools`, porque el agente de Codewhale llama a herramientas.

Ejecuta un comando para guardar tu clave en el archivo de configuración de Codewhale. Sustituye el marcador de posición por tu clave:

```bash
codewhale config set providers.openai.api_key "<your PayPerQ API key>"
```

Imprime `set providers.openai.api_key` sin mostrar la clave.

> **Nota:** Codewhale busca una clave en este orden y gana la primera coincidencia: `--api-key` en la línea de comandos, `api_key` en `~/.codewhale/config.toml`, el almacén de secretos escrito por `codewhale auth set` y, por último, la variable de entorno del proveedor (`OPENAI_API_KEY`). Según la documentación, exportar una variable de entorno nueva no reemplaza una clave guardada antes.

### 4. Comprobar el proveedor y el modelo activos

Ejecuta un comando para ver qué fuente usa Codewhale para la clave:

```bash
codewhale auth status --provider openai
```

Debes ver `route: https://api.ppq.ai/v1`, `model: moonshotai/kimi-k3.1-pro` y `active source: config`, seguidos de los últimos cuatro caracteres de tu clave.

### 5. Iniciar Codewhale y enviar un prompt de prueba

Ve a una carpeta de proyecto (no hace falta un repositorio git) y ejecuta un comando para iniciar Codewhale:

```bash
codewhale
```

Cuando Codewhale arranque, sigue estos pasos en orden:

1. **Trust this workspace?** Si Codewhale pregunta si debe trabajar con las instrucciones y los archivos de la carpeta, pulsa **1** (confiar y continuar).
   ![Codewhale pidiendo confiar en el espacio de trabajo](/blog-images/using-codewhale-with-payperq/19-trust-workspace.png)
2. Se abre el cuadro de entrada y el pie de página situado debajo muestra `OpenAI-compatible · moonshotai/kimi-k3.1-pro`. Escribe este comando en el cuadro de entrada y pulsa Enter:

   ```text
   /status
   ```

   La línea `Route:` debe mostrar `openai · moonshotai/kimi-k3.1-pro`.

   ![Codewhale /status mostrando la ruta](/blog-images/using-codewhale-with-payperq/21-status.png)
3. Escribe este prompt en el cuadro de entrada y pulsa Enter, sustituyendo `calc.py` por un archivo pequeño de tu carpeta:

   ```text
   Read calc.py and tell me in one sentence what it does. Do not edit anything.
   ```

   Codewhale lee el archivo y responde en el chat con una descripción de una frase.

   ![Codewhale respondiendo a través de PayPerQ](/blog-images/using-codewhale-with-payperq/22-test-prompt-answer.png)

La configuración está completa. Consulta el uso y el costo de cada solicitud en [ppq.ai/account-activity](https://ppq.ai/account-activity). Para elegir otro modelo, ejecuta `codewhale config set default_text_model <model ID>` con un ID del catálogo, o escribe `/model` dentro de Codewhale (la documentación de Codewhale indica `/model` para elegir el modelo en una sesión).

### Solución de problemas

**`codewhale: command not found` después de la instalación.** Qué ocurrió: el shell desde el que instalaste no ha recogido la línea del PATH. Causa probable: el instalador añadió `~/.local/bin` al archivo de inicio de tu shell, que los shells ya abiertos no vuelven a leer. Solución: abre una terminal nueva, o ejecuta `export PATH="$HOME/.local/bin:$PATH"; hash -r` en el mismo shell, como indica la página de instalación.

**El pie de página muestra `model not connected` y los mensajes quedan en cola.** Qué ocurrió: Codewhale no tiene clave para la ruta activa. Causa probable: la clave se guardó con `codewhale auth set`, que un endpoint personalizado del proveedor `openai` no utiliza. Solución: guarda la clave en el archivo de configuración con `codewhale config set providers.openai.api_key "<your PayPerQ API key>"` y reinicia Codewhale.

**`401 Invalid API key` después de enviar un prompt.** Qué ocurrió: PayPerQ rechazó la clave. Causa probable: una clave mal escrita, o una clave distinta guardada en una fuente de mayor prioridad (consulta la Nota del paso 3). Solución: ejecuta `codewhale auth status --provider openai` para ver qué fuente está activa y luego vuelve a guardar la clave correcta o borra la almacenada con `codewhale auth clear --provider openai`.

## ¿Problemas?

Contáctanos a través del chatbot de atención al cliente situado en la esquina inferior derecha del sitio de PayPerQ, en nuestro [canal de Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o en [Discord](https://discord.gg/BmMntEShYg).

Esta guía es de código abierto. Si un paso deja de funcionar, abre [la guía en GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-codewhale-with-payperq.md) y usa el icono del lápiz para proponer una corrección, o [abre un issue](https://github.com/PayPerQ/ppq-integration-guides/issues); los cambios se publican después de que un responsable de PayPerQ los revise.
