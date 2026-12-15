## Warp nedir?

Warp, Warp (https://www.warp.dev) tarafından geliştirilen, yerleşik ajanlara sahip bir terminaldir. Komutları herhangi bir terminaldeki gibi çalıştırırsınız ve aynı pencereden doğal dille bir ajanla konuşabilirsiniz.

Warp'ın belgelerinde özel çıkarım uç noktası (custom inference endpoint) açıklanır: yerel Warp ajan çalıştırmalarını OpenAI uyumlu herhangi bir uç noktaya bağlayan bir ayardır. İstekler Warp'ın sunucuları üzerinden yönlendirilir; bu nedenle uç noktaya herkese açık bir URL üzerinden erişilebilmesi gerekir ve `https://api.ppq.ai` bu koşulu karşılar.

## Adım Adım Kurulum

### 1. Ön koşullar

- Bir PayPerQ hesabı ve [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden alınmış bir API anahtarı.
- Bir Warp hesabı. Warp'ın belgeleri macOS (Intel ve Apple silicon), Windows (x86_64 ve ARM64) ve Linux (x86_64 ve ARM64) sistemlerini desteklenen olarak listeler.

### 2. Warp'ı kurun

Debian veya Ubuntu'da `.deb` paketini kurmak için bir komut çalıştırın. x64 paketini [app.warp.dev/download?package=deb](https://app.warp.dev/download?package=deb) adresinden indirin, ardından dosyanın bulunduğu klasörden şunu çalıştırın:

```
sudo apt install ./<file>.deb
```

Beklenen sonuç: `warp-terminal` kurulur ve Warp uygulama menünüzde görünür.

> **macOS:** Warp'ın belgelerine göre Warp'ı [warp.dev/download](https://www.warp.dev/download) adresinden indirip Applications klasörüne sürükleyin ya da `brew install --cask warp` komutunu çalıştırın.

> **Windows:** Warp'ın belgelerine göre yükleyiciyi [warp.dev/download](https://www.warp.dev/download) adresinden indirin ya da PowerShell'de `winget install Warp.Warp` komutunu çalıştırın.

> **Linux:** Fedora, Arch ve diğer dağıtımlar için [Warp'ın kurulum sayfasındaki](https://docs.warp.dev/getting-started/quickstart/installation-and-setup/) seçeneklere bakın.

### 3. Warp'ı başlatın ve oturum açın

Warp'ı uygulama menünüzden başlatın. İlk çalıştırma ekranlarını sırayla yanıtlayın:

1. **Welcome to Warp:** **Get started** düğmesine tıklayın.
2. **Customize your Warp:** sekme stilini, araçlar panelini ve kod incelemeyi gösterir. İlk iki ekranın her birinde **Next** düğmesine tıklayın.
3. **Create an account:** **Continue** düğmesine tıklayın ve Warp hesabınızla oturum açın.
   ![Skip ve Continue seçeneklerini içeren Warp'ın Create an account ekranı](/blog-images/using-warp-with-payperq/03-create-account.png)

> **Not:** **Skip** seçeneğini seçerseniz "Continue without signing in? Without an account, you won't have access to Warp's AI features." iletisi görüntülenir. Ajanları kullanmak için oturum açın.

![Oturum açmayı atladığınızda gösterilen iletişim kutusu](/blog-images/using-warp-with-payperq/04-continue-without-signing-in.png)

Beklenen sonuç: Warp penceresi bir oturumla açılır. Sonraki adım olan PayPerQ'yu özel çıkarım uç noktası olarak eklemek, [Warp'ın özel çıkarım uç noktası belgelerinde](https://docs.warp.dev/agents/inference/custom-inference-endpoint/) açıklanır. PayPerQ modellerini kullanmaya başladığınızda kullanım ve maliyetler [ppq.ai/account-activity](https://ppq.ai/account-activity) adresinde listelenir.

## Sorun Giderme

### Warp başlamıyor ve `libasound.so.2` eksik diye bildiriyor

Neden: ALSA ses kitaplığı kurulu değildir; bu durum minimal Ubuntu veya Debian kurulumlarında görülebilir. Çözüm: `sudo apt install libasound2t64` komutunu çalıştırın (eski sürümlerde paketin adı `libasound2` şeklindedir), ardından Warp'ı yeniden başlatın.

### Warp "Without an account, you won't have access to Warp's AI features" diyor

Neden: oturum açmayı atladınız. Çözüm: Warp hesabınızla oturum açın; ajanlar ve diğer yapay zekâ özellikleri bunu gerektirir.

## Sorun mu yaşıyorsunuz?

Lütfen PayPerQ sitesinin sağ altındaki müşteri iletişim sohbet botu üzerinden, [Telegram kanalımızdan](https://t.me/+ZjJDTazIrV0zNDFh) veya [Discord](https://discord.gg/BmMntEShYg) üzerinden bize ulaşın.

Bu kılavuz açık kaynaklıdır. Bir adım artık çalışmıyorsa [kılavuzu GitHub'da](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-warp-with-payperq.md) açın ve düzeltme önermek için kalem simgesini kullanın ya da [bir issue açın](https://github.com/PayPerQ/ppq-integration-guides/issues); değişiklikler, bir PayPerQ bakımcısı inceledikten sonra yayına alınır.
