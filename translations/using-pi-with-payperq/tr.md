## Pi nedir?

Pi, Earendil Inc. tarafından geliştirilen terminal tabanlı bir kodlama ajanıdır (https://pi.dev). Onu bir proje klasöründe başlatır, bir görev yazarsınız; Pi dosyaları okur, arama yapar, komut çalıştırır ve dosyaları düzenler, her eylemi de ekranda gösterir.

Pi modellere sağlayıcılar (provider) aracılığıyla bağlanır. Yerleşik sağlayıcılarının yanı sıra, desteklediği bir API'yi konuşan herhangi bir uç noktayı da kullanabilir; örneğin OpenAI uyumlu bir uç nokta. Bu rehber Pi'yi PayPerQ'ya tam olarak bu şekilde bağlar.

## Adım Adım Kurulum

### 1. Ön Koşullar

- Bir PayPerQ hesabı ve API anahtarı: anahtarı [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden kopyalayın.
- Node.js 22.19 veya daha yeni bir sürüm. Pi'nin dokümanları bunu gereksinim olarak listeler; bir sonraki adımdaki yükleyici eksikse Node.js'i de kurabilir.
- macOS, Linux veya Windows: Pi'nin dokümanları her biri için bir yükleyici sunar.

### 2. Pi'yi kurun

Bir terminalde yükleyiciyi çalıştırın:

```bash
curl -fsSL https://pi.dev/install.sh | sh
```

Yükleyici birkaç soru sorar:

1. **Install Node.js?** Node.js 22.19 veya daha yenisi yoksa yükleyici kurmayı önerir. Kabul etmek için Enter'a basın.
2. **Install Pi?** `Pi will install to ~/.pi/agent/bin/pi` gösterir (ev klasörünüz açık yazılmış olarak). Varsayılan `y` seçeneğini kabul etmek için Enter'a basın.
3. **Add Pi to your PATH?** Yükleyici `~/.pi/agent/bin` öğesini kabuk profilinize eklemeyi önerir. Kabul etmek için Enter'a basın.
   ![Yükleyicinin Pi'yi PATH'e eklemeyi sorması](/blog-images/using-pi-with-payperq/05-installer-path-prompt.png)
4. **Start pi now?** **n** yazıp Enter'a basın; önce PayPerQ'yu yapılandıracaksınız.

> **Kabuk profili:** macOS'ta varsayılan kabuk zsh'tir ve profil `~/.zshrc` dosyasıdır; çoğu Linux dağıtımında bash ve `~/.bashrc` kullanılır; Windows'ta PowerShell, `$PROFILE` ile belirtilen dosyayı yükler. Dosyayı düzenledikten sonra yeni bir terminal açın.

> **Windows:** Pi'nin dokümanları Windows için şu yükleyiciyi verir: `powershell -c "irm https://pi.dev/install.ps1 | iex"`.

Yeni bir terminal açın, ardından sürüm kontrolünü çalıştırın:

```bash
pi --version
```

Bir sürüm numarası yazdırır, örneğin `1.10.0`.

> **Alternatif:** Node.js 22.19 veya daha yeni bir sürümle bunun yerine npm üzerinden de kurabilirsiniz: `npm install -g --ignore-scripts @earendil-works/pi-coding-agent`.

### 3. PayPerQ'yu sağlayıcı olarak ekleyin

`~/.pi/agent/models.json` dosyasını oluşturun (`~/.pi/agent` klasörü yoksa onu da oluşturun) ve içeriği şu şekilde yazın:

```json
{
  "providers": {
    "ppq": {
      "name": "PayPerQ",
      "baseUrl": "https://api.ppq.ai/v1",
      "api": "openai-completions",
      "models": [
        { "id": "upstage/solar-mini-4-5", "name": "Solar Mini 4.5" },
        { "id": "openai/gpt-oss-20b", "name": "GPT-OSS 20B" }
      ]
    }
  }
}
```

> **Windows:** `~` kullanıcı klasörünüzdür, dolayısıyla bu dosya `%USERPROFILE%\.pi\agent\models.json` olur.

> **Not:** `upstage/solar-mini-4-5`, yazının hazırlandığı tarihte 1M girdi token'ı için $0.01055, 1M çıktı token'ı için $0.0422 tutarındadır. Güncel fiyatlar için [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresine bakın.

> **Not:** bu iki model örnektir. Pi'nin `models.json` biçimi, [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresindeki PayPerQ kataloğundan farklıdır: bir modelin `id` değerini katalogdan `id` içine kopyalayın ve `name` değerini istediğiniz gibi seçin. Pi'nin ajanı araç çağrıları kullandığından, `supported_parameters` değerleri arasında `tools` bulunan modelleri seçin.

`ppq`, bir sonraki adımda kullanacağınız sağlayıcı kimliğidir. `api`, Pi'ye OpenAI tarzı sohbet tamamlama isteklerini `baseUrl` adresine göndermesini söyler.

### 4. PayPerQ API anahtarınızı kaydedin

`ppq` sağlayıcısı için anahtarı kaydeden bir komut çalıştırın:

```bash
pi auth login ppq --api-key
```

1. **Enter API key:** `<your PayPerQ API key>` değerini yapıştırıp Enter'a basın. Yazarken veya yapıştırırken ekranda hiçbir şey görünmez.
   ![Pi'nin API anahtarını istemesi, girdi gizli](/blog-images/using-pi-with-payperq/09-auth-login-key-entered.png)

Pi, ev klasörünüz açık yazılmış olarak `Saved API key for PayPerQ. Credentials saved to ~/.pi/agent/auth.json` mesajıyla onaylar.

![Pi'nin anahtarın kaydedildiğini onaylaması](/blog-images/using-pi-with-payperq/10-auth-login-saved.png)

> **Not:** Pi'nin dokümanlarına göre birden fazla kimlik bilgisi kaynağı yapılandırıldığında Pi önce çalışma zamanı `--api-key` değerini, sonra kayıtlı `auth.json` kimlik bilgisini, sonra `models.json` içindeki `apiKey` değerini ve son olarak sağlayıcının ortam değişkenlerini kullanır. Burada kaydedilen anahtar, `models.json` içindeki bir `apiKey` değerinden veya bir ortam değişkeninden önce kullanılır.

### 5. Pi'nin modelleri gördüğünü doğrulayın

Model listesini `ppq` sağlayıcısına göre filtreleyerek çalıştırın:

```bash
pi --list-models ppq
```

Her iki model de `provider` sütununda `ppq` ile bir tabloda görünür: `upstage/solar-mini-4-5` ve `openai/gpt-oss-20b`.

![İki PayPerQ modelini gösteren pi --list-models çıktısı](/blog-images/using-pi-with-payperq/17-list-models-final.png)

### 6. Pi'yi başlatın ve bir model seçin

Bir proje klasörü oluşturun veya mevcut birine gidin ve Pi'yi başlatın:

```bash
cd /path/to/your/project
```

Ardından Pi'yi başlatın:

```bash
pi
```

Pi, bir girdi düzenleyicisi ile klasörü ve etkin modeli gösteren bir alt bilgi satırı içeren terminal arayüzünü açar. Pi, ilk başlatmada `fd` ve `ripgrep` yardımcı araçlarını indirebilir.

Sonra `/model` yazıp Enter'a basın. Seçici, her iki PayPerQ modelini adın yanında `[ppq]` ile listeler.

1. **Select a model:** listeyi filtrelemek için `solar` yazın, ardından `upstage/solar-mini-4-5 [ppq]` üzerinde Enter'a basın. Alt bilgi satırının sağ tarafında artık `upstage/solar-mini-4-5` görünür.
   ![Solar Mini için filtrelenmiş model seçici](/blog-images/using-pi-with-payperq/15-model-picker-solar.png)

> **İpucu:** seçicide bir model üzerindeyken `Ctrl+S` tuşuna basarak onu yeni oturumlar için varsayılan olarak kaydedin.

### 7. Bir test istemi gönderin

Proje klasörünüzde `note.txt` dosyası varken, Pi girdi düzenleyicisine şu istemi yazıp Enter'a basın:

```text
Read note.txt and tell me the secret word.
```

Pi bir `read note.txt` eylemi gösterir ve ardından dosyanın içeriğiyle yanıt verir. Dosya yoksa klasördeki herhangi bir dosyayı kullanın.

![Pi'nin bir dosyayı okuyup PayPerQ modeliyle yanıt vermesi](/blog-images/using-pi-with-payperq/16-solar-read-file.png)

Kurulum tamamlandı: Pi artık bir PayPerQ modeliyle yanıt veriyor. Harcamanızı [ppq.ai/account-activity](https://ppq.ai/account-activity) adresinden kontrol edin. Başka bir model kullanmak için katalogdaki `id` değerini `models.json` dosyasına ekleyin ve `/model` ile seçin.

### Sorun Giderme

**Yükleyici `installing xz-utils` noktasında durup bekliyor.** Ne oldu: Node.js kurulumu `xz-utils` paketini gerektirir ve yükleyici, parola bekleyebilen `sudo apt-get` komutunu çalıştırır. Olası neden: `xz-utils` eksik ve `sudo` parola istiyor ya da kullanıcınız için kullanılabilir değil. Çözüm: `Ctrl+C` tuşlarına basın, `xz-utils` paketini yönetici haklarına sahip bir hesapla kurun (veya Node.js 22.19 ya da daha yenisini kendiniz kurun), ardından yükleyiciyi yeniden çalıştırın.

**Yükleyiciden sonra `pi: command not found`.** Ne oldu: terminalin PATH'inde henüz `~/.pi/agent/bin` yok. Olası neden: terminal, yükleyici kabuk profilinizi değiştirmeden önce açılmıştı. Çözüm: yeni bir terminal açın.

**PayPerQ modelleri `/model` veya `pi --list-models ppq` içinde görünmüyor.** Ne oldu: Pi, sağlayıcısının kullanılabilir kimlik bilgileri olan modelleri listeler. Pi'nin dokümanları, özel bir modelin "Pi kimlik bilgilerini çözene kadar `/model` içinde kullanılamaz durumda kaldığını" söyler. Olası neden: anahtar adımı atlandı veya `models.json` dosyasında bir JSON hatası var. Çözüm: `pi auth login ppq --api-key` komutunu yeniden çalıştırın ve dosyayı 3. adımla karşılaştırarak kontrol edin.

**Bir istek `401 Invalid API key` ile başarısız oluyor.** Ne oldu: PayPerQ anahtarı reddetti. Olası neden: anahtar eksik yapıştırıldı veya başka bir kimlik bilgisi kaynağında eski bir anahtar var. Çözüm: `pi auth login ppq --api-key` komutunu [ppq.ai/api-docs](https://ppq.ai/api-docs) adresindeki anahtarla yeniden çalıştırın ve `models.json` içinde bir `apiKey` ya da bir sağlayıcı ortam değişkeni olup olmadığını kontrol edin.

## Sorun mu yaşıyorsunuz?

Lütfen PayPerQ sitesinin sağ alt köşesindeki müşteri iletişim sohbet botu, [Telegram kanalımız](https://t.me/+ZjJDTazIrV0zNDFh) veya [Discord](https://discord.gg/BmMntEShYg) üzerinden bizimle iletişime geçin.

Bu rehber açık kaynaklıdır. Bir adım artık çalışmıyorsa [rehberi GitHub'da](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-pi-with-payperq.md) açıp kalem simgesiyle bir düzeltme önerin ya da [bir issue açın](https://github.com/PayPerQ/ppq-integration-guides/issues); değişiklikler bir PayPerQ proje sorumlusu inceledikten sonra yayına alınır.
