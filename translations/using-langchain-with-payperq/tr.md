## LangChain nedir?

[LangChain](https://www.langchain.com), dil modelleri üzerine uygulama geliştirmek için kullanılan açık kaynaklı bir çerçevedir. İstemler, sohbet modelleri, araçlar ve çıktı ayrıştırıcıları gibi ortak yapı taşları sunar; bunları zincirler ve ajanlar halinde birbirine bağlarsınız. Hem Python hem de JavaScript için kullanılabilir.

LangChain, model sağlayıcılarıyla entegrasyon paketleri üzerinden iletişim kurar. OpenAI entegrasyonu olan `langchain-openai` özel bir temel URL kabul eder ve PayPerQ'ya bu sayede bağlanır. Bu rehberde Python kullanılmaktadır.

## Adım Adım Kurulum

`pip` yüklü Python 3'e, bir terminale ve kredisi olan bir PayPerQ hesabına ihtiyacınız var.

### 1. Bir proje klasörü oluşturun

Bir klasör ve içinde bir sanal ortam oluşturmak için şu komutları çalıştırın:

```bash
mkdir payperq-langchain
```

```bash
cd payperq-langchain
```

```bash
python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

Komut satırınız artık `(.venv)` ile başlar.

> **Windows:** PowerShell'de ortamı `source` komutu yerine `.venv\Scripts\Activate.ps1` ile etkinleştirin.

### 2. LangChain'in OpenAI entegrasyonunu yükleyin

Şunu çalıştırın:

```bash
pip install langchain-openai
```

Çıktıda `Successfully installed` ile başlayan ve içinde `langchain-openai` yer alan bir satır bulunur.

### 3. PayPerQ API anahtarınızı kaydedin

API anahtarınızı [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden kopyalayın, ardından yer tutucunun yerine anahtarınızı yazarak şu komutu çalıştırın:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Komut hiçbir şey yazdırmaz. Anahtar artık bu terminalden başlatılan programlar tarafından kullanılabilir.

> **Windows:** PowerShell'de `$env:PPQ_API_KEY = "<your PayPerQ API key>"` değişkeni yalnızca geçerli pencere için ayarlar. Yeni pencerelerde de kalıcı olmasını istiyorsanız `setx PPQ_API_KEY "<your PayPerQ API key>"` komutunu çalıştırın ve yeni bir terminal açın.

### 4. Bir modeli çağırın

Proje klasöründe `hello.py` adlı bir dosya oluşturun ve içeriğini şöyle yazın:

```python
import os
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="claude-sonnet-5.5",
    base_url="https://api.ppq.ai/v1",
    api_key=os.environ["PPQ_API_KEY"],
)

response = llm.invoke("Say hello in one short sentence.")
print(response.content)
```

Çalıştırın:

```bash
python hello.py
```

Program, modelden tek cümlelik bir selamlama yazdırır; örneğin `Hello, it's nice to meet you!`.

> **Not:** PayPerQ, Claude ve açık modeller dahil tüm modelleri OpenAI sohbet biçiminde sunduğu için `ChatOpenAI`, PayPerQ'daki her sohbet modeli için doğru sınıftır.

> **İpucu:** Temel URL olmadan `ChatOpenAI` oluşturan mevcut bir programda kod değişikliği gerekmez. Programı başlatan ortamda `OPENAI_BASE_URL` değerini `https://api.ppq.ai/v1` olarak, `OPENAI_API_KEY` değerini ise PayPerQ anahtarınız olarak ayarlayın.

> **Alternatif:** JavaScript için LangChain'de, `@langchain/openai` içinden `ChatOpenAI` oluştururken adresi `configuration: { baseURL: 'https://api.ppq.ai/v1' }` olarak iletin.

### 5. Akış yapan bir zincir oluşturun

`chain.py` adlı bir dosya oluşturun ve içeriğini şöyle yazın:

```python
import os
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-6-luna",
    base_url="https://api.ppq.ai/v1",
    api_key=os.environ["PPQ_API_KEY"],
)

prompt = ChatPromptTemplate.from_template("Translate to {language}: {text}")
chain = prompt | llm | StrOutputParser()

for chunk in chain.stream({"language": "Spanish", "text": "Good morning, friend."}):
    print(chunk, end="", flush=True)
print()
```

Çalıştırın:

```bash
python chain.py
```

Program, İspanyolca çeviriyi, `Buenos días, amigo.`, model yazdıkça ekrana yazdırır.

Kurulum tamamlandı. Aynı `llm` nesnesi LangChain'in araçları ve ajanlarıyla da çalışır; koddaki model kimliği yerine [model listesindeki](https://ppq.ai/models) herhangi bir sohbet modeli kimliğini kullanabilirsiniz. İsteklerinizi ve maliyetlerini [ppq.ai/account-activity](https://ppq.ai/account-activity) sayfasında görebilirsiniz.

### Sorun Giderme

**`Error code: 401` ile bir kimlik doğrulama hatası.** Ne oldu: PayPerQ anahtarı tanımadı. Olası neden: anahtar eksik bir karakterle yapıştırılmış olabilir ya da `PPQ_API_KEY` bu terminalde ayarlı değildir. Çözüm: anahtarı [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden yeniden kopyalayın ve 3. adımı tekrarlayın.

**`Error code: 400` ile `is not a valid model ID`.** Ne oldu: PayPerQ'da bu adda bir model yok. Olası neden: yazım hatası ya da başka bir sağlayıcıya ait bir model kimliği. Çözüm: [model listesinde](https://ppq.ai/models) göründüğü haliyle birebir bir kimlik kullanın.

**`KeyError: 'PPQ_API_KEY'`.** Ne oldu: program anahtarı ortamda bulamadı. Olası neden: program, değişkenin tanımlı olmadığı yeni bir terminalde çalışıyor. Çözüm: 3. adımı programı çalıştırdığınız terminalde tekrarlayın.

## Sorun mu yaşıyorsunuz?

Lütfen PayPerQ sitesinin sağ altındaki müşteri iletişim sohbet botu aracılığıyla, [Telegram kanalımızdan](https://t.me/+ZjJDTazIrV0zNDFh) veya [Discord](https://discord.gg/BmMntEShYg) üzerinden bize ulaşın.

Bu rehber açık kaynaklıdır. Bir adım artık çalışmıyorsa [GitHub'daki rehberi](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-langchain-with-payperq.md) açın ve düzeltme önermek için kalem simgesini kullanın ya da [bir issue açın](https://github.com/PayPerQ/ppq-integration-guides/issues); değişiklikler bir PayPerQ bakım sorumlusu tarafından incelendikten sonra yayına alınır.
