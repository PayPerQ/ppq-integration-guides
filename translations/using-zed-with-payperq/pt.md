## O que é o Zed?

O [Zed](https://zed.dev) é um editor de código da Zed Industries, criado para ser rápido e para colaboração multiusuário. Ele tem um Agent Panel integrado, em que um agente de IA pode ler e editar os arquivos do projeto aberto.

O Zed permite adicionar seu próprio provedor de modelos: qualquer endpoint compatível com OpenAI, com URL base, ID do modelo e chave de API. Este guia adiciona o PayPerQ dessa forma, para que o Agent Panel rode em modelos do PayPerQ.

## Configuração passo a passo

### Pré-requisitos

- Uma conta no PayPerQ e uma chave de API, em [ppq.ai/api-docs](https://ppq.ai/api-docs).
- A documentação oficial do Zed lista como plataformas compatíveis macOS 12.0 ou posterior, Windows 10 (1903+) ou 11 e Linux. No Linux, a documentação exige uma GPU compatível com Vulkan e um portal de desktop Secret (o chaveiro do sistema em que o Zed guarda a chave).

### 1. Instale o Zed

Execute um comando em um terminal:

```
curl -f https://zed.dev/install.sh | sh
```

O instalador baixa o Zed e exibe `To run Zed from your terminal, you must add ~/.local/bin to your PATH`. Os próximos passos iniciam o Zed pelo caminho completo, então você pode ignorar essa linha.

> **macOS:** a documentação do Zed oferece um download em [zed.dev/download](https://zed.dev/download) ou `brew install --cask zed`.

> **Windows:** a documentação do Zed oferece um download em [zed.dev/download](https://zed.dev/download) ou `winget install -e --id ZedIndustries.Zed`.

Confira a instalação executando um comando:

```
~/.local/bin/zed --version
```

Ele imprime uma linha que começa com `Zed` e o número da versão.

### 2. Abra um projeto no Zed

Crie uma pasta chamada `demo` na sua pasta pessoal e, dentro dela, um arquivo de texto `notes.txt` com a linha `The secret word is pineapple.` Você o usará no prompt de teste do passo 5.

> **Windows:** `~` é a sua pasta de usuário, então este arquivo fica em `%USERPROFILE%\demo\notes.txt`.

Execute um comando para abrir a pasta no Zed:

```
~/.local/bin/zed ~/demo
```

> **macOS / Windows:** inicie o Zed pelo aplicativo instalado e escolha **Open Project** na tela de boas-vindas; depois selecione a pasta `demo`.

Responda aos avisos que aparecerem:

1. **Welcome to Zed (somente no primeiro início).** Escolha um tema e um mapa de teclas, ou deixe os padrões, e clique em **Finish Setup**.
2. **Unrecognized Project / Restricted Mode.** Clique em **Trust and Continue**.
   ![Aviso do Restricted Mode para a pasta de demonstração](/blog-images/using-zed-with-payperq/evidence-10-restricted-mode-prompt.png)

O Zed abre o projeto `demo` com `notes.txt` na lista de arquivos.

### 3. Adicione o PayPerQ como provedor

Abra a paleta de comandos, execute **`agent: open settings`** e preencha as telas em ordem:

1. **Settings → AI.** Ao lado de **LLM Providers**, clique em **Configure**.
   ![Página Settings AI com a linha LLM Providers](/blog-images/using-zed-with-payperq/01-settings-ai-page.png)
2. **LLM Providers.** Clique em **Add Provider** no canto superior direito e escolha **OpenAI** em *Compatible APIs*.
   ![Menu Add Provider listando OpenAI e Anthropic](/blog-images/using-zed-with-payperq/03-add-provider-menu.png)
3. **Add OpenAI-Compatible Provider.** Preencha os campos:
   - **Provider Name:** `PayPerQ`
   - **API URL:** `https://api.ppq.ai/v1`
   - **API Key:** `<your PayPerQ API key>`. O campo é mascarado, e o formulário informa que a chave é guardada no chaveiro do sistema, não em `settings.json`.
   - **Model Name:** `deepseek/deepseek-v4-flash`
   ![Formulário de provedor preenchido, com a chave mascarada](/blog-images/using-zed-with-payperq/05-add-provider-form-filled.png)
4. **Deixe os outros campos como estão.** Role a página: os padrões do formulário incluem **Supports tools** e **Supports /chat/completions** marcados.
5. **Clique em Save Provider.** O PayPerQ agora aparece na lista de LLM Providers.
   ![Lista de LLM Providers mostrando o PayPerQ](/blog-images/using-zed-with-payperq/07-provider-saved.png)

> **Observação:** `deepseek/deepseek-v4-flash` é um exemplo. O catálogo do PayPerQ em [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) lista todos os modelos, em um formato diferente do usado pelo Zed: o `id` do catálogo é o **Model Name** do Zed. O preço é de $0.09495 por 1 milhão de tokens de entrada e $0.1899 por 1 milhão de tokens de saída no momento da redação; consulte o catálogo para ver os preços atuais.

> **Observação:** a documentação do Zed diz que "Non-empty environment variables take precedence over keychain values" (variáveis de ambiente não vazias têm precedência sobre os valores do chaveiro) e que, para provedores compatíveis com OpenAI, a variável é o ID do provedor em maiúsculas mais `_API_KEY`. Se uma variável `PAYPERQ_API_KEY` estiver definida, o Zed a usa no lugar da chave que você digitou.

### 4. Abra o Agent Panel e confira o modelo

Abra o Agent Panel: clique em **Open Agent Panel** na tela de boas-vindas. Clique no nome do modelo no canto inferior direito do painel.

O seletor lista **PayPerQ** com `deepseek/deepseek-v4-flash` e uma marca de seleção ao lado. Se outro modelo estiver selecionado, clique em `deepseek/deepseek-v4-flash`.

![Seletor de modelos com PayPerQ e deepseek/deepseek-v4-flash selecionados](/blog-images/using-zed-with-payperq/08-model-picker.png)

### 5. Envie um prompt de teste

Clique na caixa de mensagem do Agent Panel, digite este prompt e pressione Enter:

```
Read notes.txt and tell me the secret word.
```

A conversa mostra linhas de ferramentas (uma busca por `notes.txt` e depois **Read file** `notes.txt`) e termina com a resposta **The secret word is pineapple.**

![Agent Panel respondendo "The secret word is pineapple."](/blog-images/using-zed-with-payperq/09-test-answer.png)

A configuração está concluída: o Agent Panel do Zed agora roda no PayPerQ. Confira o custo de cada requisição em [ppq.ai/account-activity](https://ppq.ai/account-activity). Os modelos e seus preços estão no catálogo em [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models).

### Solução de problemas

**Aparece uma caixa de diálogo "Unsupported GPU" quando o Zed inicia.** O que aconteceu: o Zed informa "Zed uses Vulkan for rendering and requires a compatible GPU" e que você está usando uma GPU emulada por software. Causa provável: a máquina não tem uma GPU ou um driver compatível com Vulkan (a documentação do Zed para Linux lista uma GPU compatível com Vulkan como requisito). Solução: instale um driver Vulkan para a sua GPU; o botão **Skip** da caixa de diálogo continua com renderização por software, que, segundo o aviso, será lenta.

**O Agent Panel mostra "Thinking" e uma linha de ferramenta e para depois dela.** O que aconteceu: o modelo iniciou o turno, chamou uma ferramenta e a conversa terminou sem resposta. Causa provável: o modelo selecionado não completa o turno de chamada de ferramentas no Zed (observado com `qwen/qwen3.7-flash`). Solução: clique no botão de parar e escolha outro modelo que liste `tools` em `supported_parameters` no catálogo, como `deepseek/deepseek-v4-flash`.

**Erro 401 "Invalid API key" depois de enviar um prompt.** O que aconteceu: o PayPerQ rejeitou a chave. Causa provável: a chave foi digitada errado no formulário, ou uma variável de ambiente `PAYPERQ_API_KEY` está sobrescrevendo a chave salva. Solução: copie a chave novamente em [ppq.ai/api-docs](https://ppq.ai/api-docs), digite-a de novo em **Settings → AI → LLM Providers → PayPerQ** e remova a variável, se você tiver definido uma.

## Problemas?

Entre em contato pelo chatbot de atendimento ao cliente no canto inferior direito do site do PayPerQ, em nosso [canal no Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou no [Discord](https://discord.gg/BmMntEShYg).

Este guia é de código aberto. Se algum passo deixar de funcionar, abra [o guia no GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-zed-with-payperq.md) e use o ícone de lápis para propor uma correção, ou [abra uma issue](https://github.com/PayPerQ/ppq-integration-guides/issues); as alterações entram no ar depois de revisadas por um mantenedor do PayPerQ.
