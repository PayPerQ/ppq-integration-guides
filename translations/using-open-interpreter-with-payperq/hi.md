## Open Interpreter क्या है?

Open Interpreter एक ओपन-सोर्स टर्मिनल कोडिंग एजेंट है। यह आपकी रिपॉज़िटरी की जाँच कर सकता है, फ़ाइलें संपादित कर सकता है, कमांड चला सकता है, diff की समीक्षा कर सकता है और बाद में काम फिर से शुरू कर सकता है।

यह कई मॉडल providers के साथ काम करता है। आप provider और मॉडल को इसकी कॉन्फ़िग फ़ाइल में या `/model` कमांड से चुनते हैं, और जिन कार्यों के लिए वर्कस्पेस से अधिक एक्सेस चाहिए, उनसे पहले यह आपसे पूछता है। यह गाइड PayPerQ को एक कस्टम OpenAI-compatible provider के रूप में जोड़ती है, ताकि आप किसी प्लान के बजाय प्रति अनुरोध भुगतान करें।

## चरण-दर-चरण सेटअप

### 1. पूर्वापेक्षाएँ

- एक PayPerQ अकाउंट और API key। key को [ppq.ai/api-docs](https://ppq.ai/api-docs) से कॉपी करें।
- macOS, Linux या Windows। डॉक्स में macOS, हाल का 64-बिट Linux डिस्ट्रीब्यूशन, और PowerShell वाला Windows सूचीबद्ध हैं (WSL भी समर्थित है)।

### 2. Open Interpreter इंस्टॉल करें

टर्मिनल में इंस्टॉलर चलाएँ:

```bash
curl -fsSL https://www.openinterpreter.com/install | sh
```

इंस्टॉलर आपके प्लेटफ़ॉर्म के लिए रिलीज़ डाउनलोड करता है और आपकी शेल प्रोफ़ाइल के ज़रिए `~/.local/bin` को आपके PATH में जोड़ देता है।

> **शेल प्रोफ़ाइल:** macOS पर डिफ़ॉल्ट शेल zsh है और प्रोफ़ाइल `~/.zshrc` है; अधिकांश Linux डिस्ट्रीब्यूशनों पर यह bash और `~/.bashrc` है; Windows पर PowerShell `$PROFILE` में नामित फ़ाइल लोड करता है। इसे संपादित करने के बाद नया टर्मिनल खोलें।

> **Windows:** आधिकारिक डॉक्स PowerShell से `irm https://www.openinterpreter.com/install.ps1 | iex` के साथ इंस्टॉल करने को कहते हैं।

नया टर्मिनल खोलें, फिर इंस्टॉलेशन जाँचने के लिए यह कमांड चलाएँ:

```bash
interpreter --version
```

आपको `interpreter 0.0.71` (या कोई नया संस्करण) दिखना चाहिए।

![interpreter --version द्वारा प्रिंट किया गया संस्करण](/blog-images/using-open-interpreter-with-payperq/01-install-version.png)

### 3. PayPerQ को provider के रूप में जोड़ें

Open Interpreter अपनी सेटिंग्स `~/.openinterpreter/config.toml` से पढ़ता है। इस फ़ाइल को संपादित करें (यदि मौजूद न हो तो बनाएँ) और नीचे दी गई पंक्तियाँ बिल्कुल शीर्ष पर जोड़ें, फ़ाइल में पहले से मौजूद किसी भी `[section]` हेडर के ऊपर:

```toml
model_provider = "ppq"
model = "moonshotai/kimi-k3.1-pro"

[model_providers.ppq]
name = "PayPerQ"
base_url = "https://api.ppq.ai"
env_key = "PPQ_API_KEY"
wire_api = "chat"
```

> **Windows:** `~` आपका यूज़र फ़ोल्डर है, इसलिए यह फ़ाइल `%USERPROFILE%\.openinterpreter\config.toml` है।

> **नोट:** `moonshotai/kimi-k3.1-pro` एक उदाहरण है। `model` का मान [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) पर पूरे कैटलॉग की किसी एंट्री का `id` फ़ील्ड है। कैटलॉग का फ़ॉर्मैट Open Interpreter के फ़ॉर्मैट से अलग है: आप केवल उसका `id` कॉपी करके `model` में रखते हैं। लिखते समय इस मॉडल की कीमत प्रति 1M इनपुट टोकन $0.03165 और प्रति 1M आउटपुट टोकन $0.13715 है; मौजूदा कीमतों के लिए कैटलॉग देखें।

`env_key` उस एनवायरनमेंट वेरिएबल का नाम बताता है जिससे Open Interpreter key पढ़ता है, और `wire_api = "chat"` वह सेटिंग है जो डॉक्स OpenAI-compatible chat-completions providers के लिए बताते हैं।

### 4. अपनी PayPerQ API key सेट करें

एक कमांड चलाएँ जो आपकी key को `env_key` द्वारा नामित `PPQ_API_KEY` वेरिएबल में संग्रहीत करे। इसे उसी टर्मिनल विंडो में चलाएँ जिसमें अगले चरण में Open Interpreter शुरू करेंगे:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

अब यह वेरिएबल इस टर्मिनल विंडो में सेट है, और अगले चरण में जब आप Open Interpreter शुरू करेंगे, तो वह इसे `env_key` के ज़रिए पढ़ लेगा।

> **Windows:** PowerShell में `$env:PPQ_API_KEY = "<your PayPerQ API key>"` वेरिएबल को केवल मौजूदा विंडो के लिए सेट करता है। इसे नई विंडो के लिए भी बनाए रखने हेतु `setx PPQ_API_KEY "<your PayPerQ API key>"` चलाएँ और नया टर्मिनल खोलें।

### 5. किसी प्रोजेक्ट फ़ोल्डर में Open Interpreter शुरू करें

ऐसे फ़ोल्डर में जाने के लिए कमांड चलाएँ जिसमें कोई ऐसी फ़ाइल हो जिसे पढ़ना सुरक्षित हो, फिर एजेंट शुरू करें:

```bash
cd /path/to/your/project
```

```bash
interpreter
```

प्रॉम्प्ट का क्रम से उत्तर दें:

1. **Trust this folder?** **1. Trust and continue** चुनें और Enter दबाएँ।

आप मुख्य स्क्रीन पर पहुँचेंगे, जिसका हेडर `model:     ppq moonshotai/kimi-k3.1-pro` दिखाता है।

![ppq provider और मॉडल दिखाती Open Interpreter की मुख्य स्क्रीन](/blog-images/using-open-interpreter-with-payperq/06-main-screen.png)

> **नोट:** प्रॉम्प्ट के नीचे `2 warnings · f2 to view` जैसी फ़ुटर पंक्ति दिख सकती है; चेतावनियाँ पढ़ने के लिए F2 दबाएँ।

### 6. Provider और मॉडल जाँचें

प्रॉम्प्ट में यह टाइप करें और Enter दबाएँ:

```text
/status
```

स्टेटस बॉक्स में `Model: moonshotai/kimi-k3.1-pro` और `Model provider: ppq` दिखना चाहिए।

![मॉडल और provider के साथ /status आउटपुट](/blog-images/using-open-interpreter-with-payperq/09-status.png)

### 7. एक टेस्ट प्रॉम्प्ट भेजें

ऐसा अनुरोध टाइप करें जिससे एजेंट फ़ोल्डर की कोई फ़ाइल पढ़े। यह उदाहरण मानता है कि प्रोजेक्ट फ़ोल्डर में `hello.txt` फ़ाइल है:

```text
Read hello.txt and tell me the secret word
```

यदि फ़ाइल पढ़ने के लिए Open Interpreter `Would you like to run the following command?` पूछे, तो **1. Yes, proceed (y)** चुनें।

एजेंट फ़ाइल पढ़ता है और PayPerQ मॉडल से उत्तर देता है, उदाहरण के लिए `The secret word is pineapple.`, जब `hello.txt` में वही वाक्य हो।

![hello.txt पढ़कर उत्तर देता Open Interpreter](/blog-images/using-open-interpreter-with-payperq/12-answer.png)

आपका सेटअप पूरा हो गया। सत्र का टोकन उपयोग देखने के लिए `/status` फिर से चलाएँ, और हर अनुरोध की लागत देखने के लिए [ppq.ai/account-activity](https://ppq.ai/account-activity) खोलें। कैटलॉग के किसी दूसरे मॉडल का उपयोग करने के लिए `~/.openinterpreter/config.toml` में `model` बदलें।

### समस्या-निवारण

**इंस्टॉल के बाद `interpreter: command not found`।** क्या हुआ: टर्मिनल के PATH में अभी `~/.local/bin` नहीं है। संभावित कारण: टर्मिनल इंस्टॉलर द्वारा आपकी शेल प्रोफ़ाइल संपादित करने से पहले खोला गया था। समाधान: नया टर्मिनल खोलें और `interpreter --version` फिर से चलाएँ।

**मुख्य स्क्रीन के बजाय साइन-इन स्क्रीन ("Sign in with ChatGPT" / "Provide your own API key") दिखती है।** क्या हुआ: PayPerQ provider लोड नहीं हुआ। समाधान: `~/.openinterpreter/config.toml` खोलें और जाँचें कि उसमें चरण 3 का provider ब्लॉक है। TOML में `[section]` हेडर के नीचे लिखी key उसी सेक्शन की मानी जाती है, इसलिए `model_provider` और `model` पंक्तियाँ फ़ाइल के शीर्ष पर, हर `[section]` के ऊपर होनी चाहिए। फिर `interpreter` दोबारा शुरू करें।

## समस्याएँ?

कृपया PayPerQ साइट के नीचे दाईं ओर दिए गए ग्राहक संवाद चैटबॉट के ज़रिए, हमारे [Telegram चैनल](https://t.me/+ZjJDTazIrV0zNDFh) पर या [Discord](https://discord.gg/BmMntEShYg) पर हमसे संपर्क करें।

यह गाइड ओपन सोर्स है। यदि कोई चरण अब काम नहीं करता, तो [GitHub पर गाइड](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-open-interpreter-with-payperq.md) खोलें और सुधार सुझाने के लिए पेंसिल आइकन का उपयोग करें, या [एक issue खोलें](https://github.com/PayPerQ/ppq-integration-guides/issues); PayPerQ मेंटेनर की समीक्षा के बाद बदलाव लाइव हो जाते हैं।
