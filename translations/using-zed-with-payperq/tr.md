## Zed nedir?

[Zed](https://zed.dev), Zed Industries tarafından geliştirilen, hız ve çok kullanıcılı iş birliği için tasarlanmış bir kod editörüdür. Yerleşik bir Agent Panel'i vardır; bir yapay zekâ ajanı bu panelden açık projenizin dosyalarını okuyabilir ve düzenleyebilir.

Zed, kendi model sağlayıcınızı eklemenize izin verir: bir temel URL'si (base URL), bir model kimliği ve bir API anahtarı olan her OpenAI uyumlu uç nokta kullanılabilir. Bu rehber PayPerQ'yu bu yolla ekler; böylece Agent Panel PayPerQ modelleriyle çalışır.

## Adım Adım Kurulum

### Ön Koşullar

- [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden alabileceğiniz bir PayPerQ hesabı ve API anahtarı.
- Zed'in resmî belgeleri desteklenen platformlar olarak macOS 12.0 veya üstünü, Windows 10 (1903+) veya 11'i ve Linux'u listeler. Linux'ta belgeler Vulkan uyumlu bir GPU ve bir Secret desktop portal (Zed'in anahtarı sakladığı sistem anahtar zinciri) gerektirir.

### 1. Zed'i kurun

Bir terminalde şu komutu çalıştırın:

```
curl -f https://zed.dev/install.sh | sh
```

Yükleyici Zed'i indirir ve `To run Zed from your terminal, you must add ~/.local/bin to your PATH` çıktısını verir. Sonraki adımlar Zed'i tam yoluyla başlattığı için bu satırı yok sayabilirsiniz.

> **macOS:** Zed'in belgeleri [zed.dev/download](https://zed.dev/download) adresinden indirmeyi veya `brew install --cask zed` komutunu önerir.

> **Windows:** Zed'in belgeleri [zed.dev/download](https://zed.dev/download) adresinden indirmeyi veya `winget install -e --id ZedIndustries.Zed` komutunu önerir.

Kurulumu bir komut çalıştırarak doğrulayın:

```
~/.local/bin/zed --version
```

Çıktı, `Zed` ile başlayan ve sürüm numarasını içeren bir satırdır.

### 2. Zed'de bir proje açın

Ev klasörünüzde `demo` adında bir klasör oluşturun ve içine `notes.txt` adlı bir metin dosyası koyun; dosyanın içeriği şu satır olsun: `The secret word is pineapple.` Bu dosyayı 6. adımdaki test isteminde kullanacaksınız.

> **Windows:** `~` kullanıcı klasörünüzdür, yani bu dosya `%USERPROFILE%\demo\notes.txt` olur.

Klasörü Zed'de açmak için şu komutu çalıştırın:

```
~/.local/bin/zed ~/demo
```

> **macOS / Windows:** Zed'i kurulu uygulamadan başlatın, karşılama ekranında **Open Project** seçeneğini seçin ve `demo` klasörünü gösterin.

Karşınıza çıkan istemleri yanıtlayın:

1. **Welcome to Zed (yalnızca ilk açılışta).** Bir tema ve tuş haritası seçin ya da varsayılanları bırakın, ardından **Finish Setup** düğmesine tıklayın.
2. **Unrecognized Project / Restricted Mode.** **Trust and Continue** düğmesine tıklayın.
   ![Demo klasörü için Restricted Mode istemi](/blog-images/using-zed-with-payperq/evidence-10-restricted-mode-prompt.png)

Zed, dosya listesinde `notes.txt` görünen `demo` projesini açar.

### 3. PayPerQ'yu sağlayıcı olarak ekleyin

Komut paletini açın, **`agent: open settings`** komutunu çalıştırın ve ekranları sırayla doldurun:

1. **Settings → AI.** **LLM Providers** satırının yanındaki **Configure** düğmesine tıklayın.
   ![LLM Providers satırının göründüğü Settings AI sayfası](/blog-images/using-zed-with-payperq/01-settings-ai-page.png)
2. **LLM Providers.** Sağ üstteki **Add Provider** düğmesine tıklayın ve *Compatible APIs* altından **OpenAI** seçeneğini seçin.
   ![OpenAI ve Anthropic'i listeleyen Add Provider menüsü](/blog-images/using-zed-with-payperq/03-add-provider-menu.png)
3. **Add OpenAI-Compatible Provider.** Alanları doldurun:
   - **Provider Name:** `PayPerQ`
   - **API URL:** `https://api.ppq.ai/v1`
   - **API Key:** `<your PayPerQ API key>`. Alan maskelidir ve form, anahtarın `settings.json` dosyasında değil, sistem anahtar zincirinde saklandığını belirtir.
   - **Model Name:** `deepseek/deepseek-v4-flash`
   ![Doldurulmuş sağlayıcı ekleme formu, anahtar maskeli](/blog-images/using-zed-with-payperq/05-add-provider-form-filled.png)
4. **Diğer alanları olduğu gibi bırakın.** Aşağı kaydırın: formun varsayılanları arasında **Supports tools** ve **Supports /chat/completions** işaretli gelir.
5. **Save Provider düğmesine tıklayın.** PayPerQ artık LLM Providers listesinde görünür.
   ![PayPerQ'yu gösteren LLM Providers listesi](/blog-images/using-zed-with-payperq/07-provider-saved.png)

> **Not:** `deepseek/deepseek-v4-flash` bir örnektir. PayPerQ'nun [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresindeki kataloğu tüm modelleri Zed'dekinden farklı bir biçimde listeler: katalogdaki `id` değeri Zed'in **Model Name** alanıdır. Bu modelin fiyatı yazım anında 1M girdi tokeni başına $0.09495 ve 1M çıktı tokeni başına $0.1899'dir; güncel fiyatlar için kataloğa bakın.

> **Not:** Zed'in belgeleri "Non-empty environment variables take precedence over keychain values" (boş olmayan ortam değişkenleri anahtar zinciri değerlerinden önceliklidir) der ve OpenAI uyumlu sağlayıcılar için değişkenin, büyük harfli sağlayıcı kimliği artı `_API_KEY` olduğunu belirtir. `PAYPERQ_API_KEY` değişkeni tanımlıysa Zed, girdiğiniz anahtar yerine onu kullanır.

### 4. Agent Panel'i açın ve modeli kontrol edin

Agent Panel'i açın: karşılama ekranında **Open Agent Panel** düğmesine tıklayın. Panelin sağ altındaki model adına tıklayın.

Seçici, **PayPerQ** altında `deepseek/deepseek-v4-flash` modelini yanında bir onay işaretiyle listeler. Başka bir model seçiliyse `deepseek/deepseek-v4-flash` öğesine tıklayın.

![PayPerQ ve deepseek/deepseek-v4-flash'ın seçili olduğu model seçici](/blog-images/using-zed-with-payperq/08-model-picker.png)

### 5. Bir test istemi gönderin

Agent Panel'deki mesaj kutusuna tıklayın, şu istemi yazın ve Enter'a basın:

```
Read notes.txt and tell me the secret word.
```

Konuşma dizisinde araç satırları görünür (`notes.txt` için bir arama, ardından **Read file** `notes.txt`) ve dizi şu yanıtla biter: **The secret word is pineapple.**

![Agent Panel "The secret word is pineapple." yanıtını veriyor](/blog-images/using-zed-with-payperq/09-test-answer.png)

Kurulum tamamlandı: Zed'in Agent Panel'i artık PayPerQ üzerinde çalışıyor. Her isteğin maliyetini [ppq.ai/account-activity](https://ppq.ai/account-activity) adresinden kontrol edin. Modeller ve fiyatları [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresindeki katalogdadır.

### Sorun Giderme

**Zed başlarken bir "Unsupported GPU" iletişim kutusu çıkıyor.** Ne oldu: Zed, "Zed uses Vulkan for rendering and requires a compatible GPU" (Zed oluşturma için Vulkan kullanır ve uyumlu bir GPU gerektirir) mesajını verir ve yazılımla öykünülen bir GPU kullandığınızı bildirir. Olası neden: makinede Vulkan destekli bir GPU veya sürücü yok (Zed'in Linux belgeleri Vulkan uyumlu bir GPU'yu gereksinim olarak listeler). Çözüm: GPU'nuz için bir Vulkan sürücüsü kurun; iletişim kutusundaki **Skip** düğmesi yazılımla oluşturmaya devam eder, ancak bunun yavaş olacağı konusunda uyarır.

**Agent Panel "Thinking" ve bir araç satırı gösterip araç satırında duruyor.** Ne oldu: model turu başlattı, bir araç çağırdı ve konuşma yanıt verilmeden sona erdi. Olası neden: seçili model Zed'de araç çağırma turunu tamamlamıyor (`qwen/qwen3.7-flash` ile görüldü). Çözüm: durdur düğmesine tıklayın, ardından katalogda `supported_parameters` alanında `tools` bulunan başka bir model seçin; örneğin `deepseek/deepseek-v4-flash`.

**İstem gönderdikten sonra 401 "Invalid API key" hatası.** Ne oldu: PayPerQ anahtarı reddetti. Olası neden: anahtar formda yanlış yazılmış ya da bir `PAYPERQ_API_KEY` ortam değişkeni kayıtlı anahtarın yerine geçiyor. Çözüm: anahtarı [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden yeniden kopyalayın, **Settings → AI → LLM Providers → PayPerQ** bölümünde tekrar girin ve tanımladıysanız değişkeni kaldırın.

## Sorun mu yaşıyorsunuz?

Lütfen PayPerQ sitesinin sağ altındaki müşteri iletişim sohbet robotu aracılığıyla, [Telegram kanalımızdan](https://t.me/+ZjJDTazIrV0zNDFh) veya [Discord](https://discord.gg/BmMntEShYg) üzerinden bize ulaşın.

Bu rehber açık kaynaklıdır. Bir adım artık çalışmıyorsa [rehberi GitHub'da](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-zed-with-payperq.md) açın ve düzeltme önermek için kalem simgesini kullanın ya da [bir issue açın](https://github.com/PayPerQ/ppq-integration-guides/issues); değişiklikler bir PayPerQ yöneticisi incelemesinden sonra yayına alınır.
