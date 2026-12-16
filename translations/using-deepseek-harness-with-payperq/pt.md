## O que é o DeepSeek Harness?

O DeepSeek Harness (`dsh`) é um agent harness de código aberto desenvolvido pela DeepSeek AI. Ele é construído sobre uma arquitetura "everything-is-a-plugin" (tudo é plugin) baseada no Cordis e roda como aplicativo de desktop ou como uma interface Web que você inicia pela linha de comando.

Em uma sessão, o agente pode ler e editar arquivos em um workspace que você escolhe, executar comandos, delegar tarefas e manter um plano. O projeto está em developer preview, e o README avisa sobre mudanças que quebram a compatibilidade.

Este guia inicia a interface Web com `npx` e adiciona o PayPerQ como provedor de modelos personalizado, para que o agente rode com modelos do PayPerQ.

## Configuração passo a passo

### 1. Pré-requisitos

- Uma conta no PayPerQ e uma chave de API. Faça login em [ppq.ai](https://ppq.ai), abra [ppq.ai/api-docs](https://ppq.ai/api-docs) e copie a chave da caixa "Your API Key". Você pode criar mais chaves em [ppq.ai/api-keys](https://ppq.ai/api-keys).
- Node.js 24.22.3 ou mais recente, ou 26.13.1 ou mais recente. Essas são as versões que o pacote `@deepseek-ai/dsh` lista no campo `engines` no npm.

Verifique a versão do Node.js executando este comando em um terminal:

```bash
node -v
```

A saída é `v24.22.3` ou superior (ou `v26.13.1` ou superior).

> **Nota:** o aviso de segurança do DeepSeek Harness diz que ele pode executar comandos gerados pelo modelo e recomenda usar uma máquina virtual descartável, um contêiner ou um ambiente dedicado, com os menores privilégios necessários.

### 2. Inicie o DeepSeek Harness

Abra um terminal na pasta do projeto em que você quer que o agente trabalhe e execute um comando:

```bash
npx @deepseek-ai/dsh web --no-open
```

1. **Ok to proceed? (y)** O npx oferece instalar o `@deepseek-ai/dsh`. Digite `y` e pressione Enter.
   ![npx perguntando se deve instalar @deepseek-ai/dsh](/blog-images/using-deepseek-harness-with-payperq/01-npx-proceed-prompt.png)
2. O servidor inicia e imprime uma linha como `dsh web: http://127.0.0.1:3080/?token=...`. Deixe este terminal aberto.
   ![dsh imprimindo o endereço da interface Web](/blog-images/using-deepseek-harness-with-payperq/02-server-started.png)

Abra o endereço impresso no navegador.

> **Dica:** sem `--no-open`, o README diz que o comando abre a interface Web no navegador padrão ao iniciar localmente.

### 3. Feche as caixas de diálogo de boas-vindas

1. **Preview Notice.** Clique em **Continue**.
   ![Caixa de diálogo Preview Notice](/blog-images/using-deepseek-harness-with-payperq/04-preview-notice.png)
2. **Get started.** A caixa de diálogo oferece **Add API Key** ou **Sign in** para uma conta DeepSeek. Clique em **Add API Key** e depois em **Configure later** na caixa de diálogo seguinte. Você adicionará o PayPerQ no próximo passo.
   ![Caixa de diálogo Get started](/blog-images/using-deepseek-harness-with-payperq/05-get-started-dialog.png)

> **Nota:** se aparecer uma notificação dizendo "Unable to create default workspace. Use Choose workspace to select a folder.", ignore-a: você escolhe o workspace no passo 5.

### 4. Adicione o PayPerQ como provedor de modelos

Neste passo, use a interface Web. A chave que você inserir é armazenada pelo DeepSeek Harness (a documentação diz que as chaves são somente de escrita e ficam guardadas em `$DSH_HOME/.credentials.yaml`), então você não precisa de uma variável de ambiente.

1. Clique em **More** na parte inferior da barra lateral esquerda e depois em **Settings**.
   ![Menu More com Settings](/blog-images/using-deepseek-harness-with-payperq/07-settings-menu.png)
2. Abra **Models** e clique em **Add model provider**.
3. Mude o cartão para a aba **Custom model API** e preencha os campos:
   - **Provider ID:** `payperq`
   - **Display name:** `PayPerQ`
   - **API protocol:** **OpenAI Chat Completions**
   - **Base URL:** `https://api.ppq.ai/v1`
   - **API key:** `<your PayPerQ API key>` (o campo é mascarado)
   ![Formulário Custom model API preenchido](/blog-images/using-deepseek-harness-with-payperq/09-custom-form-filled.png)
4. Em **Models**, clique em **Fetch available models**. Abre-se uma lista pesquisável do catálogo do PayPerQ com todos os modelos marcados.
5. Clique em **Deselect all**, digite `deepseek-v4-flash` na caixa de busca e marque `deepseek/deepseek-v4-flash`.
   ![Lista Choose models com deepseek/deepseek-v4-flash marcado](/blog-images/using-deepseek-harness-with-payperq/10-choose-models.png)
6. Clique em **Update list**. O formulário agora lista o modelo `deepseek/deepseek-v4-flash` ("DeepSeek V4 Flash 0423").
7. Clique em **Create provider**. A página Models lista o **PayPerQ** com o rótulo **Custom** ao lado do cartão da API da DeepSeek.
   ![PayPerQ listado na página Models](/blog-images/using-deepseek-harness-with-payperq/12-provider-created.png)

> **Nota:** no momento da redação, o `deepseek/deepseek-v4-flash` custa $0.09495 por 1M de tokens de entrada e $0.1899 por 1M de tokens de saída. Consulte [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para ver os preços atuais.

> **Nota:** o modelo é um exemplo. A lista completa de modelos do PayPerQ está em [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). O DeepSeek Harness lê esse catálogo por meio de **Fetch available models**; na lista dele, o modelo `id` é o nome do modelo que você marca e o `name` do catálogo é o rótulo exibido no seletor de modelos. Você também pode adicionar um ID de modelo manualmente com **Add model**.

### 5. Escolha um workspace

A caixa de sessão fica indisponível até que um workspace seja selecionado.

1. Feche Settings e clique em **Choose workspace** acima da caixa de mensagem.
2. Em **Select Workspace Directory**, clique na pasta do seu projeto e depois em **Open**.
   ![Caixa de diálogo Select Workspace Directory](/blog-images/using-deepseek-harness-with-payperq/13-select-workspace.png)

### 6. Selecione o modelo do PayPerQ

Clique em **Select model** no canto inferior direito da caixa de mensagem. A lista mostra um grupo **PayPerQ** com **DeepSeek V4 Flash 0423**. Clique nele.

![Seletor de modelos mostrando PayPerQ e DeepSeek V4 Flash 0423](/blog-images/using-deepseek-harness-with-payperq/14-model-picker.png)

O botão agora exibe **DeepSeek V4 Flash 0423**. Selecionar um modelo também o torna o padrão para novas sessões.

### 7. Envie um prompt de teste

Crie um arquivo chamado `hello.txt` na pasta do seu workspace com uma linha de texto. Depois, digite este prompt na caixa de mensagem e pressione Enter:

```text
Read hello.txt and tell me what it says.
```

O agente lê o arquivo e a resposta cita o texto dele, com "Completed" acima.

![O agente lê hello.txt e responde](/blog-images/using-deepseek-harness-with-payperq/15-test-answer.png)

A configuração está concluída. Veja quanto cada requisição custou na [página de atividade da sua conta PayPerQ](https://ppq.ai/account-activity). Para usar outro modelo, adicione-o em **Settings → Models** editando o provedor PayPerQ e selecione-o no seletor de modelos.

### Solução de problemas

**`Cannot find module '.../node_modules/openai/index.mjs'` com `PI_AI_ERROR` após enviar um prompt.** O que aconteceu: a interação falhou antes de qualquer requisição sair do DeepSeek Harness. Causa provável: uma instalação interrompida do `npx` deixou um pacote incompleto no cache do npm. Solução: pare o servidor com Ctrl+C, exclua a pasta `_npx` no diretório de cache do npm, execute `npx @deepseek-ai/dsh web --no-open` novamente e abra o novo endereço.

**Fetch available models retorna 401.** O que aconteceu: o endpoint rejeitou a chave. Causa provável: a chave foi digitada errado ou foi revogada. Solução: cole a chave novamente a partir de [ppq.ai/api-docs](https://ppq.ai/api-docs). A documentação do DeepSeek Harness diz que a descoberta envia `GET {baseURL}/models` com uma chave bearer; se a lista continuar vazia, adicione o ID do modelo manualmente com **Add model**.

**`UNKNOWN_MODEL`.** O que aconteceu: o modelo selecionado não está configurado. Solução: selecione um modelo configurado no seletor ou adicione o modelo ausente ao provedor PayPerQ (documentação do DeepSeek Harness).

**A caixa de mensagem mostra "Select model" e não aceita entrada.** O que aconteceu: nenhum modelo padrão está definido, ou o provedor dele foi excluído (documentação do DeepSeek Harness). Solução: escolha um modelo no seletor de modelos.

## Problemas?

Entre em contato conosco pelo chatbot de atendimento ao cliente no canto inferior direito do site do PayPerQ, no nosso [canal do Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou no [Discord](https://discord.gg/BmMntEShYg).

Este guia é de código aberto. Se algum passo deixar de funcionar, abra [o guia no GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-deepseek-harness-with-payperq.md) e use o ícone de lápis para propor uma correção, ou [abra uma issue](https://github.com/PayPerQ/ppq-integration-guides/issues); as alterações são publicadas depois que um mantenedor do PayPerQ as revisa.
