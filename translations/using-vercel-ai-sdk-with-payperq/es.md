## ¿Qué es el Vercel AI SDK?

El AI SDK es un kit de herramientas de código abierto en TypeScript de [Vercel](https://vercel.com) para crear aplicaciones sobre modelos de lenguaje. Su paquete `ai` te ofrece un único conjunto de funciones, como `generateText` y `streamText`, que funcionan de la misma manera con distintos proveedores de modelos.

Los proveedores son paquetes independientes. El paquete `@ai-sdk/openai-compatible` conecta el SDK con cualquier servicio que utilice el formato de chat de OpenAI, que es la forma en que se conecta con PayPerQ.

## Configuración paso a paso

Necesitas una versión actual de Node.js con `npm`, una terminal y una cuenta de PayPerQ con créditos.

### 1. Crea una carpeta de proyecto

Ejecuta estos comandos:

```bash
mkdir payperq-ai-sdk
```

```bash
cd payperq-ai-sdk
```

```bash
npm init -y
```

```bash
npm pkg set type=module
```

Ahora la carpeta contiene un archivo `package.json`.

### 2. Instala los paquetes

Ejecuta:

```bash
npm install ai @ai-sdk/openai-compatible
```

La salida incluye una línea que empieza con `added` seguida del número de paquetes.

### 3. Guarda tu clave de API de PayPerQ

Copia tu clave de API desde [ppq.ai/api-docs](https://ppq.ai/api-docs) y ejecuta este comando, sustituyendo el marcador de posición por tu clave:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

El comando no muestra nada. La clave ya está disponible para los programas que se inicien desde esta terminal.

> **Windows:** en PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` define la variable solo para la ventana actual. Para conservarla en las nuevas ventanas, ejecuta `setx PPQ_API_KEY "<your PayPerQ API key>"` y abre una terminal nueva.

### 4. Genera texto

Crea un archivo llamado `hello.mjs` en la carpeta del proyecto con este contenido:

```javascript
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { generateText } from 'ai';

const payperq = createOpenAICompatible({
  name: 'payperq',
  baseURL: 'https://api.ppq.ai/v1',
  apiKey: process.env.PPQ_API_KEY,
});

const { text } = await generateText({
  model: payperq('claude-sonnet-5.5'),
  prompt: 'Say hello in one short sentence.',
});
console.log(text);
```

Ejecútalo:

```bash
node hello.mjs
```

El programa muestra un saludo de una frase generado por el modelo, como `Hello, it's nice to meet you!`.

### 5. Recibe la respuesta en streaming

Crea un archivo llamado `stream.mjs` con este contenido:

```javascript
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { streamText } from 'ai';

const payperq = createOpenAICompatible({
  name: 'payperq',
  baseURL: 'https://api.ppq.ai/v1',
  apiKey: process.env.PPQ_API_KEY,
});

const result = streamText({
  model: payperq('gpt-6-luna'),
  prompt: 'Count from 1 to 5, one number per line.',
});
for await (const chunk of result.textStream) {
  process.stdout.write(chunk);
}
console.log();
```

Ejecútalo:

```bash
node stream.mjs
```

Los números del 1 al 5 aparecen línea por línea a medida que el modelo los escribe.

La configuración ha terminado. El proveedor `payperq` acepta cualquier ID de modelo de chat de la [lista de modelos](https://ppq.ai/models), así que cambiar de modelo requiere modificar una sola palabra, y las llamadas a herramientas mediante la opción `tools` del SDK funcionan igual que con otros proveedores. Tus solicitudes y su costo aparecen en [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Solución de problemas

**`AI_APICallError: Unauthorized` con código de estado 401.** Qué ocurrió: PayPerQ no reconoció la clave. Causa probable: la clave se pegó con algún carácter de menos, o `PPQ_API_KEY` no está definida en esta terminal. Solución: copia de nuevo la clave desde [ppq.ai/api-docs](https://ppq.ai/api-docs) y repite el paso 3.

**`AI_APICallError` con `is not a valid model ID` y código de estado 400.** Qué ocurrió: PayPerQ no tiene ningún modelo con ese nombre. Causa probable: un error tipográfico o un ID de modelo de otro proveedor. Solución: usa un ID exactamente como aparece en la [lista de modelos](https://ppq.ai/models).

**`SyntaxError: Cannot use import statement outside a module`.** Qué ocurrió: Node.js trató el archivo como un formato de script más antiguo. Causa probable: el archivo no termina en `.mjs` y se omitió el comando `npm pkg set type=module` del paso 1. Solución: ejecuta ese comando en la carpeta del proyecto o cambia el nombre del archivo para que termine en `.mjs`.

## ¿Problemas?

Ponte en contacto con nosotros a través del chatbot de atención al cliente situado en la esquina inferior derecha del sitio de PayPerQ, en nuestro [canal de Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o en [Discord](https://discord.gg/BmMntEShYg).

Esta guía es de código abierto. Si algún paso deja de funcionar, abre [la guía en GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vercel-ai-sdk-with-payperq.md) y usa el icono del lápiz para proponer una corrección, o [abre una incidencia](https://github.com/PayPerQ/ppq-integration-guides/issues); los cambios se publican después de que un responsable de PayPerQ los revise.
