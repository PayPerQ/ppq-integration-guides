## Anthropic SDK nedir?

Anthropic SDK, [Anthropic](https://www.anthropic.com)'in Messages API'si için sunduğu resmi istemci kütüphanesidir. Python için `anthropic`, TypeScript ve JavaScript için `@anthropic-ai/sdk` adıyla yayımlanır; istekleri, akışı (streaming), yeniden denemeleri ve tipli yanıtları sizin yerinize yönetir.

PayPerQ aynı Messages API'sini `https://api.ppq.ai` adresinde sunar. Bu nedenle SDK için yazılmış kod, temel URL (base URL) ve API anahtarı değiştirildiğinde PayPerQ üzerinde çalışır. Bu rehberde Python kullanılmaktadır.

## Adım Adım Kurulum

`pip` kurulu Python 3'e, bir terminale ve kredisi olan bir PayPerQ hesabına ihtiyacınız var.

### 1. Bir proje klasörü oluşturun

Bir klasör ve içinde bir sanal ortam oluşturmak için şu komutları çalıştırın:

```bash
mkdir payperq-anthropic
```

```bash
cd payperq-anthropic
```

```bash
python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

Komut isteminiz (prompt) artık `(.venv)` ile başlar.

> **Windows:** PowerShell'de ortamı, `source` komutu yerine `.venv\Scripts\Activate.ps1` ile etkinleştirin.

### 2. SDK'yı yükleyin

Şunu çalıştırın:

```bash
pip install anthropic
```

Çıktıda `Successfully installed` ile başlayan ve `anthropic` içeren bir satır bulunur.

### 3. PayPerQ API anahtarınızı saklayın

API anahtarınızı [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden kopyalayın, ardından yer tutucu yerine anahtarınızı koyarak şu komutu çalıştırın:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Komut hiçbir şey yazdırmaz. Anahtar artık bu terminalden başlatılan programlar tarafından kullanılabilir.

> **Windows:** PowerShell'de `$env:PPQ_API_KEY = "<your PayPerQ API key>"` değişkeni yalnızca geçerli pencere için ayarlar. Yeni pencerelerde de kalıcı olmasını istiyorsanız `setx PPQ_API_KEY "<your PayPerQ API key>"` komutunu çalıştırın ve yeni bir terminal açın.

### 4. Bir mesaj gönderin

Proje klasöründe `hello.py` adında bir dosya oluşturun ve içeriği şu olsun:

```python
import os
from anthropic import Anthropic

client = Anthropic(
    base_url="https://api.ppq.ai",
    api_key=os.environ["PPQ_API_KEY"],
)

message = client.messages.create(
    model="claude-sonnet-5.5",
    max_tokens=200,
    messages=[{"role": "user", "content": "Say hello in one short sentence."}],
)
print(message.content[0].text)
```

Çalıştırın:

```bash
python hello.py
```

Program, modelden tek cümlelik bir selamlama yazdırır; örneğin `Hello, nice to meet you!`.

> **Not:** Temel URL'nin sonunda `/v1` yoktur. SDK, `/v1/messages` kısmını kendisi ekler.

> **Alternatif:** TypeScript SDK aynı iki ayarı alır: `new Anthropic({ baseURL: 'https://api.ppq.ai', apiKey: process.env.PPQ_API_KEY })`.

> **İpucu:** İstemciyi `Anthropic()` ile oluşturan mevcut bir programda kod değişikliği gerekmez. Programı başlatan ortamda `ANTHROPIC_BASE_URL` değerini `https://api.ppq.ai` olarak, `ANTHROPIC_API_KEY` değerini de PayPerQ anahtarınız olarak ayarlayın.

### 5. Yanıtı akış olarak alın

`stream.py` adında bir dosya oluşturun ve içeriği şu olsun:

```python
import os
from anthropic import Anthropic

client = Anthropic(
    base_url="https://api.ppq.ai",
    api_key=os.environ["PPQ_API_KEY"],
)

with client.messages.stream(
    model="claude-sonnet-5.5",
    max_tokens=300,
    messages=[{"role": "user", "content": "Count from 1 to 5, one number per line."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
print()
```

Çalıştırın:

```bash
python stream.py
```

1'den 5'e kadar olan sayılar, model yazdıkça satır satır görünür.

Kurulum tamamlandı. Başka bir Claude modeli kullanmak için `claude-sonnet-5.5` değerini [model listesinden](https://ppq.ai/models) bir kimlikle değiştirin; örneğin `claude-opus-5.5`. İsteklerinizi ve maliyetlerini [ppq.ai/account-activity](https://ppq.ai/account-activity) sayfasında görebilirsiniz.

### Sorun Giderme

**`NotFoundError: 404`, `Cannot POST /v1/v1/messages` ile birlikte.** Ne oldu: İstek var olmayan bir yola gitti. Olası neden: Temel URL `/v1` ile bitiyor. Çözüm: Temel URL'yi `https://api.ppq.ai` olarak ayarlayın ve sonuna hiçbir şey eklemeyin.

**`AuthenticationError: 401 API key not found or has been revoked`.** Ne oldu: PayPerQ anahtarı tanımadı. Olası neden: Anahtar eksik bir karakterle yapıştırılmış olabilir veya `PPQ_API_KEY` bu terminalde ayarlı değil. Çözüm: Anahtarı [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden yeniden kopyalayın ve 3. adımı tekrarlayın.

**`BadRequestError: 400`, `is not a valid model ID` ile birlikte.** Ne oldu: PayPerQ'da bu ada sahip bir model yok. Olası neden: Yazım hatası veya başka bir sağlayıcıya ait bir model kimliği. Çözüm: [model listesinde](https://ppq.ai/models) göründüğü haliyle, birebir aynı kimliği kullanın.

**`KeyError: 'PPQ_API_KEY'`.** Ne oldu: Program, anahtarı ortamda bulamadı. Olası neden: Program, bu değişkenin tanımlı olmadığı yeni bir terminalde çalışıyor. Çözüm: Programı çalıştırdığınız terminalde 3. adımı tekrarlayın.

## Sorun mu yaşıyorsunuz?

Lütfen PayPerQ sitesinin sağ alt köşesindeki müşteri iletişim sohbet botu üzerinden, [Telegram kanalımızdan](https://t.me/+ZjJDTazIrV0zNDFh) veya [Discord](https://discord.gg/BmMntEShYg) üzerinden bizimle iletişime geçin.

Bu rehber açık kaynaklıdır. Bir adım artık çalışmıyorsa [GitHub'daki rehberi](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-anthropic-sdk-with-payperq.md) açıp kalem simgesiyle bir düzeltme önerebilir veya [bir issue açabilirsiniz](https://github.com/PayPerQ/ppq-integration-guides/issues). Değişiklikler, bir PayPerQ bakımcısı tarafından incelendikten sonra yayına alınır.
