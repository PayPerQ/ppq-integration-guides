## O que é o T3 Code?

O [T3 Code](https://t3.codes) é um plano de controle de código aberto para agentes de programação, criado pela T3 Tools, Inc. Ele executa os agentes instalados na sua máquina (Claude Code, Codex, OpenCode, Pi e outros) e oferece uma única interface para eles: um aplicativo desktop, um aplicativo web e aplicativos para celular. O código-fonte está no [GitHub](https://github.com/pingdotgg/t3code) sob a licença MIT.

O T3 Code não é um agente em si; ele controla agentes que você já instalou. Este guia adiciona uma segunda instância de provedor do Claude Code ao T3 Code, aponta-a para o endpoint compatível com a Anthropic do PayPerQ e armazena sua chave de API do PayPerQ nas variáveis de ambiente da instância, de modo que as threads dessa instância sejam cobradas por uso pelo PayPerQ.

## Passo a passo da configuração

### 1. Pré-requisitos

- Uma conta no PayPerQ e uma chave de API. Abra [ppq.ai/api-docs](https://ppq.ai/api-docs) e copie a chave da caixa "Your API Key".
- macOS, Windows ou Linux: a documentação do T3 Code lista os três.

### 2. Instale o T3 Code

**Execute este comando** em um terminal:

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

A saída termina com `Installed T3 Code <version>`, e o comando `t3` é colocado em `~/.local/bin`.

> **Windows:** a documentação do T3 Code indica este comando para o PowerShell: `irm https://t3.codes/install.ps1 | iex`.

> **Alternativa:** o T3 Code também é distribuído como aplicativo desktop: baixe-o em [t3.codes/download](https://t3.codes/download) ou execute `brew install --cask t3-code` no macOS ou `winget install T3Tools.T3Code` no Windows. As configurações de provedor das etapas seguintes são as mesmas no aplicativo desktop.

Se, mais tarde, o terminal informar que `t3` não foi encontrado, adicione `~/.local/bin` ao seu PATH no perfil do shell e abra um novo terminal.

> **Perfil do shell:** no macOS o shell padrão é o zsh e o perfil é `~/.zshrc`; na maioria das distribuições Linux é o bash e `~/.bashrc`; no Windows, o PowerShell carrega o arquivo indicado por `$PROFILE`. Abra um novo terminal depois de editá-lo.

### 3. Inicie o T3 Code e abra o app web

**Execute este comando** para iniciar o servidor:

```bash
t3 serve
```

O terminal exibe `T3 Code server is ready.` seguido de um `Pairing URL`. **Abra esse Pairing URL** no navegador. A página que se abre é a página Welcome, intitulada "Set up your agents". Deixe o terminal em execução.

> **Dica:** executar `t3` sem `serve` inicia o servidor e abre o app web no navegador para você.

### 4. Instale o Claude Code pela página Welcome

O T3 Code precisa de um agente instalado. Siga estas etapas na página Welcome:

1. **Configure o Claude.** Clique em **Set up** ao lado de **Claude**. O T3 Code instala o Claude Code e mostra `Installed` com a versão. Se o Claude Code já estiver instalado, essa etapa de instalação é ignorada.
2. **Faça login no Claude.** A etapa seguinte pede que você faça login em claude.com. Clique em **Cancel**: a chave do PayPerQ que você adicionará nas próximas etapas substitui esse login.
   ![Página Welcome com o Claude instalado e a etapa de login sendo exibida](/blog-images/using-t3-code-with-payperq/05-claude-installed.png)
3. **Abra o app.** Clique em **Start without an agent**. O app abre em "What should we work on?".

> **Nota:** a página Welcome também pode instalar as ferramentas de linha de comando do Codex e do Antigravity. Você não precisa delas para este guia.

### 5. Adicione o PayPerQ como provedor

Abra **Settings** com o ícone de engrenagem na parte inferior da barra lateral e escolha **Providers**. Ao lado do título **Providers**, ou abaixo da lista de provedores, clique em **Add provider**. Um diálogo de três etapas se abre:

1. **Provider.** Selecione **Claude** e clique em **Next**.
   ![Diálogo Add provider com o Claude selecionado](/blog-images/using-t3-code-with-payperq/10-add-provider-claude-selected.png)
2. **Identity.** Em **Label**, digite `PayPerQ`. Deixe **Instance ID** como preenchido (`claudeAgent_payperq`) e clique em **Next**.
   ![Etapa Identity com o rótulo PayPerQ](/blog-images/using-t3-code-with-payperq/12-identity-label.png)
3. **Config.** Em **CLAUDE_CONFIG_DIR path**, digite `~/.claude_payperq`. Deixe os demais campos vazios e clique em **Add instance**.
   ![Etapa Config com o caminho CLAUDE_CONFIG_DIR preenchido](/blog-images/using-t3-code-with-payperq/14-config-dir-filled.png)

Uma mensagem `Provider instance added` aparece e **PayPerQ** passa a constar na lista de provedores, com o status `Not authenticated` até você adicionar a chave na próxima etapa.

> **Nota:** um diretório de configuração separado mantém o login e as configurações desta instância isolados de qualquer outra instância do Claude Code, como a documentação do T3 Code recomenda para contas e endpoints distintos.

### 6. Informe o endpoint e a chave de API do PayPerQ

Selecione **PayPerQ** na lista de provedores, role até **Environment** → **Variables** e informe duas variáveis. Cada clique em **Add variable** adiciona uma linha com um campo de nome e um campo de valor.

1. **Primeira variável.** Clique em **Add variable**. Defina o nome como `ANTHROPIC_BASE_URL` e o valor como:

   ```text
   https://api.ppq.ai
   ```

2. **Segunda variável.** Clique em **Add variable** novamente. Defina o nome como `ANTHROPIC_AUTH_TOKEN` e cole `<your PayPerQ API key>` como valor. O valor fica mascarado enquanto você digita.
3. **Salve o valor.** Clique fora do campo de valor (ou pressione Tab) para que ele seja armazenado.
   ![Variáveis de ambiente com a chave de API mascarada](/blog-images/using-t3-code-with-payperq/17-env-vars-filled.png)

Agora as duas linhas mostram `Stored secret, enter a new value to replace`, e o cartão **PayPerQ** passa a exibir `Authenticated · Custom API endpoint`.

![As duas variáveis armazenadas e o PayPerQ exibido como autenticado](/blog-images/using-t3-code-with-payperq/21-env-vars-saved.png)

> **Nota:** o T3 Code marca novas variáveis como sensíveis por padrão e armazena os valores sensíveis separadamente das suas configurações. Mantenha esse padrão nas duas variáveis.

### 7. Verifique o provedor e escolha um modelo

Feche **Settings**. Na página inicial, clique em **Start without a project** para abrir uma nova thread. Clique no botão de modelo na caixa de mensagem (uma nova thread começa em `Opus 5.5`).

O seletor lista os modelos Claude da instância PayPerQ, cada um com o rótulo `PayPerQ`, por exemplo `Claude Sonnet 5.5`. **Selecione `Claude Sonnet 5.5`**; o botão de modelo passa a exibir `Sonnet 5.5`.

![Seletor de modelos listando os modelos da instância PayPerQ](/blog-images/using-t3-code-with-payperq/24-model-picker.png)

> **Nota:** o `Claude Sonnet 5.5` custa $2.11 por 1 milhão de tokens de entrada e $10.55 por 1 milhão de tokens de saída no momento da redação. Consulte [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para os preços atuais.

> **Nota:** a lista de modelos no seletor é a lista própria do T3 Code com nomes de modelos Claude, mostrada aqui como exemplo. O catálogo do PayPerQ em [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) tem um formato diferente: o `id` de cada entrada (por exemplo `anthropic/claude-sonnet-5.5`) é o nome do modelo, e `pricing` contém os preços. Para usar um modelo do catálogo que o seletor não lista, abra **Settings** → **Providers** → **PayPerQ**, clique em **Add custom model** em **Models**, digite o `id` do catálogo e clique em **Add**; ele passa a aparecer no seletor com o rótulo `PayPerQ`.

### 8. Envie um prompt de teste

**Digite este prompt** na caixa de mensagem e pressione Enter:

```text
Reply with the word OK
```

A resposta `OK` aparece na thread, e o T3 Code dá um título à thread automaticamente.

![Thread com a resposta OK do modelo do PayPerQ](/blog-images/using-t3-code-with-payperq/26-test-answer.png)

A configuração está concluída. Confira o uso e o custo dessas requisições em [ppq.ai/account-activity](https://ppq.ai/account-activity). Para usar outro modelo, escolha-o no botão de modelo de qualquer nova thread.

### Solução de problemas

**O cartão PayPerQ mostra `Not authenticated · Claude could not authenticate`.** O que aconteceu: a instância não tem uma chave armazenada. Causa provável: o valor de `ANTHROPIC_AUTH_TOKEN` foi digitado, mas você não clicou fora do campo, então ele não foi armazenado. Solução: abra **Settings** → **Providers** → **PayPerQ**, confira as duas variáveis, informe a chave novamente na linha `ANTHROPIC_AUTH_TOKEN`, clique fora do campo e verifique se a linha mostra `Stored secret`.

**`t3: command not found` após a instalação.** O que aconteceu: o terminal não encontra o comando `t3`. Causa provável: `~/.local/bin`, onde o instalador coloca `t3`, não está no seu PATH. Solução: adicione `~/.local/bin` ao seu PATH no perfil do shell e abra um novo terminal.

**Um provedor não aparece ou informa que seu CLI está ausente.** O que aconteceu: o T3 Code não encontrou o comando do agente na máquina que executa o servidor. Causa provável: o CLI não está instalado ou não está no `PATH` dessa máquina. Solução: instale-o ou defina **Binary path** nas configurações do provedor em **Settings** → **Providers**, como descreve a documentação do T3 Code.

**Um provedor que funciona esgota o tempo na verificação de prontidão do T3 Code.** O que aconteceu: a verificação ficou sem tempo. Causa provável: uma máquina mais lenta precisa de mais tempo do que o prazo padrão da sondagem. Solução: pare o servidor e inicie-o novamente com um prazo de sondagem maior, como a documentação do T3 Code descreve para o Claude:

```bash
T3CODE_CLAUDE_PROBE_TIMEOUT_MS=60000 t3 serve
```

## Problemas?

Entre em contato pelo chatbot de atendimento ao cliente no canto inferior direito do site do PayPerQ, em nosso [canal no Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou no [Discord](https://discord.gg/BmMntEShYg).

Este guia é de código aberto. Se alguma etapa deixar de funcionar, abra [o guia no GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-t3-code-with-payperq.md) e use o ícone de lápis para propor uma correção, ou [abra uma issue](https://github.com/PayPerQ/ppq-integration-guides/issues); as alterações entram no ar depois que um mantenedor do PayPerQ as revisar.
