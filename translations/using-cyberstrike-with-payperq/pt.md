## O que é o CyberStrike?

O CyberStrike é um framework de segurança ofensiva de código aberto, com recursos de IA, do site [cyberstrike.io](https://cyberstrike.io). Você descreve um alvo em uma interface de terminal (TUI) e os agentes dele executam a avaliação: reconhecimento, testes de vulnerabilidade e geração de relatórios. O código-fonte está em [github.com/CyberStrikeus/CyberStrike](https://github.com/CyberStrikeus/CyberStrike) e a documentação está em [docs.cyberstrike.io](https://docs.cyberstrike.io).

O CyberStrike funciona com muitos provedores de modelos, e a documentação dele descreve como definir um endpoint compatível com OpenAI em `provider` no arquivo de configuração. É assim que este guia o conecta à PayPerQ.

## Passo a passo da configuração

### 1. Pré-requisitos

- Uma conta na PayPerQ e uma chave de API. Abra [ppq.ai/api-docs](https://ppq.ai/api-docs) e copie a chave do campo "Your API Key".
- Node.js 18.0 ou mais recente. A documentação do CyberStrike indica essa versão como o mínimo (recomenda-se 20.0+).
- macOS 12+, Ubuntu 20.04+ ou Windows 10+, os sistemas operacionais listados na documentação do CyberStrike.

### 2. Instale o CyberStrike

Execute este comando em um terminal:

```bash
npm install -g @cyberstrike-io/cyberstrike@latest
```

Depois, confira a instalação:

```bash
cyberstrike --version
```

Ele exibe um número de versão, como `2.0.0`.

> **Observação:** Se a instalação for interrompida com `EACCES` e `mkdir /usr/local/lib/node_modules`, veja a seção Solução de problemas no final deste guia.

### 3. Adicione a PayPerQ como provedor

O CyberStrike não tem um comando init para a configuração, então você mesmo cria o arquivo. Primeiro, execute um comando para criar a pasta:

```bash
mkdir -p ~/.config/cyberstrike
```

Em seguida, crie o arquivo `~/.config/cyberstrike/cyberstrike.json` com este conteúdo:

```json
{
  "provider": {
    "payperq": {
      "name": "PayPerQ",
      "api": "https://api.ppq.ai",
      "models": {
        "moonshotai/kimi-k3.1-pro": { "name": "Kimi K3.1 Pro" }
      }
    }
  },
  "model": "payperq/moonshotai/kimi-k3.1-pro"
}
```

> **Windows:** `~` é a sua pasta de usuário, então este arquivo fica em `%USERPROFILE%\.config\cyberstrike\cyberstrike.json`.

O campo `api` é a URL base e faz o CyberStrike carregar `payperq` como provedor. `payperq` é o ID do provedor que você vai digitar novamente no passo 4. A chave em `models` é o ID do modelo no catálogo, e `"model"` o seleciona como padrão, no formato `provider-id/model-id`.

> **Observação:** No momento da redação, o `moonshotai/kimi-k3.1-pro` custa $2.11 por 1M de tokens de entrada e $10.55 por 1M de tokens de saída. Os preços mudam; consulte [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para ver os preços atuais.

> **Observação:** A lista de modelos é apenas um exemplo. O catálogo completo está em [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models), e o formato dele é diferente do formato do CyberStrike: o `id` do catálogo é a chave que você coloca em `models` (e também o valor de `provider-id/model-id`).

### 4. Armazene sua chave de API da PayPerQ

Execute um comando no terminal:

```bash
cyberstrike auth login
```

O CyberStrike faz uma série de perguntas:

1. **Select provider.** Digite `Other` e pressione Enter.
2. **Enter provider id.** Digite `payperq` e pressione Enter. Ele deve corresponder ao ID do provedor em `provider` no arquivo de configuração do passo 3 (aqui, `payperq`).
   ![Tela de solicitação do provider id](/blog-images/using-cyberstrike-with-payperq/07-auth-login-key-prompt.png)
3. **Warning.** O CyberStrike exibe um aviso de que o provedor também deve ser configurado em `cyberstrike.json`. Você já fez isso no passo 3, então continue.
4. **Enter your API key.** Cole `<your PayPerQ API key>` e pressione Enter. O campo exibe a chave mascarada, como quadradinhos.
   ![Campo da chave de API, mascarado](/blog-images/using-cyberstrike-with-payperq/08-auth-login-key-entered.png)
5. **Done.** O comando exibe `Done` e volta para o shell.
   ![auth login concluído](/blog-images/using-cyberstrike-with-payperq/09-auth-login-done.png)

A chave é salva em `~/.local/share/cyberstrike/auth.json`, e não no arquivo de configuração.

> **Windows:** `~` é a sua pasta de usuário, então este arquivo fica em `%USERPROFILE%\.local\share\cyberstrike\auth.json`.

> **Observação:** A documentação do CyberStrike lista três formas de adicionar credenciais, "in priority order: 1. Environment Variables 2. TUI Login ... 3. Configuration File". Se você também definiu uma chave em uma variável de ambiente ou no arquivo de configuração para este provedor, verifique essa primeiro quando as requisições forem rejeitadas.

### 5. Inicie o CyberStrike e confira o modelo

Execute um comando para iniciar a TUI:

```bash
cyberstrike
```

A caixa de entrada é aberta e a linha abaixo dela mostra `Cyberstrike  Kimi K3.1 Pro PayPerQ`. O CyberStrike carregou o modelo padrão da sua configuração.

Digite `/models` e pressione Enter. A caixa de diálogo "Select model" é aberta e lista `Kimi K3.1 Pro` no grupo `PayPerQ`. Pressione Esc para fechá-la.

![Caixa de diálogo Select model com o grupo PayPerQ](/blog-images/using-cyberstrike-with-payperq/12-models.png)

### 6. Envie um prompt de teste

Na caixa de entrada, digite este prompt e pressione Enter:

```text
Reply with the word OK
```

O modelo responde `OK`, e a linha abaixo da resposta mostra `Cyberstrike · moonshotai/kimi-k3.1-pro`.

![CyberStrike respondendo OK pela PayPerQ](/blog-images/using-cyberstrike-with-payperq/13-test-prompt.png)

A configuração está concluída. Veja quanto cada requisição custou em [ppq.ai/account-activity](https://ppq.ai/account-activity). Para usar outro modelo, adicione-o em `models` no arquivo `cyberstrike.json` com o ID dele no catálogo e selecione-o com `/models`.

### Solução de problemas

**`npm ERR! code: 'EACCES'` com `mkdir /usr/local/lib/node_modules` durante a instalação.** O que aconteceu: o npm tentou gravar em uma pasta do sistema à qual seu usuário não tem acesso de escrita. Causa provável: o Node.js foi instalado para todo o sistema, por exemplo pelo gerenciador de pacotes do Linux. Correção: execute o comando de instalação com `sudo` ou instale o Node.js na sua pasta de usuário e execute a instalação novamente.

**Ao pesquisar PayPerQ em `/connect`, aparece "No results found".** O que aconteceu: a caixa de diálogo `/connect` pesquisou a lista de provedores do CyberStrike e não encontrou nenhuma entrada da PayPerQ. Correção: a PayPerQ é um provedor personalizado, então adicione-a em `cyberstrike.json` (passo 3) e armazene a chave com `cyberstrike auth login` (passo 4).

**`401 Unauthorized` após enviar um prompt.** O que aconteceu: o provedor rejeitou a chave. Causa provável: a chave foi colada com um caractere faltando, ou outra chave vem de uma variável de ambiente ou do arquivo de configuração (veja a observação no passo 4). Correção: execute `cyberstrike auth login` novamente com a chave de [ppq.ai/api-docs](https://ppq.ai/api-docs). A documentação do CyberStrike também diz para verificar "the API key env var and that it's referenced with `{env:VAR}`".

**`Model not found`.** O que aconteceu: o ID do modelo não foi aceito. Causa provável: segundo a documentação do CyberStrike, "the model id must match the provider's format and be listed under `models`". Correção: copie o ID exatamente de [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) e liste-o em `models` no arquivo `cyberstrike.json`.

**Respostas estranhas ou incompletas de um modelo.** O que aconteceu: a documentação do CyberStrike diz que "the endpoint may not be fully OpenAI-compatible; tool calling and streaming vary by provider". Correção: escolha outro modelo com `/models`.

## Problemas?

Entre em contato pelo chatbot de atendimento ao cliente no canto inferior direito do site da PayPerQ, em nosso [canal do Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou no [Discord](https://discord.gg/BmMntEShYg).

Este guia é de código aberto. Se algum passo deixar de funcionar, abra [o guia no GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-cyberstrike-with-payperq.md) e use o ícone de lápis para propor uma correção, ou [abra uma issue](https://github.com/PayPerQ/ppq-integration-guides/issues); as alterações entram no ar depois que um mantenedor da PayPerQ as revisar.
