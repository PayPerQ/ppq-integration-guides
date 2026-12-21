## ¿Qué es Maki?

Maki es un agente de programación para terminal escrito en Rust, diseñado para gastar la menor cantidad posible de tokens. Lee, busca, edita y ejecuta código en tu repositorio desde una interfaz de usuario en la terminal, y se distribuye como un único binario. Se desarrolla de forma abierta en [github.com/tontinton/maki](https://github.com/tontinton/maki), con documentación en [maki.sh](https://maki.sh).

El README de Maki indica que cualquier servicio que hable la API de OpenAI o la de Anthropic puede añadirse como proveedor personalizado. Esta guía añade PayPerQ de esa manera, usando tu clave de API de PayPerQ y la URL base `https://api.ppq.ai/v1`.

## Configuración paso a paso

### 1. Requisitos previos

- Una cuenta de PayPerQ y una clave de API: inicia sesión en [ppq.ai](https://ppq.ai) y copia la clave desde [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux o Windows: la guía de inicio rápido (Quick Start) de Maki incluye un instalador para cada uno.

### 2. Instalar Maki

Ejecuta este comando en una terminal (macOS y Linux):

```bash
curl -fsSL https://maki.sh/install.sh | sh
```

El instalador descarga Maki e imprime `maki v<version> installed to` seguido de la carpeta de instalación (`~/.local/bin`).

> **Windows:** la documentación de Maki ofrece este comando de PowerShell, que instala en `%LOCALAPPDATA%\maki` y lo añade al PATH de tu usuario:
>
> `irm https://maki.sh/install.ps1 | iex`

Abre una terminal nueva y ejecuta este comando para comprobar la instalación:

```bash
maki --version
```

Resultado esperado: una línea como `maki 0.7.4`.

![Terminal que muestra la versión de maki tras instalarlo](/blog-images/using-maki-with-payperq/01-install-check.png)

### 3. Añadir PayPerQ como proveedor personalizado

Ejecuta este comando en una terminal. Inicia el inicio de sesión interactivo de Maki:

```bash
maki auth login
```

Maki imprime una lista numerada de proveedores. Responde a las indicaciones en orden:

1. **Select [1-N]:** la lista termina con `Custom provider...`. Escribe su número (el último de la lista) y pulsa Intro.
2. **Provider name:** escribe **payperq** y pulsa Intro. Este nombre se convierte en el prefijo de cada ID de modelo (`payperq/<model>`).
3. **Protocol:** escribe **1** (`openai`, chat completions compatible con OpenAI) y pulsa Intro.
   ![Indicación de protocolo con tres opciones](/blog-images/using-maki-with-payperq/05-custom-provider-protocol.png)
4. **Base URL:** escribe **https://api.ppq.ai/v1** y pulsa Intro.
5. **API key (or Enter to skip):** pega `<your PayPerQ API key>` y pulsa Intro.
   ![Indicación de la clave de API](/blog-images/using-maki-with-payperq/06-custom-provider-baseurl.png)

Resultado esperado: Maki imprime `✓ Configured: payperq`, el endpoint `https://api.ppq.ai/v1`, el archivo de credenciales `~/.local/state/maki/auth/payperq.json` y `Use with: maki -m payperq/<model>`.

![Maki confirmando que el proveedor payperq está configurado](/blog-images/using-maki-with-payperq/07-custom-provider-configured.png)

> **Nota:** la indicación de la clave muestra en texto plano lo que pegas, así que introdúcela donde nadie pueda ver tu pantalla.

> **Alternativa:** el inicio de sesión escribe el proveedor en `providers.toml` dentro del directorio de configuración de Maki (`~/.config/maki/providers.toml` en Linux y macOS, `%APPDATA%\maki\providers.toml` en Windows, según la documentación). Puedes escribir la misma entrada a mano con `protocol = "openai"` y `base_url = "https://api.ppq.ai/v1"`; la [referencia de proveedores](https://maki.sh/docs/providers/#providerstoml) enumera todos los campos.

### 4. Iniciar Maki con un modelo de PayPerQ

Ejecuta este comando en la carpeta en la que quieras trabajar. `-m` acepta `provider/model-id`:

```bash
maki -m payperq/moonshotai/kimi-k3.1-pro
```

Resultado esperado: se abre la interfaz de terminal de Maki y la barra de estado inferior termina con `payperq/moonshotai/kimi-k3.1-pro`.

> **Nota:** `moonshotai/kimi-k3.1-pro` es un ejemplo. Cuesta $2.11 por cada 1M de tokens de entrada y $10.55 por cada 1M de tokens de salida en el momento de escribir esto; consulta [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para ver los precios actuales y el catálogo completo de modelos.

> **Nota:** Maki escribe un modelo como el nombre de proveedor que elegiste más el `id` del catálogo de [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models), de modo que la entrada del catálogo `moonshotai/kimi-k3.1-pro` pasa a ser `payperq/moonshotai/kimi-k3.1-pro`. El inicio de sesión establece `discover_models = true`, por lo que Maki lista los modelos del catálogo en `/model` sin que tengas que aportar una lista de modelos propia.

### 5. Comprobar el proveedor y el modelo

Escribe esto en el prompt de Maki y pulsa Intro. Abre el selector de modelos:

```text
/model
```

Resultado esperado: una lista cuyas entradas tienen la forma `Custom (payperq)`, con un `●` junto a `moonshotai/kimi-k3.1-pro`.

![Selector de modelos con el modelo activo de PayPerQ marcado](/blog-images/using-maki-with-payperq/22-model-list-with-flag.png)

Pulsa Esc para cerrar el selector.

> **Consejo:** para cambiar de modelo más adelante, abre `/model`, escribe parte del ID de un modelo para filtrar la lista y pulsa Intro sobre el que quieras.

### 6. Enviar un prompt de prueba

1. En la carpeta donde iniciaste Maki, crea con cualquier editor de texto un archivo llamado `hello.txt` que contenga una sola palabra, por ejemplo `pineapple`.
2. En Maki, escribe este prompt y pulsa Intro:

```text
Read hello.txt and reply with the word it contains
```

Resultado esperado: Maki muestra una línea `read>` para `hello.txt` y, a continuación, el modelo responde con la palabra del archivo.

![Maki leyendo hello.txt y respondiendo con la palabra del archivo](/blog-images/using-maki-with-payperq/23-test-prompt-final.png)

La configuración está completa: Maki ya responde a través de PayPerQ. Consulta lo que costó cada solicitud en la [página de actividad de tu cuenta de PayPerQ](https://ppq.ai/account-activity); dentro de Maki, `/usage` muestra los tokens por modelo de la sesión.

### Solución de problemas

**`maki: command not found` después de instalar.** Qué pasó: la carpeta de instalación no está en tu PATH en esta terminal. En ese caso, el instalador imprime `note: /home/<you>/.local/bin is not in PATH`. Causa probable: la terminal se abrió antes de la instalación. Solución (macOS y Linux): abre una terminal nueva; si sigue fallando, añade `export PATH="$HOME/.local/bin:$PATH"` al perfil de tu shell (la línea que sugiere el instalador) y abre otra terminal nueva.

> **Perfil del shell:** en macOS el shell predeterminado es zsh y el perfil es `~/.zshrc`; en la mayoría de las distribuciones de Linux es bash y `~/.bashrc`; en Windows, PowerShell carga el archivo indicado por `$PROFILE`. Abre una terminal nueva después de editarlo.

**Una fila `Custom (payperq)` en `/model` muestra `no key` o `offline`.** Qué pasó: Maki no tiene una clave almacenada para el proveedor, o la solicitud de la lista de modelos falló. Solución: según la documentación, pulsa Intro sobre esa fila para abrir el inicio de sesión correspondiente; primero muestra la URL base (`https://api.ppq.ai/v1`) y después pide la clave.

## ¿Problemas?

Ponte en contacto con nosotros a través del chatbot de atención al cliente situado en la esquina inferior derecha del sitio de PayPerQ, en nuestro [canal de Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o en [Discord](https://discord.gg/BmMntEShYg).

Esta guía es de código abierto. Si algún paso deja de funcionar, abre [la guía en GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-maki-with-payperq.md) y usa el icono del lápiz para proponer una corrección, o [abre una incidencia](https://github.com/PayPerQ/ppq-integration-guides/issues); los cambios se publican una vez que un responsable de PayPerQ los revisa.
