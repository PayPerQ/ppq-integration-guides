## O que é o SDK da Anthropic?

O SDK da Anthropic é a biblioteca cliente oficial da [Anthropic](https://www.anthropic.com) para a sua Messages API. Ele é publicado para Python como `anthropic` e para TypeScript e JavaScript como `@anthropic-ai/sdk`, e cuida de requisições, streaming, novas tentativas e respostas tipadas para você.

O PayPerQ oferece a mesma Messages API em `https://api.ppq.ai`, então o código escrito para o SDK funciona no PayPerQ depois que você altera a URL base e a chave de API. Este guia usa Python.

## Configuração passo a passo

Você precisa de Python 3 com `pip`, um terminal e uma conta no PayPerQ com créditos.

### 1. Crie uma pasta de projeto

Execute estes comandos para criar uma pasta e um ambiente virtual dentro dela:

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

Agora o seu prompt começa com `(.venv)`.

> **Windows:** no PowerShell, ative o ambiente com `.venv\Scripts\Activate.ps1` em vez do comando `source`.

### 2. Instale o SDK

Execute:

```bash
pip install anthropic
```

A saída inclui uma linha que começa com `Successfully installed` e lista `anthropic`.

### 3. Guarde a sua chave de API do PayPerQ

Copie a sua chave de API em [ppq.ai/api-docs](https://ppq.ai/api-docs) e execute este comando, colocando a chave no lugar do marcador:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

O comando não imprime nada. A chave agora está disponível para os programas iniciados a partir deste terminal.

> **Windows:** no PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` define a variável apenas para a janela atual. Para mantê-la em novas janelas, execute `setx PPQ_API_KEY "<your PayPerQ API key>"` e abra um novo terminal.

### 4. Envie uma mensagem

Crie um arquivo chamado `hello.py` na pasta do projeto com este conteúdo:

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

Execute-o:

```bash
python hello.py
```

O programa imprime uma saudação de uma frase do modelo, como `Hello, nice to meet you!`.

> **Observação:** a URL base não tem `/v1` no final. O SDK adiciona `/v1/messages` por conta própria.

> **Alternativa:** o SDK para TypeScript aceita as mesmas duas configurações: `new Anthropic({ baseURL: 'https://api.ppq.ai', apiKey: process.env.PPQ_API_KEY })`.

> **Dica:** um programa existente que cria o cliente com `Anthropic()` não precisa de nenhuma alteração no código. Defina `ANTHROPIC_BASE_URL` como `https://api.ppq.ai` e `ANTHROPIC_API_KEY` como a sua chave do PayPerQ no ambiente que o inicia.

### 5. Receba a resposta em streaming

Crie um arquivo chamado `stream.py` com este conteúdo:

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

Execute-o:

```bash
python stream.py
```

Os números de 1 a 5 aparecem uma linha por vez, conforme o modelo os escreve.

A configuração está concluída. Para usar outro modelo Claude, substitua `claude-sonnet-5.5` por um ID da [lista de modelos](https://ppq.ai/models), por exemplo `claude-opus-5.5`. Suas requisições e o respectivo custo aparecem em [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Solução de problemas

**`NotFoundError: 404` com `Cannot POST /v1/v1/messages`.** O que aconteceu: a requisição foi enviada para um caminho que não existe. Causa provável: a URL base termina em `/v1`. Solução: defina a URL base como `https://api.ppq.ai`, sem nada depois.

**`AuthenticationError: 401 API key not found or has been revoked`.** O que aconteceu: o PayPerQ não reconheceu a chave. Causa provável: a chave foi colada com algum caractere faltando, ou `PPQ_API_KEY` não está definida neste terminal. Solução: copie a chave novamente em [ppq.ai/api-docs](https://ppq.ai/api-docs) e repita o passo 3.

**`BadRequestError: 400` com `is not a valid model ID`.** O que aconteceu: o PayPerQ não tem nenhum modelo com esse nome. Causa provável: um erro de digitação ou um ID de modelo de outro provedor. Solução: use um ID exatamente como aparece na [lista de modelos](https://ppq.ai/models).

**`KeyError: 'PPQ_API_KEY'`.** O que aconteceu: o programa não encontrou a chave no ambiente. Causa provável: o programa está rodando em um novo terminal que não tem a variável. Solução: repita o passo 3 no terminal em que você executa o programa.

## Problemas?

Entre em contato conosco pelo chatbot de atendimento ao cliente no canto inferior direito do site do PayPerQ, em nosso [canal no Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou no [Discord](https://discord.gg/BmMntEShYg).

Este guia é de código aberto. Se algum passo deixar de funcionar, abra [o guia no GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-anthropic-sdk-with-payperq.md) e use o ícone de lápis para propor uma correção, ou [abra uma issue](https://github.com/PayPerQ/ppq-integration-guides/issues); as alterações são publicadas depois de revisadas por um mantenedor do PayPerQ.
