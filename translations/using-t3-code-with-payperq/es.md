## ¿Qué es T3 Code?

[T3 Code](https://t3.codes) es un plano de control de código abierto para agentes de programación, creado por T3 Tools, Inc. Ejecuta los agentes instalados en tu equipo (Claude Code, Codex, OpenCode, Pi y otros) y les ofrece una única interfaz: una aplicación de escritorio, una aplicación web y aplicaciones móviles. El código fuente está en [GitHub](https://github.com/pingdotgg/t3code) con licencia MIT.

T3 Code no es un agente en sí mismo; controla agentes que ya tienes instalados. Esta guía añade una segunda instancia de proveedor de Claude Code a T3 Code, la apunta al endpoint compatible con Anthropic de PayPerQ y guarda tu clave de API de PayPerQ en las variables de entorno de la instancia, de modo que los hilos de esa instancia se facturan por uso a través de PayPerQ.

## Configuración paso a paso

### 1. Requisitos previos

- Una cuenta de PayPerQ y una clave de API. Abre [ppq.ai/api-docs](https://ppq.ai/api-docs) y copia la clave del cuadro "Your API Key".
- macOS, Windows o Linux: la documentación de T3 Code menciona los tres.

### 2. Instalar T3 Code

**Ejecuta este comando** en una terminal:

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

La salida termina con `Installed T3 Code <version>`, y el comando `t3` se coloca en `~/.local/bin`.

> **Windows:** la documentación de T3 Code indica este comando para PowerShell: `irm https://t3.codes/install.ps1 | iex`.

> **Alternativa:** T3 Code también se distribuye como aplicación de escritorio: descárgala desde [t3.codes/download](https://t3.codes/download), o ejecuta `brew install --cask t3-code` en macOS o `winget install T3Tools.T3Code` en Windows. Los ajustes de proveedor de los pasos siguientes son los mismos en la aplicación de escritorio.

Si más adelante tu terminal indica que no encuentra `t3`, añade `~/.local/bin` a tu PATH en el perfil de tu shell y luego abre una terminal nueva.

> **Perfil del shell:** en macOS el shell predeterminado es zsh y el perfil es `~/.zshrc`; en la mayoría de las distribuciones de Linux es bash y `~/.bashrc`; en Windows, PowerShell carga el archivo indicado por `$PROFILE`. Abre una terminal nueva después de editarlo.

### 3. Iniciar T3 Code y abrir la aplicación web

**Ejecuta este comando** para iniciar el servidor:

```bash
t3 serve
```

La terminal muestra `T3 Code server is ready.` seguido de una `Pairing URL`. **Abre esa Pairing URL** en tu navegador. La página que se abre es la página de bienvenida (Welcome), titulada "Set up your agents". Deja la terminal en ejecución.

> **Consejo:** si ejecutas `t3` sin `serve`, se inicia el servidor y se abre la aplicación web en tu navegador automáticamente.

### 4. Instalar Claude Code desde la página de bienvenida

T3 Code necesita un agente instalado. Sigue estas indicaciones en la página de bienvenida:

1. **Configura Claude.** Haz clic en **Set up** junto a **Claude**. T3 Code instala Claude Code y muestra `Installed` con su versión. Si Claude Code ya está instalado, este paso de instalación se omite.
2. **Inicia sesión en Claude.** El siguiente paso te pide iniciar sesión en claude.com. Haz clic en **Cancel**: la clave de PayPerQ que añadirás en los pasos siguientes sustituye a este inicio de sesión.
   ![Página de bienvenida con Claude instalado y el paso de inicio de sesión visible](/blog-images/using-t3-code-with-payperq/05-claude-installed.png)
3. **Entra en la aplicación.** Haz clic en **Start without an agent**. La aplicación se abre en "What should we work on?".

> **Nota:** es posible que la página de bienvenida también instale las herramientas de línea de comandos de Codex y Antigravity. No las necesitas para esta guía.

### 5. Añadir PayPerQ como proveedor

Abre **Settings** con el icono de engranaje en la parte inferior de la barra lateral y elige **Providers**. Junto al encabezado **Providers**, o debajo de la lista de proveedores, haz clic en **Add provider**. Se abre un cuadro de diálogo de tres pasos:

1. **Provider.** Selecciona **Claude** y haz clic en **Next**.
   ![Cuadro de diálogo Add provider con Claude seleccionado](/blog-images/using-t3-code-with-payperq/10-add-provider-claude-selected.png)
2. **Identity.** En **Label**, escribe `PayPerQ`. Deja **Instance ID** con el valor que ya tiene (`claudeAgent_payperq`) y haz clic en **Next**.
   ![Paso Identity con la etiqueta PayPerQ](/blog-images/using-t3-code-with-payperq/12-identity-label.png)
3. **Config.** En **CLAUDE_CONFIG_DIR path**, escribe `~/.claude_payperq`. Deja los demás campos vacíos y haz clic en **Add instance**.
   ![Paso Config con la ruta de CLAUDE_CONFIG_DIR rellenada](/blog-images/using-t3-code-with-payperq/14-config-dir-filled.png)

Aparece un mensaje `Provider instance added` y **PayPerQ** se muestra en la lista de proveedores, con el estado `Not authenticated` hasta que añadas la clave en el siguiente paso.

> **Nota:** un directorio de configuración independiente mantiene el inicio de sesión y los ajustes de esta instancia separados de cualquier otra instancia de Claude Code, como recomienda la documentación de T3 Code para cuentas y endpoints distintos.

### 6. Introducir el endpoint y la clave de API de PayPerQ

Selecciona **PayPerQ** en la lista de proveedores, desplázate hasta **Environment** → **Variables** e introduce dos variables. Cada clic en **Add variable** añade una fila con un campo de nombre y un campo de valor.

1. **Primera variable.** Haz clic en **Add variable**. Establece el nombre en `ANTHROPIC_BASE_URL` y el valor en:

   ```text
   https://api.ppq.ai
   ```

2. **Segunda variable.** Haz clic otra vez en **Add variable**. Establece el nombre en `ANTHROPIC_AUTH_TOKEN` y pega `<your PayPerQ API key>` como valor. El valor se oculta mientras lo escribes.
3. **Guarda el valor.** Haz clic fuera del campo de valor (o pulsa Tab) para que se almacene.
   ![Variables de entorno con la clave de API oculta](/blog-images/using-t3-code-with-payperq/17-env-vars-filled.png)

Ahora ambas filas muestran `Stored secret, enter a new value to replace`, y la tarjeta de **PayPerQ** cambia a `Authenticated · Custom API endpoint`.

![Ambas variables almacenadas y PayPerQ mostrado como autenticado](/blog-images/using-t3-code-with-payperq/21-env-vars-saved.png)

> **Nota:** T3 Code marca las variables nuevas como sensibles de forma predeterminada y almacena los valores sensibles por separado de sus ajustes. Deja esa opción predeterminada en ambas variables.

### 7. Comprobar el proveedor y elegir un modelo

Cierra **Settings**. En la página de inicio haz clic en **Start without a project** para abrir un hilo nuevo. Haz clic en el botón de modelo del cuadro de mensaje (un hilo nuevo empieza con `Opus 5.5`).

El selector muestra los modelos Claude de la instancia de PayPerQ, cada uno con la etiqueta `PayPerQ`, por ejemplo `Claude Sonnet 5.5`. **Selecciona `Claude Sonnet 5.5`**; el botón de modelo pasa a mostrar `Sonnet 5.5`.

![Selector de modelos con la lista de modelos de la instancia de PayPerQ](/blog-images/using-t3-code-with-payperq/24-model-picker.png)

> **Nota:** `Claude Sonnet 5.5` cuesta $2.11 por 1M de tokens de entrada y $10.55 por 1M de tokens de salida en el momento de escribir esto. Consulta [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para ver los precios actuales.

> **Nota:** la lista de modelos del selector es la propia lista de nombres de modelos Claude de T3 Code, mostrada aquí como ejemplo. El catálogo de PayPerQ en [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) tiene un formato distinto: el `id` de cada entrada (por ejemplo `anthropic/claude-sonnet-5.5`) es el nombre del modelo, y `pricing` contiene los precios. Para usar un modelo del catálogo que el selector no muestra, abre **Settings** → **Providers** → **PayPerQ**, haz clic en **Add custom model** en **Models**, escribe el `id` del catálogo y haz clic en **Add**; entonces aparece en el selector con la etiqueta `PayPerQ`.

### 8. Enviar un prompt de prueba

**Escribe este prompt** en el cuadro de mensaje y pulsa Enter:

```text
Reply with the word OK
```

La respuesta `OK` aparece en el hilo, y T3 Code le pone título al hilo automáticamente.

![Hilo con la respuesta OK del modelo de PayPerQ](/blog-images/using-t3-code-with-payperq/26-test-answer.png)

La configuración está completa. Consulta el uso y el coste de estas solicitudes en [ppq.ai/account-activity](https://ppq.ai/account-activity). Para usar otro modelo, elígelo en el botón de modelo de cualquier hilo nuevo.

### Solución de problemas

**La tarjeta de PayPerQ muestra `Not authenticated · Claude could not authenticate`.** Qué ocurrió: la instancia no tiene una clave almacenada. Causa probable: escribiste el valor de `ANTHROPIC_AUTH_TOKEN` pero no hiciste clic fuera del campo, así que no se almacenó. Solución: abre **Settings** → **Providers** → **PayPerQ**, revisa ambas variables, vuelve a introducir la clave en la fila `ANTHROPIC_AUTH_TOKEN`, haz clic fuera del campo y comprueba que la fila muestre `Stored secret`.

**`t3: command not found` tras la instalación.** Qué ocurrió: la terminal no encuentra el comando `t3`. Causa probable: `~/.local/bin`, donde el instalador coloca `t3`, no está en tu PATH. Solución: añade `~/.local/bin` a tu PATH en el perfil de tu shell y abre una terminal nueva.

**Un proveedor no aparece o indica que falta su CLI.** Qué ocurrió: T3 Code no pudo encontrar el comando del agente en la máquina que ejecuta el servidor. Causa probable: la CLI no está instalada o no está en el `PATH` de esa máquina. Solución: instálala, o establece **Binary path** en los ajustes del proveedor en **Settings** → **Providers**, como describe la documentación de T3 Code.

**Un proveedor que funciona supera el tiempo límite en la comprobación de disponibilidad de T3 Code.** Qué ocurrió: la comprobación se quedó sin tiempo. Causa probable: un equipo más lento necesita más tiempo del que permite el límite de sondeo predeterminado. Solución: detén el servidor y vuelve a iniciarlo con un límite de sondeo más largo, como describe la documentación de T3 Code para Claude:

```bash
T3CODE_CLAUDE_PROBE_TIMEOUT_MS=60000 t3 serve
```

## ¿Problemas?

Contáctanos a través del chatbot de atención al cliente en la esquina inferior derecha del sitio de PayPerQ, en nuestro [canal de Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o en [Discord](https://discord.gg/BmMntEShYg).

Esta guía es de código abierto. Si algún paso deja de funcionar, abre [la guía en GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-t3-code-with-payperq.md) y usa el icono del lápiz para proponer una corrección, o [abre un issue](https://github.com/PayPerQ/ppq-integration-guides/issues); los cambios se publican después de que un mantenedor de PayPerQ los revise.
