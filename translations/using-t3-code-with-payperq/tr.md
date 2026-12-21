## T3 Code nedir?

[T3 Code](https://t3.codes), T3 Tools, Inc. tarafından geliştirilen, kodlama ajanları için açık kaynaklı bir kontrol katmanıdır. Makinenizde kurulu ajanları (Claude Code, Codex, OpenCode, Pi ve diğerleri) çalıştırır ve hepsine tek bir arayüz sunar: masaüstü uygulaması, web uygulaması ve mobil uygulamalar. Kaynak kodu MIT lisansı altında [GitHub](https://github.com/pingdotgg/t3code) üzerinde yer alır.

T3 Code kendisi bir ajan değildir; sizin kurduğunuz ajanları yönetir. Bu rehber, T3 Code'a ikinci bir Claude Code sağlayıcı örneği ekler, onu PayPerQ'nun Anthropic uyumlu uç noktasına yönlendirir ve PayPerQ API anahtarınızı örneğin ortam değişkenlerinde saklar; böylece bu örnekteki konuşmalar PayPerQ tarafından kullandıkça öde esasıyla faturalandırılır.

## Adım Adım Kurulum

### 1. Ön koşullar

- Bir PayPerQ hesabı ve API anahtarı. [ppq.ai/api-docs](https://ppq.ai/api-docs) adresini açın ve anahtarı "Your API Key" kutusundan kopyalayın.
- macOS, Windows veya Linux: T3 Code'un dokümanları üçünü de listeler.

### 2. T3 Code'u kurun

Bir terminalde **şu komutu çalıştırın**:

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

Çıktı `Installed T3 Code <version>` ile biter ve `t3` komutu `~/.local/bin` dizinine yerleştirilir.

> **Windows:** T3 Code'un dokümanları PowerShell için şu komutu verir: `irm https://t3.codes/install.ps1 | iex`.

> **Alternatif:** T3 Code ayrıca bir masaüstü uygulaması olarak da sunulur: [t3.codes/download](https://t3.codes/download) adresinden indirin ya da macOS'ta `brew install --cask t3-code`, Windows'ta `winget install T3Tools.T3Code` komutunu çalıştırın. Sonraki adımlardaki sağlayıcı ayarları masaüstü uygulamasında da aynıdır.

Terminaliniz daha sonra `t3` bulunamadığını bildirirse, kabuk profilinizde `~/.local/bin` dizinini PATH'inize ekleyin, ardından yeni bir terminal açın.

> **Kabuk profili:** macOS'ta varsayılan kabuk zsh'dir ve profil `~/.zshrc` dosyasıdır; çoğu Linux dağıtımında kabuk bash'tir ve profil `~/.bashrc` dosyasıdır; Windows'ta PowerShell, `$PROFILE` ile belirtilen dosyayı yükler. Dosyayı düzenledikten sonra yeni bir terminal açın.

### 3. T3 Code'u başlatın ve web uygulamasını açın

Sunucuyu başlatmak için **şu komutu çalıştırın**:

```bash
t3 serve
```

Terminal `T3 Code server is ready.` ve ardından bir `Pairing URL` yazdırır. **Bu Pairing URL'sini** tarayıcınızda açın. Açılan sayfa, "Set up your agents" başlıklı Welcome sayfasıdır. Terminali açık bırakın.

> **İpucu:** `t3` komutunu `serve` olmadan çalıştırmak, sunucuyu başlatır ve web uygulamasını sizin için tarayıcıda açar.

### 4. Welcome sayfasından Claude Code'u kurun

T3 Code'un kurulu bir ajana ihtiyacı vardır. Welcome sayfasındaki şu adımları izleyin:

1. **Claude'u kurun.** **Claude** yanındaki **Set up** düğmesine tıklayın. T3 Code, Claude Code'u kurar ve sürümüyle birlikte `Installed` gösterir. Claude Code zaten kuruluysa bu kurulum adımı atlanır.
2. **Claude'a giriş yapın.** Sonraki adım sizden claude.com'da oturum açmanızı ister. **Cancel**'a tıklayın: sonraki adımlarda ekleyeceğiniz PayPerQ anahtarı bu girişin yerini alır.
   ![Claude'un kurulu olduğu ve giriş adımının göründüğü Welcome sayfası](/blog-images/using-t3-code-with-payperq/05-claude-installed.png)
3. **Uygulamaya girin.** **Start without an agent**'a tıklayın. Uygulama "What should we work on?" ekranıyla açılır.

> **Not:** Welcome sayfası Codex ve Antigravity komut satırı araçlarını da kurabilir. Bu rehber için onlara ihtiyacınız yoktur.

### 5. PayPerQ'yu sağlayıcı olarak ekleyin

Kenar çubuğunun altındaki dişli simgesiyle **Settings**'i açın, ardından **Providers**'ı seçin. **Providers** başlığının yanındaki veya sağlayıcı listesinin altındaki **Add provider**'a tıklayın. Üç adımlı bir iletişim kutusu açılır:

1. **Provider.** **Claude**'u seçin ve **Next**'e tıklayın.
   ![Claude'un seçili olduğu Add provider iletişim kutusu](/blog-images/using-t3-code-with-payperq/10-add-provider-claude-selected.png)
2. **Identity.** **Label** alanına `PayPerQ` yazın. **Instance ID** alanını otomatik doldurulduğu gibi (`claudeAgent_payperq`) bırakın ve **Next**'e tıklayın.
   ![PayPerQ etiketinin girildiği Identity adımı](/blog-images/using-t3-code-with-payperq/12-identity-label.png)
3. **Config.** **CLAUDE_CONFIG_DIR path** alanına `~/.claude_payperq` yazın. Diğer alanları boş bırakın ve **Add instance**'a tıklayın.
   ![CLAUDE_CONFIG_DIR path alanının doldurulduğu Config adımı](/blog-images/using-t3-code-with-payperq/14-config-dir-filled.png)

Bir `Provider instance added` mesajı görünür ve **PayPerQ**, bir sonraki adımda anahtarı ekleyene kadar `Not authenticated` durumuyla sağlayıcı listesinde yer alır.

> **Not:** Ayrı bir yapılandırma dizini, T3 Code'un dokümanlarının ayrı hesaplar ve uç noktalar için önerdiği gibi, bu örneğin oturum bilgilerini ve ayarlarını diğer Claude Code örneklerinden ayrı tutar.

### 6. PayPerQ uç noktasını ve API anahtarını girin

Sağlayıcı listesinde **PayPerQ**'yu seçin, **Environment** → **Variables** bölümüne kaydırın ve iki değişken girin. Her **Add variable** tıklaması, bir ad alanı ve bir değer alanı olan yeni bir satır ekler.

1. **Birinci değişken.** **Add variable**'a tıklayın. Adı `ANTHROPIC_BASE_URL` olarak, değeri şu şekilde ayarlayın:

   ```text
   https://api.ppq.ai
   ```

2. **İkinci değişken.** Yeniden **Add variable**'a tıklayın. Adı `ANTHROPIC_AUTH_TOKEN` olarak ayarlayın ve değer olarak `<your PayPerQ API key>` yapıştırın. Değer yazarken maskelenir.
3. **Değeri kaydedin.** Değerin saklanması için değer alanının dışına tıklayın (veya Tab'a basın).
   ![API anahtarının maskelendiği ortam değişkenleri](/blog-images/using-t3-code-with-payperq/17-env-vars-filled.png)

Artık her iki satırda da `Stored secret, enter a new value to replace` görünür ve **PayPerQ** kartı `Authenticated · Custom API endpoint` olarak değişir.

![Her iki değişken de saklanmış ve PayPerQ kimliği doğrulanmış olarak gösteriliyor](/blog-images/using-t3-code-with-payperq/21-env-vars-saved.png)

> **Not:** T3 Code yeni değişkenleri varsayılan olarak hassas olarak işaretler ve hassas değerleri ayarlarından ayrı saklar. Bu varsayılanı her iki değişken için de olduğu gibi bırakın.

### 7. Sağlayıcıyı kontrol edin ve bir model seçin

**Settings**'i kapatın. Ana sayfada yeni bir konuşma açmak için **Start without a project**'e tıklayın. Mesaj kutusundaki model düğmesine tıklayın (yeni bir konuşma `Opus 5.5` ile başlar).

Seçici, PayPerQ örneğinin Claude modellerini, her biri `PayPerQ` etiketiyle listeler; örneğin `Claude Sonnet 5.5`. **`Claude Sonnet 5.5` modelini seçin**; model düğmesi artık `Sonnet 5.5` olarak görünür.

![PayPerQ örneğinin modellerini listeleyen model seçici](/blog-images/using-t3-code-with-payperq/24-model-picker.png)

> **Not:** `Claude Sonnet 5.5`, yazım sırasında 1M girdi tokeni başına $2.11 ve 1M çıktı tokeni başına $10.55 maliyetindedir. Güncel fiyatlar için [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresine bakın.

> **Not:** Seçicideki model listesi, T3 Code'un kendi Claude model adları listesidir ve burada örnek olarak gösterilmiştir. [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresindeki PayPerQ kataloğu farklı bir biçime sahiptir: her girdinin `id` değeri (örneğin `anthropic/claude-sonnet-5.5`) model adıdır ve `pricing` fiyatları içerir. Seçicinin listelemediği bir katalog modelini kullanmak için **Settings** → **Providers** → **PayPerQ**'yu açın, **Models** altındaki **Add custom model**'e tıklayın, katalogdaki `id` değerini yazın ve **Add**'e tıklayın; model daha sonra seçicide `PayPerQ` etiketiyle görünür.

### 8. Bir test istemi gönderin

Mesaj kutusuna **şu istemi yazın** ve Enter'a basın:

```text
Reply with the word OK
```

`OK` yanıtı konuşmada görünür ve T3 Code konuşmaya otomatik olarak bir başlık verir.

![PayPerQ modelinden OK yanıtının göründüğü konuşma](/blog-images/using-t3-code-with-payperq/26-test-answer.png)

Kurulum tamamlandı. Bu isteklerin kullanımını ve maliyetini [ppq.ai/account-activity](https://ppq.ai/account-activity) adresinden kontrol edebilirsiniz. Başka bir model kullanmak için, herhangi bir yeni konuşmanın model düğmesinden onu seçin.

### Sorun Giderme

**PayPerQ kartı `Not authenticated · Claude could not authenticate` gösteriyor.** Ne oldu: örnekte saklanmış bir anahtar yok. Olası neden: `ANTHROPIC_AUTH_TOKEN` değeri yazıldı ancak alanın dışına tıklamadığınız için saklanmadı. Çözüm: **Settings** → **Providers** → **PayPerQ**'yu açın, her iki değişkeni kontrol edin, anahtarı `ANTHROPIC_AUTH_TOKEN` satırına yeniden girin, alanın dışına tıklayın ve satırın `Stored secret` gösterdiğini kontrol edin.

**Kurulumdan sonra `t3: command not found` hatası.** Ne oldu: terminal `t3` komutunu bulamıyor. Olası neden: yükleyicinin `t3` dosyasını koyduğu `~/.local/bin` dizini PATH'inizde değil. Çözüm: kabuk profilinizde `~/.local/bin` dizinini PATH'inize ekleyin ve yeni bir terminal açın.

**Bir sağlayıcı görünmüyor veya CLI'sinin eksik olduğunu bildiriyor.** Ne oldu: T3 Code, sunucuyu çalıştıran makinede ajanın komutunu bulamadı. Olası neden: CLI kurulu değil veya o makinenin `PATH` değerinde yok. Çözüm: CLI'yi kurun ya da T3 Code'un dokümanlarında anlatıldığı gibi **Settings** → **Providers** altında sağlayıcının ayarlarındaki **Binary path** alanını ayarlayın.

**Çalışan bir sağlayıcı, T3 Code'un hazır olma kontrolü sırasında zaman aşımına uğruyor.** Ne oldu: kontrol süre sınırını aştı. Olası neden: daha yavaş bir makine, varsayılan yoklama süre sınırından daha fazla süreye ihtiyaç duyuyor. Çözüm: sunucuyu durdurun ve T3 Code'un dokümanlarında Claude için anlatıldığı gibi daha uzun bir yoklama süre sınırıyla yeniden başlatın:

```bash
T3CODE_CLAUDE_PROBE_TIMEOUT_MS=60000 t3 serve
```

## Sorun mu yaşıyorsunuz?

Lütfen PayPerQ sitesinin sağ altındaki müşteri iletişim sohbet botu üzerinden, [Telegram kanalımızdan](https://t.me/+ZjJDTazIrV0zNDFh) veya [Discord](https://discord.gg/BmMntEShYg) üzerinden bizimle iletişime geçin.

Bu rehber açık kaynaklıdır. Bir adım artık çalışmıyorsa, [GitHub'daki rehberi](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-t3-code-with-payperq.md) açıp kalem simgesiyle bir düzeltme önerin ya da [bir issue açın](https://github.com/PayPerQ/ppq-integration-guides/issues); değişiklikler bir PayPerQ bakımcısı tarafından incelendikten sonra yayına alınır.
