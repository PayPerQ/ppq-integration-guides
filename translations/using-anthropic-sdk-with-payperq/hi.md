## Anthropic SDK क्या है?

Anthropic SDK, [Anthropic](https://www.anthropic.com) की Messages API के लिए आधिकारिक क्लाइंट लाइब्रेरी है। यह Python के लिए `anthropic` के रूप में और TypeScript तथा JavaScript के लिए `@anthropic-ai/sdk` के रूप में उपलब्ध है, और यह आपके लिए अनुरोध, स्ट्रीमिंग, रीट्राई और टाइप किए गए रिस्पॉन्स संभालती है।

PayPerQ वही Messages API `https://api.ppq.ai` पर उपलब्ध कराता है, इसलिए SDK के लिए लिखा गया कोड बेस URL और API key बदलते ही PayPerQ पर चलने लगता है। यह गाइड Python का उपयोग करती है।

## चरण-दर-चरण सेटअप

आपको `pip` के साथ Python 3, एक टर्मिनल और क्रेडिट वाला PayPerQ अकाउंट चाहिए।

### 1. प्रोजेक्ट फ़ोल्डर बनाएँ

फ़ोल्डर और उसके अंदर वर्चुअल एनवायरनमेंट बनाने के लिए ये कमांड चलाएँ:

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

अब आपका प्रॉम्प्ट `(.venv)` से शुरू होता है।

> **Windows:** PowerShell में, `source` कमांड की जगह एनवायरनमेंट को `.venv\Scripts\Activate.ps1` से सक्रिय करें।

### 2. SDK इंस्टॉल करें

चलाएँ:

```bash
pip install anthropic
```

आउटपुट में एक पंक्ति होती है जो `Successfully installed` से शुरू होती है और `anthropic` को सूचीबद्ध करती है।

### 3. अपनी PayPerQ API key सहेजें

[ppq.ai/api-docs](https://ppq.ai/api-docs) से अपनी API key कॉपी करें, फिर प्लेसहोल्डर की जगह अपनी key डालकर यह कमांड चलाएँ:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

कमांड कुछ प्रिंट नहीं करता। अब key इसी टर्मिनल से शुरू किए गए प्रोग्राम्स के लिए उपलब्ध है।

> **Windows:** PowerShell में, `$env:PPQ_API_KEY = "<your PayPerQ API key>"` वेरिएबल को केवल मौजूदा विंडो के लिए सेट करता है। इसे नई विंडो के लिए भी रखने हेतु `setx PPQ_API_KEY "<your PayPerQ API key>"` चलाएँ और नया टर्मिनल खोलें।

### 4. एक संदेश भेजें

प्रोजेक्ट फ़ोल्डर में `hello.py` नाम की फ़ाइल इस सामग्री के साथ बनाएँ:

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

इसे चलाएँ:

```bash
python hello.py
```

प्रोग्राम मॉडल की ओर से एक वाक्य का अभिवादन प्रिंट करता है, जैसे `Hello, nice to meet you!`।

> **नोट:** बेस URL के अंत में `/v1` नहीं होता। SDK `/v1/messages` खुद जोड़ देता है।

> **विकल्प:** TypeScript SDK में भी यही दो सेटिंग्स लगती हैं: `new Anthropic({ baseURL: 'https://api.ppq.ai', apiKey: process.env.PPQ_API_KEY })`।

> **सुझाव:** जो मौजूदा प्रोग्राम `Anthropic()` से क्लाइंट बनाता है, उसके कोड में कोई बदलाव नहीं चाहिए। जिस एनवायरनमेंट से वह शुरू होता है, उसमें `ANTHROPIC_BASE_URL` को `https://api.ppq.ai` पर और `ANTHROPIC_API_KEY` को अपनी PayPerQ key पर सेट करें।

### 5. उत्तर को स्ट्रीम करें

`stream.py` नाम की फ़ाइल इस सामग्री के साथ बनाएँ:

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

इसे चलाएँ:

```bash
python stream.py
```

मॉडल जैसे-जैसे लिखता है, 1 से 5 तक की संख्याएँ एक-एक पंक्ति में दिखाई देती हैं।

सेटअप पूरा हो गया है। किसी दूसरे Claude मॉडल का उपयोग करने के लिए `claude-sonnet-5.5` को [मॉडल सूची](https://ppq.ai/models) में दिए किसी ID से बदलें, उदाहरण के लिए `claude-opus-5.5`। आपके अनुरोध और उनकी लागत [ppq.ai/account-activity](https://ppq.ai/account-activity) पर सूचीबद्ध हैं।

### समस्या निवारण

**`NotFoundError: 404`, `Cannot POST /v1/v1/messages` के साथ।** क्या हुआ: अनुरोध ऐसे पाथ पर गया जो मौजूद नहीं है। संभावित कारण: बेस URL `/v1` पर समाप्त होता है। समाधान: बेस URL को `https://api.ppq.ai` पर सेट करें, उसके बाद कुछ नहीं।

**`AuthenticationError: 401 API key not found or has been revoked`।** क्या हुआ: PayPerQ ने key को नहीं पहचाना। संभावित कारण: key पेस्ट करते समय कोई अक्षर छूट गया, या इस टर्मिनल में `PPQ_API_KEY` सेट नहीं है। समाधान: [ppq.ai/api-docs](https://ppq.ai/api-docs) से key फिर से कॉपी करें और चरण 3 दोहराएँ।

**`BadRequestError: 400`, `is not a valid model ID` के साथ।** क्या हुआ: PayPerQ में उस नाम का कोई मॉडल नहीं है। संभावित कारण: टाइपो, या किसी दूसरे प्रोवाइडर का मॉडल ID। समाधान: ऐसा ID उपयोग करें जो [मॉडल सूची](https://ppq.ai/models) में ठीक वैसा ही दिखता हो।

**`KeyError: 'PPQ_API_KEY'`।** क्या हुआ: प्रोग्राम को एनवायरनमेंट में key नहीं मिली। संभावित कारण: प्रोग्राम ऐसे नए टर्मिनल में चल रहा है जिसमें वेरिएबल नहीं है। समाधान: जिस टर्मिनल में आप प्रोग्राम चलाते हैं, उसमें चरण 3 दोहराएँ।

## समस्याएँ?

कृपया PayPerQ साइट के नीचे दाईं ओर दिए गए कस्टमर कम्युनिकेशन चैटबॉट के माध्यम से, हमारे [Telegram चैनल](https://t.me/+ZjJDTazIrV0zNDFh) पर या [Discord](https://discord.gg/BmMntEShYg) पर हमसे संपर्क करें।

यह गाइड ओपन सोर्स है। यदि कोई चरण अब काम नहीं करता, तो [GitHub पर गाइड](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-anthropic-sdk-with-payperq.md) खोलें और सुधार प्रस्तावित करने के लिए पेंसिल आइकन का उपयोग करें, या [इश्यू खोलें](https://github.com/PayPerQ/ppq-integration-guides/issues); बदलाव PayPerQ मेंटेनर की समीक्षा के बाद लाइव होते हैं।
