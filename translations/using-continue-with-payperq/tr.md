## Continue nedir?

Continue, Continue Dev, Inc. tarafından geliştirilen açık kaynaklı bir kodlama ajanıdır. CLI (`cn`), VS Code eklentisi ve JetBrains eklentisi olarak sunulur; CLI, IDE eklentilerine güç veren aynı ajandır ve terminalinizde çalışır. Dosyaları düzenleyebilir, komutlar çalıştırabilir ve çok adımlı görevleri yürütebilir.

Bu rehber Continue CLI'yi kullanır. PayPerQ'yu `~/.continue/config.yaml` içinde OpenAI uyumlu bir model sağlayıcısı olarak eklersiniz; böylece her istek PayPerQ bakiyenizden ücretlendirilir.

## Adım Adım Kurulum

### 1. Ön koşullar

- Bir PayPerQ hesabı ve API anahtarı. Anahtarı [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden kopyalayın (daha fazla anahtarı [ppq.ai/api-keys](https://ppq.ai/api-keys) adresinden oluşturabilirsiniz).
- macOS, Linux veya Windows. Continue'nun belgeleri her biri için bir kurulum komutu verir.
- npm ile kurulum yolu için Node.js 20 veya daha yenisi gerekir. Bir sonraki adımdaki kabuk yükleyicisi, Node.js eksikse onu da kurar.

### 2. Continue CLI'yi kurun

Bir terminalde şu komutu çalıştırın:

```bash
curl -fsSL https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.sh | bash
```

İşlem bittiğinde `==> Continue CLI installation complete!` ve `==> Ready! Run: cn --help` çıktısını görürsünüz.

![Continue CLI yükleyicisi tamamlandı](/blog-images/using-continue-with-payperq/01-install-script.png)

> **Kabuk profili:** macOS'ta varsayılan kabuk zsh'dir ve profil `~/.zshrc` dosyasıdır; çoğu Linux dağıtımında kabuk bash'tir ve profil `~/.bashrc` dosyasıdır; Windows'ta PowerShell, `$PROFILE` ile belirtilen dosyayı yükler. Dosyayı düzenledikten sonra yeni bir terminal açın.

> **Windows:** Continue'nun belgeleri bunun yerine şu PowerShell komutunu verir: `irm https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.ps1 | iex`

> **Alternatif:** Zaten Node.js 20 veya daha yenisine sahipseniz, `npm i -g @continuedev/cli` komutu aynı CLI'yi her platformda kurar.

Yeni bir terminal açın, ardından kurulumu şu komutla kontrol edin:

```bash
cn --version
```

Bir sürüm numarası yazdırır, örneğin `1.5.47`.

![cn --version çıktısı](/blog-images/using-continue-with-payperq/02-cn-version.png)

### 3. PayPerQ API anahtarınızı saklayın

Continue, `${{ secrets.NAME }}` referanslarını bir `.env` dosyasından okur; böylece anahtar yapılandırma dosyasının dışında kalır. Önce şu komutu çalıştırarak klasörü oluşturun:

```bash
mkdir -p ~/.continue
```

Sonra `~/.continue/.env` dosyasını şu içerikle oluşturun:

```
PPQ_API_KEY=<your PayPerQ API key>
```

> **Windows:** `~` kullanıcı klasörünüzdür; dolayısıyla bu dosya `%USERPROFILE%\.continue\.env` olur.

> **Not:** Continue'nun belgelerine göre `${{ secrets.X }}` değerini şu kaynaklardan sırayla çözümler: çalışma alanındaki `.env`, çalışma alanındaki `.continue/.env`, genel `~/.continue/.env`, ardından işlem ortam değişkenleri. Daha önceki bir kaynakta tanımlanan `PPQ_API_KEY`, bu dosyadakine üstün gelir.

### 4. PayPerQ'yu model sağlayıcısı olarak ekleyin

`~/.continue/config.yaml` dosyasını şu içerikle oluşturun:

```yaml
name: PayPerQ
version: 0.0.1
schema: v1

models:
  - name: Kimi K3.1 Pro
    provider: openai
    model: moonshotai/kimi-k3.1-pro
    apiBase: https://api.ppq.ai/v1
    apiKey: ${{ secrets.PPQ_API_KEY }}
```

> **Windows:** Continue'nun belgeleri Windows konumunu `%USERPROFILE%\.continue\config.yaml` olarak verir.

`provider: openai` ile `apiBase` birlikte, Continue'nun OpenAI API uyumlu bir sağlayıcıyı kullanmak için belgelenmiş yöntemidir. `model` PayPerQ kataloğundaki model kimliğidir, `name` ise Continue'nun gösterdiği etikettir.

> **Not:** `moonshotai/kimi-k3.1-pro` modelinin maliyeti, yazım sırasında 1M girdi token'ı başına $2.11 ve 1M çıktı token'ı başına $10.55 tutarındadır. Güncel fiyatlar için [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresine bakın.

### 5. Bir model seçin

4. adımdaki `model` satırı, Continue'nun kullandığı modeldir. Bu bir örnek kayıttır; modellerin tam listesi [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresindeki katalogdur. Kataloğun biçimi Continue'nunkinden farklıdır: bir katalog kaydının `id` değerini `model` alanına, `name` değerini (veya istediğiniz herhangi bir etiketi) `name` alanına kopyalayın. Her ek model için `models:` altına bir `- name:` bloğu daha ekleyin.

### 6. Continue'yu yapılandırmanızla başlatın

Bir proje klasörüne gidin ve şunu çalıştırın:

```bash
cd /path/to/your/project
```

Ardından Continue'yu yapılandırma dosyanızla başlatın:

```bash
cn --config ~/.continue/config.yaml
```

Continue başlığı açılır ve `Config: PayPerQ` ile `Model: Kimi K3.1 Pro` gösterilir.

![Continue CLI, PayPerQ yapılandırmasıyla başlatıldı](/blog-images/using-continue-with-payperq/06-cn-mistral-nemo.png)

> **Not:** Bu PayPerQ kurulumunu yüklemek için `cn` komutunu `--config ~/.continue/config.yaml` ile başlatın. Yalın `cn` bunun yerine bir Anthropic API anahtarı ister (bkz. Sorun Giderme).

### 7. Etkin modeli kontrol edin

Continue isteminde **/model** yazın ve Enter'a basın. Listede `Kimi K3.1 Pro ✔` görünür. Kapatmak için Esc'ye basın.

![Mistral Nemo'yu gösteren /model listesi](/blog-images/using-continue-with-payperq/08-slash-model.png)

### 8. Bir test istemi gönderin

Şu istemi yazın ve Enter'a basın:

```
Reply with the word OK
```

Model, sohbette `OK` yanıtını verir.

![Mistral Nemo test istemini yanıtlıyor](/blog-images/using-continue-with-payperq/10-test-answer.png)

Kurulum tamamlandı: Continue artık istemlerinizi PayPerQ'ya gönderiyor. Her isteğin maliyetini [ppq.ai/account-activity](https://ppq.ai/account-activity) adresinden kontrol edebilirsiniz. Başka bir model kullanmak için `~/.continue/config.yaml` içindeki `model` değerini değiştirin ve `cn` komutunu yeniden başlatın. Continue'dan çıkmak için `/exit` yazın.

### Sorun Giderme

**Kurulum sırasında `Missing required dependencies: unzip. Please install them first.`.** Ne oldu: Kurulum betiği `unzip` gerektiriyor ve durdu. Olası neden: Bu Linux makinesinde `unzip` kurulu değil. Çözüm: Paket yöneticinizle `unzip` kurun ve kurulum komutunu yeniden çalıştırın.

**`cn` başlatılırken `To get started, enter your Anthropic API key.` görünüyor.** Ne oldu: `cn`, PayPerQ yapılandırmanızı yüklemek yerine ilk çalıştırma istemini başlattı. Olası neden: Yalın `cn` komutunu çalıştırdınız. Çözüm: Ctrl+C'ye basın, ardından `cn --config ~/.continue/config.yaml` ile başlatın.

**Başlığın altında `Model Capability Warning` ("not recommended for use with cn").** Ne oldu: `cn`, `config.yaml` içindeki modeli, sınırlı akıl yürütme ve araç çağırma yeteneği nedeniyle önerilmeyen olarak işaretledi. Olası neden: Küçük bir model seçildi (bu uyarı `upstage/solar-mini-4-5` için görüldü). Çözüm: `config.yaml` içinde `moonshotai/kimi-k3.1-pro` gibi başka bir model seçin.

**Bir istek 401 veya "Invalid API key" hatasıyla başarısız oluyor.** Ne oldu: PayPerQ anahtarı reddetti. Olası neden: `~/.continue/.env` içindeki anahtarda yazım hatası veya fazladan karakterler var ya da Continue'nun önce okuduğu bir kaynakta (çalışma alanındaki `.env`, çalışma alanındaki `.continue/.env` veya işlem ortamınız) tanımlı bir `PPQ_API_KEY` onu geçersiz kılıyor. Çözüm: Anahtarı [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden yeniden kopyalayın ve diğer `PPQ_API_KEY` tanımlarını kaldırın veya düzeltin.

## Sorun mu yaşıyorsunuz?

Lütfen PayPerQ sitesinin sağ alt köşesindeki müşteri iletişim sohbet botu üzerinden, [Telegram kanalımızdan](https://t.me/+ZjJDTazIrV0zNDFh) veya [Discord](https://discord.gg/BmMntEShYg) üzerinden bizimle iletişime geçin.

Bu rehber açık kaynaklıdır. Bir adım artık çalışmıyorsa [rehberi GitHub'da](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-continue-with-payperq.md) açın ve düzeltme önermek için kalem simgesini kullanın ya da [bir issue açın](https://github.com/PayPerQ/ppq-integration-guides/issues); değişiklikler, bir PayPerQ bakımcısı inceledikten sonra yayına alınır.
