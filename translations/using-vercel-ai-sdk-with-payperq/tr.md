## Vercel AI SDK nedir?

AI SDK, dil modelleri üzerine uygulama geliştirmek için [Vercel](https://vercel.com) tarafından geliştirilen açık kaynaklı bir TypeScript araç setidir. `ai` paketi, `generateText` ve `streamText` gibi, model sağlayıcıları arasında aynı şekilde çalışan tek bir fonksiyon seti sunar.

Sağlayıcılar ayrı paketlerdir. `@ai-sdk/openai-compatible` paketi, SDK'yı OpenAI sohbet biçimini konuşan her hizmete bağlar; PayPerQ'ya da bu şekilde bağlanır.

## Adım Adım Kurulum

`npm` içeren güncel bir Node.js sürümüne, bir terminale ve kredisi olan bir PayPerQ hesabına ihtiyacınız var.

### 1. Bir proje klasörü oluşturun

Şu komutları çalıştırın:

```bash
mkdir payperq-ai-sdk
```

```bash
cd payperq-ai-sdk
```

```bash
npm init -y
```

```bash
npm pkg set type=module
```

Klasörde artık bir `package.json` dosyası bulunuyor.

### 2. Paketleri yükleyin

Şunu çalıştırın:

```bash
npm install ai @ai-sdk/openai-compatible
```

Çıktıda, `added` ile başlayan ve ardından bir paket sayısı gelen bir satır yer alır.

### 3. PayPerQ API anahtarınızı kaydedin

API anahtarınızı [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden kopyalayın, ardından yer tutucunun yerine kendi anahtarınızı koyarak şu komutu çalıştırın:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

Komut hiçbir şey yazdırmaz. Anahtar artık bu terminalden başlatılan programlar tarafından kullanılabilir.

> **Windows:** PowerShell'de `$env:PPQ_API_KEY = "<your PayPerQ API key>"` komutu değişkeni yalnızca geçerli pencere için ayarlar. Yeni pencerelerde de kalıcı olmasını istiyorsanız `setx PPQ_API_KEY "<your PayPerQ API key>"` komutunu çalıştırın ve yeni bir terminal açın.

### 4. Metin üretin

Proje klasöründe `hello.mjs` adlı bir dosya oluşturun ve içeriği şu olsun:

```javascript
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { generateText } from 'ai';

const payperq = createOpenAICompatible({
  name: 'payperq',
  baseURL: 'https://api.ppq.ai/v1',
  apiKey: process.env.PPQ_API_KEY,
});

const { text } = await generateText({
  model: payperq('claude-sonnet-5.5'),
  prompt: 'Say hello in one short sentence.',
});
console.log(text);
```

Çalıştırın:

```bash
node hello.mjs
```

Program, modelden tek cümlelik bir selamlama yazdırır; örneğin `Hello, it's nice to meet you!`.

### 5. Yanıtı akış olarak alın

`stream.mjs` adlı bir dosya oluşturun ve içeriği şu olsun:

```javascript
import { createOpenAICompatible } from '@ai-sdk/openai-compatible';
import { streamText } from 'ai';

const payperq = createOpenAICompatible({
  name: 'payperq',
  baseURL: 'https://api.ppq.ai/v1',
  apiKey: process.env.PPQ_API_KEY,
});

const result = streamText({
  model: payperq('gpt-6-luna'),
  prompt: 'Count from 1 to 5, one number per line.',
});
for await (const chunk of result.textStream) {
  process.stdout.write(chunk);
}
console.log();
```

Çalıştırın:

```bash
node stream.mjs
```

1'den 5'e kadar olan sayılar, model yazdıkça her seferinde bir satır olarak görünür.

Kurulum tamamlandı. `payperq` sağlayıcısı, [model listesindeki](https://ppq.ai/models) herhangi bir sohbet modeli kimliğini kabul eder; bu yüzden model değiştirmek tek kelimelik bir değişikliktir. SDK'nın `tools` seçeneği üzerinden araç çağırma da diğer sağlayıcılarda olduğu gibi çalışır. İsteklerinizi ve maliyetlerini [ppq.ai/account-activity](https://ppq.ai/account-activity) adresinde görebilirsiniz.

### Sorun Giderme

**`AI_APICallError: Unauthorized`, 401 durum koduyla.** Ne oldu: PayPerQ anahtarı tanımadı. Olası neden: anahtar eksik bir karakterle yapıştırılmış olabilir veya `PPQ_API_KEY` bu terminalde ayarlanmamış olabilir. Çözüm: anahtarı [ppq.ai/api-docs](https://ppq.ai/api-docs) adresinden yeniden kopyalayın ve 3. adımı tekrarlayın.

**`AI_APICallError`, `is not a valid model ID` ile ve 400 durum koduyla.** Ne oldu: PayPerQ'da bu ada sahip bir model yok. Olası neden: yazım hatası veya başka bir sağlayıcıya ait bir model kimliği. Çözüm: [model listesinde](https://ppq.ai/models) göründüğü şekliyle, birebir aynı kimliği kullanın.

**`SyntaxError: Cannot use import statement outside a module`.** Ne oldu: Node.js dosyayı eski bir betik biçimi olarak ele aldı. Olası neden: dosya adı `.mjs` ile bitmiyor ve 1. adımdaki `npm pkg set type=module` komutu atlanmış. Çözüm: bu komutu proje klasöründe çalıştırın veya dosyanın adını `.mjs` ile bitecek şekilde değiştirin.

## Sorun mu yaşıyorsunuz?

Lütfen PayPerQ sitesinin sağ alt köşesindeki müşteri iletişim sohbet botu üzerinden, [Telegram kanalımızdan](https://t.me/+ZjJDTazIrV0zNDFh) veya [Discord](https://discord.gg/BmMntEShYg) üzerinden bize ulaşın.

Bu rehber açık kaynaklıdır. Bir adım artık çalışmıyorsa [rehberi GitHub'da](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vercel-ai-sdk-with-payperq.md) açın ve kalem simgesini kullanarak bir düzeltme önerin ya da [bir issue açın](https://github.com/PayPerQ/ppq-integration-guides/issues); değişiklikler, bir PayPerQ bakımcısı tarafından incelendikten sonra yayına alınır.
