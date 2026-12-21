## ¿Qué es CyberStrike?

CyberStrike es una plataforma de seguridad ofensiva de código abierto, potenciada con IA, de [cyberstrike.io](https://cyberstrike.io). Describes un objetivo en una interfaz de terminal (TUI) y sus agentes realizan la evaluación: reconocimiento, pruebas de vulnerabilidades e informes. El código fuente está en [github.com/CyberStrikeus/CyberStrike](https://github.com/CyberStrikeus/CyberStrike) y la documentación en [docs.cyberstrike.io](https://docs.cyberstrike.io).

CyberStrike funciona con muchos proveedores de modelos, y su documentación describe cómo definir un endpoint compatible con OpenAI en `provider` dentro de su archivo de configuración. Así es como esta guía lo conecta con PayPerQ.

## Configuración paso a paso

### 1. Requisitos previos

- Una cuenta de PayPerQ y una clave de API. Abre [ppq.ai/api-docs](https://ppq.ai/api-docs) y copia la clave del cuadro "Your API Key".
- Node.js 18.0 o posterior. La documentación de CyberStrike lo indica como mínimo (se recomienda 20.0 o superior).
- macOS 12+, Ubuntu 20.04+ o Windows 10+, los sistemas operativos que indica la documentación de CyberStrike.

### 2. Instalar CyberStrike

Ejecuta este comando en una terminal:

```bash
npm install -g @cyberstrike-io/cyberstrike@latest
```

Luego comprueba la instalación:

```bash
cyberstrike --version
```

Muestra un número de versión, como `2.0.0`.

> **Nota:** Si la instalación se detiene con `EACCES` y `mkdir /usr/local/lib/node_modules`, consulta la sección Solución de problemas al final de esta guía.

### 3. Añadir PayPerQ como proveedor

CyberStrike no tiene un comando init para su configuración, así que debes crear el archivo tú mismo. Primero ejecuta un comando para crear la carpeta:

```bash
mkdir -p ~/.config/cyberstrike
```

Luego crea el archivo `~/.config/cyberstrike/cyberstrike.json` con este contenido:

```json
{
  "provider": {
    "payperq": {
      "name": "PayPerQ",
      "api": "https://api.ppq.ai",
      "models": {
        "moonshotai/kimi-k3.1-pro": { "name": "Kimi K3.1 Pro" }
      }
    }
  },
  "model": "payperq/moonshotai/kimi-k3.1-pro"
}
```

> **Windows:** `~` es tu carpeta de usuario, por lo que este archivo es `%USERPROFILE%\.config\cyberstrike\cyberstrike.json`.

El campo `api` es la URL base y hace que CyberStrike cargue `payperq` como proveedor. `payperq` es el ID del proveedor que volverás a introducir en el paso 4. La clave bajo `models` es el ID del modelo del catálogo, y `"model"` lo selecciona como predeterminado con el formato `provider-id/model-id`.

> **Nota:** `moonshotai/kimi-k3.1-pro` cuesta $2.11 por 1M de tokens de entrada y $10.55 por 1M de tokens de salida en el momento de escribir esto. Los precios cambian; consulta [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para ver los precios actuales.

> **Nota:** La lista de modelos es un ejemplo. El catálogo completo está en [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models), y su formato es distinto del de CyberStrike: el `id` del catálogo es la clave que pones bajo `models` (y el valor de `provider-id/model-id`).

### 4. Guardar tu clave de API de PayPerQ

Ejecuta un comando en la terminal:

```bash
cyberstrike auth login
```

CyberStrike te hace una serie de preguntas:

1. **Select provider.** Escribe `Other` y pulsa Enter.
2. **Enter provider id.** Escribe `payperq` y pulsa Enter. Debe coincidir con el ID del proveedor en `provider` del archivo de configuración del paso 3 (aquí `payperq`).
   ![Solicitud del ID del proveedor](/blog-images/using-cyberstrike-with-payperq/07-auth-login-key-prompt.png)
3. **Advertencia.** CyberStrike muestra un aviso indicando que el proveedor también debe estar configurado en `cyberstrike.json`. Ya lo hiciste en el paso 3, así que continúa.
4. **Enter your API key.** Pega `<your PayPerQ API key>` y pulsa Enter. El campo muestra la clave como cuadrados enmascarados.
   ![Campo de la clave de API, enmascarado](/blog-images/using-cyberstrike-with-payperq/08-auth-login-key-entered.png)
5. **Listo.** El comando muestra `Done` y vuelve a tu shell.
   ![auth login finalizado](/blog-images/using-cyberstrike-with-payperq/09-auth-login-done.png)

La clave se guarda en `~/.local/share/cyberstrike/auth.json`, no en el archivo de configuración.

> **Windows:** `~` es tu carpeta de usuario, por lo que este archivo es `%USERPROFILE%\.local\share\cyberstrike\auth.json`.

> **Nota:** La documentación de CyberStrike enumera tres formas de añadir credenciales "por orden de prioridad: 1. Variables de entorno 2. Inicio de sesión en la TUI ... 3. Archivo de configuración". Si también has definido una clave en una variable de entorno o en el archivo de configuración para este proveedor, revisa primero esa cuando se rechacen las solicitudes.

### 5. Iniciar CyberStrike y comprobar el modelo

Ejecuta un comando para iniciar la TUI:

```bash
cyberstrike
```

Se abre el cuadro de entrada y la línea debajo muestra `Cyberstrike  Kimi K3.1 Pro PayPerQ`. CyberStrike ha cargado el modelo predeterminado de tu configuración.

Escribe `/models` y pulsa Enter. Se abre el diálogo "Select model" y muestra `Kimi K3.1 Pro` en el grupo `PayPerQ`. Pulsa Esc para cerrarlo.

![Diálogo Select model con el grupo PayPerQ](/blog-images/using-cyberstrike-with-payperq/12-models.png)

### 6. Enviar un prompt de prueba

En el cuadro de entrada, escribe este prompt y pulsa Enter:

```text
Reply with the word OK
```

El modelo responde `OK`, y la línea debajo de la respuesta muestra `Cyberstrike · moonshotai/kimi-k3.1-pro`.

![CyberStrike respondiendo OK a través de PayPerQ](/blog-images/using-cyberstrike-with-payperq/13-test-prompt.png)

La configuración está completa. Consulta lo que costó cada solicitud en [ppq.ai/account-activity](https://ppq.ai/account-activity). Para usar otro modelo, añádelo bajo `models` en `cyberstrike.json` con su ID del catálogo y selecciónalo con `/models`.

### Solución de problemas

**`npm ERR! code: 'EACCES'` con `mkdir /usr/local/lib/node_modules` durante la instalación.** Qué ocurrió: npm intentó escribir en una carpeta del sistema donde tu usuario no tiene permiso de escritura. Causa probable: Node.js se instaló para todo el sistema, por ejemplo desde el gestor de paquetes de Linux. Solución: ejecuta el comando de instalación con `sudo`, o instala Node.js en tu carpeta de usuario y vuelve a ejecutarlo.

**Al buscar PayPerQ en `/connect` aparece "No results found".** Qué ocurrió: el diálogo `/connect` buscó en la lista de proveedores de CyberStrike y no encontró ninguna entrada de PayPerQ. Solución: PayPerQ es un proveedor personalizado, así que añádelo en `cyberstrike.json` (paso 3) y guarda la clave con `cyberstrike auth login` (paso 4).

**`401 Unauthorized` después de enviar un prompt.** Qué ocurrió: el proveedor rechazó la clave. Causa probable: la clave se pegó con algún carácter faltante, o hay otra clave distinta procedente de una variable de entorno o del archivo de configuración (consulta la nota del paso 4). Solución: ejecuta `cyberstrike auth login` de nuevo con la clave de [ppq.ai/api-docs](https://ppq.ai/api-docs). La documentación de CyberStrike también indica comprobar "la variable de entorno de la clave de API y que se referencia con `{env:VAR}`".

**`Model not found`.** Qué ocurrió: no se aceptó el ID del modelo. Causa probable: según la documentación de CyberStrike, "el ID del modelo debe coincidir con el formato del proveedor y estar listado bajo `models`". Solución: copia el ID exactamente de [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) y añádelo bajo `models` en `cyberstrike.json`.

**Respuestas extrañas o incompletas de un modelo.** Qué ocurrió: la documentación de CyberStrike dice que "es posible que el endpoint no sea totalmente compatible con OpenAI; la llamada a herramientas y el streaming varían según el proveedor". Solución: elige otro modelo con `/models`.

## ¿Problemas?

Ponte en contacto con nosotros a través del chatbot de atención al cliente en la esquina inferior derecha del sitio de PayPerQ, en nuestro [canal de Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o en [Discord](https://discord.gg/BmMntEShYg).

Esta guía es de código abierto. Si algún paso deja de funcionar, abre [la guía en GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-cyberstrike-with-payperq.md) y usa el icono del lápiz para proponer una corrección, o [abre una incidencia](https://github.com/PayPerQ/ppq-integration-guides/issues); los cambios se publican después de que un responsable de PayPerQ los revise.
