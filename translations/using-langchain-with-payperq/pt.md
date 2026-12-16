## O que é o LangChain?

O [LangChain](https://www.langchain.com) é um framework de código aberto para criar aplicações com modelos de linguagem. Ele oferece blocos de construção comuns, como prompts, modelos de chat, ferramentas e parsers de saída, que você conecta em chains e agentes, e está disponível para Python e para JavaScript.

O LangChain se comunica com os provedores de modelos por meio de pacotes de integração. Sua integração com a OpenAI, `langchain-openai`, aceita uma URL base personalizada, e é assim que ele se conecta ao PayPerQ. Este guia usa Python.

## Configuração passo a passo

Você precisa de Python 3 com `pip`, um terminal e uma conta no PayPerQ com créditos.

### 1. Crie uma pasta de projeto

Execute estes comandos para criar uma pasta e um ambiente virtual dentro dela:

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

Agora o seu prompt começa com `(.venv)`.

> **Windows:** no PowerShell, ative o ambiente com `.venv\Scripts\Activate.ps1` em vez do comando `source`.

### 2. Instale a integração do LangChain com a OpenAI

Execute:

```bash
pip install langchain-openai
```

A saída inclui uma linha que começa com `Successfully installed` e lista `langchain-openai`.

### 3. Armazene sua chave de API do PayPerQ

Copie sua chave de API em [ppq.ai/api-docs](https://ppq.ai/api-docs) e execute este comando, colocando a sua chave no lugar do marcador:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

O comando não imprime nada. A chave agora está disponível para os programas iniciados neste terminal.

> **Windows:** no PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` define a variável apenas para a janela atual. Para mantê-la em novas janelas, execute `setx PPQ_API_KEY "<your PayPerQ API key>"` e abra um novo terminal.

### 4. Chame um modelo

Crie um arquivo chamado `hello.py` na pasta do projeto com este conteúdo:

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

Execute-o:

```bash
python hello.py
```

O programa imprime uma saudação de uma frase gerada pelo modelo, como `Hello, it's nice to meet you!`.

> **Observação:** `ChatOpenAI` é a classe correta para todos os modelos de chat do PayPerQ, incluindo o Claude e modelos abertos, porque o PayPerQ serve todos eles no formato de chat da OpenAI.

> **Dica:** um programa existente que cria `ChatOpenAI` sem uma URL base não precisa de nenhuma alteração de código. Defina `OPENAI_BASE_URL` como `https://api.ppq.ai/v1` e `OPENAI_API_KEY` como a sua chave do PayPerQ no ambiente que o inicia.

> **Alternativa:** no LangChain para JavaScript, passe o endereço como `configuration: { baseURL: 'https://api.ppq.ai/v1' }` ao criar `ChatOpenAI` a partir de `@langchain/openai`.

### 5. Crie uma chain com streaming

Crie um arquivo chamado `chain.py` com este conteúdo:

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

Execute-o:

```bash
python chain.py
```

O programa imprime a tradução para o espanhol, `Buenos días, amigo.`, à medida que o modelo a escreve.

A configuração está concluída. O mesmo objeto `llm` funciona com as ferramentas e os agentes do LangChain, e qualquer ID de modelo de chat da [lista de modelos](https://ppq.ai/models) pode substituir o que está no código. Suas requisições e o respectivo custo aparecem em [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Solução de problemas

**Um erro de autenticação com `Error code: 401`.** O que aconteceu: o PayPerQ não reconheceu a chave. Causa provável: a chave foi colada com algum caractere faltando, ou `PPQ_API_KEY` não está definida neste terminal. Solução: copie a chave novamente em [ppq.ai/api-docs](https://ppq.ai/api-docs) e repita o passo 3.

**`Error code: 400` com `is not a valid model ID`.** O que aconteceu: o PayPerQ não tem nenhum modelo com esse nome. Causa provável: erro de digitação ou um ID de modelo de outro provedor. Solução: use um ID exatamente como aparece na [lista de modelos](https://ppq.ai/models).

**`KeyError: 'PPQ_API_KEY'`.** O que aconteceu: o programa não encontrou a chave no ambiente. Causa provável: o programa está rodando em um novo terminal que não tem a variável. Solução: repita o passo 3 no terminal em que você executa o programa.

## Problemas?

Entre em contato conosco pelo chatbot de atendimento ao cliente no canto inferior direito do site do PayPerQ, em nosso [canal do Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou no [Discord](https://discord.gg/BmMntEShYg).

Este guia é de código aberto. Se algum passo deixar de funcionar, abra [o guia no GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-langchain-with-payperq.md) e use o ícone de lápis para propor uma correção, ou [abra uma issue](https://github.com/PayPerQ/ppq-integration-guides/issues); as alterações entram no ar depois de revisadas por um mantenedor do PayPerQ.
