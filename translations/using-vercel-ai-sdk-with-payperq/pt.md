## O que é o Vercel AI SDK?

O AI SDK é um kit de ferramentas open source em TypeScript da [Vercel](https://vercel.com) para criar aplicações com modelos de linguagem. O pacote `ai` oferece um único conjunto de funções, como `generateText` e `streamText`, que funcionam da mesma maneira em diferentes provedores de modelos.

Os provedores são pacotes separados. O pacote `@ai-sdk/openai-compatible` conecta o SDK a qualquer serviço que use o formato de chat da OpenAI, e é assim que ele se conecta à PayPerQ.

## Configuração passo a passo

Você precisa de uma versão atual do Node.js com `npm`, um terminal e uma conta na PayPerQ com créditos.

### 1. Crie uma pasta de projeto

Execute estes comandos:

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

A pasta agora contém um arquivo `package.json`.

### 2. Instale os pacotes

Execute:

```bash
npm install ai @ai-sdk/openai-compatible
```

A saída inclui uma linha que começa com `added` seguida de uma contagem de pacotes.

### 3. Armazene sua chave de API da PayPerQ

Copie sua chave de API em [ppq.ai/api-docs](https://ppq.ai/api-docs) e execute este comando, colocando a chave no lugar do marcador:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

O comando não exibe nada. A chave agora está disponível para os programas iniciados a partir deste terminal.

> **Windows:** no PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` define a variável apenas para a janela atual. Para mantê-la em novas janelas, execute `setx PPQ_API_KEY "<your PayPerQ API key>"` e abra um novo terminal.

### 4. Gere texto

Crie um arquivo chamado `hello.mjs` na pasta do projeto com este conteúdo:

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

Execute-o:

```bash
node hello.mjs
```

O programa exibe uma saudação de uma frase gerada pelo modelo, como `Hello, it's nice to meet you!`.

### 5. Receba a resposta em streaming

Crie um arquivo chamado `stream.mjs` com este conteúdo:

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

Execute-o:

```bash
node stream.mjs
```

Os números de 1 a 5 aparecem uma linha por vez, conforme o modelo os escreve.

A configuração está concluída. O provedor `payperq` aceita qualquer ID de modelo de chat da [lista de modelos](https://ppq.ai/models), então trocar de modelo exige mudar apenas uma palavra, e a chamada de ferramentas por meio da opção `tools` do SDK funciona da mesma forma que com outros provedores. Suas requisições e o custo delas aparecem em [ppq.ai/account-activity](https://ppq.ai/account-activity).

### Solução de problemas

**`AI_APICallError: Unauthorized` com código de status 401.** O que aconteceu: a PayPerQ não reconheceu a chave. Causa provável: a chave foi colada com algum caractere faltando, ou `PPQ_API_KEY` não está definida neste terminal. Solução: copie a chave novamente em [ppq.ai/api-docs](https://ppq.ai/api-docs) e repita o passo 3.

**`AI_APICallError` com `is not a valid model ID` e código de status 400.** O que aconteceu: a PayPerQ não tem nenhum modelo com esse nome. Causa provável: um erro de digitação ou um ID de modelo de outro provedor. Solução: use um ID exatamente como aparece na [lista de modelos](https://ppq.ai/models).

**`SyntaxError: Cannot use import statement outside a module`.** O que aconteceu: o Node.js tratou o arquivo como um formato de script mais antigo. Causa provável: o arquivo não termina em `.mjs` e o comando `npm pkg set type=module` do passo 1 foi ignorado. Solução: execute esse comando na pasta do projeto ou renomeie o arquivo para que termine em `.mjs`.

## Problemas?

Entre em contato pelo chatbot de atendimento ao cliente no canto inferior direito do site da PayPerQ, em nosso [canal do Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou no [Discord](https://discord.gg/BmMntEShYg).

Este guia é open source. Se algum passo deixar de funcionar, abra [o guia no GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vercel-ai-sdk-with-payperq.md) e use o ícone de lápis para propor uma correção, ou [abra uma issue](https://github.com/PayPerQ/ppq-integration-guides/issues); as alterações entram no ar depois que um mantenedor da PayPerQ as revisar.
