## O que é o OpenHands?

O OpenHands é uma plataforma aberta para executar agentes de programação com IA em trabalhos reais de engenharia. De acordo com a [documentação](https://docs.openhands.dev/overview/introduction.md), você executa agentes em conversas, os automatiza com agendamentos e eventos, os estende com skills, plugins e servidores MCP, e usa qualquer LLM.

O Agent Canvas é o workspace gratuito e de código aberto do OpenHands que você executa na sua própria máquina. Você o abre no navegador, escolhe uma pasta como workspace e conversa com o agente OpenHands, que pode ler e editar os arquivos dessa pasta. Este guia instala o Agent Canvas com o npm e conecta o agente dele ao PayPerQ.

## Configuração passo a passo

### 1. Verifique os pré-requisitos

Você precisa de:

- Uma conta no PayPerQ e uma chave de API. Copie a chave em [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Node.js 24 ou superior e [`uv`](https://docs.astral.sh/uv/getting-started/installation/). A documentação do OpenHands diz que o runtime local do servidor de agentes usa `uv`.
- macOS, Linux ou Windows com PowerShell ou WSL2, as configurações que a documentação do OpenHands cita para a instalação via npm.

Execute um comando para verificar o Node.js:

```bash
node --version
```

A versão exibida começa com `v24` ou superior.

Execute um comando para verificar o `uv`:

```bash
uv --version
```

Ele exibe uma versão como `uv 0.13.15`.

### 2. Instale o Agent Canvas

Execute um comando para instalar o pacote globalmente:

```bash
npm install -g @openhands/agent-canvas
```

O npm termina com uma linha como `added 468 packages`.

> **Observação:** o npm pode exibir avisos `install-scripts` depois da contagem de pacotes. O pacote está instalado.

### 3. Inicie o Agent Canvas

Execute um comando para iniciar toda a stack local:

```bash
agent-canvas
```

O terminal exibe uma caixa intitulada `Agent Canvas + Automation Stack` com `Main UI: http://localhost:8000/`. A primeira inicialização baixa algumas dependências, então pode levar um minuto.

![Banner de inicialização do Agent Canvas com o endereço da interface principal](/blog-images/using-openhands-with-payperq/02-agent-canvas-start.png)

Mantenha este terminal aberto enquanto usa o Agent Canvas. Abra `http://localhost:8000` no navegador.

### 4. Crie uma pasta para o teste

Crie uma pasta chamada `project` na sua pasta pessoal e, dentro dela, um arquivo de texto chamado `hello.txt` com esta única linha:

```text
The PayPerQ test file says: pineapple-42
```

Você seleciona esta pasta como workspace no passo 6, e o prompt de teste do passo 8 pede ao agente que leia o arquivo.

### 5. Adicione o PayPerQ na configuração da primeira execução

Na primeira vez que você abre o Agent Canvas, aparece um assistente de configuração. Responda às telas em ordem:

1. **Help improve OpenHands.** A tela pergunta se você quer enviar dados de uso anônimos e traz a caixa de seleção marcada. Mantenha ou desmarque a caixa e clique em **Confirm preferences**.
2. **Choose your agent.** **OpenHands** já está selecionado. Clique em **Next**.
3. **Set up your LLM.** O formulário abre na aba **Basic**. Clique na aba **Advanced**.
   ![Tela Set up your LLM com a aba Advanced selecionada](/blog-images/using-openhands-with-payperq/05-set-up-llm-advanced-empty.png)
4. **Authentication.** Deixe **API key**.
5. **Custom Model.** Substitua o texto por `openai/moonshotai/kimi-k3.1-pro`.
6. **Base URL.** Digite `https://api.ppq.ai/v1`.
7. **API Key.** Cole `<your PayPerQ API key>`. O campo mostra pontos, não a chave.
   ![Aba Advanced preenchida com o modelo do PayPerQ, a base URL e uma chave de API mascarada](/blog-images/using-openhands-with-payperq/06-set-up-llm-advanced-filled.png)
8. Clique em **Next**.
9. **Say hello.** A última tela oferece uma primeira mensagem e modelos de fluxo de trabalho. Clique em **Close**. Você envia sua primeira mensagem no passo 8.

A tela inicial aparece com o texto "What do you want to work on?".

![Tela inicial do Agent Canvas](/blog-images/using-openhands-with-payperq/08-home-screen.png)

> **Observação:** o ID do modelo tem duas partes. `openai/` diz ao Agent Canvas para se comunicar com um endpoint compatível com a OpenAI. `moonshotai/kimi-k3.1-pro` é o `id` do modelo no catálogo do PayPerQ em [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

> **Observação:** no JSON do catálogo, o campo `id` é a parte depois de `openai/`; verifique os campos `pricing` e `supported_parameters`. `kimi-k3.1-pro` é um exemplo; qualquer modelo do catálogo que liste `tools` em `supported_parameters` pode ser usado da mesma forma.

> **Observação:** no momento da escrita, o `moonshotai/kimi-k3.1-pro` custa $2.11 por 1M de tokens de entrada e $10.55 por 1M de tokens de saída. Consulte [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para ver os preços atuais.

### 6. Selecione o workspace

O agente trabalha na pasta que você abre como workspace. Escolha um item de menu e responda aos diálogos em ordem:

1. Abaixo da caixa de mensagem na tela inicial, clique em **Open Workspace**.
2. No diálogo **Open Workspace**, abra a lista **Select a workspace** e escolha **+ Add Workspace**.
3. No diálogo **Add workspaces**, dê um duplo clique na pasta `project` do passo 4 para abri-la.
   ![Diálogo Add workspaces listando as pastas da pasta pessoal](/blog-images/using-openhands-with-payperq/09-add-workspace-dialog.png)
4. Clique em **Add this directory**.
5. De volta ao **Open Workspace**, a lista agora mostra `project`. Selecione-o e clique em **Confirm**.

Um chip `project` aparece abaixo da caixa de mensagem.

![Tela inicial com o workspace do projeto selecionado](/blog-images/using-openhands-with-payperq/10-workspace-selected.png)

### 7. Verifique o modelo ativo

Clique no nome do modelo dentro da caixa de mensagem (`kimi-k3.1-pro`). Um menu abre com **LLM PROFILE** à direita. Ele deve listar `kimi-k3.1-pro` com `openai/moonshotai/kimi-k3.1-pro` logo abaixo e uma marca de seleção.

![Menu de modelos listando o perfil solar-mini-4-5 com openai/upstage/solar-mini-4-5](/blog-images/using-openhands-with-payperq/11-llm-profile-check.png)

Pressione Escape para fechar o menu.

### 8. Envie um prompt de teste

Clique na caixa de mensagem, digite este prompt e clique no botão de seta para enviá-lo:

```text
Read the file hello.txt and tell me exactly what it says.
```

Uma conversa é aberta. O agente mostra uma ação `Read hello.txt` e responde com a linha `The PayPerQ test file says: pineapple-42`.

![Conversa em que o agente leu o hello.txt e respondeu com o conteúdo dele](/blog-images/using-openhands-with-payperq/13-test-answer.png)

A configuração está completa: o OpenHands está respondendo por meio do PayPerQ. Veja quanto as requisições custaram em [ppq.ai/account-activity](https://ppq.ai/account-activity).

> **Dica:** para usar outro modelo do PayPerQ, abra **Agents**, clique em **Edit** no perfil `default`, clique no lápis ao lado do perfil de LLM e altere **Custom Model** na aba **Advanced**. A documentação do OpenHands recomenda usar "o modelo mais forte que você puder pagar para tarefas de longa duração ou de alto risco".

### Solução de problemas

**`agent-canvas: command not found` após a instalação.** O que aconteceu: o shell não encontra o comando que o npm instalou. Causa provável: o terminal foi aberto antes da instalação, ou o diretório global `bin` do npm não está no seu `PATH`. Solução: abra um novo terminal e execute `agent-canvas` novamente.

**A inicialização falha e menciona `uv` ou `uvx`.** O que aconteceu: o Agent Canvas usa o `uv` para executar seu servidor de agentes local. Causa provável: o `uv` não está instalado. Solução: instale-o pelo [guia de instalação do uv](https://docs.astral.sh/uv/getting-started/installation/), abra um novo terminal, verifique `uv --version` e execute `agent-canvas` novamente.

**A inicialização informa que a porta 8000 já está em uso.** O que aconteceu: outro programa está usando a porta. Solução: execute `agent-canvas --port 3000` e abra `http://localhost:3000`.

**Uma conversa falha antes de o agente responder, com um erro de autenticação ou de modelo.** O que aconteceu: o perfil de LLM enviou uma requisição que o PayPerQ ou o Agent Canvas rejeitou. Causa provável: a chave de API está ausente ou foi digitada errado, o ID do modelo não começa com `openai/`, ou a Base URL está errada. Solução: abra **Agents**, clique em **Edit** no perfil `default`, clique no lápis ao lado do perfil de LLM e confira **Custom Model** (`openai/moonshotai/kimi-k3.1-pro`), **Base URL** (`https://api.ppq.ai/v1`) e a chave de [ppq.ai/api-docs](https://ppq.ai/api-docs). Inicie uma nova conversa depois de salvar.

**`LLM Provider NOT provided`.** O que aconteceu: o nome do modelo não traz informação do provedor. Causa provável: falta o prefixo `openai/` em **Custom Model**. Solução: defina o campo como `openai/` seguido do ID do modelo do PayPerQ, por exemplo `openai/moonshotai/kimi-k3.1-pro`.

## Problemas?

Entre em contato pelo chatbot de atendimento ao cliente no canto inferior direito do site do PayPerQ, em nosso [canal do Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou no [Discord](https://discord.gg/BmMntEShYg).

Este guia é de código aberto. Se algum passo deixar de funcionar, abra [o guia no GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-openhands-with-payperq.md) e use o ícone de lápis para propor uma correção, ou [abra uma issue](https://github.com/PayPerQ/ppq-integration-guides/issues); as alterações entram no ar depois de revisadas por um mantenedor do PayPerQ.
