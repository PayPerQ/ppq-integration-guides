## CyberStrike nedir?

CyberStrike, [cyberstrike.io](https://cyberstrike.io) tarafından geliştirilen, yapay zekâ destekli ve açık kaynaklı bir ofansif güvenlik çerçevesidir. Terminal arayüzünde (TUI) bir hedef tanımlarsınız; ajanları keşif, güvenlik açığı testi ve raporlama gibi değerlendirme adımlarını yürütür. Kaynak kodu [github.com/CyberStrikeus/CyberStrike](https://github.com/CyberStrikeus/CyberStrike) adresinde, dokümantasyonu ise [docs.cyberstrike.io](https://docs.cyberstrike.io) adresindedir.

CyberStrike birçok model sağlayıcısıyla çalışır ve dokümantasyonu, yapılandırma dosyasında `provider` altında OpenAI uyumlu bir uç noktanın nasıl tanımlanacağını anlatır. Bu rehber, CyberStrike'ı PayPerQ'ya bu yolla bağlar.

## Adım Adım Kurulum

### 1. Ön koşullar

- Bir PayPerQ hesabı ve API anahtarı. [ppq.ai/api-docs](https://ppq.ai/api-docs) sayfasını açın ve anahtarı "Your API Key" kutusundan kopyalayın.
- Node.js 18.0 veya daha yenisi. CyberStrike dokümantasyonu bunu minimum sürüm olarak belirtir (20.0+ önerilir).
- macOS 12+, Ubuntu 20.04+ veya Windows 10+; CyberStrike dokümantasyonunda listelenen işletim sistemleri.

### 2. CyberStrike'ı kurun

Bir terminalde şu komutu çalıştırın:

```bash
npm install -g @cyberstrike-io/cyberstrike@latest
```

Ardından kurulumu kontrol edin:

```bash
cyberstrike --version
```

Komut, `2.0.0` gibi bir sürüm numarası yazdırır.

> **Not:** Kurulum `EACCES` ve `mkdir /usr/local/lib/node_modules` ile duruyorsa, bu rehberin sonundaki Sorun Giderme bölümüne bakın.

### 3. PayPerQ'yu sağlayıcı olarak ekleyin

CyberStrike'ın yapılandırması için bir init komutu yoktur; dosyayı kendiniz oluşturursunuz. Önce klasörü oluşturmak için bir komut çalıştırın:

```bash
mkdir -p ~/.config/cyberstrike
```

Sonra `~/.config/cyberstrike/cyberstrike.json` dosyasını şu içerikle oluşturun:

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

> **Windows:** `~` kullanıcı klasörünüzdür, dolayısıyla bu dosya `%USERPROFILE%\.config\cyberstrike\cyberstrike.json` olur.

`api` alanı temel URL'dir ve CyberStrike'ın `payperq` değerini sağlayıcı olarak yüklemesini sağlar. `payperq`, 4. adımda tekrar gireceğiniz sağlayıcı kimliğidir. `models` altındaki anahtar, katalogdaki model kimliğidir; `"model"` ise onu `provider-id/model-id` biçiminde varsayılan olarak seçer.

> **Not:** `moonshotai/kimi-k3.1-pro` modelinin fiyatı, yazım anında 1M girdi token'ı için $2.11 ve 1M çıktı token'ı için $10.55'dir. Fiyatlar değişir; güncel fiyatlar için [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresine bakın.

> **Not:** Model listesi bir örnektir. Tam katalog [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresindedir ve biçimi CyberStrike'ınkinden farklıdır: katalogdaki `id` değeri, `models` altına koyduğunuz anahtardır (aynı zamanda `provider-id/model-id` değeridir).

### 4. PayPerQ API anahtarınızı kaydedin

Terminalde bir komut çalıştırın:

```bash
cyberstrike auth login
```

CyberStrike bir dizi soru sorar:

1. **Select provider.** `Other` yazın ve Enter'a basın.
2. **Enter provider id.** `payperq` yazın ve Enter'a basın. Bu değer, 3. adımdaki yapılandırma dosyasında `provider` altındaki sağlayıcı kimliğiyle eşleşmelidir (burada `payperq`).
   ![Sağlayıcı kimliği istemi](/blog-images/using-cyberstrike-with-payperq/07-auth-login-key-prompt.png)
3. **Warning.** CyberStrike, sağlayıcının ayrıca `cyberstrike.json` içinde de yapılandırılması gerektiğini belirten bir uyarı yazdırır. Bunu 3. adımda yaptınız, devam edin.
4. **Enter your API key.** `<your PayPerQ API key>` değerini yapıştırın ve Enter'a basın. Alan, anahtarı maskelenmiş kareler olarak gösterir.
   ![API anahtarı alanı, maskelenmiş](/blog-images/using-cyberstrike-with-payperq/08-auth-login-key-entered.png)
5. **Done.** Komut `Done` yazdırır ve kabuğunuza geri döner.
   ![auth login tamamlandı](/blog-images/using-cyberstrike-with-payperq/09-auth-login-done.png)

Anahtar yapılandırma dosyasına değil, `~/.local/share/cyberstrike/auth.json` dosyasına kaydedilir.

> **Windows:** `~` kullanıcı klasörünüzdür, dolayısıyla bu dosya `%USERPROFILE%\.local\share\cyberstrike\auth.json` olur.

> **Not:** CyberStrike dokümantasyonu kimlik bilgilerini eklemenin üç yolunu "öncelik sırasına göre" listeler: "1. Ortam Değişkenleri 2. TUI Girişi ... 3. Yapılandırma Dosyası". Bu sağlayıcı için bir ortam değişkenine veya yapılandırma dosyasına da anahtar girdiyseniz, istekler reddedildiğinde önce onu kontrol edin.

### 5. CyberStrike'ı başlatın ve modeli kontrol edin

TUI'yi başlatmak için bir komut çalıştırın:

```bash
cyberstrike
```

Giriş kutusu açılır ve altındaki satırda `Cyberstrike  Kimi K3.1 Pro PayPerQ` yazar. CyberStrike, yapılandırmanızdaki varsayılan modeli yüklemiştir.

`/models` yazın ve Enter'a basın. "Select model" iletişim kutusu açılır ve `Kimi K3.1 Pro` modelini `PayPerQ` grubunun altında listeler. Kapatmak için Esc'ye basın.

![PayPerQ grubunu gösteren Select model iletişim kutusu](/blog-images/using-cyberstrike-with-payperq/12-models.png)

### 6. Bir test istemi gönderin

Giriş kutusuna şu istemi yazın ve Enter'a basın:

```text
Reply with the word OK
```

Model `OK` yanıtını verir ve yanıtın altındaki satırda `Cyberstrike · moonshotai/kimi-k3.1-pro` görünür.

![CyberStrike'ın PayPerQ üzerinden OK yanıtı vermesi](/blog-images/using-cyberstrike-with-payperq/13-test-prompt.png)

Kurulum tamamlandı. Her isteğin maliyetini [ppq.ai/account-activity](https://ppq.ai/account-activity) adresinden kontrol edebilirsiniz. Başka bir model kullanmak için, katalogdaki kimliğiyle `cyberstrike.json` içinde `models` altına ekleyin ve `/models` ile seçin.

### Sorun Giderme

**Kurulum sırasında `npm ERR! code: 'EACCES'` ve `mkdir /usr/local/lib/node_modules`.** Ne oldu: npm, kullanıcınızın yazma erişimi olmayan bir sistem klasörüne yazmayı denedi. Olası neden: Node.js sistem genelinde kurulmuş, örneğin Linux paket yöneticisinden. Çözüm: kurulum komutunu `sudo` ile çalıştırın veya Node.js'i kullanıcı klasörünüze kurup yeniden çalıştırın.

**`/connect` içinde PayPerQ aramak "No results found" gösteriyor.** Ne oldu: `/connect` iletişim kutusu CyberStrike'ın sağlayıcı listesinde arama yaptı ve PayPerQ girdisi bulamadı. Çözüm: PayPerQ özel bir sağlayıcıdır; bu yüzden onu `cyberstrike.json` içine ekleyin (3. adım) ve anahtarı `cyberstrike auth login` ile kaydedin (4. adım).

**İstem gönderdikten sonra `401 Unauthorized`.** Ne oldu: sağlayıcı anahtarı reddetti. Olası neden: anahtar eksik bir karakterle yapıştırılmış olabilir veya farklı bir anahtar ortam değişkeninden ya da yapılandırma dosyasından geliyor olabilir (4. adımdaki nnota bakın). Çözüm: `cyberstrike auth login` komutunu [ppq.ai/api-docs](https://ppq.ai/api-docs) adresindeki anahtarla yeniden çalıştırın. CyberStrike dokümantasyonu ayrıca "API anahtarı ortam değişkenini ve `{env:VAR}` ile referans verildiğini" kontrol etmenizi söyler.

**`Model not found`.** Ne oldu: model kimliği kabul edilmedi. Olası neden: CyberStrike dokümantasyonuna göre "model kimliği sağlayıcının biçimiyle eşleşmeli ve `models` altında listelenmiş olmalıdır". Çözüm: kimliği [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresinden aynen kopyalayın ve `cyberstrike.json` içinde `models` altına ekleyin.

**Bir modelden tuhaf veya eksik yanıtlar.** Ne oldu: CyberStrike dokümantasyonu şöyle der: "uç nokta tam olarak OpenAI uyumlu olmayabilir; araç çağırma ve akış (streaming) sağlayıcıya göre değişir". Çözüm: `/models` ile başka bir model seçin.

## Sorun mu yaşıyorsunuz?

Lütfen PayPerQ sitesinin sağ altındaki müşteri iletişim sohbet botu üzerinden, [Telegram kanalımızdan](https://t.me/+ZjJDTazIrV0zNDFh) veya [Discord](https://discord.gg/BmMntEShYg) üzerinden bize ulaşın.

Bu rehber açık kaynaklıdır. Bir adım artık çalışmıyorsa [rehberi GitHub'da](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-cyberstrike-with-payperq.md) açıp kalem simgesiyle bir düzeltme önerebilir veya [bir issue açabilirsiniz](https://github.com/PayPerQ/ppq-integration-guides/issues); değişiklikler bir PayPerQ yöneticisi tarafından incelendikten sonra yayına alınır.
