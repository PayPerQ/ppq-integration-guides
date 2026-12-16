## O que é o Warp?

O Warp é um terminal com agentes integrados, criado pela Warp (https://www.warp.dev). Você executa comandos como em qualquer terminal e conversa com um agente em linguagem natural na mesma janela.

A documentação do Warp descreve um endpoint de inferência personalizado: uma configuração que conecta as execuções locais de agentes do Warp a qualquer endpoint compatível com a OpenAI. As requisições passam pelos servidores do Warp, então o endpoint precisa estar acessível por uma URL pública, o que a `https://api.ppq.ai` é.

## Passo a passo da configuração

### 1. Pré-requisitos

- Uma conta na PayPerQ e uma chave de API em [ppq.ai/api-docs](https://ppq.ai/api-docs).
- Uma conta no Warp. A documentação do Warp lista como compatíveis macOS (Intel e Apple silicon), Windows (x86_64 e ARM64) e Linux (x86_64 e ARM64).

### 2. Instale o Warp

Execute um comando para instalar o pacote `.deb` no Debian ou no Ubuntu. Baixe o pacote x64 em [app.warp.dev/download?package=deb](https://app.warp.dev/download?package=deb) e execute, a partir da pasta onde está o arquivo:

```
sudo apt install ./<file>.deb
```

Resultado esperado: `warp-terminal` está instalado e o Warp aparece no menu de aplicativos.

> **macOS:** segundo a documentação do Warp, baixe o Warp em [warp.dev/download](https://www.warp.dev/download) e arraste-o para a pasta Aplicativos, ou execute `brew install --cask warp`.

> **Windows:** segundo a documentação do Warp, baixe o instalador em [warp.dev/download](https://www.warp.dev/download) ou execute `winget install Warp.Warp` no PowerShell.

> **Linux:** para Fedora, Arch e outras distribuições, veja as opções na [página de instalação do Warp](https://docs.warp.dev/getting-started/quickstart/installation-and-setup/).

### 3. Inicie o Warp e faça login

Inicie o Warp pelo menu de aplicativos. Siga as telas da primeira execução, na ordem:

1. **Welcome to Warp:** clique em **Get started**.
2. **Customize your Warp:** mostra o estilo das abas, o painel de ferramentas e a revisão de código. Clique em **Next** em cada uma das duas primeiras telas.
3. **Create an account:** clique em **Continue** e faça login com sua conta do Warp.
   ![Tela Create an account do Warp com Skip e Continue](/blog-images/using-warp-with-payperq/03-create-account.png)

> **Observação:** ao escolher **Skip**, aparece a mensagem "Continue without signing in? Without an account, you won't have access to Warp's AI features." Faça login para usar os agentes.

![A caixa de diálogo exibida ao pular o login](/blog-images/using-warp-with-payperq/04-continue-without-signing-in.png)

Resultado esperado: a janela do Warp abre com uma sessão. O próximo passo, adicionar a PayPerQ como endpoint de inferência personalizado, está descrito na [documentação do Warp sobre endpoint de inferência personalizado](https://docs.warp.dev/agents/inference/custom-inference-endpoint/). Depois que você usar modelos da PayPerQ, o uso e os custos ficam listados em [ppq.ai/account-activity](https://ppq.ai/account-activity).

## Solução de problemas

### O Warp não inicia e informa que `libasound.so.2` está ausente

Causa: a biblioteca de som ALSA não está instalada, o que pode acontecer em instalações mínimas do Ubuntu ou do Debian. Solução: execute `sudo apt install libasound2t64` (em versões mais antigas, o pacote se chama `libasound2`) e inicie o Warp novamente.

### O Warp exibe "Without an account, you won't have access to Warp's AI features"

Causa: você pulou o login. Solução: faça login com sua conta do Warp; os agentes e os demais recursos de IA exigem isso.

## Problemas?

Fale com a gente pelo chatbot de atendimento ao cliente, no canto inferior direito do site da PayPerQ, em nosso [canal no Telegram](https://t.me/+ZjJDTazIrV0zNDFh) ou no [Discord](https://discord.gg/BmMntEShYg).

Este guia é de código aberto. Se algum passo deixar de funcionar, abra [o guia no GitHub](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-warp-with-payperq.md) e use o ícone de lápis para propor uma correção, ou [abra uma issue](https://github.com/PayPerQ/ppq-integration-guides/issues); as alterações entram no ar depois de revisadas por um mantenedor da PayPerQ.
