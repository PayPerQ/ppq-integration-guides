## ¿Qué es el SDK de Anthropic?

El SDK de Anthropic es la biblioteca cliente oficial de [Anthropic](https://www.anthropic.com) para su API de Messages. Está publicado para Python como `anthropic` y para TypeScript y JavaScript como `@anthropic-ai/sdk`, y se encarga de las solicitudes, el streaming, los reintentos y las respuestas tipadas.

PayPerQ ofrece la misma API de Messages en `https://api.ppq.ai`, de modo que el código escrito para el SDK funciona en PayPerQ una vez que cambias la URL base y la clave de API. Esta guía usa Python.

## Configuración paso a paso

Necesitas Python 3 con `pip`, una terminal y una cuenta de PayPerQ con créditos.

### 1. Crea una carpeta de proyecto

Ejecuta estos comandos para crear una carpeta y un entorno virtual dentro de ella:

```bash
mkdir payperq-anthropic
```

```bash
cd payperq-anthropic
```

```bash
python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

Ahora tu prompt empieza con `(.venv)`.

> **Windows:** en PowerShell, activa el entorno con `.venv\Scripts\Activate.ps1` en lugar del comando `source`.

### 2. Instala el SDK

Ejecuta:

```bash
pip install anthropic
```

La salida incluye una línea que empieza con `Successfully installed` y que enumera `anthropic`.

### 3. Guarda tu clave de API de PayPerQ

Copia tu clave de API desde [ppq.ai/api-docs](https://ppq.ai/api-docs) y luego ejecuta este comando, poniendo tu clave en lugar del marcador de posición:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

El comando no muestra nada. La clave queda disponible para los programas que inicies desde esta terminal.

> **Windows:** en PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` define la variable solo para la ventana actual. Para conservarla en las ventanas nuevas, ejecuta `setx PPQ_API_KEY "<your PayPerQ API key>"` y abre una terminal nueva.

### 4. Envía un mensaje

Crea un archivo llamado `hello.py` en la carpeta del proyecto con este contenido:

```python
import os
from anthropic import Anthropic

client = Anthropic(
    base_url="https://api.ppq.ai",
    api_key=os.environ["PPQ_API_KEY"],
)

message = client.messages.create(
    model="claude-sonnet-5.5",
    max_tokens=200,
    messages=[{"role": "user", "content": "Say hello in one short sentence."}],
)
print(message.content[0].text)
```

Ejecútalo:

```bash
python hello.py
```

El programa imprime un saludo de una frase del modelo, como `Hello, nice to meet you!`.

> **Nota:** la URL base no lleva `/v1` al final. El SDK añade `/v1/messages` por sí mismo.

> **Alternativa:** el SDK de TypeScript admite los mismos dos ajustes: `new Anthropic({ baseURL: 'https://api.ppq.ai', apiKey: process.env.PPQ_API_KEY })`.

> **Consejo:** un programa existente que crea el cliente con `Anthropic()` no necesita ningún cambio de código. Define `ANTHROPIC_BASE_URL` como `https://api.ppq.ai` y `ANTHROPIC_API_KEY` como tu clave de PayPerQ en el entorno que lo inicia.

### 5. Recibe la respuesta en streaming

Crea un archivo llamado `stream.py` con este contenido:

```python
import os
from anthropic import Anthropic

client = Anthropic(
    base_url="https://api.ppq.ai",
    api_key=os.environ["PPQ_API_KEY"],
)

with client.messages.stream(
    model="claude-sonnet-5.5",
    max_tokens=300,
    messages=[{"role": "user", "content": "Count from 1 to 5, one number per line."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
print()
```

Ejecútalo:

```bash
python stream.py
```

Los números del 1 al 5 aparecen una línea a la vez a medida que el modelo los escribe.

La configuración está completa. Para usar otro modelo Claude, reemplaza `claude-sonnet-5.5` por un ID de la [lista de modelos](https://ppq.ai/models), por ejemplo `claude-opus-5.5`. Tus solicitudes y su costo aparecen en [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Solución de problemas

**`NotFoundError: 404` con `Cannot POST /v1/v1/messages`.** Qué pasó: la solicitud fue a una ruta que no existe. Causa probable: la URL base termina en `/v1`. Solución: establece la URL base en `https://api.ppq.ai` sin nada después.

**`AuthenticationError: 401 API key not found or has been revoked`.** Qué pasó: PayPerQ no reconoció la clave. Causa probable: la clave se pegó con un carácter faltante, o `PPQ_API_KEY` no está definida en esta terminal. Solución: copia de nuevo la clave desde [ppq.ai/api-docs](https://ppq.ai/api-docs) y repite el paso 3.

**`BadRequestError: 400` con `is not a valid model ID`.** Qué pasó: PayPerQ no tiene ningún modelo con ese nombre. Causa probable: un error tipográfico o un ID de modelo de otro proveedor. Solución: usa un ID exactamente como aparece en la [lista de modelos](https://ppq.ai/models).

**`KeyError: 'PPQ_API_KEY'`.** Qué pasó: el programa no encontró la clave en el entorno. Causa probable: el programa se ejecuta en una terminal nueva que no tiene la variable. Solución: repite el paso 3 en la terminal donde ejecutas el programa.

## ¿Problemas?

Contáctanos a través del chatbot de atención al cliente en la esquina inferior derecha del sitio de PayPerQ, en nuestro [canal de Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o en [Discord](https://discord.gg/BmMntEShYg).

Esta guía es de código abierto. Si un paso deja de funcionar, abre [la guía en GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-anthropic-sdk-with-payperq.md) y usa el icono del lápiz para proponer una corrección, o [abre un issue](https://github.com/PayPerQ/ppq-integration-guides/issues); los cambios se publican después de que un mantenedor de PayPerQ los revise.
