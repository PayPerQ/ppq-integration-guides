## T3 Code क्या है?

[T3 Code](https://t3.codes) कोडिंग एजेंट्स के लिए एक ओपन-सोर्स कंट्रोल प्लेन है, जिसे T3 Tools, Inc. ने बनाया है। यह आपकी मशीन पर इंस्टॉल किए गए एजेंट्स (Claude Code, Codex, OpenCode, Pi और अन्य) को चलाता है और उन्हें एक ही इंटरफ़ेस देता है: डेस्कटॉप ऐप, वेब ऐप और मोबाइल ऐप। सोर्स कोड [GitHub](https://github.com/pingdotgg/t3code) पर MIT लाइसेंस के तहत उपलब्ध है।

T3 Code खुद कोई एजेंट नहीं है; यह आपके इंस्टॉल किए हुए एजेंट्स को चलाता है। यह गाइड T3 Code में दूसरा Claude Code provider instance जोड़ती है, उसे PayPerQ के Anthropic-संगत एंडपॉइंट की ओर इंगित करती है, और आपकी PayPerQ API key को उस instance के एनवायरनमेंट वेरिएबल्स में सहेजती है। इससे उस instance के थ्रेड्स का बिल PayPerQ द्वारा उपयोग के अनुसार बनता है।

## चरण-दर-चरण सेटअप

### 1. पूर्वापेक्षाएँ

- एक PayPerQ अकाउंट और API key। [ppq.ai/api-docs](https://ppq.ai/api-docs) खोलें और "Your API Key" बॉक्स से key कॉपी करें।
- macOS, Windows या Linux: T3 Code के डॉक्स में तीनों सूचीबद्ध हैं।

### 2. T3 Code इंस्टॉल करें

टर्मिनल में **यह कमांड चलाएँ**:

```bash
curl -fsSL https://t3.codes/install.sh | sh
```

आउटपुट के अंत में `Installed T3 Code <version>` दिखता है, और `t3` कमांड `~/.local/bin` में रखी जाती है।

> **Windows:** T3 Code के डॉक्स PowerShell के लिए यह कमांड देते हैं: `irm https://t3.codes/install.ps1 | iex`।

> **विकल्प:** T3 Code डेस्कटॉप ऐप के रूप में भी उपलब्ध है: इसे [t3.codes/download](https://t3.codes/download) से डाउनलोड करें, या macOS पर `brew install --cask t3-code` अथवा Windows पर `winget install T3Tools.T3Code` चलाएँ। बाद के चरणों में provider सेटिंग्स डेस्कटॉप ऐप में भी वही हैं।

यदि आपका टर्मिनल बाद में बताए कि `t3` नहीं मिला, तो अपने शेल प्रोफ़ाइल में `~/.local/bin` को PATH में जोड़ें, फिर नया टर्मिनल खोलें।

> **शेल प्रोफ़ाइल:** macOS पर डिफ़ॉल्ट शेल zsh है और प्रोफ़ाइल `~/.zshrc` है; अधिकांश Linux डिस्ट्रीब्यूशन पर यह bash और `~/.bashrc` है; Windows पर PowerShell `$PROFILE` द्वारा बताई गई फ़ाइल लोड करता है। इसे एडिट करने के बाद नया टर्मिनल खोलें।

### 3. T3 Code शुरू करें और वेब ऐप खोलें

सर्वर शुरू करने के लिए **यह कमांड चलाएँ**:

```bash
t3 serve
```

टर्मिनल `T3 Code server is ready.` प्रिंट करता है और उसके बाद एक `Pairing URL`। **उस Pairing URL को** अपने ब्राउज़र में खोलें। जो पेज खुलता है वह Welcome पेज है, जिसका शीर्षक "Set up your agents" है। टर्मिनल को चालू रहने दें।

> **सुझाव:** `t3` को `serve` के बिना चलाने पर सर्वर शुरू हो जाता है और वेब ऐप आपके ब्राउज़र में अपने-आप खुल जाता है।

### 4. Welcome पेज से Claude Code इंस्टॉल करें

T3 Code को एक इंस्टॉल किया हुआ एजेंट चाहिए। Welcome पेज पर इन निर्देशों का पालन करें:

1. **Claude सेट अप करें।** **Claude** के बगल में **Set up** पर क्लिक करें। T3 Code Claude Code इंस्टॉल करता है और उसके वर्ज़न के साथ `Installed` दिखाता है। यदि Claude Code पहले से इंस्टॉल है, तो यह इंस्टॉल चरण छोड़ दिया जाता है।
2. **Claude में साइन इन करें।** अगला चरण आपसे claude.com पर साइन इन करने को कहता है। **Cancel** पर क्लिक करें: अगले चरणों में आप जो PayPerQ key जोड़ेंगे, वह इस साइन-इन की जगह लेगी।
   ![Claude इंस्टॉल होने और साइन-इन चरण दिखाने वाला Welcome पेज](/blog-images/using-t3-code-with-payperq/05-claude-installed.png)
3. **ऐप में प्रवेश करें।** **Start without an agent** पर क्लिक करें। ऐप "What should we work on?" पर खुलता है।

> **नोट:** Welcome पेज Codex और Antigravity कमांड-लाइन टूल्स भी इंस्टॉल कर सकता है। इस गाइड के लिए आपको उनकी ज़रूरत नहीं है।

### 5. PayPerQ को provider के रूप में जोड़ें

साइडबार के नीचे गियर आइकन से **Settings** खोलें, फिर **Providers** चुनें। **Providers** शीर्षक के बगल में, या provider सूची के नीचे, **Add provider** पर क्लिक करें। तीन चरणों वाला एक डायलॉग खुलता है:

1. **Provider.** **Claude** चुनें और **Next** पर क्लिक करें।
   ![Claude चुने जाने के साथ Add provider डायलॉग](/blog-images/using-t3-code-with-payperq/10-add-provider-claude-selected.png)
2. **Identity.** **Label** में `PayPerQ` लिखें। **Instance ID** को जैसा भरा है वैसा ही रहने दें (`claudeAgent_payperq`) और **Next** पर क्लिक करें।
   ![PayPerQ लेबल के साथ Identity चरण](/blog-images/using-t3-code-with-payperq/12-identity-label.png)
3. **Config.** **CLAUDE_CONFIG_DIR path** में `~/.claude_payperq` लिखें। बाकी फ़ील्ड खाली छोड़ें और **Add instance** पर क्लिक करें।
   ![CLAUDE_CONFIG_DIR path भरे जाने के साथ Config चरण](/blog-images/using-t3-code-with-payperq/14-config-dir-filled.png)

`Provider instance added` संदेश दिखता है और **PayPerQ** provider सूची में दिखाई देता है। अगले चरण में key जोड़ने तक उसकी स्थिति `Not authenticated` रहती है।

> **नोट:** अलग config डायरेक्टरी इस instance के लॉगिन और सेटिंग्स को किसी भी अन्य Claude Code instance से अलग रखती है, जैसा कि T3 Code के डॉक्स अलग अकाउंट और एंडपॉइंट्स के लिए सुझाते हैं।

### 6. PayPerQ एंडपॉइंट और API key दर्ज करें

provider सूची में **PayPerQ** चुनें, **Environment** → **Variables** तक स्क्रॉल करें, और दो वेरिएबल दर्ज करें। हर **Add variable** क्लिक एक पंक्ति जोड़ता है जिसमें नाम का फ़ील्ड और वैल्यू का फ़ील्ड होता है।

1. **पहला वेरिएबल।** **Add variable** पर क्लिक करें। नाम `ANTHROPIC_BASE_URL` रखें और वैल्यू यह रखें:

   ```text
   https://api.ppq.ai
   ```

2. **दूसरा वेरिएबल।** फिर से **Add variable** पर क्लिक करें। नाम `ANTHROPIC_AUTH_TOKEN` रखें और वैल्यू के रूप में `<your PayPerQ API key>` पेस्ट करें। टाइप करते समय वैल्यू छिपी (masked) रहती है।
3. **वैल्यू सहेजें।** वैल्यू फ़ील्ड के बाहर क्लिक करें (या Tab दबाएँ) ताकि वह स्टोर हो जाए।
   ![API key masked के साथ एनवायरनमेंट वेरिएबल्स](/blog-images/using-t3-code-with-payperq/17-env-vars-filled.png)

अब दोनों पंक्तियाँ `Stored secret, enter a new value to replace` दिखाती हैं, और **PayPerQ** कार्ड `Authenticated · Custom API endpoint` में बदल जाता है।

![दोनों वेरिएबल स्टोर हुए और PayPerQ authenticated दिख रहा है](/blog-images/using-t3-code-with-payperq/21-env-vars-saved.png)

> **नोट:** T3 Code नए वेरिएबल्स को डिफ़ॉल्ट रूप से संवेदनशील (sensitive) चिह्नित करता है और संवेदनशील वैल्यू को अपनी सेटिंग्स से अलग स्टोर करता है। दोनों वेरिएबल्स के लिए इस डिफ़ॉल्ट को वैसा ही रहने दें।

### 7. provider जाँचें और मॉडल चुनें

**Settings** बंद करें। होम पेज पर नया थ्रेड खोलने के लिए **Start without a project** पर क्लिक करें। मैसेज बॉक्स में मॉडल बटन पर क्लिक करें (नया थ्रेड `Opus 5.5` पर शुरू होता है)।

पिकर PayPerQ instance के Claude मॉडल सूचीबद्ध करता है, जिनमें से हर एक पर `PayPerQ` लेबल होता है, उदाहरण के लिए `Claude Sonnet 5.5`। **`Claude Sonnet 5.5` चुनें**; अब मॉडल बटन पर `Sonnet 5.5` लिखा दिखता है।

![PayPerQ instance के मॉडल सूचीबद्ध करने वाला मॉडल पिकर](/blog-images/using-t3-code-with-payperq/24-model-picker.png)

> **नोट:** लिखे जाने के समय `Claude Sonnet 5.5` की कीमत प्रति 1M इनपुट टोकन $2.11 और प्रति 1M आउटपुट टोकन $10.55 है। मौजूदा कीमतों के लिए [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) देखें।

> **नोट:** पिकर में दिखने वाली मॉडल सूची T3 Code की अपनी Claude मॉडल नामों की सूची है, जो यहाँ उदाहरण के रूप में दिखाई गई है। [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) पर PayPerQ कैटलॉग का फ़ॉर्मैट अलग है: हर एंट्री का `id` (उदाहरण के लिए `anthropic/claude-sonnet-5.5`) मॉडल का नाम है, और `pricing` में कीमतें होती हैं। कैटलॉग के ऐसे मॉडल का उपयोग करने के लिए जो पिकर में सूचीबद्ध नहीं है, **Settings** → **Providers** → **PayPerQ** खोलें, **Models** के नीचे **Add custom model** पर क्लिक करें, कैटलॉग का `id` लिखें और **Add** पर क्लिक करें; इसके बाद वह पिकर में `PayPerQ` लेबल के साथ दिखाई देता है।

### 8. एक टेस्ट प्रॉम्प्ट भेजें

मैसेज बॉक्स में **यह प्रॉम्प्ट लिखें** और Enter दबाएँ:

```text
Reply with the word OK
```

उत्तर `OK` थ्रेड में दिखता है, और T3 Code थ्रेड को अपने-आप शीर्षक देता है।

![PayPerQ मॉडल से उत्तर OK के साथ थ्रेड](/blog-images/using-t3-code-with-payperq/26-test-answer.png)

सेटअप पूरा हो गया। इन अनुरोधों का उपयोग और लागत [ppq.ai/account-activity](https://ppq.ai/account-activity) पर देखें। दूसरा मॉडल इस्तेमाल करने के लिए, किसी भी नए थ्रेड के मॉडल बटन में उसे चुनें।

### समस्या निवारण

**PayPerQ कार्ड `Not authenticated · Claude could not authenticate` दिखाता है।** क्या हुआ: instance में कोई key स्टोर नहीं है। संभावित कारण: `ANTHROPIC_AUTH_TOKEN` की वैल्यू टाइप की गई थी, लेकिन आपने फ़ील्ड के बाहर क्लिक नहीं किया, इसलिए वह स्टोर नहीं हुई। समाधान: **Settings** → **Providers** → **PayPerQ** खोलें, दोनों वेरिएबल जाँचें, `ANTHROPIC_AUTH_TOKEN` पंक्ति में key फिर से दर्ज करें, फ़ील्ड के बाहर क्लिक करें और जाँचें कि पंक्ति `Stored secret` दिखाती है।

**इंस्टॉल करने के बाद `t3: command not found`।** क्या हुआ: टर्मिनल को `t3` कमांड नहीं मिल रही। संभावित कारण: `~/.local/bin`, जहाँ इंस्टॉलर `t3` रखता है, आपके PATH में नहीं है। समाधान: अपने शेल प्रोफ़ाइल में `~/.local/bin` को PATH में जोड़ें और नया टर्मिनल खोलें।

**कोई provider दिखाई नहीं देता या बताता है कि उसका CLI नहीं मिला।** क्या हुआ: T3 Code को उस मशीन पर एजेंट की कमांड नहीं मिली जिस पर सर्वर चल रहा है। संभावित कारण: CLI इंस्टॉल नहीं है या उस मशीन के `PATH` में नहीं है। समाधान: उसे इंस्टॉल करें, या **Settings** → **Providers** के अंतर्गत provider की सेटिंग्स में **Binary path** सेट करें, जैसा T3 Code के डॉक्स बताते हैं।

**काम करने वाला provider T3 Code की readiness जाँच के दौरान टाइमआउट हो जाता है।** क्या हुआ: जाँच का समय समाप्त हो गया। संभावित कारण: धीमी मशीन को डिफ़ॉल्ट probe डेडलाइन से अधिक समय चाहिए। समाधान: सर्वर रोकें और उसे लंबी probe डेडलाइन के साथ फिर से शुरू करें, जैसा T3 Code के डॉक्स Claude के लिए बताते हैं:

```bash
T3CODE_CLAUDE_PROBE_TIMEOUT_MS=60000 t3 serve
```

## कोई समस्या?

कृपया PayPerQ साइट के नीचे दाईं ओर दिए गए ग्राहक संवाद चैटबॉट के माध्यम से, हमारे [Telegram चैनल](https://t.me/+ZjJDTazIrV0zNDFh) पर या [Discord](https://discord.gg/BmMntEShYg) पर हमसे संपर्क करें।

यह गाइड ओपन सोर्स है। यदि कोई चरण अब काम नहीं करता, तो [GitHub पर गाइड](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-t3-code-with-payperq.md) खोलें और सुधार प्रस्तावित करने के लिए पेंसिल आइकन का उपयोग करें, या [एक issue खोलें](https://github.com/PayPerQ/ppq-integration-guides/issues); PayPerQ मेंटेनर की समीक्षा के बाद बदलाव लाइव हो जाते हैं।
