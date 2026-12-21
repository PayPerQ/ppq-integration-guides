## Continue क्या है?

Continue, Continue Dev, Inc. का एक ओपन-सोर्स कोडिंग एजेंट है। यह CLI (`cn`), VS Code एक्सटेंशन और JetBrains प्लगइन के रूप में उपलब्ध है। CLI वही एजेंट है जो IDE एक्सटेंशन को चलाता है, बस यह आपके टर्मिनल में चलता है। यह फ़ाइलें संपादित कर सकता है, कमांड चला सकता है और कई चरणों वाले कार्य पूरे कर सकता है।

यह गाइड Continue CLI का उपयोग करती है। आप `~/.continue/config.yaml` में PayPerQ को OpenAI-संगत मॉडल प्रदाता के रूप में जोड़ते हैं, ताकि हर अनुरोध का बिल आपके PayPerQ बैलेंस से कटे।

## चरण-दर-चरण सेटअप

### 1. पूर्वापेक्षाएँ

- एक PayPerQ खाता और API कुंजी। कुंजी [ppq.ai/api-docs](https://ppq.ai/api-docs) से कॉपी करें (आप [ppq.ai/api-keys](https://ppq.ai/api-keys) पर और कुंजियाँ बना सकते हैं)।
- macOS, Linux या Windows। Continue के दस्तावेज़ हर एक के लिए इंस्टॉल कमांड देते हैं।
- npm से इंस्टॉल करने के लिए Node.js 20 या उससे नया संस्करण चाहिए। अगले चरण का शेल इंस्टॉलर Node.js न होने पर उसे खुद इंस्टॉल कर देता है।

### 2. Continue CLI इंस्टॉल करें

टर्मिनल में यह कमांड चलाएँ:

```bash
curl -fsSL https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.sh | bash
```

पूरा होने पर आपको `==> Continue CLI installation complete!` और `==> Ready! Run: cn --help` दिखते हैं।

![Continue CLI इंस्टॉलर पूरा हुआ](/blog-images/using-continue-with-payperq/01-install-script.png)

> **शेल प्रोफ़ाइल:** macOS पर डिफ़ॉल्ट शेल zsh है और प्रोफ़ाइल `~/.zshrc` है। अधिकांश Linux डिस्ट्रीब्यूशन पर यह bash और `~/.bashrc` है। Windows पर PowerShell उस फ़ाइल को लोड करता है जिसका नाम `$PROFILE` बताता है। इसे संपादित करने के बाद नया टर्मिनल खोलें।

> **Windows:** Continue के दस्तावेज़ इसके बजाय यह PowerShell कमांड देते हैं: `irm https://raw.githubusercontent.com/continuedev/continue/main/extensions/cli/scripts/install.ps1 | iex`

> **विकल्प:** यदि आपके पास पहले से Node.js 20 या उससे नया संस्करण है, तो `npm i -g @continuedev/cli` किसी भी प्लेटफ़ॉर्म पर वही CLI इंस्टॉल करता है।

नया टर्मिनल खोलें, फिर इंस्टॉल जाँचने के लिए यह चलाएँ:

```bash
cn --version
```

यह एक संस्करण संख्या दिखाता है, जैसे `1.5.47`।

![cn --version का आउटपुट](/blog-images/using-continue-with-payperq/02-cn-version.png)

### 3. अपनी PayPerQ API कुंजी सहेजें

Continue `${{ secrets.NAME }}` संदर्भों को `.env` फ़ाइल से पढ़ता है, इसलिए कुंजी कॉन्फ़िग फ़ाइल से बाहर रहती है। पहले यह कमांड चलाकर फ़ोल्डर बनाएँ:

```bash
mkdir -p ~/.continue
```

फिर `~/.continue/.env` फ़ाइल इस सामग्री के साथ बनाएँ:

```
PPQ_API_KEY=<your PayPerQ API key>
```

> **Windows:** `~` आपका यूज़र फ़ोल्डर है, इसलिए यह फ़ाइल `%USERPROFILE%\.continue\.env` है।

> **नोट:** Continue के दस्तावेज़ों के अनुसार वह `${{ secrets.X }}` को इन स्रोतों से इसी क्रम में हल करता है: वर्कस्पेस `.env`, वर्कस्पेस `.continue/.env`, ग्लोबल `~/.continue/.env`, फिर प्रोसेस एनवायरनमेंट वेरिएबल। पहले के किसी स्रोत में परिभाषित `PPQ_API_KEY` इस फ़ाइल पर प्राथमिकता पाता है।

### 4. PayPerQ को मॉडल प्रदाता के रूप में जोड़ें

`~/.continue/config.yaml` फ़ाइल इस सामग्री के साथ बनाएँ:

```yaml
name: PayPerQ
version: 0.0.1
schema: v1

models:
  - name: Kimi K3.1 Pro
    provider: openai
    model: moonshotai/kimi-k3.1-pro
    apiBase: https://api.ppq.ai/v1
    apiKey: ${{ secrets.PPQ_API_KEY }}
```

> **Windows:** Continue के दस्तावेज़ों में Windows के लिए स्थान `%USERPROFILE%\.continue\config.yaml` बताया गया है।

`provider: openai` के साथ `apiBase`, OpenAI API-संगत प्रदाता का उपयोग करने का Continue के दस्तावेज़ों में बताया गया तरीका है। `model` PayPerQ कैटलॉग का मॉडल ID है और `name` वह लेबल है जो Continue दिखाता है।

> **नोट:** लिखे जाने के समय `moonshotai/kimi-k3.1-pro` की कीमत प्रति 1M इनपुट टोकन $2.11 और प्रति 1M आउटपुट टोकन $10.55 है। वर्तमान कीमतों के लिए [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) देखें।

### 5. मॉडल चुनें

चरण 4 की `model` पंक्ति वह मॉडल है जिसका उपयोग Continue करता है। यह एक उदाहरण प्रविष्टि है; मॉडलों की पूरी सूची [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) पर कैटलॉग में है। कैटलॉग का फ़ॉर्मैट Continue के फ़ॉर्मैट से अलग है: कैटलॉग प्रविष्टि के `id` को `model` में और उसके `name` (या अपनी पसंद के किसी भी लेबल) को `name` में कॉपी करें। हर अतिरिक्त मॉडल के लिए `models:` के अंतर्गत एक और `- name:` ब्लॉक जोड़ें।

### 6. अपनी कॉन्फ़िग के साथ Continue शुरू करें

किसी प्रोजेक्ट फ़ोल्डर में जाएँ और यह चलाएँ:

```bash
cd /path/to/your/project
```

फिर अपनी कॉन्फ़िग फ़ाइल के साथ Continue शुरू करें:

```bash
cn --config ~/.continue/config.yaml
```

Continue बैनर खुलता है और `Config: PayPerQ` तथा `Model: Kimi K3.1 Pro` दिखाता है।

![PayPerQ कॉन्फ़िग के साथ शुरू हुआ Continue CLI](/blog-images/using-continue-with-payperq/06-cn-mistral-nemo.png)

> **नोट:** इस PayPerQ सेटअप को लोड करने के लिए `cn` को `--config ~/.continue/config.yaml` के साथ शुरू करें। सादा `cn` इसके बजाय Anthropic API कुंजी माँगता है (समस्या निवारण देखें)।

### 7. सक्रिय मॉडल जाँचें

Continue प्रॉम्प्ट में **/model** टाइप करें और Enter दबाएँ। सूची में `Kimi K3.1 Pro ✔` दिखता है। बंद करने के लिए Esc दबाएँ।

![/model सूची जिसमें Mistral Nemo दिख रहा है](/blog-images/using-continue-with-payperq/08-slash-model.png)

### 8. एक परीक्षण प्रॉम्प्ट भेजें

यह प्रॉम्प्ट टाइप करें और Enter दबाएँ:

```
Reply with the word OK
```

मॉडल चैट में `OK` उत्तर देता है।

![परीक्षण प्रॉम्प्ट का उत्तर देता Mistral Nemo](/blog-images/using-continue-with-payperq/10-test-answer.png)

सेटअप पूरा हो गया: Continue अब आपके प्रॉम्प्ट PayPerQ को भेजता है। हर अनुरोध की लागत [ppq.ai/account-activity](https://ppq.ai/account-activity) पर देखें। दूसरा मॉडल उपयोग करने के लिए `~/.continue/config.yaml` में `model` बदलें और `cn` फिर से शुरू करें। Continue से बाहर निकलने के लिए `/exit` टाइप करें।

### समस्या निवारण

**इंस्टॉल करते समय `Missing required dependencies: unzip. Please install them first.`।** क्या हुआ: इंस्टॉल स्क्रिप्ट को `unzip` चाहिए था और वह रुक गई। संभावित कारण: इस Linux मशीन पर `unzip` इंस्टॉल नहीं है। समाधान: अपने पैकेज मैनेजर से `unzip` इंस्टॉल करें और इंस्टॉल कमांड फिर से चलाएँ।

**`cn` शुरू करते समय `To get started, enter your Anthropic API key.`।** क्या हुआ: `cn` ने आपकी PayPerQ कॉन्फ़िग लोड करने के बजाय पहली बार चलाने पर आने वाला प्रॉम्प्ट शुरू कर दिया। संभावित कारण: आपने सादा `cn` चलाया। समाधान: Ctrl+C दबाएँ, फिर इसे `cn --config ~/.continue/config.yaml` के साथ शुरू करें।

**बैनर के नीचे `Model Capability Warning` ("not recommended for use with cn")।** क्या हुआ: `cn` ने `config.yaml` में दिए मॉडल को सीमित रीज़निंग और टूल कॉलिंग के कारण अनुशंसित नहीं बताया। संभावित कारण: कोई छोटा मॉडल चुना गया था (यह `upstage/solar-mini-4-5` के लिए दिखा)। समाधान: `config.yaml` में कोई दूसरा मॉडल चुनें, जैसे `moonshotai/kimi-k3.1-pro`।

**किसी अनुरोध में 401 या "Invalid API key" त्रुटि आती है।** क्या हुआ: PayPerQ ने कुंजी अस्वीकार कर दी। संभावित कारण: `~/.continue/.env` में कुंजी में टाइपो या अतिरिक्त वर्ण हैं, या Continue जिस स्रोत को पहले पढ़ता है (वर्कस्पेस `.env`, वर्कस्पेस `.continue/.env` या आपका प्रोसेस एनवायरनमेंट) उसमें परिभाषित `PPQ_API_KEY` इसे ओवरराइड कर रहा है। समाधान: कुंजी को [ppq.ai/api-docs](https://ppq.ai/api-docs) से दोबारा कॉपी करें, और किसी भी अन्य `PPQ_API_KEY` को हटाएँ या सही करें।

## कोई समस्या?

कृपया PayPerQ साइट के नीचे दाईं ओर दिए गए ग्राहक संवाद चैटबॉट के माध्यम से, हमारे [Telegram चैनल](https://t.me/+ZjJDTazIrV0zNDFh) पर या [Discord](https://discord.gg/BmMntEShYg) पर हमसे संपर्क करें।

यह गाइड ओपन सोर्स है। यदि कोई चरण अब काम नहीं करता, तो [GitHub पर गाइड](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-continue-with-payperq.md) खोलें और सुधार सुझाने के लिए पेंसिल आइकन का उपयोग करें, या [इश्यू खोलें](https://github.com/PayPerQ/ppq-integration-guides/issues)। बदलाव PayPerQ मेंटेनर की समीक्षा के बाद लाइव होते हैं।
