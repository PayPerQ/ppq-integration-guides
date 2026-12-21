## Open Interpreter nedir?

Open Interpreter, açık kaynaklı bir terminal kodlama ajanıdır. Deponuzu inceleyebilir, dosyaları düzenleyebilir, komutlar çalıştırabilir, farkları (diff) gözden geçirebilir ve işe daha sonra devam edebilir.

Çok sayıda model sağlayıcısıyla çalışır. Sağlayıcıyı ve modeli yapılandırma dosyasında veya `/model` komutuyla seçersiniz; çalışma alanından daha fazla erişim gerektiren işlemlerden önce size sorar. Bu rehber, PayPerQ'yu OpenAI uyumlu özel bir sağlayıcı olarak ekler; böylece bir plan yerine istek başına ödeme yaparsınız.

## Adım Adım Kurulum

### 1. Ön koşullar

- Bir PayPerQ hesabı ve API anahtarı. Anahtarı [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden kopyalayın.
- macOS, Linux veya Windows. Dokümanlarda macOS, yakın tarihli bir 64 bit Linux dağıtımı ve PowerShell'li Windows listelenir (WSL de desteklenir).

### 2. Open Interpreter'ı kurun

Bir terminalde kurulum betiğini çalıştırın:

```bash
curl -fsSL https://www.openinterpreter.com/install | sh
```

Kurulum betiği platformunuza uygun sürümü indirir ve kabuk profiliniz aracılığıyla `~/.local/bin` komutunu PATH'inize ekler.

> **Kabuk profili:** macOS'ta varsayılan kabuk zsh'dir ve profil `~/.zshrc` dosyasıdır; çoğu Linux dağıtımında kabuk bash'tir ve profil `~/.bashrc` dosyasıdır; Windows'ta PowerShell, `$PROFILE` ile belirtilen dosyayı yükler. Dosyayı düzenledikten sonra yeni bir terminal açın.

> **Windows:** resmi dokümanlarda kurulum, PowerShell'den `irm https://www.openinterpreter.com/install.ps1 | iex` ile yapılır.

Yeni bir terminal açın, ardından kurulumu doğrulamak için bir komut çalıştırın:

```bash
interpreter --version
```

`interpreter 0.0.71` (veya daha yeni bir sürüm) görmelisiniz.

![interpreter --version komutunun yazdırdığı sürüm](/blog-images/using-open-interpreter-with-payperq/01-install-version.png)

### 3. PayPerQ'yu sağlayıcı olarak ekleyin

Open Interpreter ayarlarını `~/.openinterpreter/config.toml` dosyasından okur. Bu dosyayı düzenleyin (yoksa oluşturun) ve aşağıdaki satırları dosyanın en üstüne, dosyada zaten bulunan herhangi bir `[section]` başlığının üstüne ekleyin:

```toml
model_provider = "ppq"
model = "moonshotai/kimi-k3.1-pro"

[model_providers.ppq]
name = "PayPerQ"
base_url = "https://api.ppq.ai"
env_key = "PPQ_API_KEY"
wire_api = "chat"
```

> **Windows:** `~` kullanıcı klasörünüzdür; dolayısıyla bu dosya `%USERPROFILE%\.openinterpreter\config.toml` yolundadır.

> **Not:** `moonshotai/kimi-k3.1-pro` yalnızca bir örnektir. `model` değeri, [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresindeki tam kataloğun bir girdisinin `id` alanıdır. Kataloğun biçimi Open Interpreter'ınkinden farklıdır: yalnızca `id` değerini `model` alanına kopyalarsınız. Bu yazının hazırlandığı sırada bu modelin maliyeti 1M girdi token'ı başına $0.03165, 1M çıktı token'ı başına $0.13715 şeklindedir; güncel fiyatlar için kataloğa bakın.

`env_key`, Open Interpreter'ın anahtarı okuyacağı ortam değişkeninin adını belirtir; `wire_api = "chat"` ise dokümanların OpenAI uyumlu chat-completions sağlayıcıları için verdiği ayardır.

### 4. PayPerQ API anahtarınızı ayarlayın

Anahtarınızı `env_key` ile adı belirtilen `PPQ_API_KEY` değişkenine kaydeden bir komut çalıştırın. Bunu, bir sonraki adımda Open Interpreter'ı başlatacağınız aynı terminal penceresinde çalıştırın:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Değişken artık bu terminal penceresinde ayarlanmıştır ve Open Interpreter'ı bir sonraki adımda başlattığınızda anahtarı `env_key` üzerinden okur.

> **Windows:** PowerShell'de `$env:PPQ_API_KEY = "<your PayPerQ API key>"` değişkeni yalnızca geçerli pencere için ayarlar. Yeni pencerelerde de kalıcı olmasını istiyorsanız `setx PPQ_API_KEY "<your PayPerQ API key>"` komutunu çalıştırın ve yeni bir terminal açın.

### 5. Open Interpreter'ı bir proje klasöründe başlatın

Güvenle okuyabileceğiniz bir dosya içeren bir klasöre geçmek için bir komut çalıştırın, ardından ajanı başlatın:

```bash
cd /path/to/your/project
```

```bash
interpreter
```

İstemleri sırayla yanıtlayın:

1. **Trust this folder?** **1. Trust and continue** seçeneğini seçin ve Enter'a basın.

Başlığında `model:     ppq moonshotai/kimi-k3.1-pro` yazan ana ekrana ulaşmalısınız.

![ppq sağlayıcısını ve modeli gösteren Open Interpreter ana ekranı](/blog-images/using-open-interpreter-with-payperq/06-main-screen.png)

> **Not:** istemin altında `2 warnings · f2 to view` gibi bir alt bilgi satırı görünebilir; uyarıları okumak için F2'ye basın.

### 6. Sağlayıcıyı ve modeli kontrol edin

İstemde şunu yazın ve Enter'a basın:

```text
/status
```

Durum kutusunda `Model: moonshotai/kimi-k3.1-pro` ve `Model provider: ppq` görünmelidir.

![Model ve sağlayıcıyı gösteren /status çıktısı](/blog-images/using-open-interpreter-with-payperq/09-status.png)

### 7. Bir test istemi gönderin

Ajanın klasördeki bir dosyayı okumasını sağlayan bir istek yazın. Bu örnek, proje klasöründe bir `hello.txt` dosyası olduğunu varsayar:

```text
Read hello.txt and tell me the secret word
```

Open Interpreter dosyayı okumak için `Would you like to run the following command?` diye sorarsa **1. Yes, proceed (y)** seçeneğini seçin.

Ajan dosyayı okur ve PayPerQ modelinden yanıt verir; örneğin `hello.txt` bu cümleyi içeriyorsa yanıt `The secret word is pineapple.` olur.

![hello.txt dosyasını okuyan ve yanıt veren Open Interpreter](/blog-images/using-open-interpreter-with-payperq/12-answer.png)

Kurulumunuz tamamlandı. Oturumun token kullanımını görmek için `/status` komutunu yeniden çalıştırın ve her isteğin maliyetini görmek için [ppq.ai/account-activity](https://ppq.ai/account-activity) sayfasını açın. Katalogdaki başka bir modeli kullanmak için `~/.openinterpreter/config.toml` içindeki `model` değerini değiştirin.

### Sorun giderme

**Kurulumdan sonra `interpreter: command not found`.** Ne oldu: terminalin PATH'inde henüz `~/.local/bin` yok. Olası neden: terminal, kurulum betiği kabuk profilinizi düzenlemeden önce açılmış. Çözüm: yeni bir terminal açın ve `interpreter --version` komutunu yeniden çalıştırın.

**Ana ekran yerine bir oturum açma ekranı ("Sign in with ChatGPT" / "Provide your own API key") görünüyor.** Ne oldu: PayPerQ sağlayıcısı algılanmadı. Çözüm: `~/.openinterpreter/config.toml` dosyasını açın ve 3. adımdaki sağlayıcı bloğunu içerdiğinden emin olun. TOML'da bir `[section]` başlığının altına yazılan anahtar o bölüme ait olur; bu yüzden `model_provider` ve `model` satırları dosyanın en üstünde, her `[section]` başlığının üstünde olmalıdır. Ardından `interpreter` komutunu yeniden başlatın.

## Sorun mu yaşıyorsunuz?

Lütfen PayPerQ sitesinin sağ altındaki müşteri iletişim sohbet botu üzerinden, [Telegram kanalımızdan](https://t.me/+ZjJDTazIrV0zNDFh) veya [Discord](https://discord.gg/BmMntEShYg) üzerinden bizimle iletişime geçin.

Bu rehber açık kaynaklıdır. Bir adım artık çalışmıyorsa [rehberi GitHub'da](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-open-interpreter-with-payperq.md) açıp kalem simgesiyle bir düzeltme önerebilir veya [bir issue açabilirsiniz](https://github.com/PayPerQ/ppq-integration-guides/issues); değişiklikler bir PayPerQ bakımcısı inceledikten sonra yayına alınır.
