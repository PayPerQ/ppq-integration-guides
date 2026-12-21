## O que é o Continue?

Continue é um agente de programação de código aberto da Continue Dev, Inc. Ele está disponível como CLI (`cn`), extensão para VS Code e plugin para JetBrains, e a CLI é o mesmo agente que alimenta as extensões para IDE, executando no seu terminal. Ele pode editar arquivos, executar comandos e realizar tarefas de várias etapas.

Este guia usa o Continue CLI. Você adiciona o PayPerQ como provedor de modelos compatível com a OpenAI em `~/.continue/config.yaml`, de modo que cada requisição é cobrada do seu saldo no PayPerQ.

## Configuração passo a passo

### 1. Pré-requisitos

- Uma conta no PayPerQ e uma chave de API. Copie a chave em [ppq.ai/api-docs](https://ppq.ai/api-docs) (você pode criar mais chaves em [ppq.ai/api-keys](https://ppq.ai/api-keys)).
- macOS, Linux ou Windows. A documentação do Continue traz um comando de instalação para cada um.
- O Node.js 20 ou mais recente é necessário para a instalação via npm. O instalador de shell do próximo passo instala o próprio Node.js quando ele não está presente.

### 2. Instale o Continue CLI

Execute este comando em um terminal:

```bash
curl -fsSL https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.sh | bash
```

Quando terminar, você verá `==> Continue CLI installation complete!` e `==> Ready! Run: cn --help`.

![Instalador do Continue CLI concluído](/blog-images/using-continue-with-payperq/01-install-script.png)

> **Perfil do shell:** no macOS, o shell padrão é o zsh e o perfil é `~/.zshrc`; na maioria das distribuições Linux, é o bash e `~/.bashrc`; no Windows, o PowerShell carrega o arquivo indicado por `$PROFILE`. Abra um novo terminal depois de editá-lo.

> **Windows:** a documentação do Continue indica este comando do PowerShell: `irm https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.ps1 | iex`

> **Alternativa:** se você já tem o Node.js 20 ou mais recente, `npm i -g @continuedev/cli` instala a mesma CLI em qualquer plataforma.

Abra um novo terminal e confira a instalação executando:

```bash
cn --version
```

Ele exibe um número de versão, por exemplo `1.5.47`.

![Saída de cn --version](/blog-images/using-continue-with-payperq/02-cn-version.png)

### 3. Armazene sua chave de API do PayPerQ

O Continue lê referências `${{ secrets.NAME }}` de um arquivo `.env`, de modo que a chave fica fora do arquivo de configuração. Primeiro, crie a pasta executando:

```bash
mkdir -p ~/.continue
```

Depois, crie o arquivo `~/.continue/.env` com este conteúdo:

```
PPQ_API_KEY=<your PayPerQ API key>
```

> **Windows:** `~` é a sua pasta de usuário, então este arquivo é `%USERPROFILE%\.continue\.env`.

> **Observação:** a documentação do Continue diz que ele resolve `${{ secrets.X }}` a partir destas fontes, em ordem: o `.env` do workspace, o `.continue/.env` do workspace, o `~/.continue/.env` global e, por fim, as variáveis de ambiente do processo. Uma `PPQ_API_KEY` definida em uma fonte anterior prevalece sobre este arquivo.

### 4. Adicione o PayPerQ como provedor de modelos

Crie o arquivo `~/.continue/config.yaml` com este conteúdo:

```yaml
name: PayPerQ
version: 0.0.1
schema: v1

models:
  - name: Kimi K3.1 Pro
    provider: openai
    model: moonshotai/kimi-k3.1-pro
    apiBase: https://api.ppq.ai/v1
    apiKey: ${{ secrets.PPQ_API_KEY }}
```

> **Windows:** a documentação do Continue indica o local no Windows como `%USERPROFILE%\.continue\config.yaml`.

`provider: openai` com `apiBase` é a forma documentada pelo Continue de usar um provedor compatível com a API da OpenAI. `model` é o ID do modelo no catálogo do PayPerQ e `name` é o nome que o Continue exibe.

> **Observação:** o `moonshotai/kimi-k3.1-pro` custa $2.11 por 1M de tokens de entrada e $10.55 por 1M de tokens de saída no momento da redação. Consulte [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para ver os preços atuais.

### 5. Escolha um modelo

A linha `model` do passo 4 é o modelo que o Continue usa. Esta é uma entrada de exemplo; a lista completa de modelos está no catálogo em [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). O formato do catálogo é diferente do formato do Continue: copie o `id` de uma entrada do catálogo para `model` e o `name` dela (ou qualquer nome que você preferir) para `name`. Adicione mais um bloco `- name:` em `models:` para cada modelo extra.

### 6. Inicie o Continue com a sua configuração

Vá até a pasta de um projeto e execute:

```bash
cd /path/to/your/project
```

Depois, inicie o Continue com o seu arquivo de configuração:

```bash
cn --config ~/.continue/config.yaml
```

O banner do Continue abre e mostra `Config: PayPerQ` e `Model: Kimi K3.1 Pro`.

![Continue CLI iniciado com a configuração do PayPerQ](/blog-images/using-continue-with-payperq/06-cn-mistral-nemo.png)

> **Observação:** inicie o `cn` com `--config ~/.continue/config.yaml` para carregar esta configuração do PayPerQ. O `cn` simples pede uma chave de API da Anthropic (veja Solução de problemas).

### 7. Verifique o modelo ativo

No prompt do Continue, digite **/model** e pressione Enter. A lista mostra `Kimi K3.1 Pro ✔`. Pressione Esc para fechá-la.

![A lista de /model mostrando o Mistral Nemo](/blog-images/using-continue-with-payperq/08-slash-model.png)

### 8. Envie um prompt de teste

Digite este prompt e pressione Enter:

```
Reply with the word OK
```

O modelo responde `OK` no chat.

![Mistral Nemo respondendo ao prompt de teste](/blog-images/using-continue-with-payperq/10-test-answer.png)

A configuração está concluída: o Continue agora envia seus prompts ao PayPerQ. Veja quanto cada requisição custou em [ppq.ai/account-activity](https://ppq.ai/account-activity). Para usar outro modelo, altere `model` em `~/.continue/config.yaml` e inicie o `cn` novamente. Digite `/exit` para sair do Continue.

### Solução de problemas

**`Missing required dependencies: unzip. Please install them first.` durante a instalação.** O que aconteceu: o script de instalação precisa do `unzip` e parou. Causa provável: o `unzip` não está instalado nesta máquina Linux. Solução: instale o `unzip` com o gerenciador de pacotes e execute o comando de instalação novamente.

**`To get started, enter your Anthropic API key.` ao iniciar o `cn`.** O que aconteceu: o `cn` iniciou o prompt de primeira execução em vez de carregar a sua configuração do PayPerQ. Causa provável: você executou o `cn` simples. Solução: pressione Ctrl+C e inicie-o com `cn --config ~/.continue/config.yaml`.

**`Model Capability Warning` ("not recommended for use with cn") abaixo do banner.** O que aconteceu: o `cn` sinaliza o modelo em `config.yaml` como não recomendado por causa do raciocínio e da chamada de ferramentas limitados. Causa provável: foi escolhido um modelo pequeno (isso apareceu com o `upstage/solar-mini-4-5`). Solução: escolha outro modelo em `config.yaml`, como `moonshotai/kimi-k3.1-pro`.

**Uma requisição falha com erro 401 ou "Invalid API key".** O que aconteceu: o PayPerQ rejeitou a chave. Causa provável: a chave em `~/.continue/.env` tem um erro de digitação ou caracteres extras, ou uma `PPQ_API_KEY` definida em uma fonte que o Continue lê primeiro (um `.env` do workspace, um `.continue/.env` do workspace ou o ambiente do seu processo) a substitui. Solução: copie a chave novamente em [ppq.ai/api-docs](https://ppq.ai/api-docs) e remova ou corrija qualquer outra `PPQ_API_KEY`.

## Problemas?

Fale conosco pelo chatbot de atendimento ao cliente no canto inferior direito do site do PayPerQ, em nosso [canal do Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou no [Discord](https://discord.gg/BmMntEShYg).

Este guia é de código aberto. Se algum passo deixar de funcionar, abra [o guia no GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-continue-with-payperq.md) e use o ícone de lápis para propor uma correção, ou [abra uma issue](https://github.com/PayPerQ/ppq-integration-guides/issues); as alterações entram no ar depois que um mantenedor do PayPerQ as revisar.
