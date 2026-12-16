## Vercel AI SDK क्या है?

AI SDK, [Vercel](https://vercel.com) का ओपन-सोर्स TypeScript टूलकिट है, जो भाषा मॉडलों पर आधारित एप्लिकेशन बनाने के लिए है। इसका `ai` पैकेज आपको फ़ंक्शनों का एक ही सेट देता है, जैसे `generateText` और `streamText`, जो सभी मॉडल प्रदाताओं (providers) पर एक जैसे काम करते हैं।

प्रदाता अलग-अलग पैकेज होते हैं। `@ai-sdk/openai-compatible` पैकेज SDK को ऐसी किसी भी सेवा से जोड़ता है जो OpenAI चैट फ़ॉर्मेट समझती है, और इसी तरह यह PayPerQ से जुड़ता है।

## चरण-दर-चरण सेटअप

आपको `npm` वाला Node.js का हालिया रिलीज़, एक टर्मिनल, और क्रेडिट वाला PayPerQ खाता चाहिए।

### 1. प्रोजेक्ट फ़ोल्डर बनाएँ

ये कमांड चलाएँ:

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

अब फ़ोल्डर में एक `package.json` फ़ाइल है।

### 2. पैकेज इंस्टॉल करें

चलाएँ:

```bash
npm install ai @ai-sdk/openai-compatible
```

आउटपुट में एक पंक्ति होती है जो `added` से शुरू होती है और उसके बाद पैकेजों की संख्या आती है।

### 3. अपनी PayPerQ API कुंजी सहेजें

[ppq.ai/api-docs](https://ppq.ai/api-docs) से अपनी API कुंजी कॉपी करें, फिर प्लेसहोल्डर की जगह अपनी कुंजी डालकर यह कमांड चलाएँ:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

यह कमांड कुछ भी प्रिंट नहीं करता। कुंजी अब इसी टर्मिनल से शुरू किए गए प्रोग्रामों के लिए उपलब्ध है।

> **Windows:** PowerShell में `$env:PPQ_API_KEY = "<your PayPerQ API key>"` वेरिएबल को केवल मौजूदा विंडो के लिए सेट करता है। इसे नई विंडो में भी बनाए रखने के लिए `setx PPQ_API_KEY "<your PayPerQ API key>"` चलाएँ और नया टर्मिनल खोलें।

### 4. टेक्स्ट जनरेट करें

प्रोजेक्ट फ़ोल्डर में `hello.mjs` नाम की फ़ाइल बनाएँ और उसमें यह सामग्री रखें:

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

इसे चलाएँ:

```bash
node hello.mjs
```

प्रोग्राम मॉडल की ओर से एक वाक्य का अभिवादन प्रिंट करता है, जैसे `Hello, it's nice to meet you!`।

### 5. उत्तर को स्ट्रीम करें

`stream.mjs` नाम की फ़ाइल बनाएँ और उसमें यह सामग्री रखें:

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

इसे चलाएँ:

```bash
node stream.mjs
```

1 से 5 तक की संख्याएँ मॉडल के लिखते ही एक-एक पंक्ति करके दिखाई देती हैं।

सेटअप पूरा हो गया। `payperq` प्रदाता [मॉडल सूची](https://ppq.ai/models) का कोई भी चैट मॉडल ID स्वीकार करता है, इसलिए मॉडल बदलने के लिए बस एक शब्द बदलना होता है, और SDK के `tools` विकल्प के ज़रिए टूल कॉलिंग भी अन्य प्रदाताओं की तरह ही काम करती है। आपके अनुरोध और उनकी लागत [ppq.ai/account-activity](https://ppq.ai/account-activity) पर सूचीबद्ध होते हैं।

### समस्या निवारण

**`AI_APICallError: Unauthorized`, स्टेटस कोड 401 के साथ।** क्या हुआ: PayPerQ ने कुंजी को नहीं पहचाना। संभावित कारण: कुंजी पेस्ट करते समय कोई अक्षर छूट गया, या इस टर्मिनल में `PPQ_API_KEY` सेट नहीं है। समाधान: [ppq.ai/api-docs](https://ppq.ai/api-docs) से कुंजी दोबारा कॉपी करें और चरण 3 दोहराएँ।

**`AI_APICallError`, `is not a valid model ID` और स्टेटस कोड 400 के साथ।** क्या हुआ: PayPerQ में उस नाम का कोई मॉडल नहीं है। संभावित कारण: टाइपो, या किसी अन्य प्रदाता का मॉडल ID। समाधान: [मॉडल सूची](https://ppq.ai/models) में जैसा ID दिखता है, ठीक वैसा ही उपयोग करें।

**`SyntaxError: Cannot use import statement outside a module`।** क्या हुआ: Node.js ने फ़ाइल को पुराने स्क्रिप्ट फ़ॉर्मेट की फ़ाइल माना। संभावित कारण: फ़ाइल का नाम `.mjs` पर समाप्त नहीं होता और चरण 1 का `npm pkg set type=module` कमांड छोड़ दिया गया था। समाधान: प्रोजेक्ट फ़ोल्डर में वह कमांड चलाएँ, या फ़ाइल का नाम बदलकर `.mjs` पर समाप्त होने वाला कर दें।

## समस्याएँ?

कृपया PayPerQ साइट के नीचे दाईं ओर मौजूद ग्राहक संवाद चैटबॉट के ज़रिए, हमारे [Telegram चैनल](https://t.me/+ZjJDTazIrV0zNDFh) पर या [Discord](https://discord.gg/BmMntEShYg) पर हमसे संपर्क करें।

यह गाइड ओपन सोर्स है। यदि कोई चरण अब काम नहीं करता, तो [GitHub पर गाइड](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vercel-ai-sdk-with-payperq.md) खोलें और सुधार सुझाने के लिए पेंसिल आइकन का उपयोग करें, या [एक इश्यू खोलें](https://github.com/PayPerQ/ppq-integration-guides/issues); बदलाव PayPerQ के किसी मेंटेनर की समीक्षा के बाद लाइव होते हैं।
