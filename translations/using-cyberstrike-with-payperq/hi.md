## CyberStrike क्या है?

CyberStrike, [cyberstrike.io](https://cyberstrike.io) का एक ओपन-सोर्स, AI-सहायता प्राप्त ऑफ़ेंसिव सिक्योरिटी हार्नेस है। आप टर्मिनल इंटरफ़ेस (TUI) में अपना टार्गेट बताते हैं और इसके एजेंट असेसमेंट चलाते हैं: रिकॉनिसेंस, वल्नरेबिलिटी टेस्टिंग और रिपोर्टिंग। सोर्स [github.com/CyberStrikeus/CyberStrike](https://github.com/CyberStrikeus/CyberStrike) पर है और डॉक्स [docs.cyberstrike.io](https://docs.cyberstrike.io) पर हैं।

CyberStrike कई मॉडल प्रोवाइडरों के साथ काम करता है, और इसके डॉक्स बताते हैं कि कॉन्फ़िग फ़ाइल में `provider` के अंतर्गत OpenAI-संगत एंडपॉइंट कैसे परिभाषित किया जाए। इसी तरीके से यह गाइड इसे PayPerQ से जोड़ती है।

## चरण-दर-चरण सेटअप

### 1. पूर्वापेक्षाएँ

- एक PayPerQ अकाउंट और API कुंजी। [ppq.ai/api-docs](https://ppq.ai/api-docs) खोलें और "Your API Key" बॉक्स से कुंजी कॉपी करें।
- Node.js 18.0 या नया संस्करण। CyberStrike के डॉक्स इसे न्यूनतम आवश्यकता बताते हैं (20.0+ अनुशंसित)।
- macOS 12+, Ubuntu 20.04+ या Windows 10+, यानी वे ऑपरेटिंग सिस्टम जो CyberStrike के डॉक्स में सूचीबद्ध हैं।

### 2. CyberStrike इंस्टॉल करें

टर्मिनल में यह कमांड चलाएँ:

```bash
npm install -g @cyberstrike-io/cyberstrike@latest
```

फिर इंस्टॉलेशन जाँचें:

```bash
cyberstrike --version
```

यह एक वर्शन नंबर प्रिंट करता है, जैसे `2.0.0`।

> **नोट:** अगर इंस्टॉल `EACCES` और `mkdir /usr/local/lib/node_modules` के साथ रुक जाए, तो इस गाइड के अंत में समस्या-निवारण देखें।

### 3. PayPerQ को प्रोवाइडर के रूप में जोड़ें

CyberStrike में कॉन्फ़िग के लिए कोई init कमांड नहीं है, इसलिए फ़ाइल आपको खुद बनानी होगी। पहले फ़ोल्डर बनाने के लिए एक कमांड चलाएँ:

```bash
mkdir -p ~/.config/cyberstrike
```

फिर `~/.config/cyberstrike/cyberstrike.json` फ़ाइल इस सामग्री के साथ बनाएँ:

```json
{
  "provider": {
    "payperq": {
      "name": "PayPerQ",
      "api": "https://api.ppq.ai",
      "models": {
        "moonshotai/kimi-k3.1-pro": { "name": "Kimi K3.1 Pro" }
      }
    }
  },
  "model": "payperq/moonshotai/kimi-k3.1-pro"
}
```

> **Windows:** `~` आपका यूज़र फ़ोल्डर है, इसलिए यह फ़ाइल `%USERPROFILE%\.config\cyberstrike\cyberstrike.json` है।

`api` फ़ील्ड बेस URL है और CyberStrike को `payperq` को प्रोवाइडर के रूप में लोड करने के लिए कहता है। `payperq` प्रोवाइडर ID है, जिसे आप चरण 4 में फिर से दर्ज करेंगे। `models` के अंतर्गत जो कुंजी है, वह कैटलॉग का मॉडल ID है, और `"model"` इसे `provider-id/model-id` के रूप में डिफ़ॉल्ट चुनता है।

> **नोट:** लेखन के समय `moonshotai/kimi-k3.1-pro` की कीमत प्रति 1M इनपुट टोकन $2.11 और प्रति 1M आउटपुट टोकन $10.55 है। कीमतें बदलती रहती हैं; मौजूदा कीमतों के लिए [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) देखें।

> **नोट:** मॉडल सूची एक उदाहरण है। पूरी कैटलॉग [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) पर है, और उसका फ़ॉर्मेट CyberStrike के फ़ॉर्मेट से अलग है: कैटलॉग का `id` ही वह कुंजी है जिसे आप `models` के अंतर्गत (और `provider-id/model-id` मान में) रखते हैं।

### 4. अपनी PayPerQ API कुंजी स्टोर करें

टर्मिनल में एक कमांड चलाएँ:

```bash
cyberstrike auth login
```

CyberStrike कई सवाल पूछता है:

1. **Select provider.** `Other` टाइप करें और Enter दबाएँ।
2. **Enter provider id.** `payperq` टाइप करें और Enter दबाएँ। यह चरण 3 की कॉन्फ़िग फ़ाइल में `provider` के अंतर्गत दिए गए प्रोवाइडर ID से मेल खाना चाहिए (यहाँ `payperq`)।
   ![प्रोवाइडर id का प्रॉम्प्ट](/blog-images/using-cyberstrike-with-payperq/07-auth-login-key-prompt.png)
3. **Warning.** CyberStrike एक सूचना प्रिंट करता है कि प्रोवाइडर को `cyberstrike.json` में भी कॉन्फ़िगर करना ज़रूरी है। आप यह चरण 3 में कर चुके हैं, इसलिए आगे बढ़ें।
4. **Enter your API key.** `<your PayPerQ API key>` पेस्ट करें और Enter दबाएँ। फ़ील्ड कुंजी को मास्क किए गए वर्गों के रूप में दिखाती है।
   ![API कुंजी फ़ील्ड, मास्क की हुई](/blog-images/using-cyberstrike-with-payperq/08-auth-login-key-entered.png)
5. **Done.** कमांड `Done` प्रिंट करता है और आपके शेल पर लौट आता है।
   ![auth login पूरा हुआ](/blog-images/using-cyberstrike-with-payperq/09-auth-login-done.png)

कुंजी `~/.local/share/cyberstrike/auth.json` में सेव होती है, कॉन्फ़िग फ़ाइल में नहीं।

> **Windows:** `~` आपका यूज़र फ़ोल्डर है, इसलिए यह फ़ाइल `%USERPROFILE%\.local\share\cyberstrike\auth.json` है।

> **नोट:** CyberStrike के डॉक्स क्रेडेंशियल जोड़ने के तीन तरीके बताते हैं: "in priority order: 1. Environment Variables 2. TUI Login ... 3. Configuration File"। अगर आपने इस प्रोवाइडर के लिए किसी एनवायरनमेंट वेरिएबल या कॉन्फ़िग फ़ाइल में भी कुंजी सेट की है, तो अनुरोध अस्वीकार होने पर पहले उसे जाँचें।

### 5. CyberStrike शुरू करें और मॉडल जाँचें

TUI शुरू करने के लिए एक कमांड चलाएँ:

```bash
cyberstrike
```

इनपुट बॉक्स खुलता है और उसके नीचे की लाइन में `Cyberstrike  Kimi K3.1 Pro PayPerQ` लिखा होता है। CyberStrike ने आपके कॉन्फ़िग से डिफ़ॉल्ट मॉडल लोड कर लिया है।

`/models` टाइप करें और Enter दबाएँ। "Select model" डायलॉग खुलता है और `PayPerQ` ग्रुप के अंतर्गत `Kimi K3.1 Pro` सूचीबद्ध दिखता है। इसे बंद करने के लिए Esc दबाएँ।

![PayPerQ ग्रुप के साथ Select model डायलॉग](/blog-images/using-cyberstrike-with-payperq/12-models.png)

### 6. एक टेस्ट प्रॉम्प्ट भेजें

इनपुट बॉक्स में यह प्रॉम्प्ट टाइप करें और Enter दबाएँ:

```text
Reply with the word OK
```

मॉडल `OK` जवाब देता है, और जवाब के नीचे की लाइन में `Cyberstrike · moonshotai/kimi-k3.1-pro` दिखता है।

![CyberStrike PayPerQ के ज़रिए OK का जवाब देते हुए](/blog-images/using-cyberstrike-with-payperq/13-test-prompt.png)

सेटअप पूरा हो गया। हर अनुरोध की लागत [ppq.ai/account-activity](https://ppq.ai/account-activity) पर देखें। कोई दूसरा मॉडल इस्तेमाल करने के लिए, उसे कैटलॉग से उसकी ID के साथ `cyberstrike.json` में `models` के अंतर्गत जोड़ें और `/models` से चुनें।

### समस्या-निवारण

**इंस्टॉल के दौरान `npm ERR! code: 'EACCES'` के साथ `mkdir /usr/local/lib/node_modules`।** क्या हुआ: npm ने किसी ऐसे सिस्टम फ़ोल्डर में लिखने की कोशिश की जिसमें आपके यूज़र को लिखने की अनुमति नहीं है। संभावित कारण: Node.js सिस्टम-वाइड इंस्टॉल किया गया था, उदाहरण के लिए Linux पैकेज मैनेजर से। समाधान: इंस्टॉल कमांड `sudo` के साथ चलाएँ, या Node.js अपने यूज़र फ़ोल्डर में इंस्टॉल करें और फिर से चलाएँ।

**`/connect` में PayPerQ खोजने पर "No results found" दिखता है।** क्या हुआ: `/connect` डायलॉग ने CyberStrike की प्रोवाइडर सूची में खोजा और PayPerQ की कोई एंट्री नहीं मिली। समाधान: PayPerQ एक कस्टम प्रोवाइडर है, इसलिए इसे `cyberstrike.json` में जोड़ें (चरण 3) और कुंजी को `cyberstrike auth login` से स्टोर करें (चरण 4)।

**प्रॉम्प्ट भेजने के बाद `401 Unauthorized`।** क्या हुआ: प्रोवाइडर ने कुंजी अस्वीकार कर दी। संभावित कारण: कुंजी पेस्ट करते समय कोई अक्षर छूट गया, या कोई दूसरी कुंजी किसी एनवायरनमेंट वेरिएबल या कॉन्फ़िग फ़ाइल से आ रही है (चरण 4 का नोट देखें)। समाधान: [ppq.ai/api-docs](https://ppq.ai/api-docs) से ली गई कुंजी के साथ `cyberstrike auth login` फिर से चलाएँ। CyberStrike के डॉक्स यह भी कहते हैं कि इसकी जाँच करें: "the API key env var and that it's referenced with `{env:VAR}`"।

**`Model not found`।** क्या हुआ: मॉडल ID स्वीकार नहीं हुई। संभावित कारण: CyberStrike के डॉक्स के अनुसार, "the model id must match the provider's format and be listed under `models`"। समाधान: ID को [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) से ज्यों-का-त्यों कॉपी करें और उसे `cyberstrike.json` में `models` के अंतर्गत सूचीबद्ध करें।

**किसी मॉडल से अजीब या अधूरे जवाब।** क्या हुआ: CyberStrike के डॉक्स कहते हैं कि "the endpoint may not be fully OpenAI-compatible; tool calling and streaming vary by provider"। समाधान: `/models` से कोई दूसरा मॉडल चुनें।

## समस्या आ रही है?

कृपया PayPerQ साइट के नीचे दाईं ओर मौजूद कस्टमर कम्युनिकेशन चैटबॉट के ज़रिए, हमारे [Telegram चैनल](https://t.me/+ZjJDTazIrV0zNDFh) पर या [Discord](https://discord.gg/BmMntEShYg) पर हमसे संपर्क करें।

यह गाइड ओपन सोर्स है। अगर कोई चरण अब काम नहीं करता, तो [GitHub पर गाइड](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-cyberstrike-with-payperq.md) खोलें और सुधार सुझाने के लिए पेंसिल आइकन का उपयोग करें, या [इश्यू खोलें](https://github.com/PayPerQ/ppq-integration-guides/issues); बदलाव PayPerQ मेंटेनर की समीक्षा के बाद लाइव होते हैं।
