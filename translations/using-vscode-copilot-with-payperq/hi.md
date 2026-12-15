## GitHub Copilot वाला VS Code क्या है?

Visual Studio Code, Microsoft का एक मुफ़्त कोड एडिटर (https://code.visualstudio.com) है, जो Linux, macOS और Windows के लिए उपलब्ध है। GitHub Copilot द्वारा संचालित इसका Chat व्यू आपको कोड के बारे में प्रश्न पूछने और एडिटर में एजेंट चलाने देता है।

GitHub Copilot के मॉडलों के अलावा, VS Code चैट अनुरोधों को ऐसे मॉडल प्रदाता को भी भेज सकता है जिसे आप स्वयं कॉन्फ़िगर करते हैं। इसके दस्तावेज़ में किसी भी OpenAI-संगत API के लिए एक "Custom Endpoint" प्रदाता का वर्णन है, और PayPerQ को जोड़ने के लिए आप यहाँ इसी का उपयोग करेंगे।

## चरण-दर-चरण सेटअप

### 1. पूर्वापेक्षाएँ

- एक PayPerQ अकाउंट और API कुंजी, [ppq.ai/api-docs](https://ppq.ai/api-docs) से।
- Linux, macOS या Windows पर Visual Studio Code।

### 2. VS Code इंस्टॉल करें

VS Code को [code.visualstudio.com](https://code.visualstudio.com) से डाउनलोड करें और इंस्टॉल करें।

> **Linux:** आधिकारिक दस्तावेज़ में Debian, RPM और Snap पैकेज सूचीबद्ध हैं। Debian या Ubuntu पर, `.deb` फ़ाइल डाउनलोड करें और यह कमांड चलाएँ:

```bash
sudo apt install ./<file>.deb
```

> **macOS / Windows:** [code.visualstudio.com/download](https://code.visualstudio.com/download) से इंस्टॉलर का उपयोग करें।

VS Code शुरू करें और Chat व्यू खोलें।

### 3. पहली बार चलाने पर आने वाले डायलॉग का उत्तर दें

पहली बार शुरू करने पर VS Code दो वेलकम डायलॉग दिखा सकता है। PayPerQ के लिए आपको GitHub अकाउंट की आवश्यकता नहीं है।

1. **Welcome to VS Code** आपसे GitHub Copilot का उपयोग करने के लिए साइन इन करने को कहता है। **Continue without Signing In** पर क्लिक करें।
   ![साइन-इन का विकल्प देने वाला वेलकम डायलॉग](/blog-images/using-vscode-copilot-with-payperq/01-first-run-welcome-dialog.png)
2. **Make It Yours** कलर थीम पूछता है। एक चुनें (या हाइलाइट की गई थीम रहने दें) और **Get Started** पर क्लिक करें।

अब Chat व्यू में "Choose how you want to use Copilot" दिखता है, जिसके साथ **Add Models** और **Sign In** बटन हैं।

![Add Models बटन वाला Chat व्यू](/blog-images/using-vscode-copilot-with-payperq/02-welcome-chat-add-models.png)

### 4. PayPerQ को कस्टम एंडपॉइंट के रूप में जोड़ें

Chat व्यू में **Add Models** पर क्लिक करें (या Command Palette से **Chat: Manage Language Models** चलाएँ)। Language Models एडिटर खुलता है, जो खाली होता है।

उस एडिटर में **Add Models** पर क्लिक करें, फिर **Custom Endpoint** चुनें। VS Code क्रम से चार चीज़ें पूछता है:

1. **Group Name**: `PayPerQ` टाइप करें और Enter दबाएँ। मॉडल पिकर में यही नाम दिखाया जाता है।
   ![ग्रुप नाम का प्रॉम्प्ट](/blog-images/using-vscode-copilot-with-payperq/06-group-name-typed.png)
2. **API Key** ("PayPerQ: API Key"): `<your PayPerQ API key>` पेस्ट करें और Enter दबाएँ। VS Code इसे आपके लिए सुरक्षित रखता है और कॉन्फ़िगरेशन फ़ाइल में इसका केवल एक संदर्भ डालता है, इसलिए कुंजी स्वयं वहाँ नहीं लिखी जाती।
   ![API कुंजी का प्रॉम्प्ट](/blog-images/using-vscode-copilot-with-payperq/07-api-key-prompt-empty.png)
3. **API Type**: **Chat Completions** चुनें (हाइलाइट की गई पहली प्रविष्टि)।
   ![API टाइप का प्रॉम्प्ट](/blog-images/using-vscode-copilot-with-payperq/08-api-type-prompt.png)
4. VS Code एक मॉडल टेम्पलेट के साथ `chatLanguageModels.json` खोलता है, जिसे आप अगले चरण में भरेंगे।

### 5. मॉडल भरें

अभी खुली `chatLanguageModels.json` फ़ाइल में, मॉडल प्रविष्टि के तीन खाली मान सेट करें: `id`, `name` और `url`। बाकी फ़ील्ड जैसे बने हैं वैसे ही रहने दें। तब फ़ाइल इस प्रकार दिखती है (`apiKey` संदर्भ VS Code द्वारा बनाया जाता है और आपकी मशीन पर अलग होगा):

```json
[
	{
		"name": "PayPerQ",
		"vendor": "customendpoint",
		"apiKey": "${input:chat.lm.secret.<generated>}",
		"apiType": "chat-completions",
		"models": [
			{
				"id": "anthropic/claude-haiku-5.5",
				"name": "Claude Haiku 5.5",
				"url": "https://api.ppq.ai/v1/chat/completions",
				"toolCalling": true,
				"vision": true,
				"maxInputTokens": 128000,
				"maxOutputTokens": 16000
			}
		]
	}
]
```

फ़ाइल को Ctrl+S (macOS पर Cmd+S) से सेव करें।

![PayPerQ मॉडल के साथ chatLanguageModels.json](/blog-images/using-vscode-copilot-with-payperq/10-chatLanguageModels-json-filled.png)

> **नोट:** `anthropic/claude-haiku-5.5` एक उदाहरण है। लिखते समय इसकी कीमत $0.1055 प्रति 1M इनपुट टोकन और $0.5275 प्रति 1M आउटपुट टोकन है; वर्तमान कीमतों के लिए [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) देखें।

> **नोट:** https://api.ppq.ai/v1/models पर मौजूद पूरा कैटलॉग एक अलग फ़ॉर्मैट का उपयोग करता है। किसी दूसरे मॉडल के लिए, उसका `id` प्रविष्टि के `id` में कॉपी करें और `name` को कोई भी लेबल दें। `url` वही रखें। VS Code दस्तावेज़ के अनुसार एजेंट को ऐसे मॉडल चाहिए जो टूल कॉलिंग का समर्थन करते हों, इसलिए ऐसा मॉडल चुनें जिसके `supported_parameters` में `tools` सूचीबद्ध हो, और `toolCalling` को `true` पर सेट करें।

> **नोट:** VS Code डिफ़ॉल्ट रूप से `Authorization: Bearer <apiKey>` भेजता है, और दस्तावेज़ के अनुसार API पाथ सहित पूरा एंडपॉइंट URL देना आवश्यक है।

> **सुझाव:** आप इस फ़ाइल को किसी भी समय Command Palette में **Chat: Open Language Models (JSON)** से दोबारा खोल सकते हैं, इसलिए आपको इसका स्थान जानने की आवश्यकता नहीं है।

### 6. जाँचें कि मॉडल सूचीबद्ध है

Command Palette (Ctrl+Shift+P, macOS पर Cmd+Shift+P) से **Chat: Manage Language Models** चलाएँ। सूची में **Claude Haiku 5.5** **Tools** और **Vision** लेबल के साथ दिखना चाहिए।

![Claude Haiku 5.5 दिखाती Language Models सूची](/blog-images/using-vscode-copilot-with-payperq/11-language-models-list.png)

### 7. मॉडल चुनें और एक टेस्ट प्रॉम्प्ट भेजें

1. Chat इनपुट में मॉडल पिकर पर क्लिक करें (**Agent** के दाईं ओर का आइकन)। **PayPerQ** टैब के अंतर्गत **Claude Haiku 5.5** चुना हुआ है।
   ![PayPerQ ग्रुप के साथ मॉडल पिकर](/blog-images/using-vscode-copilot-with-payperq/12-model-picker-payperq.png)
2. Chat इनपुट पर क्लिक करें, नीचे दिया गया प्रॉम्प्ट टाइप करें और Enter दबाएँ:

```text
Reply with the word OK
```

Chat व्यू `OK` के साथ उत्तर देता है।

![OK उत्तर देता Chat](/blog-images/using-vscode-copilot-with-payperq/13-test-prompt-answer.png)

सेटअप पूरा हो गया। प्रत्येक अनुरोध की लागत [ppq.ai/account-activity](https://ppq.ai/account-activity) पर देखें। दूसरे मॉडल का उपयोग करने के लिए, चरण 5 की तरह `models` सूची में एक प्रविष्टि जोड़ें और उसे मॉडल पिकर में चुनें।

### समस्या निवारण

**मॉडल पिकर में दिखाई नहीं देता।** क्या हुआ: VS Code ने नया कॉन्फ़िगरेशन लोड नहीं किया है। संभावित कारण: फ़ाइल सेव नहीं की गई थी। समाधान: `chatLanguageModels.json` को सेव करें, और यदि मॉडल फिर भी न दिखे, तो VS Code दस्तावेज़ की सलाह के अनुसार VS Code को पुनः आरंभ करें।

**प्रॉम्प्ट भेजने के बाद ऑथेंटिकेशन (401) की त्रुटि।** क्या हुआ: PayPerQ ने कुंजी अस्वीकार कर दी ("API key not found or has been revoked")। संभावित कारण: कुंजी गलत तरीके से पेस्ट हुई, या वह अमान्य या रद्द है। समाधान: [ppq.ai/api-docs](https://ppq.ai/api-docs) से वर्तमान कुंजी कॉपी करें, फिर **Chat: Manage Language Models** चलाकर उसे दोबारा दर्ज करें, या प्रदाता को फिर से जोड़ें।

**कोई एजेंट मॉडल/टूल-कॉलिंग की समस्या बताता है।** क्या हुआ: VS Code दस्तावेज़ के अनुसार एजेंट को ऐसे मॉडल चाहिए जो टूल कॉलिंग का समर्थन करते हों। समाधान: कैटलॉग में ऐसा मॉडल चुनें जिसके `supported_parameters` में `tools` शामिल हो, और `toolCalling` को `true` पर सेट रखें।

## कोई समस्या?

कृपया PayPerQ साइट के नीचे दाईं ओर दिए गए ग्राहक संवाद चैटबॉट के माध्यम से, हमारे [Telegram चैनल](https://t.me/+ZjJDTazIrV0zNDFh) पर या [Discord](https://discord.gg/BmMntEShYg) पर हमसे संपर्क करें।

यह गाइड ओपन सोर्स है। यदि कोई चरण अब काम नहीं करता, तो [GitHub पर गाइड](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-vscode-copilot-with-payperq.md) खोलें और सुधार सुझाने के लिए पेंसिल आइकन का उपयोग करें, या [एक issue खोलें](https://github.com/PayPerQ/ppq-integration-guides/issues); बदलाव PayPerQ मेंटेनर की समीक्षा के बाद लाइव होते हैं।
