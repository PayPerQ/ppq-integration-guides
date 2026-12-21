## O que é o Codewhale?

O [Codewhale](https://codewhale.net) é um agente de programação de código aberto, escrito em Rust, para o seu desktop e o seu terminal. O site o descreve como compatível com qualquer modelo: você pode usar um provedor integrado, qualquer endpoint compatível com OpenAI ou um modelo na sua própria máquina, e trocar de modelo entre uma interação e outra. Ele roda no seu repositório e não exige conta no Codewhale.

O PayPerQ expõe uma API compatível com OpenAI, então o Codewhale pode usá-lo como provedor de modelos. Este guia usa o app de terminal e o provedor integrado `openai` apontado para `https://api.ppq.ai/v1`.

## Passo a passo da configuração

### 1. Pré-requisitos

- Uma conta no PayPerQ e uma chave de API. Abra [ppq.ai/api-docs](https://ppq.ai/api-docs) para copiar a chave na caixa "Your API Key".
- macOS 13 ou posterior, Linux x64 ou Windows (app de terminal) para o Codewhale, conforme a [página de instalação](https://codewhale.net/en/install) dele.

### 2. Instale o Codewhale

Execute este comando em um terminal:

```bash
curl -fsSL https://codewhale.net/install.sh | sh
```

O instalador coloca o comando `codewhale` em `~/.local/bin`. Se o comando não for encontrado depois disso, veja a seção Solução de problemas.

> **Perfil do shell:** no macOS o shell padrão é o zsh e o perfil é `~/.zshrc`; na maioria das distribuições Linux é o bash e `~/.bashrc`; no Windows, o PowerShell carrega o arquivo indicado por `$PROFILE`. Abra um novo terminal depois de editá-lo.

> **Windows:** a página de instalação do Codewhale indica este comando para o PowerShell: `winget install --id HunterBown.CodeWhale --exact --source winget`. Feche a janela, abra o PowerShell novamente e continue com o próximo comando.

Abra um novo terminal e execute este comando para verificar a instalação:

```bash
codewhale --version
```

Ele exibe `codewhale 0.10.5` seguido de um id de commit curto entre parênteses (o número pode ser mais recente).

### 3. Aponte o Codewhale para o PayPerQ

Execute estes comandos um após o outro. Cada um grava uma configuração no arquivo de configuração do Codewhale e exibe `set <key>`.

Execute um comando para usar o provedor integrado compatível com OpenAI:

```bash
codewhale config set provider openai
```

Execute um comando para definir o endpoint do PayPerQ:

```bash
codewhale config set providers.openai.base_url https://api.ppq.ai/v1
```

Execute um comando para definir o modelo:

```bash
codewhale config set default_text_model moonshotai/kimi-k3.1-pro
```

> **Nota:** no momento da escrita, o `moonshotai/kimi-k3.1-pro` custa $2.11 por 1 milhão de tokens de entrada e $10.55 por 1 milhão de tokens de saída. Consulte [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para ver os preços atuais.

> **Nota:** este é apenas um modelo de exemplo. O catálogo em [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) lista todos os IDs de modelo que você pode usar no campo `id`; o Codewhale usa esse ID como nome do modelo. Escolha um cujos `supported_parameters` incluam `tools`, porque o agente do Codewhale chama ferramentas.

Execute um comando para armazenar sua chave no arquivo de configuração do Codewhale. Substitua o marcador pela sua chave:

```bash
codewhale config set providers.openai.api_key "<your PayPerQ API key>"
```

Ele exibe `set providers.openai.api_key` sem mostrar a chave.

> **Nota:** o Codewhale procura uma chave nesta ordem e vale a primeira encontrada: `--api-key` na linha de comando, `api_key` em `~/.codewhale/config.toml`, o armazenamento de segredos gravado por `codewhale auth set` e, por fim, a variável de ambiente do provedor (`OPENAI_API_KEY`). Segundo a documentação, exportar uma nova variável de ambiente não substitui uma chave salva anteriormente.

### 4. Verifique o provedor e o modelo ativos

Execute um comando para ver qual origem o Codewhale usa para a chave:

```bash
codewhale auth status --provider openai
```

Você deve ver `route: https://api.ppq.ai/v1`, `model: moonshotai/kimi-k3.1-pro` e `active source: config`, seguidos dos últimos quatro caracteres da sua chave.

### 5. Inicie o Codewhale e envie um prompt de teste

Vá até uma pasta de projeto (um repositório git não é necessário) e execute um comando para iniciar o Codewhale:

```bash
codewhale
```

Quando o Codewhale iniciar, siga estes passos em ordem:

1. **Trust this workspace?** Se o Codewhale perguntar se deve trabalhar com as instruções e os arquivos da pasta, pressione **1** (confiar e continuar).
   ![Codewhale perguntando se deve confiar no workspace](/blog-images/using-codewhale-with-payperq/19-trust-workspace.png)
2. A caixa de entrada abre e o rodapé abaixo dela mostra `OpenAI-compatible · moonshotai/kimi-k3.1-pro`. Digite este comando na caixa de entrada e pressione Enter:

   ```text
   /status
   ```

   A linha `Route:` deve indicar `openai · moonshotai/kimi-k3.1-pro`.

   ![Codewhale /status mostrando a rota](/blog-images/using-codewhale-with-payperq/21-status.png)
3. Digite este prompt na caixa de entrada e pressione Enter, substituindo `calc.py` por um arquivo pequeno da sua pasta:

   ```text
   Read calc.py and tell me in one sentence what it does. Do not edit anything.
   ```

   O Codewhale lê o arquivo e responde no chat com uma descrição dele em uma frase.

   ![Codewhale respondendo por meio do PayPerQ](/blog-images/using-codewhale-with-payperq/22-test-prompt-answer.png)

A configuração está concluída. Confira o uso e o custo de cada requisição em [ppq.ai/account-activity](https://ppq.ai/account-activity). Para escolher outro modelo, execute `codewhale config set default_text_model <model ID>` com um ID do catálogo, ou digite `/model` dentro do Codewhale (a documentação do Codewhale indica `/model` para escolher o modelo em uma sessão).

### Solução de problemas

**`codewhale: command not found` após a instalação.** O que aconteceu: o shell a partir do qual você instalou não carregou a linha do PATH. Causa provável: o instalador adicionou `~/.local/bin` ao arquivo de inicialização do seu shell, que os shells já abertos não releem. Solução: abra um novo terminal ou execute `export PATH="$HOME/.local/bin:$PATH"; hash -r` no mesmo shell, como diz a página de instalação.

**O rodapé mostra `model not connected` e as mensagens ficam na fila.** O que aconteceu: o Codewhale não tem chave para a rota ativa. Causa provável: a chave foi armazenada com `codewhale auth set`, que um endpoint personalizado no provedor `openai` não usa. Solução: armazene a chave no arquivo de configuração com `codewhale config set providers.openai.api_key "<your PayPerQ API key>"` e reinicie o Codewhale.

**`401 Invalid API key` após enviar um prompt.** O que aconteceu: o PayPerQ rejeitou a chave. Causa provável: uma chave digitada errada ou outra chave salva em uma origem de maior prioridade (veja a Nota no passo 3). Solução: execute `codewhale auth status --provider openai` para ver qual origem está ativa e depois salve a chave correta novamente ou apague a armazenada com `codewhale auth clear --provider openai`.

## Problemas?

Entre em contato conosco pelo chatbot de atendimento ao cliente no canto inferior direito do site do PayPerQ, no nosso [canal do Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou no [Discord](https://discord.gg/BmMntEShYg).

Este guia é de código aberto. Se algum passo deixar de funcionar, abra [o guia no GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-codewhale-with-payperq.md) e use o ícone de lápis para propor uma correção, ou [abra uma issue](https://github.com/PayPerQ/ppq-integration-guides/issues); as alterações entram no ar depois que um mantenedor do PayPerQ as revisa.
