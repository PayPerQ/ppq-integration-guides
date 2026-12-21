## Buzz nedir?

Buzz, Block'un bir çalışma alanıdır: insanlar ve yapay zekâ ajanları burada aynı kanalları, doğrudan mesajları ve projeleri paylaşır. Masaüstü uygulamasıyla bir topluluğa katılabilir, kanallarda sohbet edebilir ve Claude, Codex, Goose veya Pi gibi ajanları kendi bilgisayarınızda çalıştırarak size doğrudan konuşmanın içinde yanıt vermelerini sağlayabilirsiniz.

Buzz, Goose ajan altyapısını içerir. Ayarlarında bir model sağlayıcısı seçip anahtarını girersiniz; bu kılavuz da Buzz'ı PayPerQ'ya bu şekilde bağlar. Buzz'ın kaynak kodu [github.com/block/buzz](https://github.com/block/buzz) ve [github.com/block/buzz-app](https://github.com/block/buzz-app) adreslerinde açık kaynak olarak bulunur.

## Adım Adım Kurulum

### 1. Ön koşullar

- Bir PayPerQ hesabı ve API anahtarı. Anahtarı [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden kopyalayın.
- macOS, Linux veya Windows. Goose ajanı üç platformda da çalışır.
- Katılacağınız bir Buzz topluluğu: bir davet bağlantısı ya da topluluğun adresi ve mevcut bir özel anahtar (`nsec1…`). Aşağıdaki adımlar katılmak için bu anahtarı kullanır.

### 2. Buzz'ı yükleyin

Bir komut çalıştırın: [Buzz sürümler sayfasından](https://github.com/block/buzz-app/releases) `.deb` paketini indirin (dosyanın adı `Buzz_<version>_amd64.deb`), ardından indirdiğiniz klasörden kurun:

```bash
sudo apt install ./Buzz_<version>_amd64.deb
```

Paket, `Buzz` komutunu kurar. Başlatın:

```bash
Buzz
```

Buzz penceresi, üç seçenek sunan sarı bir karşılama ekranıyla açılır: **I'm new to Buzz**, **I've used Buzz before** ve **Join with an invite link**.

![Buzz ilk başlatma ekranı](/blog-images/using-buzz-with-payperq/01-first-launch.png)

> **macOS:** Mac'iniz için `.dmg` dosyasını [buzz.xyz](https://buzz.xyz) adresinden veya sürümler sayfasından indirip açın.

> **Windows:** `Buzz_<version>_x64_unsigned.exe` dosyasını sürümler sayfasından indirin ve çalıştırın. Buzz'ın README dosyası, Windows yükleyicisinin imzasız olduğunu belirtir.

> **Alternatif:** Linux sürümleri bir AppImage da içerir (`Buzz_<version>_x86_64.AppImage`).

### 3. Bir topluluğa katılın

İstemleri sırayla yanıtlayın:

1. **Welcome screen.** Ekranda **Join with an invite link** düğmesine tıklayın.
2. **Join a community.** Topluluğunuzun davet bağlantısını veya adresini **Community address or invite link** alanına yapıştırın ve **Continue** düğmesine tıklayın.
3. **Connect to your community.** Özel bir anahtarla devam etmek için **Use an existing key** düğmesine tıklayın.
   ![Mevcut bir anahtarla topluluğunuza bağlanma](/blog-images/using-buzz-with-payperq/05-connect-community-options.png)
4. **Enter your private key.** `nsec1…` anahtarınızı **Private key (nsec)** alanına yapıştırın ve **Continue with this key** düğmesine tıklayın.
   ![Özel anahtar giriş ekranı](/blog-images/using-buzz-with-payperq/06-private-key-field.png)
5. **Join Community.** Kart, topluluğun adını ve adresini gösterir. **Join** düğmesine tıklayın.
6. **Set up your profile.** Bir **Display name** yazın ve **Continue** düğmesine tıklayın.
7. **Main window.** Bir "Meet the new sidebar" turu açılırsa **×** düğmesiyle kapatın. Kenar çubuğunda artık **Activity**, **Agents** ve **Create an agent** listelenir.

> **Not:** Buzz'ın README dosyası, Buzz'ın barındırdığı bir topluluğun sizi oturum açmaya götürdüğünü, diğer toplulukların ise **Use an existing key** ile hesabı atlamanıza izin verdiğini belirtir. **Sign in with Builderlab** bunun yerine bir e-posta hesabıyla oturum açar. Karşılama ekranındaki **I'm new to Buzz**, o hesabı oluşturmanın yoludur.

### 4. PayPerQ'yu Goose sağlayıcısı olarak ekleyin

Buzz'ın Goose ajanı model sağlayıcısını ve anahtarını **Settings → Agent setup → Harness defaults → Goose** bölümünden alır. İstemleri sırayla yanıtlayın:

1. Sağ üst köşedeki avatarınıza, ardından **Settings** seçeneğine, sonra soldaki listede **Agent setup** seçeneğine tıklayın.
   ![Goose satırını gösteren Agent setup sayfası](/blog-images/using-buzz-with-payperq/12-agent-setup-harness-defaults.png)
2. **Goose** satırında **Set up Goose** düğmesine tıklayın.
3. **Provider** listesini açın, arama kutusuna `openai` yazın ve **OpenAI** seçeneğini seçin.
4. **API key.** `<your PayPerQ API key>` değerini yapıştırın. Alan anahtarı değil, noktaları gösterir.
   ![API anahtarı alanı maskelenmiş](/blog-images/using-buzz-with-payperq/19-key-masked.png)
5. **Host.** `https://api.ppq.ai` yazın. **Base URL** ve diğer isteğe bağlı alanları boş bırakın.
   ![OpenAI sağlayıcı alanları](/blog-images/using-buzz-with-payperq/16-openai-provider-fields.png)
6. **Save defaults** düğmesine tıklayın. İletişim kutusu kapanır ve **Goose** satırında artık bir **Default model** görünür.
   ![Goose varsayılanları kaydedildi](/blog-images/using-buzz-with-payperq/20-goose-defaults-saved.png)

> **Not:** **Host** alanı sağlayıcının adresidir ve varsayılan değeri `https://api.openai.com` şeklindedir. Bu alanı `https://api.ppq.ai` ile değiştirmek, ajanın isteklerini PayPerQ'ya yönlendirir.

### 5. Bir ajan oluşturun

1. **Settings** penceresini kapatın, kenar çubuğunda **Agents** seçeneğini açın ve **Create your first agent** düğmesine tıklayın. **Create agent** iletişim kutusu açılır.
   ![Create agent iletişim kutusu](/blog-images/using-buzz-with-payperq/26-create-agent-dialog.png)
2. **Name.** `PPQ Goose` yazın.
3. **Harness.** İletişim kutusu **Builderlab** seçili olarak açılır. **Harness** menüsünü açın ve **Local** altında **Goose** seçeneğini seçin. **Model** satırında varsayılan bir model görünür.
   ![Harness olarak Goose seçili](/blog-images/using-buzz-with-payperq/29-goose-harness-selected.png)
4. **Create agent** düğmesine tıklayın. Ajanın profili sağda açılır.

### 6. Bir model seçin

Ajanın profilinde, **Identity** sekmesi altında:

1. **Model** menüsünü açın ve **Custom model** seçeneğini seçin.
2. `moonshotai/kimi-k3.1-pro` model kimliğini yazın ve **Use model** düğmesine tıklayın.
3. Profilin alt kısmında görünen **Save** düğmesine tıklayın.

> **Not:** Yazım sırasında `moonshotai/kimi-k3.1-pro`, 1M giriş token'ı başına $2.11 ve 1M çıkış token'ı başına $10.55 tutarındadır. Güncel fiyatlar için [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) sayfasına bakın.

> **Not:** **Model** menüsündeki kimlikler, [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresindeki PayPerQ kataloğundan gelir; bir katalog girdisinin `id` alanı, yazdığınız model kimliğidir. Bir Goose ajanı yanıtını sohbete Buzz'ın `send` aracını çağırarak gönderir; bu yüzden katalog girdisinde `supported_parameters` alanında `tools` listelenen bir model seçin.

### 7. Ajanın sağlayıcısını ve modelini kontrol edin

Ajanın profilinde **Identity** sekmesini okuyun. Burada **Harness: Goose**, **Provider: OpenAI** ve **Model: moonshotai/kimi-k3.1-pro** görünmelidir.

![Goose, OpenAI ve modeli gösteren ajan profili](/blog-images/using-buzz-with-payperq/54-profile-gpt-5.4-mini-saved.png)

### 8. Bir test istemi gönderin

1. Sol kenar çubuğunun altındaki **+** düğmesine tıklayın ve **New chat** seçeneğini seçin. Mesaj kutusunda **PPQ Goose** etiketlenir.
2. İstemi yazın ve Enter tuşuna basın:

```text
Reply with the word OK
```

3. Yanıtı bekleyin. **PPQ Goose** sohbette **OK** diye yanıt verir.

![PPQ Goose ajanından gelen sohbet yanıtı](/blog-images/using-buzz-with-payperq/55-new-chat-answer-ok.png)

Kurulum tamamlandı: Buzz'ın Goose ajanı artık PayPerQ üzerinde çalışıyor. Her isteğin ne kadara mal olduğunu [ppq.ai/account-activity](https://ppq.ai/account-activity) adresinden kontrol edin. Başka bir model kullanmak için ajanın profilindeki **Model** seçeneğini değiştirin, **Save** düğmesine tıklayın ve bir **New chat** başlatın.

### Sorun giderme

**`Couldn't sign in. Sign-in did not finish. Try again.`—I'm new to Buzz düğmesine tıkladıktan sonra.** Ne oldu: yeni hesap için oturum açma tamamlanmadı. Olası neden: oturum açma bir tarayıcıda çalışır ve hiçbir tarayıcı bunu tamamlamadı. Çözüm: geri dönün, oturum açmayı bir tarayıcıda tamamlayın ya da 3. adımdaki gibi **Join with an invite link** ve **Use an existing key** yolunu kullanın.

**Sohbet mesajınızı gösteriyor ama ajan yanıtı görünmüyor.** Ne oldu: model, Buzz'ın `send` aracını çağırmadan düz metin döndürdü, bu yüzden sohbete hiçbir şey gönderilmedi. Olası neden: seçilen model araçları güvenilir biçimde çağırmıyor. Çözüm: ajanın profilinde **Model** seçeneğini `moonshotai/kimi-k3.1-pro` olarak ayarlayın, **Save** düğmesine tıklayın ve bir **New chat** başlatın. Zaten var olan bir konuşma, başladığı modeli kullanmaya devam edebilir.

**Konuşmada `Goose's provider rejected its API key or sign-in.` görünüyor ya da Buzz, Goose'un API anahtarının eksik olduğunu söylüyor.** Ne oldu: Goose, sağlayıcıyla kimlik doğrulaması yapamadı. Olası neden: **Settings → Agent setup → Goose** bölümündeki anahtar eksik veya yanlış yazılmış. Çözüm: o iletişim kutusunu yeniden açın, [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden `<your PayPerQ API key>` değerini **API key** alanına yapıştırın ve **Save defaults** düğmesine tıklayın.

## Sorun mu yaşıyorsunuz?

Lütfen PayPerQ sitesinin sağ alt köşesindeki müşteri iletişim sohbet botu üzerinden, [Telegram kanalımızda](https://t.me/+ZjJDTazIrV0zNDFh) ya da [Discord](https://discord.gg/BmMntEShYg) üzerinden bizimle iletişime geçin.

Bu kılavuz açık kaynaktır. Bir adım artık işe yaramıyorsa, [GitHub'daki kılavuzu](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-buzz-with-payperq.md) açıp kalem simgesini kullanarak bir düzeltme önerin ya da [bir sorun kaydı açın](https://github.com/PayPerQ/ppq-integration-guides/issues); değişiklikler bir PayPerQ bakımcısı inceledikten sonra yayına girer.
