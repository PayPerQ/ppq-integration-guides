## O que é o Open Interpreter?

O Open Interpreter é um agente de programação de terminal de código aberto. Ele pode inspecionar o seu repositório, editar arquivos, executar comandos, revisar diffs e retomar o trabalho mais tarde.

Ele funciona com muitos provedores de modelos. Você escolhe o provedor e o modelo no arquivo de configuração ou com o comando `/model`, e ele pede confirmação antes de ações que exijam mais acesso do que o espaço de trabalho. Este guia adiciona o PayPerQ como um provedor personalizado compatível com a OpenAI, para que você pague por requisição em vez de por meio de um plano.

## Configuração passo a passo

### 1. Pré-requisitos

- Uma conta no PayPerQ e uma chave de API. Copie a chave em [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux ou Windows. A documentação lista macOS, uma distribuição Linux recente de 64 bits e Windows com PowerShell (o WSL também é compatível).

### 2. Instale o Open Interpreter

Execute o instalador em um terminal:

```bash
curl -fsSL https://www.openinterpreter.com/install | sh
```

O instalador baixa a versão para a sua plataforma e adiciona `~/.local/bin` ao seu PATH por meio do perfil do seu shell.

> **Perfil do shell:** no macOS o shell padrão é o zsh e o perfil é `~/.zshrc`; na maioria das distribuições Linux é o bash e `~/.bashrc`; no Windows, o PowerShell carrega o arquivo indicado por `$PROFILE`. Abra um novo terminal depois de editá-lo.

> **Windows:** a documentação oficial instala a partir do PowerShell com `irm https://www.openinterpreter.com/install.ps1 | iex`.

Abra um novo terminal e execute um comando para verificar a instalação:

```bash
interpreter --version
```

Você deve ver `interpreter 0.0.71` (ou uma versão mais recente).

![Versão exibida por interpreter --version](/blog-images/using-open-interpreter-with-payperq/01-install-version.png)

### 3. Adicione o PayPerQ como provedor

O Open Interpreter lê suas configurações de `~/.openinterpreter/config.toml`. Edite esse arquivo (crie-o se não existir) e adicione as linhas abaixo bem no início, acima de qualquer cabeçalho `[section]` que já esteja no arquivo:

```toml
model_provider = "ppq"
model = "moonshotai/kimi-k3.1-pro"

[model_providers.ppq]
name = "PayPerQ"
base_url = "https://api.ppq.ai"
env_key = "PPQ_API_KEY"
wire_api = "chat"
```

> **Windows:** `~` é a sua pasta de usuário, então este arquivo é `%USERPROFILE%\.openinterpreter\config.toml`.

> **Observação:** `moonshotai/kimi-k3.1-pro` é um exemplo. O valor de `model` é o campo `id` de uma entrada do catálogo completo em [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models). O formato do catálogo é diferente do formato do Open Interpreter: você copia apenas o `id` dele para `model`. No momento da redação, este modelo custa $0.03165 por 1M de tokens de entrada e $0.13715 por 1M de tokens de saída; consulte o catálogo para ver os preços atuais.

`env_key` indica o nome da variável de ambiente da qual o Open Interpreter lê a chave, e `wire_api = "chat"` é a configuração que a documentação indica para provedores compatíveis com a API de chat completions da OpenAI.

### 4. Defina sua chave de API do PayPerQ

Execute um comando que armazene a sua chave na variável `PPQ_API_KEY` indicada por `env_key`. Execute-o na mesma janela de terminal que iniciará o Open Interpreter no próximo passo:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

A variável agora está definida nesta janela de terminal, e o Open Interpreter a lê por meio de `env_key` quando você o inicia no próximo passo.

> **Windows:** no PowerShell, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` define a variável apenas para a janela atual. Para mantê-la em novas janelas, execute `setx PPQ_API_KEY "<your PayPerQ API key>"` e abra um novo terminal.

### 5. Inicie o Open Interpreter em uma pasta de projeto

Execute um comando para ir a uma pasta com um arquivo que você possa ler com segurança e, em seguida, inicie o agente:

```bash
cd /path/to/your/project
```

```bash
interpreter
```

Responda aos prompts em ordem:

1. **Trust this folder?** Escolha **1. Trust and continue** e pressione Enter.

Você deve chegar à tela principal, cujo cabeçalho mostra `model:     ppq moonshotai/kimi-k3.1-pro`.

![Tela principal do Open Interpreter mostrando o provedor ppq e o modelo](/blog-images/using-open-interpreter-with-payperq/06-main-screen.png)

> **Observação:** uma linha de rodapé como `2 warnings · f2 to view` pode aparecer abaixo do prompt; pressione F2 para ler os avisos.

### 6. Verifique o provedor e o modelo

Digite isto no prompt e pressione Enter:

```text
/status
```

A caixa de status deve mostrar `Model: moonshotai/kimi-k3.1-pro` e `Model provider: ppq`.

![A saída de /status com o modelo e o provedor](/blog-images/using-open-interpreter-with-payperq/09-status.png)

### 7. Envie um prompt de teste

Digite uma solicitação que faça o agente ler um arquivo da pasta. Este exemplo pressupõe um arquivo `hello.txt` na pasta do projeto:

```text
Read hello.txt and tell me the secret word
```

Se o Open Interpreter perguntar `Would you like to run the following command?` para ler o arquivo, escolha **1. Yes, proceed (y)**.

O agente lê o arquivo e responde com o modelo do PayPerQ, por exemplo `The secret word is pineapple.` quando `hello.txt` contém essa frase.

![Open Interpreter lendo hello.txt e respondendo](/blog-images/using-open-interpreter-with-payperq/12-answer.png)

Sua configuração está concluída. Execute `/status` novamente para ver o uso de tokens da sessão e abra [ppq.ai/account-activity](https://ppq.ai/account-activity) para ver o custo de cada requisição. Altere `model` em `~/.openinterpreter/config.toml` para usar outro modelo do catálogo.

### Solução de problemas

**`interpreter: command not found` após a instalação.** O que aconteceu: o terminal ainda não tem `~/.local/bin` no PATH. Causa provável: o terminal foi aberto antes de o instalador editar o perfil do seu shell. Solução: abra um novo terminal e execute `interpreter --version` novamente.

**Uma tela de login ("Sign in with ChatGPT" / "Provide your own API key") aparece em vez da tela principal.** O que aconteceu: o provedor PayPerQ não foi reconhecido. Solução: abra `~/.openinterpreter/config.toml` e verifique se ele contém o bloco do provedor do passo 3. Em TOML, uma chave escrita abaixo de um cabeçalho `[section]` pertence a essa seção, portanto as linhas `model_provider` e `model` devem ficar no início do arquivo, acima de todo `[section]`. Depois, inicie `interpreter` novamente.

## Problemas?

Entre em contato conosco pelo chatbot de atendimento ao cliente no canto inferior direito do site do PayPerQ, em nosso [canal do Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou no [Discord](https://discord.gg/BmMntEShYg).

Este guia é de código aberto. Se algum passo deixar de funcionar, abra [o guia no GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-open-interpreter-with-payperq.md) e use o ícone de lápis para propor uma correção, ou [abra uma issue](https://github.com/PayPerQ/ppq-integration-guides/issues); as alterações entram no ar depois de revisadas por um mantenedor do PayPerQ.
