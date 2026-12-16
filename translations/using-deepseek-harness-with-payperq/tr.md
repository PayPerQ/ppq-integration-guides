## DeepSeek Harness nedir?

DeepSeek Harness (`dsh`), DeepSeek AI tarafından geliştirilen açık kaynaklı bir ajan altyapısıdır (agent harness). Cordis tabanlı "her şey bir eklentidir" mimarisi üzerine kuruludur ve masaüstü uygulaması olarak ya da komut satırından başlattığınız bir Web UI olarak çalışır.

Bir oturumda ajan, seçtiğiniz bir çalışma alanındaki dosyaları okuyup düzenleyebilir, komut çalıştırabilir, işleri devredebilir ve bir plan yürütebilir. Proje geliştirici önizleme aşamasındadır ve README dosyası uyumluluğu bozan değişiklikler olabileceği konusunda uyarır.

Bu rehber Web UI'yi `npx` ile başlatır ve PayPerQ'yu özel model sağlayıcısı olarak ekler; böylece ajan PayPerQ modelleri üzerinde çalışır.

## Adım Adım Kurulum

### 1. Ön koşullar

- Bir PayPerQ hesabı ve API anahtarı. [ppq.ai](https://ppq.ai) adresinde oturum açın, [ppq.ai/api-docs](https://ppq.ai/api-docs) sayfasını açın ve anahtarı "Your API Key" kutusundan kopyalayın. Daha fazla anahtarı [ppq.ai/api-keys](https://ppq.ai/api-keys) adresinden oluşturabilirsiniz.
- Node.js 24.22.3 veya üzeri ya da 26.13.1 veya üzeri. Bunlar, `@deepseek-ai/dsh` paketinin npm üzerinde `engines` alanında listelediği sürümlerdir.

Node.js sürümünüzü bir terminalde şu komutu çalıştırarak kontrol edin:

```bash
node -v
```

Çıktı `v24.22.3` veya daha yüksek (ya da `v26.13.1` veya daha yüksek) olmalıdır.

> **Not:** DeepSeek Harness'in güvenlik bildirimi, modelin ürettiği komutları çalıştırabildiğini belirtir ve gereken en düşük yetkilerle, tek kullanımlık bir sanal makine, konteyner ya da ayrılmış bir ortam kullanılmasını önerir.

### 2. DeepSeek Harness'i başlatın

Ajanın üzerinde çalışmasını istediğiniz projenin klasöründe bir terminal açın, ardından şu komutu çalıştırın:

```bash
npx @deepseek-ai/dsh web --no-open
```

1. **Ok to proceed? (y)** npx, `@deepseek-ai/dsh` paketini yüklemeyi önerir. `y` yazıp Enter'a basın.
   ![npx, @deepseek-ai/dsh paketini yüklemeyi soruyor](/blog-images/using-deepseek-harness-with-payperq/01-npx-proceed-prompt.png)
2. Sunucu başlar ve `dsh web: http://127.0.0.1:3080/?token=...` gibi bir satır yazdırır. Bu terminali açık bırakın.
   ![dsh Web UI adresini yazdırıyor](/blog-images/using-deepseek-harness-with-payperq/02-server-started.png)

Yazdırılan adresi tarayıcınızda açın.

> **İpucu:** `--no-open` olmadan, README'ye göre komut yerel başlatmada Web UI'yi varsayılan tarayıcınızda açar.

### 3. Karşılama pencerelerini kapatın

1. **Preview Notice.** **Continue** düğmesine tıklayın.
   ![Preview Notice penceresi](/blog-images/using-deepseek-harness-with-payperq/04-preview-notice.png)
2. **Get started.** Pencere, bir DeepSeek hesabı için **Add API Key** veya **Sign in** seçeneklerini sunar. **Add API Key** düğmesine, ardından bir sonraki pencerede **Configure later** düğmesine tıklayın. PayPerQ'yu bir sonraki adımda ekleyeceksiniz.
   ![Get started penceresi](/blog-images/using-deepseek-harness-with-payperq/05-get-started-dialog.png)

> **Not:** Bir bildirimde "Unable to create default workspace. Use Choose workspace to select a folder." yazıyorsa bunu yok sayın: çalışma alanını 5. adımda seçeceksiniz.

### 4. PayPerQ'yu model sağlayıcısı olarak ekleyin

Bu adımda Web UI'yi kullanın. Girdiğiniz anahtar DeepSeek Harness tarafından saklanır (belgelerine göre anahtarlar yalnızca yazılabilir ve `$DSH_HOME/.credentials.yaml` içinde tutulur), bu yüzden bir ortam değişkenine gerek yoktur.

1. Sol kenar çubuğunun altındaki **More** düğmesine, ardından **Settings** seçeneğine tıklayın.
   ![Settings seçeneğini içeren More menüsü](/blog-images/using-deepseek-harness-with-payperq/07-settings-menu.png)
2. **Models** bölümünü açın, ardından **Add model provider** düğmesine tıklayın.
3. Kartı **Custom model API** sekmesine geçirin ve alanları doldurun:
   - **Provider ID:** `payperq`
   - **Display name:** `PayPerQ`
   - **API protocol:** **OpenAI Chat Completions**
   - **Base URL:** `https://api.ppq.ai/v1`
   - **API key:** `<your PayPerQ API key>` (alan maskelidir)
   ![Doldurulmuş Custom model API formu](/blog-images/using-deepseek-harness-with-payperq/09-custom-form-filled.png)
4. **Models** altında **Fetch available models** düğmesine tıklayın. Tüm modellerin işaretli olduğu, aranabilir bir PayPerQ kataloğu listesi açılır.
5. **Deselect all** düğmesine tıklayın, arama kutusuna `deepseek-v4-flash` yazın ve `deepseek/deepseek-v4-flash` öğesini işaretleyin.
   ![deepseek/deepseek-v4-flash işaretli Choose models listesi](/blog-images/using-deepseek-harness-with-payperq/10-choose-models.png)
6. **Update list** düğmesine tıklayın. Form artık `deepseek/deepseek-v4-flash` ("DeepSeek V4 Flash 0423") modelini listeler.
7. **Create provider** düğmesine tıklayın. Models sayfasında DeepSeek API kartının yanında **Custom** etiketiyle **PayPerQ** listelenir.
   ![Models sayfasında listelenen PayPerQ](/blog-images/using-deepseek-harness-with-payperq/12-provider-created.png)

> **Not:** `deepseek/deepseek-v4-flash` modeli, bu yazının hazırlandığı sırada 1M girdi tokeni başına $0.09495 ve 1M çıktı tokeni başına $0.1899 tutarındadır. Güncel fiyatlar için [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresine bakın.

> **Not:** Model bir örnektir. PayPerQ modellerinin tam listesi [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresindedir. DeepSeek Harness bu kataloğu **Fetch available models** ile okur; listesinde `id` işaretlediğiniz model adıdır, katalogdaki `name` ise model seçicide gösterilen etikettir. Bir model kimliğini **Add model** ile elle de ekleyebilirsiniz.

### 5. Bir çalışma alanı seçin

Bir çalışma alanı seçilene kadar oturum kutusu kullanılamaz durumda kalır.

1. Settings'i kapatın, ardından mesaj kutusunun üstündeki **Choose workspace** düğmesine tıklayın.
2. **Select Workspace Directory** penceresinde proje klasörünüze tıklayın, ardından **Open** düğmesine tıklayın.
   ![Select Workspace Directory penceresi](/blog-images/using-deepseek-harness-with-payperq/13-select-workspace.png)

### 6. PayPerQ modelini seçin

Mesaj kutusunun sağ altındaki **Select model** düğmesine tıklayın. Listede **DeepSeek V4 Flash 0423** modelini içeren bir **PayPerQ** grubu görünür. Ona tıklayın.

![PayPerQ ve DeepSeek V4 Flash 0423'ü gösteren model seçici](/blog-images/using-deepseek-harness-with-payperq/14-model-picker.png)

Düğme artık **DeepSeek V4 Flash 0423** yazar. Bir modeli seçmek, onu yeni oturumlar için varsayılan model de yapar.

### 7. Bir test istemi gönderin

Çalışma alanı klasörünüzde tek satırlık metin içeren `hello.txt` adında bir dosya oluşturun. Ardından mesaj kutusuna şu istemi yazıp Enter'a basın:

```text
Read hello.txt and tell me what it says.
```

Ajan dosyayı okur ve yanıt, dosyadaki metni alıntılar; yanıtın üstünde "Completed" yazar.

![Ajan hello.txt dosyasını okuyup yanıtlıyor](/blog-images/using-deepseek-harness-with-payperq/15-test-answer.png)

Kurulum tamamlandı. Her isteğin maliyetini [PayPerQ hesap etkinliği sayfanızdan](https://ppq.ai/account-activity) kontrol edin. Başka bir model kullanmak için PayPerQ sağlayıcısını düzenleyerek **Settings → Models** altında ekleyin ve model seçicide seçin.

### Sorun giderme

**Bir istem gönderdikten sonra `Cannot find module '.../node_modules/openai/index.mjs'` (`PI_AI_ERROR` ile).** Ne oldu: tur, DeepSeek Harness'ten hiçbir istek çıkmadan başarısız oldu. Olası neden: yarıda kesilen bir `npx` kurulumu, npm önbelleğinde eksik bir paket bıraktı. Çözüm: sunucuyu Ctrl+C ile durdurun, npm önbellek dizininizdeki `_npx` klasörünü silin, `npx @deepseek-ai/dsh web --no-open` komutunu yeniden çalıştırın ve yeni adresi açın.

**Fetch available models 401 döndürüyor.** Ne oldu: uç nokta anahtarı reddetti. Olası neden: anahtar yanlış yazılmış veya iptal edilmiş. Çözüm: anahtarı [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden yeniden yapıştırın. DeepSeek Harness belgeleri, keşfin bir bearer anahtarıyla `GET {baseURL}/models` isteği gönderdiğini belirtir; liste boş kalırsa model kimliğini **Add model** ile elle ekleyin.

**`UNKNOWN_MODEL`.** Ne oldu: seçilen model yapılandırılmamış. Çözüm: model seçicide yapılandırılmış bir model seçin veya eksik modeli PayPerQ sağlayıcısına ekleyin (DeepSeek Harness belgeleri).

**Mesaj kutusunda "Select model" yazıyor ve girdi kabul etmiyor.** Ne oldu: varsayılan model ayarlı değil veya sağlayıcısı silinmiş (DeepSeek Harness belgeleri). Çözüm: model seçicide bir model seçin.

## Sorun mu yaşıyorsunuz?

Lütfen bizimle PayPerQ sitesinin sağ altındaki müşteri iletişim sohbet botu, [Telegram kanalımız](https://t.me/+ZjJDTazIrV0zNDFh) veya [Discord](https://discord.gg/BmMntEShYg) üzerinden iletişime geçin.

Bu rehber açık kaynaklıdır. Bir adım artık çalışmıyorsa [GitHub'daki rehberi](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-deepseek-harness-with-payperq.md) açıp kalem simgesiyle bir düzeltme önerin veya [bir issue açın](https://github.com/PayPerQ/ppq-integration-guides/issues); değişiklikler bir PayPerQ bakımcısı inceledikten sonra yayına alınır.
