## O que é o Maki?

O Maki é um agente de programação para terminal escrito em Rust, criado para gastar o mínimo possível de tokens. Ele lê, pesquisa, edita e executa código no seu repositório a partir de uma interface de terminal e é distribuído como um único binário. Ele é desenvolvido de forma aberta em [github.com/tontinton/maki](https://github.com/tontinton/maki), com documentação em [maki.sh](https://maki.sh).

O README do Maki diz que qualquer serviço que fale a API da OpenAI ou da Anthropic pode ser adicionado como provedor personalizado. Este guia adiciona a PayPerQ dessa forma, usando sua chave de API da PayPerQ e a URL base `https://api.ppq.ai/v1`.

## Configuração passo a passo

### 1. Pré-requisitos

- Uma conta PayPerQ e uma chave de API: faça login em [ppq.ai](https://ppq.ai) e copie a chave em [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux ou Windows: o Quick Start do Maki tem um instalador para cada um.

### 2. Instale o Maki

Execute este comando em um terminal (macOS e Linux):

```bash
curl -fsSL https://maki.sh/install.sh | sh
```

O instalador baixa o Maki e imprime `maki v<version> installed to` seguido da pasta de instalação (`~/.local/bin`).

> **Windows:** a documentação do Maki traz este comando do PowerShell, que instala em `%LOCALAPPDATA%\maki` e adiciona a pasta ao PATH do seu usuário:
>
> `irm https://maki.sh/install.ps1 | iex`

Abra um novo terminal e execute este comando para verificar a instalação:

```bash
maki --version
```

Resultado esperado: uma linha como `maki 0.7.4`.

![Terminal mostrando a versão do maki após a instalação](/blog-images/using-maki-with-payperq/01-install-check.png)

### 3. Adicione a PayPerQ como provedor personalizado

Execute este comando em um terminal. Ele inicia o login interativo do Maki:

```bash
maki auth login
```

O Maki imprime uma lista numerada de provedores. Responda aos prompts em ordem:

1. **Select [1-N]:** a lista termina com `Custom provider...`. Digite o número dela (o último da lista) e pressione Enter.
2. **Provider name:** digite **payperq** e pressione Enter. Isso se torna o prefixo de todo ID de modelo (`payperq/<model>`).
3. **Protocol:** digite **1** (`openai`, chat completions compatível com OpenAI) e pressione Enter.
   ![Prompt de protocolo com três opções](/blog-images/using-maki-with-payperq/05-custom-provider-protocol.png)
4. **Base URL:** digite **https://api.ppq.ai/v1** e pressione Enter.
5. **API key (or Enter to skip):** cole `<your PayPerQ API key>` e pressione Enter.
   ![Prompt da chave de API](/blog-images/using-maki-with-payperq/06-custom-provider-baseurl.png)

Resultado esperado: o Maki imprime `✓ Configured: payperq`, o endpoint `https://api.ppq.ai/v1`, o arquivo de credenciais `~/.local/state/maki/auth/payperq.json` e `Use with: maki -m payperq/<model>`.

![Maki confirmando que o provedor payperq está configurado](/blog-images/using-maki-with-payperq/07-custom-provider-configured.png)

> **Observação:** o prompt da chave exibe em texto claro o que você cola, então insira-a onde ninguém possa ver sua tela.

> **Alternativa:** o login grava o provedor em `providers.toml` no diretório de configuração do Maki (`~/.config/maki/providers.toml` no Linux e no macOS, `%APPDATA%\maki\providers.toml` no Windows, segundo a documentação). Você pode escrever a mesma entrada manualmente com `protocol = "openai"` e `base_url = "https://api.ppq.ai/v1"`; a [referência de Providers](https://maki.sh/docs/providers/#providerstoml) lista todos os campos.

### 4. Inicie o Maki com um modelo da PayPerQ

Execute este comando na pasta em que você quer trabalhar. `-m` recebe `provider/model-id`:

```bash
maki -m payperq/moonshotai/kimi-k3.1-pro
```

Resultado esperado: a interface de terminal do Maki abre e a barra de status na parte inferior termina com `payperq/moonshotai/kimi-k3.1-pro`.

> **Observação:** `moonshotai/kimi-k3.1-pro` é um exemplo. Ele custa $2.11 por 1M de tokens de entrada e $10.55 por 1M de tokens de saída no momento da escrita; consulte [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para ver os preços atuais e o catálogo completo de modelos.

> **Observação:** o Maki escreve um modelo como o nome de provedor que você escolheu mais o `id` do catálogo em [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models); assim, a entrada do catálogo `moonshotai/kimi-k3.1-pro` vira `payperq/moonshotai/kimi-k3.1-pro`. O login define `discover_models = true`, então o Maki lista os modelos do catálogo em `/model` sem que você precise fornecer uma lista de modelos própria.

### 5. Verifique o provedor e o modelo

Digite isto no prompt do Maki e pressione Enter. Isso abre o seletor de modelos:

```text
/model
```

Resultado esperado: uma lista cujas entradas aparecem como `Custom (payperq)`, com um `●` ao lado de `moonshotai/kimi-k3.1-pro`.

![Seletor de modelos com o modelo ativo da PayPerQ marcado](/blog-images/using-maki-with-payperq/22-model-list-with-flag.png)

Pressione Esc para fechar o seletor.

> **Dica:** para trocar de modelo depois, abra `/model`, digite parte do ID de um modelo para filtrar a lista e pressione Enter no que você quiser.

### 6. Envie um prompt de teste

1. Na pasta em que você iniciou o Maki, crie um arquivo de texto chamado `hello.txt` contendo uma palavra, por exemplo `pineapple`, usando qualquer editor de texto.
2. No Maki, digite este prompt e pressione Enter:

```text
Read hello.txt and reply with the word it contains
```

Resultado esperado: o Maki mostra uma linha `read>` para `hello.txt` e, em seguida, o modelo responde com a palavra do arquivo.

![Maki lendo hello.txt e respondendo pineapple](/blog-images/using-maki-with-payperq/23-test-prompt-final.png)

A configuração está concluída: o Maki agora responde por meio da PayPerQ. Confira o custo de cada requisição na [página de atividade da sua conta PayPerQ](https://ppq.ai/account-activity); dentro do Maki, `/usage` mostra os tokens por modelo na sessão.

### Solução de problemas

**`maki: command not found` após a instalação.** O que aconteceu: a pasta de instalação não está no seu PATH neste terminal. Nesse caso, o instalador imprime `note: /home/<you>/.local/bin is not in PATH`. Causa provável: o terminal foi aberto antes da instalação. Solução (macOS e Linux): abra um novo terminal; se ainda falhar, adicione `export PATH="$HOME/.local/bin:$PATH"` ao perfil do seu shell (a linha que o instalador sugere) e abra um novo terminal.

> **Perfil do shell:** no macOS o shell padrão é o zsh e o perfil é `~/.zshrc`; na maioria das distribuições Linux é o bash e `~/.bashrc`; no Windows, o PowerShell carrega o arquivo indicado por `$PROFILE`. Abra um novo terminal depois de editá-lo.

**Uma linha `Custom (payperq)` em `/model` mostra `no key` ou `offline`.** O que aconteceu: o Maki não tem uma chave armazenada para o provedor, ou a requisição da lista de modelos falhou. Solução: segundo a documentação, pressione Enter nessa linha para abrir o login dela; ele primeiro mostra a URL base (`https://api.ppq.ai/v1`) e depois pede a chave.

## Problemas?

Entre em contato pelo chatbot de atendimento ao cliente no canto inferior direito do site da PayPerQ, em nosso [canal do Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou no [Discord](https://discord.gg/BmMntEShYg).

Este guia é de código aberto. Se algum passo deixar de funcionar, abra [o guia no GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-maki-with-payperq.md) e use o ícone de lápis para propor uma correção, ou [abra uma issue](https://github.com/PayPerQ/ppq-integration-guides/issues); as alterações entram no ar depois que um mantenedor da PayPerQ as revisar.
