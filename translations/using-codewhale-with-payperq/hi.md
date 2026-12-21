## Codewhale क्या है?

[Codewhale](https://codewhale.net) आपके डेस्कटॉप और टर्मिनल के लिए Rust में लिखा गया एक ओपन-सोर्स कोडिंग एजेंट है। इसकी साइट के अनुसार यह किसी भी मॉडल के साथ काम करता है: आप बिल्ट-इन प्रदाता, कोई भी OpenAI-संगत एंडपॉइंट या अपनी मशीन पर चल रहा मॉडल इस्तेमाल कर सकते हैं, और हर टर्न के बीच मॉडल बदल सकते हैं। यह आपकी रिपॉज़िटरी में चलता है और इसके लिए Codewhale खाते की ज़रूरत नहीं है।

PayPerQ एक OpenAI-संगत API उपलब्ध कराता है, इसलिए Codewhale इसे अपने मॉडल प्रदाता के रूप में इस्तेमाल कर सकता है। यह गाइड टर्मिनल ऐप और उसके बिल्ट-इन `openai` प्रदाता का उपयोग करती है, जिसे `https://api.ppq.ai/v1` की ओर इंगित किया गया है।

## चरण-दर-चरण सेटअप

### 1. पूर्वापेक्षाएँ

- एक PayPerQ खाता और API कुंजी। [ppq.ai/api-docs](https://ppq.ai/api-docs) खोलें और "Your API Key" बॉक्स से कुंजी कॉपी करें।
- Codewhale के लिए macOS 13 या उससे नया, Linux x64, या Windows (टर्मिनल ऐप), जैसा कि इसके [इंस्टॉल पेज](https://codewhale.net/en/install) पर बताया गया है।

### 2. Codewhale इंस्टॉल करें

टर्मिनल में यह कमांड चलाएँ:

```bash
curl -fsSL https://codewhale.net/install.sh | sh
```

इंस्टॉलर `codewhale` कमांड को `~/.local/bin` में रखता है। यदि बाद में कमांड नहीं मिलता, तो समस्या निवारण देखें।

> **शेल प्रोफ़ाइल:** macOS पर डिफ़ॉल्ट शेल zsh है और प्रोफ़ाइल `~/.zshrc` है; अधिकांश Linux डिस्ट्रीब्यूशनों पर यह bash और `~/.bashrc` है; Windows पर PowerShell `$PROFILE` द्वारा बताई गई फ़ाइल लोड करता है। इसे संपादित करने के बाद नया टर्मिनल खोलें।

> **Windows:** Codewhale के इंस्टॉल पेज पर PowerShell के लिए यह कमांड दी गई है: `winget install --id HunterBown.CodeWhale --exact --source winget`। विंडो बंद करें, PowerShell फिर से खोलें और अगले कमांड से आगे बढ़ें।

नया टर्मिनल खोलें, फिर इंस्टॉल जाँचने के लिए यह कमांड चलाएँ:

```bash
codewhale --version
```

यह `codewhale 0.10.5` प्रिंट करता है, जिसके बाद कोष्ठक में एक छोटा कमिट आईडी होता है (संस्करण संख्या इससे नई हो सकती है)।

### 3. Codewhale को PayPerQ की ओर इंगित करें

ये कमांड एक के बाद एक चलाएँ। हर कमांड Codewhale की कॉन्फ़िग फ़ाइल में एक सेटिंग लिखता है और `set <key>` प्रिंट करता है।

बिल्ट-इन OpenAI-संगत प्रदाता इस्तेमाल करने के लिए कमांड चलाएँ:

```bash
codewhale config set provider openai
```

PayPerQ एंडपॉइंट सेट करने के लिए कमांड चलाएँ:

```bash
codewhale config set providers.openai.base_url https://api.ppq.ai/v1
```

मॉडल सेट करने के लिए कमांड चलाएँ:

```bash
codewhale config set default_text_model moonshotai/kimi-k3.1-pro
```

> **नोट:** लेखन के समय `moonshotai/kimi-k3.1-pro` की कीमत प्रति 1M इनपुट टोकन $2.11 और प्रति 1M आउटपुट टोकन $10.55 है। मौजूदा कीमतों के लिए [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) देखें।

> **नोट:** यह केवल एक उदाहरण मॉडल है। [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) पर मौजूद कैटलॉग के `id` फ़ील्ड में वे सभी मॉडल ID सूचीबद्ध हैं जिन्हें आप इस्तेमाल कर सकते हैं; Codewhale उसी ID को मॉडल नाम के रूप में लेता है। ऐसा मॉडल चुनें जिसके `supported_parameters` में `tools` शामिल हो, क्योंकि Codewhale का एजेंट टूल कॉल करता है।

अपनी कुंजी को Codewhale की कॉन्फ़िग फ़ाइल में सहेजने के लिए कमांड चलाएँ। प्लेसहोल्डर की जगह अपनी कुंजी डालें:

```bash
codewhale config set providers.openai.api_key "<your PayPerQ API key>"
```

यह कुंजी दिखाए बिना `set providers.openai.api_key` प्रिंट करता है।

> **नोट:** Codewhale कुंजी इस क्रम में खोजता है और पहली मिलने वाली कुंजी चुनी जाती है: कमांड लाइन पर `--api-key`, `~/.codewhale/config.toml` में `api_key`, `codewhale auth set` द्वारा लिखा गया सीक्रेट स्टोर, फिर प्रदाता का एनवायरनमेंट वेरिएबल (`OPENAI_API_KEY`)। दस्तावेज़ों के अनुसार, नया एनवायरनमेंट वेरिएबल एक्सपोर्ट करने से पहले से सहेजी गई कुंजी की जगह नहीं बदलती।

### 4. सक्रिय प्रदाता और मॉडल जाँचें

यह देखने के लिए कमांड चलाएँ कि Codewhale कुंजी के लिए किस स्रोत का उपयोग करता है:

```bash
codewhale auth status --provider openai
```

आपको `route: https://api.ppq.ai/v1`, `model: moonshotai/kimi-k3.1-pro` और `active source: config` दिखना चाहिए, और उनके बाद आपकी कुंजी के अंतिम चार अक्षर।

### 5. Codewhale शुरू करें और एक टेस्ट प्रॉम्प्ट भेजें

किसी प्रोजेक्ट फ़ोल्डर में जाएँ (git रिपॉज़िटरी आवश्यक नहीं है) और Codewhale शुरू करने के लिए कमांड चलाएँ:

```bash
codewhale
```

Codewhale शुरू होने पर ये चरण क्रम से अपनाएँ:

1. **Trust this workspace?** यदि Codewhale पूछे कि क्या वह फ़ोल्डर के निर्देशों और फ़ाइलों के साथ काम करे, तो **1** दबाएँ (भरोसा करें और जारी रखें)।
   ![Codewhale वर्कस्पेस पर भरोसा करने के लिए पूछ रहा है](/blog-images/using-codewhale-with-payperq/19-trust-workspace.png)
2. इनपुट बॉक्स खुलता है, और उसके नीचे फ़ुटर में `OpenAI-compatible · moonshotai/kimi-k3.1-pro` लिखा होता है। इनपुट बॉक्स में यह कमांड टाइप करें और Enter दबाएँ:

   ```text
   /status
   ```

   `Route:` वाली पंक्ति में `openai · moonshotai/kimi-k3.1-pro` लिखा होना चाहिए।

   ![Codewhale /status रूट दिखाते हुए](/blog-images/using-codewhale-with-payperq/21-status.png)
3. इनपुट बॉक्स में यह प्रॉम्प्ट टाइप करें और Enter दबाएँ, और `calc.py` की जगह अपने फ़ोल्डर की कोई छोटी फ़ाइल रखें:

   ```text
   Read calc.py and tell me in one sentence what it does. Do not edit anything.
   ```

   Codewhale फ़ाइल पढ़ता है और चैट में उसका एक वाक्य का विवरण देकर उत्तर देता है।

   ![Codewhale PayPerQ के ज़रिए उत्तर देते हुए](/blog-images/using-codewhale-with-payperq/22-test-prompt-answer.png)

सेटअप पूरा हो गया। हर अनुरोध का उपयोग और लागत [ppq.ai/account-activity](https://ppq.ai/account-activity) पर देखें। दूसरा मॉडल चुनने के लिए कैटलॉग की किसी ID के साथ `codewhale config set default_text_model <model ID>` चलाएँ, या Codewhale के भीतर `/model` टाइप करें (Codewhale के दस्तावेज़ सत्र में मॉडल चुनने के लिए `/model` बताते हैं)।

### समस्या निवारण

**इंस्टॉल के बाद `codewhale: command not found`।** क्या हुआ: जिस शेल से आपने इंस्टॉल किया, उसने PATH वाली पंक्ति अभी लागू नहीं की। संभावित कारण: इंस्टॉलर ने `~/.local/bin` को आपके शेल की स्टार्टअप फ़ाइल में जोड़ा, जिसे पहले से खुले शेल दोबारा नहीं पढ़ते। समाधान: नया टर्मिनल खोलें, या इंस्टॉल पेज के अनुसार उसी शेल में `export PATH="$HOME/.local/bin:$PATH"; hash -r` चलाएँ।

**फ़ुटर में `model not connected` दिखता है और संदेश कतार में रहते हैं।** क्या हुआ: सक्रिय रूट के लिए Codewhale के पास कोई कुंजी नहीं है। संभावित कारण: कुंजी `codewhale auth set` से सहेजी गई थी, जिसे `openai` प्रदाता पर कस्टम एंडपॉइंट इस्तेमाल नहीं करता। समाधान: कुंजी को `codewhale config set providers.openai.api_key "<your PayPerQ API key>"` से कॉन्फ़िग फ़ाइल में सहेजें, फिर Codewhale को रीस्टार्ट करें।

**प्रॉम्प्ट भेजने के बाद `401 Invalid API key`।** क्या हुआ: PayPerQ ने कुंजी अस्वीकार कर दी। संभावित कारण: कुंजी गलत टाइप हुई है, या किसी उच्च प्राथमिकता वाले स्रोत में कोई दूसरी कुंजी सहेजी है (चरण 3 का नोट देखें)। समाधान: कौन सा स्रोत सक्रिय है यह देखने के लिए `codewhale auth status --provider openai` चलाएँ, फिर सही कुंजी दोबारा सहेजें या सहेजी हुई कुंजी को `codewhale auth clear --provider openai` से हटाएँ।

## कोई समस्या?

कृपया PayPerQ साइट के निचले दाएँ कोने में मौजूद ग्राहक संवाद चैटबॉट के माध्यम से, हमारे [Telegram चैनल](https://t.me/+ZjJDTazIrV0zNDFh) पर या [Discord](https://discord.gg/BmMntEShYg) पर हमसे संपर्क करें।

यह गाइड ओपन सोर्स है। यदि कोई चरण अब काम नहीं करता, तो [GitHub पर गाइड](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-codewhale-with-payperq.md) खोलें और सुधार सुझाने के लिए पेंसिल आइकन का उपयोग करें, या [इश्यू खोलें](https://github.com/PayPerQ/ppq-integration-guides/issues); बदलाव PayPerQ मेंटेनर की समीक्षा के बाद लाइव होते हैं।
