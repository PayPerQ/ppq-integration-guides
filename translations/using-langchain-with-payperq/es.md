## ¿Qué es LangChain?

[LangChain](https://www.langchain.com) es un framework de código abierto para crear aplicaciones basadas en modelos de lenguaje. Ofrece bloques de construcción comunes, como prompts, modelos de chat, herramientas y analizadores de salida, que se conectan en cadenas y agentes, y está disponible para Python y para JavaScript.

LangChain se comunica con los proveedores de modelos mediante paquetes de integración. Su integración con OpenAI, `langchain-openai`, acepta una URL base personalizada, y así es como se conecta a PayPerQ. Esta guía usa Python.

## Configuración paso a paso

Necesitas Python 3 con `pip`, una terminal y una cuenta de PayPerQ con crédito.

### 1. Crea una carpeta de proyecto

Ejecuta estos comandos para crear una carpeta y un entorno virtual dentro de ella:

```bash
mkdir payperq-langchain
```

```bash
cd payperq-langchain
```

```bash
python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

Ahora tu prompt empieza con `(.venv)`.

> **Windows:** en PowerShell, activa el entorno con `.venv\Scripts\Activate.ps1` en lugar del comando `source`.

### 2. Instala la integración de OpenAI de LangChain

Ejecuta:

```bash
pip install langchain-openai
```

La salida incluye una línea que empieza con `Successfully installed` y enumera `langchain-openai`.

### 3. Guarda tu clave de API de PayPerQ

Copia tu clave de API desde [ppq.ai/api-docs](https://ppq.ai/api-docs) y ejecuta este comando, sustituyendo el marcador de posición por tu clave:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

El comando no imprime nada. La clave ya está disponible para los programas que se inicien desde esta terminal.

> **Windows:** en PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` define la variable solo para la ventana actual. Para conservarla en las ventanas nuevas, ejecuta `setx PPQ_API_KEY "<your PayPerQ API key>"` y abre una terminal nueva.

### 4. Llama a un modelo

Crea en la carpeta del proyecto un archivo llamado `hello.py` con este contenido:

```python
import os
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="claude-sonnet-5.5",
    base_url="https://api.ppq.ai/v1",
    api_key=os.environ["PPQ_API_KEY"],
)

response = llm.invoke("Say hello in one short sentence.")
print(response.content)
```

Ejecútalo:

```bash
python hello.py
```

El programa imprime un saludo de una frase del modelo, como `Hello, it's nice to meet you!`.

> **Nota:** `ChatOpenAI` es la clase adecuada para todos los modelos de chat de PayPerQ, incluidos Claude y los modelos abiertos, porque PayPerQ los ofrece todos en el formato de chat de OpenAI.

> **Consejo:** un programa existente que crea `ChatOpenAI` sin una URL base no necesita cambios de código. Establece `OPENAI_BASE_URL` en `https://api.ppq.ai/v1` y `OPENAI_API_KEY` en tu clave de PayPerQ en el entorno que lo inicia.

> **Alternativa:** en LangChain para JavaScript, pasa la dirección como `configuration: { baseURL: 'https://api.ppq.ai/v1' }` al crear `ChatOpenAI` desde `@langchain/openai`.

### 5. Crea una cadena con streaming

Crea un archivo llamado `chain.py` con este contenido:

```python
import os
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-6-luna",
    base_url="https://api.ppq.ai/v1",
    api_key=os.environ["PPQ_API_KEY"],
)

prompt = ChatPromptTemplate.from_template("Translate to {language}: {text}")
chain = prompt | llm | StrOutputParser()

for chunk in chain.stream({"language": "Spanish", "text": "Good morning, friend."}):
    print(chunk, end="", flush=True)
print()
```

Ejecútalo:

```bash
python chain.py
```

El programa imprime la traducción al español, `Buenos días, amigo.`, a medida que el modelo la escribe.

La configuración está completa. El mismo objeto `llm` funciona con las herramientas y los agentes de LangChain, y cualquier ID de modelo de chat de la [lista de modelos](https://ppq.ai/models) puede reemplazar al que aparece en el código. Tus solicitudes y su costo aparecen en [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Solución de problemas

**Un error de autenticación con `Error code: 401`.** Qué pasó: PayPerQ no reconoció la clave. Causa probable: la clave se pegó con algún carácter faltante, o `PPQ_API_KEY` no está definida en esta terminal. Solución: copia la clave de nuevo desde [ppq.ai/api-docs](https://ppq.ai/api-docs) y repite el paso 3.

**`Error code: 400` con `is not a valid model ID`.** Qué pasó: PayPerQ no tiene ningún modelo con ese nombre. Causa probable: un error tipográfico o un ID de modelo de otro proveedor. Solución: usa un ID exactamente como aparece en la [lista de modelos](https://ppq.ai/models).

**`KeyError: 'PPQ_API_KEY'`.** Qué pasó: el programa no pudo encontrar la clave en el entorno. Causa probable: el programa se ejecuta en una terminal nueva que no tiene la variable. Solución: repite el paso 3 en la terminal donde ejecutas el programa.

## ¿Tienes problemas?

Contáctanos a través del chatbot de atención al cliente que aparece en la esquina inferior derecha del sitio de PayPerQ, en nuestro [canal de Telegram](https://t.me/+ZjJDTazIrV0zNDFh) o en [Discord](https://discord.gg/BmMntEShYg).

Esta guía es de código abierto. Si algún paso deja de funcionar, abre [la guía en GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-langchain-with-payperq.md) y usa el icono del lápiz para proponer una corrección, o [abre un issue](https://github.com/PayPerQ/ppq-integration-guides/issues); los cambios se publican después de que un responsable de PayPerQ los revise.
