## ¿Qué es Buzz?

Buzz es un espacio de trabajo de Block donde personas y agentes de IA comparten los mismos canales, mensajes directos y proyectos. Su aplicación de escritorio te permite unirte a una comunidad, conversar en canales y ejecutar en tu propio ordenador agentes como Claude, Codex, Goose o Pi que te responden directamente en la conversación.

Buzz incluye el harness del agente Goose. En sus ajustes se elige un proveedor de modelos y se introduce su clave, y así es como esta guía conecta Buzz con PayPerQ. El código de Buzz es abierto y está disponible en [github.com/block/buzz](https://github.com/block/buzz) y [github.com/block/buzz-app](https://github.com/block/buzz-app).

## Configuración paso a paso

### 1. Requisitos previos

- Una cuenta de PayPerQ y una clave de API. Copia la clave desde [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux o Windows. El agente Goose funciona en los tres.
- Una comunidad de Buzz a la que unirte: un enlace de invitación o la dirección de la comunidad, y una clave privada existente (`nsec1…`). Los pasos siguientes usan esa clave para unirte.

### 2. Instalar Buzz

Ejecuta un comando: descarga el paquete `.deb` de la [página de versiones de Buzz](https://github.com/block/buzz-app/releases) (el archivo se llama `Buzz_<version>_amd64.deb`) e instálalo después desde la carpeta en la que lo descargaste:

```bash
sudo apt install ./Buzz_<version>_amd64.deb
```

El paquete instala un comando `Buzz`. Inícialo:

```bash
Buzz
```

La ventana de Buzz se abre en una pantalla de bienvenida amarilla con tres opciones: **I'm new to Buzz**, **I've used Buzz before** y **Join with an invite link**.

![Pantalla de primer inicio de Buzz](/blog-images/using-buzz-with-payperq/01-first-launch.png)

> **macOS:** descarga el `.dmg` para tu Mac desde [buzz.xyz](https://buzz.xyz) o la página de versiones y ábrelo.

> **Windows:** descarga `Buzz_<version>_x64_unsigned.exe` de la página de versiones y ejecútalo. El README de Buzz indica que el instalador de Windows no está firmado.

> **Alternativa:** las versiones para Linux también incluyen un AppImage (`Buzz_<version>_x86_64.AppImage`).

### 3. Unirse a una comunidad

Responde a las indicaciones en orden:

1. **Pantalla de bienvenida.** Haz clic en **Join with an invite link**.
2. **Unirse a una comunidad.** Pega el enlace de invitación o la dirección de tu comunidad en **Community address or invite link** y haz clic en **Continue**.
3. **Conectar con tu comunidad.** Haz clic en **Use an existing key** para continuar con una clave privada.
   ![Conectar con tu comunidad con una clave existente](/blog-images/using-buzz-with-payperq/05-connect-community-options.png)
4. **Introduce tu clave privada.** Pega tu clave `nsec1…` en **Private key (nsec)** y haz clic en **Continue with this key**.
   ![Pantalla de introducción de la clave privada](/blog-images/using-buzz-with-payperq/06-private-key-field.png)
5. **Unirse a la comunidad.** La tarjeta muestra el nombre y la dirección de la comunidad. Haz clic en **Join**.
6. **Configura tu perfil.** Escribe un **Display name** y haz clic en **Continue**.
7. **Ventana principal.** Si se abre un recorrido «Meet the new sidebar», ciérralo con el botón **×**. La barra lateral muestra ahora **Activity**, **Agents** y **Create an agent**.

> **Nota:** El README de Buzz indica que una comunidad alojada por Buzz te lleva a iniciar sesión, y que cualquier otra comunidad también te permite prescindir de la cuenta con **Use an existing key**. **Sign in with Builderlab** inicia sesión con una cuenta de correo en su lugar. **I'm new to Buzz** en la pantalla de bienvenida es la ruta para crear esa cuenta.

### 4. Añadir PayPerQ como proveedor de Goose

El agente Goose de Buzz toma su proveedor de modelos y su clave de **Settings → Agent setup → Harness defaults → Goose**. Responde a las indicaciones en orden:

1. Haz clic en tu avatar de la esquina superior derecha, después en **Settings** y, en la lista de la izquierda, en **Agent setup**.
   ![Página Agent setup con la fila de Goose](/blog-images/using-buzz-with-payperq/12-agent-setup-harness-defaults.png)
2. En la fila **Goose**, haz clic en **Set up Goose**.
3. Abre la lista **Provider**, escribe `openai` en su cuadro de búsqueda y elige **OpenAI**.
4. **API key.** Pega `<your PayPerQ API key>`. El campo muestra puntos, no la clave.
   ![Campo de clave de API enmascarado](/blog-images/using-buzz-with-payperq/19-key-masked.png)
5. **Host.** Escribe `https://api.ppq.ai`. Deja **Base URL** y los demás campos opcionales vacíos.
   ![Campos del proveedor OpenAI](/blog-images/using-buzz-with-payperq/16-openai-provider-fields.png)
6. Haz clic en **Save defaults**. El diálogo se cierra y la fila **Goose** muestra ahora un modelo predeterminado (**Default model**).
   ![Valores predeterminados de Goose guardados](/blog-images/using-buzz-with-payperq/20-goose-defaults-saved.png)

> **Nota:** El campo **Host** es la dirección del proveedor, `https://api.openai.com` de forma predeterminada. Sustituirla por `https://api.ppq.ai` envía las peticiones del agente a PayPerQ.

### 5. Crear un agente

1. Cierra **Settings**, abre **Agents** en la barra lateral y haz clic en **Create your first agent**. Se abre el diálogo **Create agent**.
   ![Diálogo Create agent](/blog-images/using-buzz-with-payperq/26-create-agent-dialog.png)
2. **Name.** Escribe `PPQ Goose`.
3. **Harness.** El diálogo aparece con **Builderlab** seleccionado de forma predeterminada. Abre el menú **Harness** y elige **Goose** en **Local**. La fila **Model** muestra un modelo predeterminado.
   ![Goose seleccionado como harness](/blog-images/using-buzz-with-payperq/29-goose-harness-selected.png)
4. Haz clic en **Create agent**. El perfil del agente se abre a la derecha.

### 6. Elegir un modelo

En el perfil del agente, en la pestaña **Identity**:

1. Abre el menú **Model** y elige **Custom model**.
2. Escribe el ID del modelo `moonshotai/kimi-k3.1-pro` y haz clic en **Use model**.
3. Haz clic en **Save**, que aparece en la parte inferior del perfil.

> **Nota:** En el momento de redactar esta guía, `moonshotai/kimi-k3.1-pro` cuesta $2.11 por 1M de tokens de entrada y $10.55 por 1M de tokens de salida. Consulta [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para ver los precios actuales.

> **Nota:** Los ID del menú **Model** proceden del catálogo de PayPerQ en [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models); el campo `id` de una entrada del catálogo es el ID del modelo que debes escribir. Un agente Goose publica su respuesta en el chat llamando a la herramienta `send` de Buzz, así que elige un modelo cuya entrada en el catálogo incluya `tools` en `supported_parameters`.

### 7. Comprobar el proveedor y el modelo del agente

En el perfil del agente, consulta la pestaña **Identity**. Debe mostrar **Harness: Goose**, **Provider: OpenAI** y **Model: moonshotai/kimi-k3.1-pro**.

![Perfil del agente mostrando Goose, OpenAI y el modelo](/blog-images/using-buzz-with-payperq/54-profile-gpt-5.4-mini-saved.png)

### 8. Enviar un mensaje de prueba

1. Haz clic en **+** en la parte inferior de la barra lateral izquierda y elige **New chat**. **PPQ Goose** aparece etiquetado en el cuadro de mensaje.
2. Escribe el mensaje y pulsa Intro:

```text
Reply with the word OK
```

3. Espera la respuesta. **PPQ Goose** responde **OK** en el chat.

![Respuesta en el chat del agente PPQ Goose](/blog-images/using-buzz-with-payperq/55-new-chat-answer-ok.png)

La configuración está completa: el agente Goose de Buzz funciona ahora con PayPerQ. Consulta cuánto ha costado cada petición en [ppq.ai/account-activity](https://ppq.ai/account-activity). Para usar otro modelo, cambia **Model** en el perfil del agente, haz clic en **Save** e inicia un **New chat**.

### Solución de problemas

**`Couldn't sign in. Sign-in did not finish. Try again.` tras hacer clic en «I'm new to Buzz».** Qué ocurrió: el inicio de sesión para una cuenta nueva no se completó. Causa probable: el inicio de sesión se ejecuta en un navegador y ningún navegador lo terminó. Solución: vuelve atrás, completa el inicio de sesión en un navegador o usa **Join with an invite link** y **Use an existing key** como en el paso 3.

**El chat muestra tu mensaje pero no aparece ninguna respuesta del agente.** Qué ocurrió: el modelo devolvió texto plano sin llamar a la herramienta `send` de Buzz, así que no se publicó nada en el chat. Causa probable: el modelo seleccionado no llama a herramientas de forma fiable. Solución: establece **Model** en `moonshotai/kimi-k3.1-pro` en el perfil del agente, haz clic en **Save** e inicia un **New chat**. Una conversación que ya existe puede seguir usando el modelo con el que empezó.

**Aparece `Goose's provider rejected its API key or sign-in.` en la conversación, o Buzz dice que a Goose le falta una clave de API.** Qué ocurrió: Goose no pudo autenticarse con el proveedor. Causa probable: la clave de **Settings → Agent setup → Goose** falta o tiene una errata. Solución: abre de nuevo ese diálogo, pega `<your PayPerQ API key>` desde [ppq.ai/api-docs](https://ppq.ai/api-docs) en **API key** y haz clic en **Save defaults**.

## ¿Problemas?

Ponte en contacto con nosotros a través del chatbot de atención al cliente de la esquina inferior derecha del sitio de PayPerQ, en nuestro [canal de Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o en [Discord](https://discord.gg/BmMntEShYg).

Esta guía es de código abierto. Si algún paso ya no funciona, abre [la guía en GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-buzz-with-payperq.md) y usa el icono del lápiz para proponer una corrección, o [abre un issue](https://github.com/PayPerQ/ppq-integration-guides/issues); los cambios se publican después de que un mantenedor de PayPerQ los revise.
