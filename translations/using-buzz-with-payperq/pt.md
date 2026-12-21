## O que é o Buzz?

O Buzz é um espaço de trabalho da Block onde pessoas e agentes de IA compartilham os mesmos canais, mensagens diretas e projetos. O aplicativo para desktop permite entrar em uma comunidade, conversar nos canais e rodar agentes como Claude, Codex, Goose ou Pi no seu próprio computador, que respondem a você na própria conversa.

O Buzz inclui o harness do agente Goose. Nas configurações dele, você escolhe um provedor de modelo e insere a chave, e é assim que este guia conecta o Buzz ao PayPerQ. O código do Buzz é open source em [github.com/block/buzz](https://github.com/block/buzz) e [github.com/block/buzz-app](https://github.com/block/buzz-app).

## Configuração passo a passo

### 1. Pré-requisitos

- Uma conta PayPerQ e uma chave de API. Copie a chave em [ppq.ai/api-docs](https://ppq.ai/api-docs).
- macOS, Linux ou Windows. O agente Goose funciona nos três.
- Uma comunidade Buzz para entrar: um link de convite ou o endereço da comunidade, e uma chave privada existente (`nsec1…`). As etapas abaixo usam essa chave para entrar.

### 2. Instalar o Buzz

Execute um comando: baixe o pacote `.deb` na [página de releases do Buzz](https://github.com/block/buzz-app/releases) (o arquivo se chama `Buzz_<version>_amd64.deb`) e depois instale-o a partir da pasta em que você o baixou:

```bash
sudo apt install ./Buzz_<version>_amd64.deb
```

O pacote instala um comando `Buzz`. Inicie-o:

```bash
Buzz
```

A janela do Buzz abre em uma tela de boas-vindas amarela com três opções: **I'm new to Buzz**, **I've used Buzz before** e **Join with an invite link**.

![Tela de primeiro lançamento do Buzz](/blog-images/using-buzz-with-payperq/01-first-launch.png)

> **macOS:** baixe o `.dmg` para o seu Mac em [buzz.xyz](https://buzz.xyz) ou na página de releases e abra-o.

> **Windows:** baixe o `Buzz_<version>_x64_unsigned.exe` na página de releases e execute-o. O README do Buzz diz que o instalador para Windows não é assinado.

> **Alternativa:** as releases para Linux também incluem um AppImage (`Buzz_<version>_x86_64.AppImage`).

### 3. Entrar em uma comunidade

Responda aos prompts na ordem:

1. **Tela de boas-vindas.** Clique em **Join with an invite link**.
2. **Entrar em uma comunidade.** Cole o link de convite ou o endereço da sua comunidade em **Community address or invite link** e clique em **Continue**.
3. **Conectar-se à sua comunidade.** Clique em **Use an existing key** para continuar com uma chave privada.
   ![Conectar-se à sua comunidade com uma chave existente](/blog-images/using-buzz-with-payperq/05-connect-community-options.png)
4. **Inserir sua chave privada.** Cole sua chave `nsec1…` em **Private key (nsec)** e clique em **Continue with this key**.
   ![Tela de entrada da chave privada](/blog-images/using-buzz-with-payperq/06-private-key-field.png)
5. **Entrar na comunidade.** O cartão mostra o nome e o endereço da comunidade. Clique em **Join**.
6. **Configurar seu perfil.** Digite um **Display name** e clique em **Continue**.
7. **Janela principal.** Se um tour "Meet the new sidebar" abrir, feche-o com o botão **×**. A barra lateral agora lista **Activity**, **Agents** e **Create an agent**.

> **Nota:** O README do Buzz diz que uma comunidade hospedada pelo Buzz leva você à tela de login, e que qualquer outra comunidade também permite dispensar a conta com **Use an existing key**. **Sign in with Builderlab** faz login com uma conta de e-mail. **I'm new to Buzz**, na tela de boas-vindas, é o caminho para criar essa conta.

### 4. Adicionar o PayPerQ como provedor do Goose

O agente Goose do Buzz obtém o provedor de modelo e a chave em **Settings → Agent setup → Harness defaults → Goose**. Responda aos prompts na ordem:

1. Clique no seu avatar no canto superior direito, depois em **Settings** e em **Agent setup** na lista à esquerda.
   ![Página Agent setup com a linha Goose](/blog-images/using-buzz-with-payperq/12-agent-setup-harness-defaults.png)
2. Na linha **Goose**, clique em **Set up Goose**.
3. Abra a lista **Provider**, digite `openai` na caixa de busca e escolha **OpenAI**.
4. **API key.** Cole `<your PayPerQ API key>`. O campo mostra pontos, não a chave.
   ![Campo de chave de API mascarado](/blog-images/using-buzz-with-payperq/19-key-masked.png)
5. **Host.** Digite `https://api.ppq.ai`. Deixe **Base URL** e os demais campos opcionais vazios.
   ![Campos do provedor OpenAI](/blog-images/using-buzz-with-payperq/16-openai-provider-fields.png)
6. Clique em **Save defaults**. A caixa de diálogo fecha e a linha **Goose** agora mostra um **Default model**.
   ![Padrões do Goose salvos](/blog-images/using-buzz-with-payperq/20-goose-defaults-saved.png)

> **Nota:** O campo **Host** é o endereço do provedor, `https://api.openai.com` por padrão. Substituí-lo por `https://api.ppq.ai` envia as solicitações do agente ao PayPerQ.

### 5. Criar um agente

1. Feche **Settings**, abra **Agents** na barra lateral e clique em **Create your first agent**. A caixa de diálogo **Create agent** se abre.
   ![Caixa de diálogo Create agent](/blog-images/using-buzz-with-payperq/26-create-agent-dialog.png)
2. **Name.** Digite `PPQ Goose`.
3. **Harness.** A caixa de diálogo começa com **Builderlab** selecionado. Abra o menu **Harness** e escolha **Goose** em **Local**. A linha **Model** mostra um modelo padrão.
   ![Goose selecionado como harness](/blog-images/using-buzz-with-payperq/29-goose-harness-selected.png)
4. Clique em **Create agent**. O perfil do agente abre à direita.

### 6. Escolher um modelo

No perfil do agente, na aba **Identity**:

1. Abra o menu **Model** e escolha **Custom model**.
2. Digite o ID do modelo `moonshotai/kimi-k3.1-pro` e clique em **Use model**.
3. Clique em **Save**, que aparece na parte inferior do perfil.

> **Nota:** `moonshotai/kimi-k3.1-pro` custa $2.11 por 1M de tokens de entrada e $10.55 por 1M de tokens de saída no momento em que este guia foi escrito. Veja [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) para os preços atuais.

> **Nota:** Os IDs no menu **Model** vêm do catálogo do PayPerQ em [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models); o campo `id` de uma entrada do catálogo é o ID de modelo que você digita. Um agente Goose publica sua resposta no chat chamando a ferramenta `send` do Buzz, então escolha um modelo cuja entrada no catálogo liste `tools` em `supported_parameters`.

### 7. Verificar o provedor e o modelo do agente

No perfil do agente, leia a aba **Identity**. Ela deve mostrar **Harness: Goose**, **Provider: OpenAI** e **Model: moonshotai/kimi-k3.1-pro**.

![Perfil do agente mostrando Goose, OpenAI e o modelo](/blog-images/using-buzz-with-payperq/54-profile-gpt-5.4-mini-saved.png)

### 8. Enviar um prompt de teste

1. Clique em **+** na parte inferior da barra lateral esquerda e escolha **New chat**. **PPQ Goose** está marcado na caixa de mensagem.
2. Digite o prompt e pressione Enter:

```text
Reply with the word OK
```

3. Aguarde a resposta. **PPQ Goose** responde **OK** no chat.

![Resposta no chat do agente PPQ Goose](/blog-images/using-buzz-with-payperq/55-new-chat-answer-ok.png)

A configuração está completa: o agente Goose do Buzz agora roda no PayPerQ. Confira quanto custou cada solicitação em [ppq.ai/account-activity](https://ppq.ai/account-activity). Para usar outro modelo, altere **Model** no perfil do agente, clique em **Save** e inicie um **New chat**.

### Solução de problemas

**`Couldn't sign in. Sign-in did not finish. Try again.` depois de clicar em I'm new to Buzz.** O que aconteceu: o login de uma nova conta não foi concluído. Causa provável: o login roda em um navegador e nenhum navegador o concluiu. Correção: volte, conclua o login em um navegador ou use **Join with an invite link** e **Use an existing key** como na etapa 3.

**O chat mostra sua mensagem, mas nenhuma resposta do agente aparece.** O que aconteceu: o modelo retornou texto simples sem chamar a ferramenta `send` do Buzz, então nada foi publicado no chat. Causa provável: o modelo selecionado não chama ferramentas de forma confiável. Correção: defina **Model** como `moonshotai/kimi-k3.1-pro` no perfil do agente, clique em **Save** e inicie um **New chat**. Uma conversa que já existe pode continuar usando o modelo com que começou.

**`Goose's provider rejected its API key or sign-in.` aparece na conversa, ou o Buzz avisa que falta ao Goose uma chave de API.** O que aconteceu: o Goose não conseguiu se autenticar no provedor. Causa provável: a chave em **Settings → Agent setup → Goose** está ausente ou tem um erro de digitação. Correção: abra essa caixa de diálogo de novo, cole `<your PayPerQ API key>` de [ppq.ai/api-docs](https://ppq.ai/api-docs) em **API key** e clique em **Save defaults**.

## Problemas?

Fale conosco pelo chatbot de atendimento ao cliente no canto inferior direito do site do PayPerQ, no nosso [canal do Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou no [Discord](https://discord.gg/BmMntEShYg).

Este guia é open source. Se alguma etapa deixar de funcionar, abra [o guia no GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-buzz-with-payperq.md) e use o ícone de lápis para propor uma correção, ou [abra uma issue](https://github.com/PayPerQ/ppq-integration-guides/issues); as alterações entram no ar depois que um mantenedor do PayPerQ as revisa.
