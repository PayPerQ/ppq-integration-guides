## VS Code ile GitHub Copilot nedir?

Visual Studio Code, Microsoft'un Linux, macOS ve Windows için sunduğu ücretsiz bir kod düzenleyicisidir (https://code.visualstudio.com). GitHub Copilot destekli Chat görünümü, düzenleyici içinde kod hakkında soru sormanıza ve ajanları çalıştırmanıza olanak tanır.

VS Code, GitHub Copilot modellerinin yanı sıra sohbet isteklerini kendi yapılandırdığınız bir model sağlayıcıya da gönderebilir. Belgelerinde, OpenAI uyumlu herhangi bir API için "Custom Endpoint" sağlayıcısı anlatılır. PayPerQ'yu bağlamak için burada bunu kullanacaksınız.

## Adım Adım Kurulum

### 1. Ön koşullar

- [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden alabileceğiniz bir PayPerQ hesabı ve API anahtarı.
- Linux, macOS veya Windows üzerinde Visual Studio Code.

### 2. VS Code'u kurun

VS Code'u [code.visualstudio.com](https://code.visualstudio.com) adresinden indirip kurun.

> **Linux:** resmi belgeler Debian, RPM ve Snap paketlerini listeler. Debian veya Ubuntu'da `.deb` dosyasını indirin ve şu komutu çalıştırın:

```bash
sudo apt install ./<file>.deb
```

> **macOS / Windows:** [code.visualstudio.com/download](https://code.visualstudio.com/download) adresindeki yükleyiciyi kullanın.

VS Code'u başlatın ve Chat görünümünü açın.

### 3. İlk çalıştırma pencerelerini yanıtlayın

İlk açılışta VS Code iki karşılama penceresi gösterebilir. PayPerQ için GitHub hesabına ihtiyacınız yoktur.

1. **Welcome to VS Code** penceresi, GitHub Copilot'u kullanmak için oturum açmanızı ister. **Continue without Signing In** düğmesine tıklayın.
   ![Oturum açmayı öneren karşılama penceresi](/blog-images/using-vscode-copilot-with-payperq/01-first-run-welcome-dialog.png)
2. **Make It Yours** penceresi bir renk teması ister. Birini seçin (veya vurgulanmış olanı bırakın) ve **Get Started** düğmesine tıklayın.

Chat görünümü artık "Choose how you want to use Copilot" ifadesini, yanında **Add Models** ve **Sign In** düğmeleriyle birlikte gösterir.

![Add Models düğmesini gösteren Chat görünümü](/blog-images/using-vscode-copilot-with-payperq/02-welcome-chat-add-models.png)

### 4. PayPerQ'yu özel uç nokta olarak ekleyin

Chat görünümünde **Add Models** düğmesine tıklayın (veya Komut Paleti'nden **Chat: Manage Language Models** komutunu çalıştırın). Language Models düzenleyicisi boş olarak açılır.

Bu düzenleyicide **Add Models** düğmesine tıklayın, ardından **Custom Endpoint** seçeneğini seçin. VS Code sırayla dört şey sorar:

1. **Group Name**: `PayPerQ` yazın ve Enter'a basın. Bu, model seçicide görünen addır.
   ![Grup adı istemi](/blog-images/using-vscode-copilot-with-payperq/06-group-name-typed.png)
2. **API Key** ("PayPerQ: API Key"): `<your PayPerQ API key>` değerini yapıştırın ve Enter'a basın. VS Code anahtarı sizin için saklar ve yapılandırma dosyasına yalnızca ona bir referans koyar; yani anahtarın kendisi oraya yazılmaz.
   ![API anahtarı istemi](/blog-images/using-vscode-copilot-with-payperq/07-api-key-prompt-empty.png)
3. **API Type**: **Chat Completions** seçeneğini seçin (vurgulanmış ilk girdi).
   ![API türü istemi](/blog-images/using-vscode-copilot-with-payperq/08-api-type-prompt.png)
4. VS Code, `chatLanguageModels.json` dosyasını bir model şablonuyla açar; bunu bir sonraki adımda dolduracaksınız.

### 5. Modeli doldurun

Az önce açılan `chatLanguageModels.json` dosyasında, model girdisindeki üç boş değeri ayarlayın: `id`, `name` ve `url`. Diğer alanları oluşturulduğu gibi bırakın. Dosya bu durumda aşağıdaki gibi görünür (`apiKey` referansı VS Code tarafından oluşturulur ve sizin makinenizde farklı olacaktır):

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

Dosyayı Ctrl+S ile kaydedin (macOS'ta Cmd+S).

![PayPerQ modelini içeren chatLanguageModels.json](/blog-images/using-vscode-copilot-with-payperq/10-chatLanguageModels-json-filled.png)

> **Not:** `anthropic/claude-haiku-5.5` bir örnektir. Bu yazı hazırlanırken 1M girdi token'ı başına $0.1055, 1M çıktı token'ı başına $0.5275 maliyeti vardı; güncel fiyatlar için [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresine bakın.

> **Not:** https://api.ppq.ai/v1/models adresindeki tam katalog farklı bir format kullanır. Başka bir model için onun `id` değerini girdinin `id` alanına kopyalayın ve `name` alanını istediğiniz bir etiketle ayarlayın. `url` değerini aynı bırakın. VS Code belgeleri, ajanların araç çağırmayı (tool calling) destekleyen modellere ihtiyaç duyduğunu söyler; bu nedenle `supported_parameters` alanında `tools` bulunan bir model seçin ve `toolCalling` değerini `true` olarak ayarlayın.

> **Not:** VS Code varsayılan olarak `Authorization: Bearer <apiKey>` gönderir ve belgelere göre API yolunu da içeren tam uç nokta URL'sinin verilmesi gerekir.

> **İpucu:** Bu dosyayı Komut Paleti'ndeki **Chat: Open Language Models (JSON)** komutuyla istediğiniz zaman yeniden açabilirsiniz; bu yüzden konumunu bilmeniz gerekmez.

### 6. Modelin listelendiğini kontrol edin

Komut Paleti'nden (Ctrl+Shift+P, macOS'ta Cmd+Shift+P) **Chat: Manage Language Models** komutunu çalıştırın. Listede **Claude Haiku 5.5** modeli **Tools** ve **Vision** etiketleriyle görünmelidir.

![Claude Haiku 5.5'i gösteren Language Models listesi](/blog-images/using-vscode-copilot-with-payperq/11-language-models-list.png)

### 7. Modeli seçin ve bir test istemi gönderin

1. Chat girişindeki model seçiciye tıklayın (**Agent** ifadesinin sağındaki simge). **PayPerQ** sekmesi altında **Claude Haiku 5.5** seçili durumdadır.
   ![PayPerQ grubunu gösteren model seçici](/blog-images/using-vscode-copilot-with-payperq/12-model-picker-payperq.png)
2. Chat girişine tıklayın, aşağıdaki istemi yazın ve Enter'a basın:

```text
Reply with the word OK
```

Chat görünümü `OK` yanıtını verir.

![OK yanıtını veren Chat](/blog-images/using-vscode-copilot-with-payperq/13-test-prompt-answer.png)

Kurulum tamamlandı. Her isteğin maliyetini [ppq.ai/account-activity](https://ppq.ai/account-activity) adresinden kontrol edebilirsiniz. Başka bir model kullanmak için 5. adımdaki gibi `models` listesine bir girdi ekleyin ve model seçiciden o modeli seçin.

### Sorun giderme

**Model, model seçicide görünmüyor.** Ne oldu: VS Code yeni yapılandırmayı yüklemedi. Olası neden: dosya kaydedilmedi. Çözüm: `chatLanguageModels.json` dosyasını kaydedin; model hâlâ görünmüyorsa, VS Code belgelerinin önerdiği gibi VS Code'u yeniden başlatın.

**İstem gönderdikten sonra kimlik doğrulama hatası (401) alıyorum.** Ne oldu: PayPerQ anahtarı reddetti ("API key not found or has been revoked"). Olası neden: anahtar yanlış yapıştırılmış ya da geçersiz veya iptal edilmiş. Çözüm: güncel anahtarı [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden kopyalayın, ardından **Chat: Manage Language Models** komutunu çalıştırıp anahtarı yeniden girin veya sağlayıcıyı yeniden ekleyin.

**Bir ajan model/araç çağırma sorunu bildiriyor.** Ne oldu: VS Code belgeleri, ajanların araç çağırmayı destekleyen modeller gerektirdiğini belirtir. Çözüm: katalogda `supported_parameters` alanında `tools` bulunan bir model seçin ve `toolCalling` değerini `true` olarak bırakın.

## Sorun mu yaşıyorsunuz?

Lütfen PayPerQ sitesinin sağ altındaki müşteri iletişim sohbet botu üzerinden, [Telegram kanalımızdan](https://t.me/+ZjJDTazIrV0zNDFh) veya [Discord](https://discord.gg/BmMntEShYg) üzerinden bize ulaşın.

Bu kılavuz açık kaynaklıdır. Bir adım artık çalışmıyorsa [kılavuzu GitHub'da](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vscode-copilot-with-payperq.md) açın ve kalem simgesini kullanarak bir düzeltme önerin ya da [bir issue açın](https://github.com/PayPerQ/ppq-integration-guides/issues); değişiklikler bir PayPerQ yöneticisi inceledikten sonra yayına alınır.
