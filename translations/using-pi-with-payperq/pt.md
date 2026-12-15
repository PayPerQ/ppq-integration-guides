## O que é o Pi?

O Pi é um agente de programação para terminal da Earendil Inc. (https://pi.dev). Você o inicia na pasta de um projeto e digita uma tarefa; ele lê arquivos, faz buscas, executa comandos e edita arquivos, mostrando cada ação.

O Pi se conecta aos modelos por meio de provedores. Além dos provedores integrados, ele pode usar qualquer endpoint que fale uma API já suportada por ele, como uma compatível com OpenAI, que é como este guia o conecta ao PayPerQ.

## Configuração passo a passo

### 1. Pré-requisitos

- Uma conta PayPerQ e uma chave de API: copie a chave em [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Node.js 22.19 ou mais recente. A documentação do Pi o lista como requisito, e o instalador do próximo passo pode instalá-lo caso esteja ausente.
- macOS, Linux ou Windows: a documentação do Pi traz um instalador para cada um.

### 2. Instale o Pi

Execute o instalador em um terminal:

```bash
curl -fsSL https://pi.dev/install.sh | sh
```

O instalador faz algumas perguntas:

1. **Install Node.js?** Se o Node.js 22.19 ou mais recente não estiver instalado, o instalador oferece instalá-lo. Pressione Enter para aceitar.
2. **Install Pi?** Mostra `Pi will install to ~/.pi/agent/bin/pi` (com o caminho completo da sua pasta pessoal). Pressione Enter para aceitar o padrão `y`.
3. **Add Pi to your PATH?** O instalador oferece adicionar `~/.pi/agent/bin` ao perfil do seu shell. Pressione Enter para aceitar.
   ![Instalador perguntando se deve adicionar o Pi ao PATH](/blog-images/using-pi-with-payperq/05-installer-path-prompt.png)
4. **Start pi now?** Digite **n** e pressione Enter; primeiro você configura o PayPerQ.

> **Perfil do shell:** no macOS o shell padrão é o zsh e o perfil é `~/.zshrc`; na maioria das distribuições Linux é o bash e `~/.bashrc`; no Windows, o PowerShell carrega o arquivo indicado por `$PROFILE`. Abra um novo terminal depois de editá-lo.

> **Windows:** a documentação do Pi traz este instalador para Windows: `powershell -c "irm https://pi.dev/install.ps1 | iex"`.

Abra um novo terminal e execute a verificação de versão:

```bash
pi --version
```

Ele imprime um número de versão, por exemplo `1.10.0`.

> **Alternativa:** com o Node.js 22.19 ou mais recente, você pode instalar pelo npm: `npm install -g --ignore-scripts @earendil-works/pi-coding-agent`.

### 3. Adicione o PayPerQ como provedor

Crie o arquivo `~/.pi/agent/models.json` (crie a pasta `~/.pi/agent` se ela não existir) com este conteúdo:

```json
{
  "providers": {
    "ppq": {
      "name": "PayPerQ",
      "baseUrl": "https://api.ppq.ai/v1",
      "api": "openai-completions",
      "models": [
        { "id": "upstage/solar-mini-4-5", "name": "Solar Mini 4.5" },
        { "id": "openai/gpt-oss-20b", "name": "GPT-OSS 20B" }
      ]
    }
  }
}
```

> **Windows:** `~` é a sua pasta de usuário, então este arquivo é `%USERPROFILE%\.pi\agent\models.json`.

> **Observação:** o `upstage/solar-mini-4-5` custa $0.01055 por 1M de tokens de entrada e $0.0422 por 1M de tokens de saída no momento da redação. Veja [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para os preços atuais.

> **Observação:** os dois modelos são exemplos. O formato `models.json` do Pi é diferente do catálogo do PayPerQ em [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models): copie o `id` de um modelo do catálogo para `id` e escolha o `name` que preferir. Escolha modelos cujos `supported_parameters` incluam `tools`, porque o agente do Pi usa chamadas de ferramentas.

`ppq` é o ID do provedor que você usará no próximo passo. `api` diz ao Pi para enviar requisições de chat completion no estilo OpenAI para `baseUrl`.

### 4. Armazene sua chave de API do PayPerQ

Execute um comando que salva a chave para o provedor `ppq`:

```bash
pi auth login ppq --api-key
```

1. **Enter API key:** cole `<your PayPerQ API key>` e pressione Enter. Nada é exibido enquanto você digita ou cola.
   ![Pi pedindo a chave de API, com a entrada oculta](/blog-images/using-pi-with-payperq/09-auth-login-key-entered.png)

O Pi confirma com `Saved API key for PayPerQ. Credentials saved to ~/.pi/agent/auth.json`, com o caminho completo da sua pasta pessoal.

![Pi confirmando que a chave foi salva](/blog-images/using-pi-with-payperq/10-auth-login-saved.png)

> **Observação:** a documentação do Pi diz que, quando várias fontes de credenciais estão configuradas, o Pi usa primeiro um `--api-key` de execução, depois uma credencial `auth.json` armazenada, um `apiKey` vindo de `models.json` e, por fim, as variáveis de ambiente do provedor. Uma chave salva aqui é usada antes de um `apiKey` em `models.json` ou de uma variável de ambiente.

### 5. Verifique se o Pi enxerga os modelos

Liste os modelos, filtrando pelo provedor `ppq`:

```bash
pi --list-models ppq
```

Os dois modelos aparecem em uma tabela, com `ppq` na coluna `provider`: `upstage/solar-mini-4-5` e `openai/gpt-oss-20b`.

![pi --list-models mostrando os dois modelos PayPerQ](/blog-images/using-pi-with-payperq/17-list-models-final.png)

### 6. Inicie o Pi e escolha um modelo

Crie ou entre na pasta de um projeto e inicie o Pi:

```bash
cd /path/to/your/project
```

Em seguida, inicie o Pi:

```bash
pi
```

O Pi abre sua interface de terminal com um editor de entrada e um rodapé que mostra a pasta e o modelo ativo. Na primeira inicialização, o Pi pode baixar as ferramentas auxiliares `fd` e `ripgrep`.

Depois, digite `/model` e pressione Enter. O seletor lista os dois modelos PayPerQ com `[ppq]` depois do nome.

1. **Select a model:** digite `solar` para filtrar a lista e pressione Enter em `upstage/solar-mini-4-5 [ppq]`. O lado direito do rodapé passa a mostrar `upstage/solar-mini-4-5`.
   ![Seletor de modelos filtrado para Solar Mini](/blog-images/using-pi-with-payperq/15-model-picker-solar.png)

> **Dica:** pressione `Ctrl+S` em um modelo no seletor para salvá-lo como padrão para novas sessões.

### 7. Envie um prompt de teste

No editor de entrada do Pi, com um arquivo `note.txt` na pasta do projeto, digite este prompt e pressione Enter:

```text
Read note.txt and tell me the secret word.
```

O Pi mostra uma ação `read note.txt` e depois responde com o conteúdo do arquivo. Se o arquivo não existir, use qualquer arquivo da pasta.

![Pi lendo um arquivo e respondendo com um modelo PayPerQ](/blog-images/using-pi-with-payperq/16-solar-read-file.png)

A configuração está concluída: o Pi responde usando um modelo PayPerQ. Acompanhe seus gastos em [ppq.ai/account-activity](https://ppq.ai/account-activity). Para usar outro modelo, adicione o `id` dele, do catálogo, a `models.json` e selecione-o com `/model`.

### Solução de problemas

**O instalador para em `installing xz-utils` e fica esperando.** O que aconteceu: a instalação do Node.js precisa do pacote `xz-utils` e o instalador executa `sudo apt-get`, que pode ficar aguardando uma senha. Causa provável: `xz-utils` não está instalado e `sudo` está pedindo uma senha ou não está disponível para o seu usuário. Correção: pressione `Ctrl+C`, instale `xz-utils` com uma conta que tenha direitos de administrador (ou instale você mesmo o Node.js 22.19 ou mais recente) e execute o instalador novamente.

**`pi: command not found` após o instalador.** O que aconteceu: o terminal ainda não tem `~/.pi/agent/bin` no PATH. Causa provável: o terminal foi aberto antes de o instalador alterar o perfil do seu shell. Correção: abra um novo terminal.

**Os modelos PayPerQ não aparecem em `/model` ou `pi --list-models ppq`.** O que aconteceu: o Pi lista os modelos cujo provedor tem credenciais utilizáveis. A documentação do Pi diz que um modelo personalizado "permanece indisponível em `/model` até que o Pi consiga resolver as credenciais". Causa provável: o passo da chave foi pulado, ou `models.json` tem um erro de JSON. Correção: execute `pi auth login ppq --api-key` novamente e confira o arquivo com o passo 3.

**Uma requisição falha com `401 Invalid API key`.** O que aconteceu: o PayPerQ rejeitou a chave. Causa provável: a chave foi colada de forma incompleta, ou outra fonte de credenciais contém uma chave mais antiga. Correção: execute `pi auth login ppq --api-key` novamente com a chave de [ppq.ai/api-docs](https://ppq.ai/api-docs) e verifique se há um `apiKey` em `models.json` ou uma variável de ambiente do provedor.

## Problemas?

Entre em contato pelo chatbot de atendimento ao cliente, no canto inferior direito do site do PayPerQ, pelo nosso [canal do Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou pelo [Discord](https://discord.gg/BmMntEShYg).

Este guia é de código aberto. Se algum passo deixar de funcionar, abra [o guia no GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-pi-with-payperq.md) e use o ícone de lápis para propor uma correção, ou [abra uma issue](https://github.com/PayPerQ/ppq-integration-guides/issues); as alterações entram no ar depois de revisadas por um mantenedor do PayPerQ.
