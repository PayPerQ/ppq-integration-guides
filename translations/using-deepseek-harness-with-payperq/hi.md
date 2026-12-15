## DeepSeek Harness क्या है?

DeepSeek Harness (`dsh`) DeepSeek AI द्वारा विकसित एक ओपन-सोर्स एजेंट हार्नेस है। यह Cordis द्वारा संचालित "everything-is-a-plugin" आर्किटेक्चर पर बना है, और डेस्कटॉप ऐप के रूप में या कमांड लाइन से शुरू किए जाने वाले Web UI के रूप में चलता है।

सत्र के दौरान एजेंट आपके चुने हुए वर्कस्पेस में फ़ाइलें पढ़ और संपादित कर सकता है, कमांड चला सकता है, काम सौंप सकता है और एक योजना बनाए रख सकता है। यह प्रोजेक्ट डेवलपर प्रीव्यू में है, और इसका README संगतता तोड़ने वाले बदलावों की चेतावनी देता है।

यह गाइड `npx` से Web UI शुरू करती है और PayPerQ को कस्टम मॉडल प्रोवाइडर के रूप में जोड़ती है, ताकि एजेंट PayPerQ मॉडलों पर चले।

## चरण-दर-चरण सेटअप

### 1. पूर्वापेक्षाएँ

