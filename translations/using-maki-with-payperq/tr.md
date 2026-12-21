## Maki nedir?

Maki, Rust ile yazılmış, mümkün olduğunca az token harcamak üzere tasarlanmış bir terminal kodlama ajanıdır. Deponuzdaki kodu bir terminal arayüzünden okur, arar, düzenler ve çalıştırır; tek bir ikili dosya olarak gelir. Açık kaynak olarak [github.com/tontinton/maki](https://github.com/tontinton/maki) adresinde geliştirilmektedir, dokümantasyonu ise [maki.sh](https://maki.sh) adresindedir.

Maki'nin README dosyasına göre OpenAI veya Anthropic API'siyle uyumlu çalışan her hizmet özel sağlayıcı olarak eklenebilir. Bu rehber PayPerQ'yu bu yolla ekler; PayPerQ API anahtarınızı ve `https://api.ppq.ai/v1` temel URL'sini kullanır.

## Adım Adım Kurulum

### 1. Ön koşullar

- Bir PayPerQ hesabı ve API anahtarı: [ppq.ai](https://ppq.ai) adresinde oturum açın ve anahtarı [ppq.ai/api-docs](https://ppq.ai/api-docs) sayfasından kopyalayın.
- macOS, Linux veya Windows: Maki'nin Quick Start bölümünde her biri için bir yükleyici bulunur.

### 2. Maki'yi yükleyin

Bir terminalde şu komutu çalıştırın (macOS ve Linux):

```bash
curl -fsSL https://maki.sh/install.sh | sh
```

Yükleyici Maki'yi indirir ve `maki v<version> installed to` ifadesinin ardından kurulum klasörünü (`~/.local/bin`) yazdırır.

> **Windows:** Maki'nin dokümanları, `%LOCALAPPDATA%\maki` konumuna kurulum yapan ve kullanıcı PATH'inize ekleyen şu PowerShell komutunu verir:
>
> `irm https://maki.sh/install.ps1 | iex`

Yeni bir terminal açın ve kurulumu denetlemek için şu komutu çalıştırın:

```bash
maki --version
```

Beklenen sonuç: `maki 0.7.4` gibi bir satır.

![Kurulumdan sonra maki sürümünü gösteren terminal](/blog-images/using-maki-with-payperq/01-install-check.png)

### 3. PayPerQ'yu özel sağlayıcı olarak ekleyin

Bir terminalde şu komutu çalıştırın. Maki'nin etkileşimli girişini başlatır:

```bash
maki auth login
```

Maki numaralandırılmış bir sağlayıcı listesi yazdırır. İstemleri sırayla yanıtlayın:

1. **Select [1-N]:** liste `Custom provider...` ile biter. Numarasını (listedeki sonuncu) yazın ve Enter'a basın.
2. **Provider name:** **payperq** yazın ve Enter'a basın. Bu, her model kimliğinin ön eki olur (`payperq/<model>`).
3. **Protocol:** **1** yazın (`openai`, OpenAI uyumlu chat completions) ve Enter'a basın.
   ![Üç seçenekli protokol istemi](/blog-images/using-maki-with-payperq/05-custom-provider-protocol.png)
4. **Base URL:** **https://api.ppq.ai/v1** yazın ve Enter'a basın.
5. **API key (or Enter to skip):** `<your PayPerQ API key>` değerini yapıştırın ve Enter'a basın.
   ![API anahtarı istemi](/blog-images/using-maki-with-payperq/06-custom-provider-baseurl.png)

Beklenen sonuç: Maki `✓ Configured: payperq`, `https://api.ppq.ai/v1` uç noktasını, `~/.local/state/maki/auth/payperq.json` kimlik bilgileri dosyasını ve `Use with: maki -m payperq/<model>` çıktısını yazdırır.

![Maki'nin payperq sağlayıcısının yapılandırıldığını doğrulaması](/blog-images/using-maki-with-payperq/07-custom-provider-configured.png)

> **Not:** anahtar istemi yapıştırdığınızı düz metin olarak gösterir; bu yüzden anahtarı ekranınızı kimsenin göremeyeceği bir yerde girin.

> **Alternatif:** login, sağlayıcıyı Maki'nin yapılandırma dizinindeki `providers.toml` dosyasına yazar (dokümanlara göre Linux ve macOS'ta `~/.config/maki/providers.toml`, Windows'ta `%APPDATA%\maki\providers.toml`). Aynı girdiyi `protocol = "openai"` ve `base_url = "https://api.ppq.ai/v1"` ile elle de yazabilirsiniz; her alanı [Providers referansı](https://maki.sh/docs/providers/#providerstoml) listeler.

### 4. Maki'yi bir PayPerQ modeliyle başlatın

Çalışmak istediğiniz klasörde şu komutu çalıştırın. `-m` seçeneği `provider/model-id` değerini alır:

```bash
maki -m payperq/moonshotai/kimi-k3.1-pro
```

Beklenen sonuç: Maki terminal arayüzü açılır ve alttaki durum çubuğu `payperq/moonshotai/kimi-k3.1-pro` ile biter.

> **Not:** `moonshotai/kimi-k3.1-pro` bir örnektir. Yazım sırasında 1M girdi tokeni başına $2.11, 1M çıktı tokeni başına $10.55 maliyeti vardır; güncel fiyatlar ve tam model kataloğu için [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresine bakın.

> **Not:** Maki bir modeli, seçtiğiniz sağlayıcı adı ile [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresindeki katalog `id` değerinin birleşimi olarak yazar; dolayısıyla `moonshotai/kimi-k3.1-pro` katalog girdisi `payperq/moonshotai/kimi-k3.1-pro` olur. Login `discover_models = true` ayarını yapar; böylece Maki, kendi model listenizi oluşturmanıza gerek kalmadan kataloğun modellerini `/model` içinde listeler.

### 5. Sağlayıcıyı ve modeli denetleyin

Şunu Maki istemine yazın ve Enter'a basın. Model seçiciyi açar:

```text
/model
```

Beklenen sonuç: girdileri `Custom (payperq)` biçiminde olan bir liste ve `moonshotai/kimi-k3.1-pro` yanında bir `●` işareti.

![Etkin PayPerQ modelinin işaretlendiği model seçici](/blog-images/using-maki-with-payperq/22-model-list-with-flag.png)

Seçiciyi kapatmak için Esc'e basın.

> **İpucu:** daha sonra model değiştirmek için `/model` komutunu açın, listeyi süzmek için model kimliğinin bir kısmını yazın ve istediğiniz modelde Enter'a basın.

### 6. Bir deneme istemi gönderin

1. Maki'yi başlattığınız klasörde, herhangi bir metin düzenleyiciyle `hello.txt` adlı ve tek bir kelime içeren (örneğin `pineapple`) bir metin dosyası oluşturun.
2. Maki'de şu istemi yazın ve Enter'a basın:

```text
Read hello.txt and reply with the word it contains
```

Beklenen sonuç: Maki, `hello.txt` için bir `read>` satırı gösterir, ardından model dosyadaki kelimeyle yanıt verir.

![Maki'nin hello.txt dosyasını okuyup pineapple yanıtını vermesi](/blog-images/using-maki-with-payperq/23-test-prompt-final.png)

Kurulum tamamlandı: Maki artık PayPerQ üzerinden yanıt veriyor. Her isteğin maliyetini [PayPerQ hesap etkinliği sayfanızdan](https://ppq.ai/account-activity) kontrol edin; Maki içinde `/usage` oturum için model başına token sayısını gösterir.

### Sorun Giderme

**Kurulumdan sonra `maki: command not found`.** Ne oldu: kurulum klasörü bu terminalde PATH'inizde değil. Yükleyici bu durumda `note: /home/<you>/.local/bin is not in PATH` yazdırır. Olası neden: terminal kurulumdan önce açılmıştı. Çözüm (macOS ve Linux): yeni bir terminal açın; yine de olmuyorsa `export PATH="$HOME/.local/bin:$PATH"` satırını kabuk profilinize ekleyin (yükleyicinin önerdiği satır) ve yeni bir terminal açın.

> **Kabuk profili:** macOS'ta varsayılan kabuk zsh'dir ve profil `~/.zshrc` dosyasıdır; çoğu Linux dağıtımında bash ve `~/.bashrc` kullanılır; Windows'ta PowerShell, `$PROFILE` ile belirtilen dosyayı yükler. Düzenledikten sonra yeni bir terminal açın.

**`/model` içindeki bir `Custom (payperq)` satırı `no key` veya `offline` gösteriyor.** Ne oldu: Maki'de bu sağlayıcı için kayıtlı anahtar yok ya da model listesi isteği başarısız oldu. Çözüm: dokümanlara göre o satırda Enter'a basarak sağlayıcının girişini açın; önce temel URL'yi (`https://api.ppq.ai/v1`) gösterir, ardından anahtarı sorar.

## Sorun mu yaşıyorsunuz?

Lütfen PayPerQ sitesinin sağ altındaki müşteri iletişim sohbet botu aracılığıyla, [Telegram kanalımızdan](https://t.me/+ZjJDTazIrV0zNDFh) veya [Discord](https://discord.gg/BmMntEShYg) üzerinden bize ulaşın.

Bu rehber açık kaynaklıdır. Bir adım artık çalışmıyorsa [rehberi GitHub'da](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-maki-with-payperq.md) açın ve kalem simgesiyle bir düzeltme önerin ya da [bir issue açın](https://github.com/PayPerQ/ppq-integration-guides/issues); değişiklikler bir PayPerQ yöneticisi inceledikten sonra yayına alınır.
