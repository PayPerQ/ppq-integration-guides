## OpenHands nedir?

OpenHands, yapay zekâ kodlama ajanlarını gerçek mühendislik işlerinde çalıştırmak için kullanılan açık bir platformdur. [Belgelerine](https://docs.openhands.dev/overview/introduction.md) göre ajanları sohbetlerde çalıştırabilir, zamanlamalar ve olaylarla otomatikleştirebilir, skill'ler, eklentiler ve MCP sunucularıyla genişletebilir ve istediğiniz LLM'i kullanabilirsiniz.

Agent Canvas, kendi makinenizde çalıştırdığınız, ücretsiz ve açık kaynaklı OpenHands çalışma alanıdır. Tarayıcıda açar, çalışma alanı olarak bir klasör seçer ve o klasördeki dosyaları okuyup düzenleyebilen OpenHands ajanıyla sohbet edersiniz. Bu rehber Agent Canvas'ı npm ile kurar ve ajanını PayPerQ'ya bağlar.

## Adım Adım Kurulum

### 1. Ön koşulları kontrol edin

Şunlara ihtiyacınız var:

- Bir PayPerQ hesabı ve API anahtarı. Anahtarı [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden kopyalayın.
- Node.js 24 veya üzeri ve [`uv`](https://docs.astral.sh/uv/getting-started/installation/). OpenHands belgelerine göre yerel ajan sunucusu çalışma zamanı `uv` kullanır.
- macOS, Linux veya PowerShell ya da WSL2 ile Windows; OpenHands belgelerinin npm kurulumu için belirttiği ortamlar bunlardır.

Node.js'i kontrol etmek için bir komut çalıştırın:

```bash
node --version
```

Yazdırılan sürüm `v24` veya daha yüksek bir sayıyla başlar.

`uv` kurulumunu kontrol etmek için bir komut çalıştırın:

```bash
uv --version
```

`uv 0.13.15` gibi bir sürüm yazdırır.

### 2. Agent Canvas'ı kurun

Paketi global olarak kurmak için bir komut çalıştırın:

```bash
npm install -g @openhands/agent-canvas
```

npm, `added 468 packages` gibi bir satırla biter.

> **Not:** npm, paket sayısından sonra `install-scripts` uyarıları yazdırabilir. Paket kurulmuştur.

### 3. Agent Canvas'ı başlatın

Yerel yığının tamamını başlatmak için bir komut çalıştırın:

```bash
agent-canvas
```

Terminal, `Agent Canvas + Automation Stack` başlıklı ve `Main UI: http://localhost:8000/` içeren bir kutu yazdırır. İlk başlatmada bazı bağımlılıklar indirilir, bu yüzden bir dakika sürebilir.

![Ana arayüz adresini gösteren Agent Canvas başlangıç bannerı](/blog-images/using-openhands-with-payperq/02-agent-canvas-start.png)

Agent Canvas'ı kullandığınız sürece bu terminali açık tutun. Tarayıcınızda `http://localhost:8000` adresini açın.

### 4. Test için bir klasör oluşturun

Ev klasörünüzde `project` adlı bir klasör ve içinde yalnızca şu satırı içeren `hello.txt` adlı bir metin dosyası oluşturun:

```text
The PayPerQ test file says: pineapple-42
```

Bu klasörü 6. adımda çalışma alanı olarak seçeceksiniz; 8. adımdaki test istemi ise ajandan bu dosyayı okumasını isteyecek.

### 5. İlk çalıştırma kurulumunda PayPerQ'yu ekleyin

Agent Canvas'ı ilk açtığınızda bir kurulum sihirbazı görünür. Sorularını sırayla yanıtlayın:

1. **Help improve OpenHands.** Ekran, anonim kullanım verisi gönderilip gönderilmeyeceğini sorar ve onay kutusu işaretlidir. Kutuyu işaretli bırakın veya temizleyin, ardından **Confirm preferences**'a tıklayın.
2. **Choose your agent.** **OpenHands** seçilidir. **Next**'e tıklayın.
3. **Set up your LLM.** Form **Basic** sekmesinde açılır. **Advanced** sekmesine tıklayın.
   ![Advanced sekmesinin seçili olduğu Set up your LLM ekranı](/blog-images/using-openhands-with-payperq/05-set-up-llm-advanced-empty.png)
4. **Authentication.** **API key** seçeneğini olduğu gibi bırakın.
5. **Custom Model.** Metni `openai/moonshotai/kimi-k3.1-pro` ile değiştirin.
6. **Base URL.** `https://api.ppq.ai/v1` yazın.
7. **API Key.** `<your PayPerQ API key>` yapıştırın. Alan anahtarı değil, noktaları gösterir.
   ![PayPerQ modeli, temel URL ve maskelenmiş API anahtarıyla doldurulmuş Advanced sekmesi](/blog-images/using-openhands-with-payperq/06-set-up-llm-advanced-filled.png)
8. **Next**'e tıklayın.
9. **Say hello.** Son ekran bir ilk mesaj ve iş akışı şablonları sunar. **Close**'a tıklayın. İlk mesajınızı 8. adımda göndereceksiniz.

Ana ekran, "What do you want to work on?" metniyle görünür.

![Agent Canvas ana ekranı](/blog-images/using-openhands-with-payperq/08-home-screen.png)

> **Not:** Model kimliği iki bölümden oluşur. `openai/`, Agent Canvas'a OpenAI uyumlu bir uç noktayla konuşmasını söyler. `moonshotai/kimi-k3.1-pro` ise modelin [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresindeki PayPerQ kataloğunda yer alan `id` değeridir.

> **Not:** Katalog JSON'unda `id` alanı, `openai/` sonrasındaki kısımdır; `pricing` ve `supported_parameters` alanlarını kontrol edin. `kimi-k3.1-pro` bir örnektir; `supported_parameters` içinde `tools` listeleyen her katalog modeli aynı şekilde kullanılabilir.

> **Not:** Yazıldığı sırada `moonshotai/kimi-k3.1-pro`, 1M girdi token'ı için $2.11 ve 1M çıktı token'ı için $10.55 tutarındadır. Güncel fiyatlar için [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresine bakın.

### 6. Çalışma alanını seçin

Ajan, çalışma alanı olarak açtığınız klasörde çalışır. Bir menü öğesi seçin ve iletişim kutularını sırayla yanıtlayın:

1. Ana ekranda mesaj kutusunun altındaki **Open Workspace**'e tıklayın.
2. **Open Workspace** iletişim kutusunda **Select a workspace** listesini açın ve **+ Add Workspace**'i seçin.
3. **Add workspaces** iletişim kutusunda, 4. adımdaki `project` klasörünü açmak için çift tıklayın.
   ![Ev klasöründeki klasörleri listeleyen Add workspaces iletişim kutusu](/blog-images/using-openhands-with-payperq/09-add-workspace-dialog.png)
4. **Add this directory**'ye tıklayın.
5. **Open Workspace**'e döndüğünüzde liste artık `project` öğesini gösterir. Onu seçin ve **Confirm**'e tıklayın.

Mesaj kutusunun altında bir `project` etiketi belirir.

![Proje çalışma alanının seçili olduğu ana ekran](/blog-images/using-openhands-with-payperq/10-workspace-selected.png)

### 7. Etkin modeli kontrol edin

Mesaj kutusunun içindeki model adına (`kimi-k3.1-pro`) tıklayın. Sağda **LLM PROFILE** bulunan bir menü açılır. Menüde `kimi-k3.1-pro` listelenmeli, altında `openai/moonshotai/kimi-k3.1-pro` ve bir onay işareti görünmelidir.

![openai/upstage/solar-mini-4-5 ile solar-mini-4-5 profilini listeleyen model menüsü](/blog-images/using-openhands-with-payperq/11-llm-profile-check.png)

Menüyü kapatmak için Escape tuşuna basın.

### 8. Bir test istemi gönderin

Mesaj kutusuna tıklayın, şu istemi yazın ve göndermek için ok düğmesine basın:

```text
Read the file hello.txt and tell me exactly what it says.
```

Bir sohbet açılır. Ajan bir `Read hello.txt` eylemi gösterir ve `The PayPerQ test file says: pineapple-42` satırıyla yanıt verir.

![Ajanın hello.txt dosyasını okuyup içeriğiyle yanıt verdiği sohbet](/blog-images/using-openhands-with-payperq/13-test-answer.png)

Kurulum tamamlandı: OpenHands, PayPerQ üzerinden yanıt veriyor. İsteklerin maliyetini [ppq.ai/account-activity](https://ppq.ai/account-activity) adresinden kontrol edin.

> **İpucu:** Farklı bir PayPerQ modeli kullanmak için **Agents**'ı açın, `default` profilinde **Edit**'e tıklayın, LLM profilinin yanındaki kaleme tıklayın ve **Advanced** sekmesinde **Custom Model**'i değiştirin. OpenHands belgeleri, "uzun süren veya yüksek riskli görevler için karşılayabileceğiniz en güçlü modeli" kullanmanızı önerir.

### Sorun Giderme

**Kurulumdan sonra `agent-canvas: command not found`.** Ne oldu: kabuk, npm'in kurduğu komutu bulamıyor. Olası neden: terminal kurulumdan önce açılmış veya npm'in global `bin` dizini `PATH` içinde değil. Çözüm: yeni bir terminal açın ve `agent-canvas` komutunu tekrar çalıştırın.

**Başlatma başarısız oluyor ve `uv` veya `uvx` ifadesini anıyor.** Ne oldu: Agent Canvas, yerel ajan sunucusunu çalıştırmak için `uv` kullanır. Olası neden: `uv` kurulu değil. Çözüm: onu [uv kurulum kılavuzundan](https://docs.astral.sh/uv/getting-started/installation/) kurun, yeni bir terminal açın, `uv --version` komutunu kontrol edin ve `agent-canvas` komutunu tekrar çalıştırın.

**Başlatma, 8000 numaralı bağlantı noktasının zaten kullanımda olduğunu söylüyor.** Ne oldu: başka bir program bu bağlantı noktasını kullanıyor. Çözüm: `agent-canvas --port 3000` komutunu çalıştırın ve `http://localhost:3000` adresini açın.

**Bir sohbet, ajan yanıt vermeden önce kimlik doğrulama veya model hatasıyla başarısız oluyor.** Ne oldu: LLM profili, PayPerQ'nun veya Agent Canvas'ın reddettiği bir istek gönderdi. Olası neden: API anahtarı eksik veya yanlış yazılmış, model kimliği `openai/` ile başlamıyor veya Base URL yanlış. Çözüm: **Agents**'ı açın, `default` profilinde **Edit**'e tıklayın, LLM profilinin yanındaki kaleme tıklayın ve **Custom Model** (`openai/moonshotai/kimi-k3.1-pro`), **Base URL** (`https://api.ppq.ai/v1`) ile [ppq.ai/api-docs](https://ppq.ai/api-docs) adresindeki anahtarı kontrol edin. Kaydettikten sonra yeni bir sohbet başlatın.

**`LLM Provider NOT provided`.** Ne oldu: model adında sağlayıcı bilgisi yok. Olası neden: **Custom Model** değerinde `openai/` öneki eksik. Çözüm: değeri `openai/` ve ardından PayPerQ model kimliği olacak şekilde ayarlayın, örneğin `openai/moonshotai/kimi-k3.1-pro`.

## Sorun mu yaşıyorsunuz?

Lütfen bizimle PayPerQ sitesinin sağ altındaki müşteri iletişim sohbet botu üzerinden, [Telegram kanalımızdan](https://t.me/+ZjJDTazIrV0zNDFh) veya [Discord](https://discord.gg/BmMntEShYg) üzerinden iletişime geçin.

Bu rehber açık kaynaklıdır. Bir adım artık çalışmıyorsa [GitHub'daki rehberi](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-openhands-with-payperq.md) açın ve düzeltme önermek için kalem simgesini kullanın ya da [bir issue açın](https://github.com/PayPerQ/ppq-integration-guides/issues); değişiklikler bir PayPerQ yöneticisi incelemesinden sonra yayına alınır.
