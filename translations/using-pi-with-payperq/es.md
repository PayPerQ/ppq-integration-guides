## ¿Qué es Pi?

Pi es un agente de programación para terminal de Earendil Inc. (https://pi.dev). Lo inicias en la carpeta de un proyecto, escribes una tarea y lee archivos, busca, ejecuta comandos y edita archivos mostrando cada acción.

Pi se conecta a los modelos mediante proveedores. Además de sus proveedores integrados, puede usar cualquier endpoint que hable una API que ya admite, como una compatible con OpenAI, que es como esta guía lo conecta a PayPerQ.

## Configuración paso a paso

### 1. Requisitos previos

- Una cuenta de PayPerQ y una clave de API: copia la clave desde [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Node.js 22.19 o posterior. La documentación de Pi lo indica como requisito, y el instalador del paso siguiente puede instalarlo si falta.
- macOS, Linux o Windows: la documentación de Pi ofrece un instalador para cada uno.

### 2. Instalar Pi

Ejecuta el instalador en una terminal:

```bash
curl -fsSL https://pi.dev/install.sh | sh
```

El instalador hace algunas preguntas:

1. **Install Node.js?** Si falta Node.js 22.19 o posterior, el instalador se ofrece a instalarlo. Pulsa Enter para aceptar.
2. **Install Pi?** Muestra `Pi will install to ~/.pi/agent/bin/pi` (con tu carpeta personal escrita completa). Pulsa Enter para aceptar el valor predeterminado `y`.
3. **Add Pi to your PATH?** El instalador se ofrece a añadir `~/.pi/agent/bin` al perfil de tu shell. Pulsa Enter para aceptar.
   ![El instalador pregunta si añadir Pi al PATH](/blog-images/using-pi-with-payperq/05-installer-path-prompt.png)
4. **Start pi now?** Escribe **n** y pulsa Enter; primero configurarás PayPerQ.

> **Perfil del shell:** en macOS el shell predeterminado es zsh y el perfil es `~/.zshrc`; en la mayoría de las distribuciones de Linux es bash y `~/.bashrc`; en Windows, PowerShell carga el archivo indicado por `$PROFILE`. Abre una terminal nueva después de editarlo.

> **Windows:** la documentación de Pi ofrece este instalador para Windows: `powershell -c "irm https://pi.dev/install.ps1 | iex"`.

Abre una terminal nueva y ejecuta la comprobación de versión:

```bash
pi --version
```

Muestra un número de versión, por ejemplo `1.10.0`.

> **Alternativa:** con Node.js 22.19 o posterior puedes instalar desde npm en su lugar: `npm install -g --ignore-scripts @earendil-works/pi-coding-agent`.

### 3. Añadir PayPerQ como proveedor

Crea el archivo `~/.pi/agent/models.json` (crea la carpeta `~/.pi/agent` si no existe) con este contenido:

```json
{
  "providers": {
    "ppq": {
      "name": "PayPerQ",
      "baseUrl": "https://api.ppq.ai/v1",
      "api": "openai-completions",
      "models": [
        { "id": "upstage/solar-mini-4-5", "name": "Solar Mini 4.5" },
        { "id": "openai/gpt-oss-20b", "name": "GPT-OSS 20B" }
      ]
    }
  }
}
```

> **Windows:** `~` es tu carpeta de usuario, por lo que este archivo es `%USERPROFILE%\.pi\agent\models.json`.

> **Nota:** `upstage/solar-mini-4-5` cuesta $0.01055 por 1M de tokens de entrada y $0.0422 por 1M de tokens de salida en el momento de escribir esto. Consulta [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para ver los precios actuales.

> **Nota:** los dos modelos son ejemplos. El formato `models.json` de Pi es distinto del catálogo de PayPerQ en [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models): copia el `id` de un modelo del catálogo en `id` y elige el `name` que prefieras. Elige modelos cuyos `supported_parameters` incluyan `tools`, porque el agente de Pi usa llamadas a herramientas.

`ppq` es el ID del proveedor que usarás en el paso siguiente. `api` le indica a Pi que envíe solicitudes de chat completion al estilo OpenAI a `baseUrl`.

### 4. Guardar tu clave de API de PayPerQ

Ejecuta un comando que guarde la clave para el proveedor `ppq`:

```bash
pi auth login ppq --api-key
```

1. **Enter API key:** pega `<your PayPerQ API key>` y pulsa Enter. No se muestra nada mientras escribes o pegas.
   ![Pi solicita la clave de API, con la entrada oculta](/blog-images/using-pi-with-payperq/09-auth-login-key-entered.png)

Pi lo confirma con `Saved API key for PayPerQ. Credentials saved to ~/.pi/agent/auth.json`, con tu carpeta personal escrita completa.

![Pi confirma que la clave se guardó](/blog-images/using-pi-with-payperq/10-auth-login-saved.png)

> **Nota:** la documentación de Pi indica que, cuando hay varias fuentes de credenciales configuradas, Pi usa primero un `--api-key` de tiempo de ejecución, luego una credencial `auth.json` almacenada, un `apiKey` de `models.json` y, por último, las variables de entorno del proveedor. Una clave guardada aquí se usa antes que un `apiKey` en `models.json` o que una variable de entorno.

### 5. Comprobar que Pi ve los modelos

Ejecuta la lista de modelos, filtrada por el proveedor `ppq`:

```bash
pi --list-models ppq
```

Ambos modelos aparecen en una tabla con `ppq` en la columna `provider`: `upstage/solar-mini-4-5` y `openai/gpt-oss-20b`.

![pi --list-models mostrando los dos modelos de PayPerQ](/blog-images/using-pi-with-payperq/17-list-models-final.png)

### 6. Iniciar Pi y elegir un modelo

Crea una carpeta de proyecto o ve a una existente e inicia Pi:

```bash
cd /path/to/your/project
```

Luego inicia Pi:

```bash
pi
```

Pi abre su interfaz de terminal con un editor de entrada y un pie de página que muestra la carpeta y el modelo activo. Es posible que Pi descargue sus herramientas auxiliares `fd` y `ripgrep` en el primer inicio.

Después escribe `/model` y pulsa Enter. El selector muestra ambos modelos de PayPerQ con `[ppq]` después del nombre.

1. **Select a model:** escribe `solar` para filtrar la lista y pulsa Enter sobre `upstage/solar-mini-4-5 [ppq]`. El lado derecho del pie de página muestra ahora `upstage/solar-mini-4-5`.
   ![Selector de modelos filtrado por Solar Mini](/blog-images/using-pi-with-payperq/15-model-picker-solar.png)

> **Consejo:** pulsa `Ctrl+S` sobre un modelo en el selector para guardarlo como predeterminado en las sesiones nuevas.

### 7. Enviar un prompt de prueba

En el editor de entrada de Pi, con un archivo `note.txt` en la carpeta de tu proyecto, escribe este prompt y pulsa Enter:

```text
Read note.txt and tell me the secret word.
```

Pi muestra una acción `read note.txt` y después responde con el contenido del archivo. Si el archivo no existe, usa cualquier archivo de la carpeta.

![Pi leyendo un archivo y respondiendo con un modelo de PayPerQ](/blog-images/using-pi-with-payperq/16-solar-read-file.png)

La configuración está completa: Pi responde con un modelo de PayPerQ. Consulta tu gasto en [ppq.ai/account-activity](https://ppq.ai/account-activity). Para usar otro modelo, añade su `id` del catálogo a `models.json` y selecciónalo con `/model`.

### Solución de problemas

**El instalador se detiene en `installing xz-utils` y espera.** Qué ocurrió: la instalación de Node.js necesita el paquete `xz-utils` y el instalador ejecuta `sudo apt-get`, que puede quedar esperando una contraseña. Causa probable: falta `xz-utils` y `sudo` pide una contraseña o no está disponible para tu usuario. Solución: pulsa `Ctrl+C`, instala `xz-utils` con una cuenta que tenga derechos de administrador (o instala tú mismo Node.js 22.19 o posterior) y vuelve a ejecutar el instalador.

**`pi: command not found` después del instalador.** Qué ocurrió: la terminal aún no tiene `~/.pi/agent/bin` en su PATH. Causa probable: la terminal se abrió antes de que el instalador modificara el perfil de tu shell. Solución: abre una terminal nueva.

**Los modelos de PayPerQ no aparecen en `/model` ni en `pi --list-models ppq`.** Qué ocurrió: Pi muestra los modelos cuyo proveedor tiene credenciales utilizables. La documentación de Pi dice que un modelo personalizado "sigue sin estar disponible en `/model` hasta que Pi pueda resolver las credenciales". Causa probable: se omitió el paso de la clave, o `models.json` tiene un error de JSON. Solución: ejecuta `pi auth login ppq --api-key` de nuevo y revisa el archivo con el paso 3.

**Una solicitud falla con `401 Invalid API key`.** Qué ocurrió: PayPerQ rechazó la clave. Causa probable: la clave se pegó incompleta, o hay otra fuente de credenciales con una clave anterior. Solución: ejecuta `pi auth login ppq --api-key` de nuevo con la clave de [ppq.ai/api-docs](https://ppq.ai/api-docs) y busca un `apiKey` en `models.json` o una variable de entorno del proveedor.

## ¿Problemas?

Ponte en contacto con nosotros mediante el chatbot de atención al cliente en la esquina inferior derecha del sitio de PayPerQ, en nuestro [canal de Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o en [Discord](https://discord.gg/BmMntEShYg).

Esta guía es de código abierto. Si algún paso deja de funcionar, abre [la guía en GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-pi-with-payperq.md) y usa el icono del lápiz para proponer una corrección, o [abre una incidencia](https://github.com/PayPerQ/ppq-integration-guides/issues); los cambios se publican después de que un responsable de PayPerQ los revise.
