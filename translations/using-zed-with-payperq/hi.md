## Zed क्या है?

[Zed](https://zed.dev) Zed Industries का एक कोड एडिटर है, जिसे गति और मल्टीप्लेयर सहयोग के लिए बनाया गया है। इसमें एक बिल्ट-इन Agent Panel है, जहाँ एक AI एजेंट आपके खुले प्रोजेक्ट की फ़ाइलें पढ़ और संपादित कर सकता है।

Zed आपको अपना मॉडल प्रोवाइडर जोड़ने देता है: कोई भी OpenAI-संगत एंडपॉइंट, जिसमें बेस URL, मॉडल ID और API कुंजी हो। यह गाइड PayPerQ को इसी तरह जोड़ती है, ताकि Agent Panel PayPerQ मॉडल पर चले।

## चरण-दर-चरण सेटअप

### पूर्वापेक्षाएँ

- एक PayPerQ अकाउंट और API कुंजी, जो [ppq.ai/api-docs](https://ppq.ai/api-docs) से मिलती है।
- Zed के आधिकारिक डॉक्स में macOS 12.0 या उसके बाद का संस्करण, Windows 10 (1903+) या 11, और Linux को समर्थित प्लेटफ़ॉर्म बताया गया है। Linux पर डॉक्स के अनुसार Vulkan-संगत GPU और एक Secret desktop portal (सिस्टम कीचेन, जिसमें Zed कुंजी को स्टोर करता है) आवश्यक है।

### 1. Zed इंस्टॉल करें

टर्मिनल में एक कमांड चलाएँ:

```
curl -f https://zed.dev/install.sh | sh
```

इंस्टॉलर Zed डाउनलोड करता है और `To run Zed from your terminal, you must add ~/.local/bin to your PATH` प्रिंट करता है। अगले चरण Zed को उसके पूरे पाथ से शुरू करते हैं, इसलिए आप उस लाइन को अनदेखा कर सकते हैं।

> **macOS:** Zed के डॉक्स [zed.dev/download](https://zed.dev/download) से डाउनलोड करने या `brew install --cask zed` का विकल्प देते हैं।

> **Windows:** Zed के डॉक्स [zed.dev/download](https://zed.dev/download) से डाउनलोड करने या `winget install -e --id ZedIndustries.Zed` का विकल्प देते हैं।

एक कमांड चलाकर इंस्टॉलेशन जाँचें:

```
~/.local/bin/zed --version
```

यह `Zed` से शुरू होने वाली एक लाइन और संस्करण संख्या प्रिंट करता है।

### 2. Zed में एक प्रोजेक्ट खोलें

अपने होम फ़ोल्डर में `demo` नाम का एक फ़ोल्डर बनाएँ, और उसमें `notes.txt` नाम की एक टेक्स्ट फ़ाइल बनाएँ, जिसमें यह लाइन हो: `The secret word is pineapple.` आप इसका उपयोग चरण 6 के टेस्ट प्रॉम्प्ट के लिए करेंगे।

> **Windows:** `~` आपका यूज़र फ़ोल्डर है, इसलिए यह फ़ाइल `%USERPROFILE%\demo\notes.txt` है।

फ़ोल्डर को Zed में खोलने के लिए एक कमांड चलाएँ:

```
~/.local/bin/zed ~/demo
```

> **macOS / Windows:** इंस्टॉल किए गए ऐप से Zed शुरू करें और वेलकम स्क्रीन पर **Open Project** चुनें, फिर `demo` फ़ोल्डर चुनें।

जो प्रॉम्प्ट दिखें उनका उत्तर दें:

1. **Welcome to Zed (केवल पहली बार लॉन्च करने पर)।** एक थीम और कीमैप चुनें, या डिफ़ॉल्ट रहने दें, फिर **Finish Setup** पर क्लिक करें।
2. **Unrecognized Project / Restricted Mode।** **Trust and Continue** पर क्लिक करें।
   ![डेमो फ़ोल्डर के लिए Restricted Mode प्रॉम्प्ट](/blog-images/using-zed-with-payperq/evidence-10-restricted-mode-prompt.png)

Zed `demo` प्रोजेक्ट खोलता है, और फ़ाइल सूची में `notes.txt` दिखता है।

### 3. PayPerQ को प्रोवाइडर के रूप में जोड़ें

कमांड पैलेट खोलें, **`agent: open settings`** चलाएँ, और स्क्रीनों को क्रम से भरें:

1. **Settings → AI।** **LLM Providers** के बगल में **Configure** पर क्लिक करें।
   ![LLM Providers पंक्ति के साथ Settings AI पेज](/blog-images/using-zed-with-payperq/01-settings-ai-page.png)
2. **LLM Providers।** ऊपर दाईं ओर **Add Provider** पर क्लिक करें और *Compatible APIs* के अंतर्गत **OpenAI** चुनें।
   ![OpenAI और Anthropic दिखाने वाला Add Provider मेनू](/blog-images/using-zed-with-payperq/03-add-provider-menu.png)
3. **Add OpenAI-Compatible Provider।** फ़ील्ड भरें:
   - **Provider Name:** `PayPerQ`
   - **API URL:** `https://api.ppq.ai/v1`
   - **API Key:** `<your PayPerQ API key>`। यह फ़ील्ड मास्क की हुई (छिपी) रहती है, और फ़ॉर्म बताता है कि कुंजी सिस्टम कीचेन में स्टोर होती है, `settings.json` में नहीं।
   - **Model Name:** `deepseek/deepseek-v4-flash`
   ![भरा हुआ Add provider फ़ॉर्म, कुंजी छिपी हुई](/blog-images/using-zed-with-payperq/05-add-provider-form-filled.png)
4. **बाकी फ़ील्ड जैसे हैं वैसे रहने दें।** नीचे स्क्रॉल करें: फ़ॉर्म के डिफ़ॉल्ट में **Supports tools** और **Supports /chat/completions** चेक किए हुए हैं।
5. **Save Provider पर क्लिक करें।** अब PayPerQ, LLM Providers सूची में दिखता है।
   ![PayPerQ दिखाती LLM Providers सूची](/blog-images/using-zed-with-payperq/07-provider-saved.png)

> **नोट:** `deepseek/deepseek-v4-flash` एक उदाहरण है। PayPerQ का कैटलॉग [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) पर हर मॉडल सूचीबद्ध करता है, Zed से अलग फ़ॉर्मैट में: कैटलॉग का `id` ही Zed का **Model Name** है। इसकी कीमत इसे लिखे जाने के समय $0.09495 प्रति 1M इनपुट टोकन और $0.1899 प्रति 1M आउटपुट टोकन है; वर्तमान कीमतों के लिए कैटलॉग देखें।

> **नोट:** Zed के डॉक्स कहते हैं कि "Non-empty environment variables take precedence over keychain values" (यानी खाली न होने वाले एनवायरनमेंट वेरिएबल कीचेन के मानों पर प्राथमिकता रखते हैं), और OpenAI-संगत प्रोवाइडर के लिए वेरिएबल का नाम प्रोवाइडर ID को अपरकेस में लिखकर उसके बाद `_API_KEY` जोड़ने से बनता है। अगर `PAYPERQ_API_KEY` वेरिएबल सेट है, तो Zed आपकी दर्ज की गई कुंजी की जगह उसका उपयोग करता है।

### 4. Agent Panel खोलें और मॉडल जाँचें

Agent Panel खोलें: वेलकम स्क्रीन पर **Open Agent Panel** पर क्लिक करें। पैनल के नीचे दाईं ओर मॉडल के नाम पर क्लिक करें।

पिकर में **PayPerQ** के अंतर्गत `deepseek/deepseek-v4-flash` सूचीबद्ध है और उसके बगल में चेक मार्क है। अगर कोई दूसरा मॉडल चुना हुआ है, तो `deepseek/deepseek-v4-flash` पर क्लिक करें।

![PayPerQ और deepseek/deepseek-v4-flash चुने हुए मॉडल पिकर](/blog-images/using-zed-with-payperq/08-model-picker.png)

### 5. टेस्ट प्रॉम्प्ट भेजें

Agent Panel के मैसेज बॉक्स पर क्लिक करें, यह प्रॉम्प्ट टाइप करें और Enter दबाएँ:

```
Read notes.txt and tell me the secret word.
```

थ्रेड में टूल पंक्तियाँ दिखती हैं (`notes.txt` की खोज, फिर **Read file** `notes.txt`) और अंत में उत्तर आता है: **The secret word is pineapple.**

!["The secret word is pineapple." का उत्तर देता Agent Panel](/blog-images/using-zed-with-payperq/09-test-answer.png)

सेटअप पूरा हो गया: Zed का Agent Panel अब PayPerQ पर चलता है। हर अनुरोध की लागत [ppq.ai/account-activity](https://ppq.ai/account-activity) पर देखें। मॉडल और उनकी कीमतें [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) पर कैटलॉग में हैं।

### समस्या निवारण

**Zed शुरू होने पर "Unsupported GPU" डायलॉग दिखता है।** क्या हुआ: Zed बताता है "Zed uses Vulkan for rendering and requires a compatible GPU" और यह कि आप सॉफ़्टवेयर-एमुलेटेड GPU का उपयोग कर रहे हैं। संभावित कारण: मशीन में Vulkan-सक्षम GPU या ड्राइवर नहीं है (Zed के Linux डॉक्स में Vulkan-संगत GPU को आवश्यकता बताया गया है)। समाधान: अपने GPU के लिए Vulkan ड्राइवर इंस्टॉल करें; डायलॉग का **Skip** बटन सॉफ़्टवेयर रेंडरिंग के साथ जारी रखता है, जिसके बारे में वह चेतावनी देता है कि यह धीमा होगा।

**Agent Panel "Thinking" और एक टूल पंक्ति दिखाता है और टूल पंक्ति के बाद रुक जाता है।** क्या हुआ: मॉडल ने अपनी बारी शुरू की, एक टूल कॉल किया, और थ्रेड बिना उत्तर के समाप्त हो गया। संभावित कारण: चुना गया मॉडल Zed में टूल-कॉलिंग वाली बारी पूरी नहीं करता (`qwen/qwen3.7-flash` के साथ देखा गया)। समाधान: स्टॉप बटन पर क्लिक करें, फिर कोई दूसरा मॉडल चुनें जिसके लिए कैटलॉग में `supported_parameters` के अंतर्गत `tools` सूचीबद्ध हो, जैसे `deepseek/deepseek-v4-flash`।

**प्रॉम्प्ट भेजने के बाद 401 "Invalid API key" त्रुटि।** क्या हुआ: PayPerQ ने कुंजी अस्वीकार कर दी। संभावित कारण: फ़ॉर्म में कुंजी गलत टाइप हो गई थी, या `PAYPERQ_API_KEY` एनवायरनमेंट वेरिएबल सहेजी गई कुंजी को ओवरराइड कर रहा है। समाधान: कुंजी को [ppq.ai/api-docs](https://ppq.ai/api-docs) से दोबारा कॉपी करें, उसे **Settings → AI → LLM Providers → PayPerQ** में फिर से दर्ज करें, और अगर आपने कोई वेरिएबल सेट किया था तो उसे अनसेट करें।

## समस्याएँ?

कृपया PayPerQ साइट के नीचे दाईं ओर ग्राहक संवाद चैटबॉट के माध्यम से, हमारे [Telegram चैनल](https://t.me/+ZjJDTazIrV0zNDFh) पर या [Discord](https://discord.gg/BmMntEShYg) पर हमसे संपर्क करें।

यह गाइड ओपन सोर्स है। अगर कोई चरण अब काम नहीं करता, तो [GitHub पर गाइड](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-zed-with-payperq.md) खोलें और सुधार प्रस्तावित करने के लिए पेंसिल आइकन का उपयोग करें, या [एक issue खोलें](https://github.com/PayPerQ/ppq-integration-guides/issues); बदलाव PayPerQ मेंटेनर की समीक्षा के बाद लाइव होते हैं।
