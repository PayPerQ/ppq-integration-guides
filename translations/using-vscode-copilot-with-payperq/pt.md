## O que é o VS Code com o GitHub Copilot?

O Visual Studio Code é um editor de código gratuito da Microsoft (https://code.visualstudio.com) para Linux, macOS e Windows. Sua visualização Chat, baseada no GitHub Copilot, permite fazer perguntas sobre código e executar agentes no editor.

Além dos modelos do GitHub Copilot, o VS Code pode enviar solicitações de chat para um provedor de modelos que você mesmo configura. A documentação dele descreve um provedor "Custom Endpoint" para qualquer API compatível com OpenAI, que é o que você usa aqui para conectar o PayPerQ.

## Configuração passo a passo

### 1. Pré-requisitos

- Uma conta no PayPerQ e uma chave de API, em [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Visual Studio Code no Linux, macOS ou Windows.

### 2. Instale o VS Code

Baixe o VS Code em [code.visualstudio.com](https://code.visualstudio.com) e instale-o.

> **Linux:** a documentação oficial lista pacotes Debian, RPM e Snap. No Debian ou Ubuntu, baixe o arquivo `.deb` e execute este comando:

```bash
sudo apt install ./<file>.deb
```

> **macOS / Windows:** use o instalador de [code.visualstudio.com/download](https://code.visualstudio.com/download).

Inicie o VS Code e abra a visualização Chat.

### 3. Responda às caixas de diálogo da primeira execução

Na primeira inicialização, o VS Code pode exibir duas caixas de diálogo de boas-vindas. Você não precisa de uma conta do GitHub para usar o PayPerQ.

1. **Welcome to VS Code** pede que você entre para usar o GitHub Copilot. Clique em **Continue without Signing In**.
   ![Caixa de diálogo de boas-vindas oferecendo login](/blog-images/using-vscode-copilot-with-payperq/01-first-run-welcome-dialog.png)
2. **Make It Yours** pede um tema de cores. Escolha um (ou mantenha o destacado) e clique em **Get Started**.

A visualização Chat agora mostra "Choose how you want to use Copilot" com os botões **Add Models** e **Sign In**.

![Visualização Chat com o botão Add Models](/blog-images/using-vscode-copilot-with-payperq/02-welcome-chat-add-models.png)

### 4. Adicione o PayPerQ como endpoint personalizado

Clique em **Add Models** na visualização Chat (ou execute **Chat: Manage Language Models** na Paleta de Comandos). O editor Language Models é aberto, vazio.

Clique em **Add Models** nesse editor e escolha **Custom Endpoint**. O VS Code pergunta quatro coisas, em ordem:

1. **Group Name**: digite `PayPerQ` e pressione Enter. Este é o nome exibido no seletor de modelos.
   ![Campo para o nome do grupo](/blog-images/using-vscode-copilot-with-payperq/06-group-name-typed.png)
2. **API Key** ("PayPerQ: API Key"): cole `<your PayPerQ API key>` e pressione Enter. O VS Code a armazena para você e coloca uma referência a ela no arquivo de configuração, de modo que a chave em si não é gravada ali.
   ![Campo para a chave de API](/blog-images/using-vscode-copilot-with-payperq/07-api-key-prompt-empty.png)
3. **API Type**: escolha **Chat Completions** (a primeira opção, destacada).
   ![Campo para o tipo de API](/blog-images/using-vscode-copilot-with-payperq/08-api-type-prompt.png)
4. O VS Code abre `chatLanguageModels.json` com um esqueleto de entrada de modelo, que você preencherá a seguir.

### 5. Preencha o modelo

No arquivo `chatLanguageModels.json` que acabou de ser aberto, defina os três valores vazios da entrada do modelo: `id`, `name` e `url`. Deixe os demais campos como foram gerados. O arquivo fica então assim (a referência `apiKey` é gerada pelo VS Code e é diferente na sua máquina):

```json
[
	{
		"name": "PayPerQ",
		"vendor": "customendpoint",
		"apiKey": "${input:chat.lm.secret.<generated>}",
		"apiType": "chat-completions",
		"models": [
			{
				"id": "anthropic/claude-haiku-5.5",
				"name": "Claude Haiku 5.5",
				"url": "https://api.ppq.ai/v1/chat/completions",
				"toolCalling": true,
				"vision": true,
				"maxInputTokens": 128000,
				"maxOutputTokens": 16000
			}
		]
	}
]
```

Salve o arquivo com Ctrl+S (Cmd+S no macOS).

![chatLanguageModels.json com o modelo do PayPerQ](/blog-images/using-vscode-copilot-with-payperq/10-chatLanguageModels-json-filled.png)

> **Nota:** `anthropic/claude-haiku-5.5` é um exemplo. No momento da escrita, ele custa $0.1055 por 1M de tokens de entrada e $0.5275 por 1M de tokens de saída; consulte [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para ver os preços atuais.

> **Nota:** o catálogo completo em https://api.ppq.ai/v1/models usa um formato diferente. Para outro modelo, copie o `id` dele para o `id` da entrada e defina `name` com qualquer rótulo. Mantenha o mesmo `url`. A documentação do VS Code diz que os agentes precisam de modelos com suporte a chamada de ferramentas (tool calling), então escolha um modelo cujo `supported_parameters` liste `tools` e defina `toolCalling` como `true`.

> **Nota:** o VS Code envia `Authorization: Bearer <apiKey>` por padrão, e a documentação diz que é preciso informar a URL completa do endpoint, incluindo o caminho da API.

> **Dica:** você pode reabrir este arquivo a qualquer momento com **Chat: Open Language Models (JSON)** na Paleta de Comandos, portanto não precisa saber onde ele fica.

### 6. Verifique se o modelo está listado

Execute **Chat: Manage Language Models** na Paleta de Comandos (Ctrl+Shift+P, Cmd+Shift+P no macOS). A lista deve mostrar **Claude Haiku 5.5** com os rótulos **Tools** e **Vision**.

![Lista de Language Models mostrando o Claude Haiku 5.5](/blog-images/using-vscode-copilot-with-payperq/11-language-models-list.png)

### 7. Selecione o modelo e envie um prompt de teste

1. Clique no seletor de modelos na entrada do Chat (o ícone à direita de **Agent**). Na aba **PayPerQ**, **Claude Haiku 5.5** está selecionado.
   ![Seletor de modelos com o grupo PayPerQ](/blog-images/using-vscode-copilot-with-payperq/12-model-picker-payperq.png)
2. Clique na entrada do Chat, digite o prompt abaixo e pressione Enter:

```text
Reply with the word OK
```

A visualização Chat responde `OK`.

![Chat respondendo OK](/blog-images/using-vscode-copilot-with-payperq/13-test-prompt-answer.png)

A configuração está concluída. Confira quanto cada solicitação custou em [ppq.ai/account-activity](https://ppq.ai/account-activity). Para usar outro modelo, adicione uma entrada à lista `models` como no passo 5 e escolha-a no seletor de modelos.

### Solução de problemas

**O modelo não aparece no seletor.** O que aconteceu: o VS Code não carregou a nova configuração. Causa provável: o arquivo não foi salvo. Solução: salve `chatLanguageModels.json` e, se o modelo ainda não aparecer, reinicie o VS Code, como aconselha a documentação do VS Code.

**Um erro de autenticação (401) após enviar um prompt.** O que aconteceu: o PayPerQ rejeitou a chave ("API key not found or has been revoked"). Causa provável: a chave foi colada incorretamente, ou é inválida ou foi revogada. Solução: copie a chave atual de [ppq.ai/api-docs](https://ppq.ai/api-docs), depois execute **Chat: Manage Language Models** e insira-a novamente, ou adicione o provedor de novo.

**Um agente relata um problema de modelo/chamada de ferramentas.** O que aconteceu: a documentação do VS Code afirma que os agentes exigem modelos com suporte a chamada de ferramentas. Solução: escolha um modelo cujo `supported_parameters` inclua `tools` no catálogo e mantenha `toolCalling` definido como `true`.

## Problemas?

Entre em contato conosco pelo chatbot de atendimento ao cliente no canto inferior direito do site do PayPerQ, em nosso [canal do Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou no [Discord](https://discord.gg/BmMntEShYg).

Este guia é de código aberto. Se algum passo deixar de funcionar, abra [o guia no GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vscode-copilot-with-payperq.md) e use o ícone de lápis para propor uma correção, ou [abra uma issue](https://github.com/PayPerQ/ppq-integration-guides/issues); as alterações entram no ar depois que um mantenedor do PayPerQ as revisa.