- एक PayPerQ अकाउंट और API कुंजी। [ppq.ai](https://ppq.ai) पर साइन इन करें, [ppq.ai/api-docs](https://ppq.ai/api-docs) खोलें और "Your API Key" बॉक्स से कुंजी कॉपी करें। आप [ppq.ai/api-keys](https://ppq.ai/api-keys) पर और कुंजियाँ बना सकते हैं।
- Node.js 24.22.3 या नया, या 26.13.1 या नया। ये वे संस्करण हैं जो npm पर `@deepseek-ai/dsh` पैकेज के `engines` फ़ील्ड में सूचीबद्ध हैं।

टर्मिनल में यह कमांड चलाकर अपना Node.js संस्करण जाँचें:

```bash
node -v
```

आउटपुट `v24.22.3` या उससे ऊपर (या `v26.13.1` या उससे ऊपर) होता है।

> **नोट:** DeepSeek Harness की सुरक्षा सूचना के अनुसार यह मॉडल द्वारा बनाए गए कमांड चला सकता है, इसलिए वह इसे एक डिस्पोज़ेबल वर्चुअल मशीन, कंटेनर या समर्पित वातावरण में, आवश्यक न्यूनतम अधिकारों के साथ चलाने की सलाह देती है।

### 2. DeepSeek Harness शुरू करें

उस प्रोजेक्ट के फ़ोल्डर में टर्मिनल खोलें जिसमें आप एजेंट से काम करवाना चाहते हैं, फिर एक कमांड चलाएँ:

```bash
npx @deepseek-ai/dsh web --no-open
```

1. **Ok to proceed? (y)** npx `@deepseek-ai/dsh` इंस्टॉल करने की पेशकश करता है। `y` टाइप करें और Enter दबाएँ।
   ![@deepseek-ai/dsh इंस्टॉल करने की अनुमति माँगता npx](/blog-images/using-deepseek-harness-with-payperq/01-npx-proceed-prompt.png)
2. सर्वर शुरू होता है और `dsh web: http://127.0.0.1:3080/?token=...` जैसी एक पंक्ति प्रिंट करता है। इस टर्मिनल को खुला रहने दें।
   ![Web UI का पता प्रिंट करता dsh](/blog-images/using-deepseek-harness-with-payperq/02-server-started.png)

प्रिंट हुआ पता अपने ब्राउज़र में खोलें।

> **सुझाव:** `--no-open` के बिना, README के अनुसार लोकल लॉन्च के लिए यह कमांड Web UI को आपके डिफ़ॉल्ट ब्राउज़र में खोल देता है।

### 3. स्वागत डायलॉग बंद करें

1. **Preview Notice.** **Continue** पर क्लिक करें।
   ![Preview Notice डायलॉग](/blog-images/using-deepseek-harness-with-payperq/04-preview-notice.png)
2. **Get started.** यह डायलॉग DeepSeek अकाउंट के लिए **Add API Key** या **Sign in** का विकल्प देता है। **Add API Key** पर क्लिक करें, फिर अगले डायलॉग में **Configure later** पर क्लिक करें। PayPerQ को आप अगले चरण में जोड़ेंगे।
   ![Get started डायलॉग](/blog-images/using-deepseek-harness-with-payperq/05-get-started-dialog.png)

> **नोट:** यदि कोई टोस्ट "Unable to create default workspace. Use Choose workspace to select a folder." दिखाए, तो उसे अनदेखा करें: वर्कस्पेस आप चरण 5 में चुनेंगे।

### 4. PayPerQ को मॉडल प्रोवाइडर के रूप में जोड़ें

इस चरण में Web UI का उपयोग करें। आपके द्वारा दर्ज की गई कुंजी DeepSeek Harness स्वयं संग्रहीत करता है (उसके दस्तावेज़ों के अनुसार कुंजियाँ write-only होती हैं और `$DSH_HOME/.credentials.yaml` में रखी जाती हैं), इसलिए आपको किसी एनवायरनमेंट वेरिएबल की ज़रूरत नहीं है।

1. बाएँ साइडबार के नीचे **More** पर क्लिक करें, फिर **Settings** पर।
   ![Settings के साथ More मेनू](/blog-images/using-deepseek-harness-with-payperq/07-settings-menu.png)
2. **Models** खोलें, फिर **Add model provider** पर क्लिक करें।
3. कार्ड को **Custom model API** टैब पर स्विच करें और फ़ील्ड भरें:
   - **Provider ID:** `payperq`
   - **Display name:** `PayPerQ`
   - **API protocol:** **OpenAI Chat Completions**
   - **Base URL:** `https://api.ppq.ai/v1`
   - **API key:** `<your PayPerQ API key>` (फ़ील्ड मास्क्ड होती है)
   ![भरा हुआ Custom model API फ़ॉर्म](/blog-images/using-deepseek-harness-with-payperq/09-custom-form-filled.png)
4. **Models** के अंतर्गत **Fetch available models** पर क्लिक करें। PayPerQ कैटलॉग की एक खोजने योग्य सूची खुलती है, जिसमें सभी मॉडल टिक किए हुए होते हैं।
5. **Deselect all** पर क्लिक करें, सर्च बॉक्स में `deepseek-v4-flash` टाइप करें और `deepseek/deepseek-v4-flash` को टिक करें।
   ![deepseek/deepseek-v4-flash टिक किए हुए Choose models की सूची](/blog-images/using-deepseek-harness-with-payperq/10-choose-models.png)
6. **Update list** पर क्लिक करें। अब फ़ॉर्म में मॉडल `deepseek/deepseek-v4-flash` ("DeepSeek V4 Flash 0423") सूचीबद्ध दिखता है।
7. **Create provider** पर क्लिक करें। Models पेज पर DeepSeek API कार्ड के बगल में **Custom** लेबल के साथ **PayPerQ** सूचीबद्ध दिखता है।
   ![Models पेज पर सूचीबद्ध PayPerQ](/blog-images/using-deepseek-harness-with-payperq/12-provider-created.png)

> **नोट:** लेखन के समय `deepseek/deepseek-v4-flash` की कीमत $0.09495 प्रति 1M इनपुट टोकन और $0.1899 प्रति 1M आउटपुट टोकन है। वर्तमान कीमतों के लिए [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) देखें।

> **नोट:** यह मॉडल केवल एक उदाहरण है। PayPerQ मॉडलों की पूरी सूची [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) पर है। DeepSeek Harness उस कैटलॉग को **Fetch available models** के ज़रिए पढ़ता है; उसकी सूची में मॉडल `id` वह मॉडल नाम है जिसे आप टिक करते हैं, और कैटलॉग का `name` वह लेबल है जो मॉडल पिकर में दिखता है। आप **Add model** से मॉडल ID हाथ से भी जोड़ सकते हैं।

### 5. वर्कस्पेस चुनें

जब तक कोई वर्कस्पेस नहीं चुना जाता, सत्र बॉक्स अनुपलब्ध रहता है।

1. Settings बंद करें, फिर मैसेज बॉक्स के ऊपर **Choose workspace** पर क्लिक करें।
2. **Select Workspace Directory** में अपने प्रोजेक्ट फ़ोल्डर पर क्लिक करें, फिर **Open** पर क्लिक करें।
   ![Select Workspace Directory डायलॉग](/blog-images/using-deepseek-harness-with-payperq/13-select-workspace.png)

### 6. PayPerQ मॉडल चुनें

मैसेज बॉक्स के नीचे दाईं ओर **Select model** पर क्लिक करें। सूची में **PayPerQ** समूह दिखता है, जिसमें **DeepSeek V4 Flash 0423** है। उस पर क्लिक करें।

![PayPerQ और DeepSeek V4 Flash 0423 दिखाता मॉडल पिकर](/blog-images/using-deepseek-harness-with-payperq/14-model-picker.png)

अब बटन पर **DeepSeek V4 Flash 0423** लिखा दिखता है। मॉडल चुनने से वह नए सत्रों के लिए डिफ़ॉल्ट भी बन जाता है।

### 7. टेस्ट प्रॉम्प्ट भेजें

अपने वर्कस्पेस फ़ोल्डर में `hello.txt` नाम की एक फ़ाइल बनाएँ, जिसमें टेक्स्ट की एक पंक्ति हो। फिर मैसेज बॉक्स में यह प्रॉम्प्ट टाइप करें और Enter दबाएँ:

```text
Read hello.txt and tell me what it says.
```

एजेंट फ़ाइल पढ़ता है और उत्तर में उसका टेक्स्ट उद्धृत होता है, जिसके ऊपर "Completed" दिखता है।

![एजेंट hello.txt पढ़ता है और उत्तर देता है](/blog-images/using-deepseek-harness-with-payperq/15-test-answer.png)

सेटअप पूरा हो गया। हर अनुरोध पर कितना खर्च हुआ, यह अपने [PayPerQ अकाउंट गतिविधि पेज](https://ppq.ai/account-activity) पर देखें। कोई दूसरा मॉडल इस्तेमाल करने के लिए, **Settings → Models** में PayPerQ प्रोवाइडर को संपादित करके उसे जोड़ें और मॉडल पिकर में चुनें।

### समस्या निवारण

**प्रॉम्प्ट भेजने के बाद `Cannot find module '.../node_modules/openai/index.mjs'` के साथ `PI_AI_ERROR`।** क्या हुआ: DeepSeek Harness से कोई अनुरोध निकलने से पहले ही टर्न विफल हो गया। संभावित कारण: बीच में रुके `npx` इंस्टॉल ने npm के कैश में अधूरा पैकेज छोड़ दिया। समाधान: Ctrl+C से सर्वर रोकें, अपनी npm कैश डायरेक्टरी में `_npx` फ़ोल्डर हटाएँ, `npx @deepseek-ai/dsh web --no-open` फिर से चलाएँ और नया पता खोलें।

**Fetch available models 401 लौटाता है।** क्या हुआ: एंडपॉइंट ने कुंजी अस्वीकार कर दी। संभावित कारण: कुंजी गलत टाइप हुई या रद्द कर दी गई। समाधान: [ppq.ai/api-docs](https://ppq.ai/api-docs) से कुंजी दोबारा पेस्ट करें। DeepSeek Harness के दस्तावेज़ों के अनुसार डिस्कवरी बेयरर कुंजी के साथ `GET {baseURL}/models` भेजती है; यदि सूची खाली रहे, तो **Add model** से मॉडल ID हाथ से जोड़ें।

**`UNKNOWN_MODEL`।** क्या हुआ: चुना गया मॉडल कॉन्फ़िगर नहीं है। समाधान: पिकर में कोई कॉन्फ़िगर किया हुआ मॉडल चुनें, या छूटा हुआ मॉडल PayPerQ प्रोवाइडर में जोड़ें (DeepSeek Harness दस्तावेज़)।

**मैसेज बॉक्स "Select model" दिखाता है और इनपुट स्वीकार नहीं करता।** क्या हुआ: कोई डिफ़ॉल्ट मॉडल सेट नहीं है, या उसका प्रोवाइडर हटा दिया गया है (DeepSeek Harness दस्तावेज़)। समाधान: मॉडल पिकर में कोई मॉडल चुनें।

## समस्या आ रही है?

कृपया PayPerQ साइट के नीचे दाईं ओर दिए गए कस्टमर कम्युनिकेशन चैटबॉट के माध्यम से, हमारे [Telegram चैनल](https://t.me/+ZjJDTazIrV0zNDFh) पर या [Discord](https://discord.gg/BmMntEShYg) पर हमसे संपर्क करें।

यह गाइड ओपन सोर्स है। यदि कोई चरण अब काम नहीं करता, तो [GitHub पर गाइड](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-deepseek-harness-with-payperq.md) खोलें और सुधार प्रस्तावित करने के लिए पेंसिल आइकन का उपयोग करें, या [इश्यू खोलें](https://github.com/PayPerQ/ppq-integration-guides/issues); बदलाव PayPerQ मेंटेनर की समीक्षा के बाद लाइव होते हैं।
