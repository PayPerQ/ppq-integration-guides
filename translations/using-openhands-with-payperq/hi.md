## OpenHands क्या है?

OpenHands AI कोडिंग एजेंट चलाने का एक ओपन प्लेटफ़ॉर्म है, जिसका उपयोग वास्तविक इंजीनियरिंग कार्यों में किया जाता है। इसके [दस्तावेज़ों](https://docs.openhands.dev/overview/introduction.md) के अनुसार, आप एजेंटों को बातचीत (conversations) में चलाते हैं, शेड्यूल और इवेंट से उन्हें स्वचालित करते हैं, स्किल्स, प्लगइन और MCP सर्वर से उनकी क्षमताएँ बढ़ाते हैं, और किसी भी LLM का उपयोग कर सकते हैं।

Agent Canvas OpenHands का मुफ़्त, ओपन-सोर्स वर्कस्पेस है, जिसे आप अपनी मशीन पर चलाते हैं। आप इसे ब्राउज़र में खोलते हैं, वर्कस्पेस के रूप में एक फ़ोल्डर चुनते हैं और OpenHands एजेंट से चैट करते हैं, जो उस फ़ोल्डर की फ़ाइलें पढ़ और संपादित कर सकता है। यह गाइड npm से Agent Canvas इंस्टॉल करती है और उसके एजेंट को PayPerQ से जोड़ती है।

## चरण-दर-चरण सेटअप

### 1. पूर्वापेक्षाएँ जाँचें

आपको इनकी ज़रूरत होगी:

- एक PayPerQ खाता और API कुंजी। कुंजी [ppq.ai/api-docs](https://ppq.ai/api-docs) से कॉपी करें।
- Node.js 24 या उसके बाद का संस्करण और [`uv`](https://docs.astral.sh/uv/getting-started/installation/)। OpenHands के दस्तावेज़ों के अनुसार, लोकल एजेंट सर्वर रनटाइम `uv` का उपयोग करता है।
- macOS, Linux, या PowerShell अथवा WSL2 वाला Windows, यानी वे सेटअप जिन्हें OpenHands के दस्तावेज़ npm इंस्टॉल के लिए बताते हैं।

Node.js जाँचने के लिए एक कमांड चलाएँ:

```bash
node --version
```

प्रिंट होने वाला संस्करण `v24` या उससे ऊँचे संस्करण से शुरू होना चाहिए।

`uv` जाँचने के लिए एक कमांड चलाएँ:

```bash
uv --version
```

यह `uv 0.13.15` जैसा कोई संस्करण प्रिंट करता है।

### 2. Agent Canvas इंस्टॉल करें

पैकेज को ग्लोबली इंस्टॉल करने के लिए एक कमांड चलाएँ:

```bash
npm install -g @openhands/agent-canvas
```

npm `added 468 packages` जैसी किसी पंक्ति के साथ समाप्त होता है।

> **नोट:** npm पैकेज की गिनती के बाद `install-scripts` चेतावनियाँ प्रिंट कर सकता है। पैकेज इंस्टॉल हो चुका है।

### 3. Agent Canvas शुरू करें

पूरा लोकल स्टैक शुरू करने के लिए एक कमांड चलाएँ:

```bash
agent-canvas
```

टर्मिनल `Agent Canvas + Automation Stack` शीर्षक वाला एक बॉक्स प्रिंट करता है, जिसमें `Main UI: http://localhost:8000/` होता है। पहली बार शुरू करने पर कुछ डिपेंडेंसी डाउनलोड होती हैं, इसलिए एक मिनट लग सकता है।

![मुख्य UI के पते के साथ Agent Canvas का स्टार्टअप बैनर](/blog-images/using-openhands-with-payperq/02-agent-canvas-start.png)

Agent Canvas इस्तेमाल करते समय इस टर्मिनल को खुला रखें। अपने ब्राउज़र में `http://localhost:8000` खोलें।

### 4. टेस्ट के लिए एक फ़ोल्डर बनाएँ

अपने होम फ़ोल्डर में `project` नाम का एक फ़ोल्डर बनाएँ, और उसके अंदर `hello.txt` नाम की एक टेक्स्ट फ़ाइल बनाएँ, जिसमें केवल यह एक पंक्ति हो:

```text
The PayPerQ test file says: pineapple-42
```

चरण 6 में आप इस फ़ोल्डर को वर्कस्पेस के रूप में चुनेंगे, और चरण 8 का टेस्ट प्रॉम्प्ट एजेंट से यह फ़ाइल पढ़ने को कहेगा।

### 5. पहली बार के सेटअप में PayPerQ जोड़ें

जब आप पहली बार Agent Canvas खोलते हैं, तो एक सेटअप विज़ार्ड दिखाई देता है। उसके प्रॉम्प्ट के उत्तर क्रम से दें:

1. **Help improve OpenHands.** स्क्रीन पूछती है कि गुमनाम उपयोग डेटा भेजना है या नहीं, और चेकबॉक्स पहले से चुना हुआ है। चेकबॉक्स को वैसे ही रखें या हटा दें, फिर **Confirm preferences** पर क्लिक करें।
2. **Choose your agent.** **OpenHands** चुना हुआ है। **Next** पर क्लिक करें।
3. **Set up your LLM.** फ़ॉर्म **Basic** टैब पर खुलता है। **Advanced** टैब पर क्लिक करें।
   ![Advanced टैब चुनी हुई Set up your LLM स्क्रीन](/blog-images/using-openhands-with-payperq/05-set-up-llm-advanced-empty.png)
4. **Authentication.** **API key** रहने दें।
5. **Custom Model.** टेक्स्ट को `openai/moonshotai/kimi-k3.1-pro` से बदलें।
6. **Base URL.** `https://api.ppq.ai/v1` टाइप करें।
7. **API Key.** `<your PayPerQ API key>` पेस्ट करें। फ़ील्ड में कुंजी नहीं, बिंदु दिखते हैं।
   ![PayPerQ मॉडल, बेस URL और मास्क की गई API कुंजी के साथ भरा हुआ Advanced टैब](/blog-images/using-openhands-with-payperq/06-set-up-llm-advanced-filled.png)
8. **Next** पर क्लिक करें।
9. **Say hello.** अंतिम स्क्रीन पहला संदेश और वर्कफ़्लो टेम्पलेट सुझाती है। **Close** पर क्लिक करें। आप अपना पहला संदेश चरण 8 में भेजेंगे।

"What do you want to work on?" टेक्स्ट के साथ होम स्क्रीन दिखाई देती है।

![Agent Canvas की होम स्क्रीन](/blog-images/using-openhands-with-payperq/08-home-screen.png)

> **नोट:** मॉडल ID के दो भाग हैं। `openai/` Agent Canvas को बताता है कि उसे OpenAI-संगत एंडपॉइंट से बात करनी है। `moonshotai/kimi-k3.1-pro` [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) पर PayPerQ कैटलॉग में मॉडल का `id` है।

> **नोट:** कैटलॉग JSON में, `id` फ़ील्ड वह हिस्सा है जो `openai/` के बाद आता है; `pricing` और `supported_parameters` फ़ील्ड जाँचें। `kimi-k3.1-pro` एक उदाहरण है; कैटलॉग का कोई भी मॉडल जिसके `supported_parameters` में `tools` सूचीबद्ध हो, उसी तरह इस्तेमाल किया जा सकता है।

> **नोट:** लेखन के समय, `moonshotai/kimi-k3.1-pro` की कीमत प्रति 1M इनपुट टोकन $2.11 और प्रति 1M आउटपुट टोकन $10.55 है। मौजूदा कीमतों के लिए [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) देखें।

### 6. वर्कस्पेस चुनें

एजेंट उसी फ़ोल्डर में काम करता है जिसे आप उसके वर्कस्पेस के रूप में खोलते हैं। एक मेनू आइटम चुनें और डायलॉग के उत्तर क्रम से दें:

1. होम स्क्रीन पर संदेश बॉक्स के नीचे **Open Workspace** पर क्लिक करें।
2. **Open Workspace** डायलॉग में **Select a workspace** सूची खोलें और **+ Add Workspace** चुनें।
3. **Add workspaces** डायलॉग में, चरण 4 वाले `project` फ़ोल्डर को खोलने के लिए उस पर डबल-क्लिक करें।
   ![होम फ़ोल्डर के फ़ोल्डरों की सूची दिखाता Add workspaces डायलॉग](/blog-images/using-openhands-with-payperq/09-add-workspace-dialog.png)
4. **Add this directory** पर क्लिक करें।
5. **Open Workspace** में वापस आने पर सूची में अब `project` दिखता है। उसे चुनें और **Confirm** पर क्लिक करें।

संदेश बॉक्स के नीचे `project` चिप दिखाई देती है।

![प्रोजेक्ट वर्कस्पेस चुने जाने के बाद होम स्क्रीन](/blog-images/using-openhands-with-payperq/10-workspace-selected.png)

### 7. सक्रिय मॉडल जाँचें

संदेश बॉक्स के अंदर मॉडल के नाम (`kimi-k3.1-pro`) पर क्लिक करें। एक मेनू खुलता है जिसके दाईं ओर **LLM PROFILE** होता है। उसमें `kimi-k3.1-pro` सूचीबद्ध होना चाहिए, उसके नीचे `openai/moonshotai/kimi-k3.1-pro` और एक चेक मार्क के साथ।

![openai/upstage/solar-mini-4-5 के साथ solar-mini-4-5 प्रोफ़ाइल दिखाता मॉडल मेनू](/blog-images/using-openhands-with-payperq/11-llm-profile-check.png)

मेनू बंद करने के लिए Escape दबाएँ।

### 8. एक टेस्ट प्रॉम्प्ट भेजें

संदेश बॉक्स पर क्लिक करें, यह प्रॉम्प्ट टाइप करें और भेजने के लिए तीर वाला बटन दबाएँ:

```text
Read the file hello.txt and tell me exactly what it says.
```

एक बातचीत खुलती है। एजेंट `Read hello.txt` एक्शन दिखाता है और `The PayPerQ test file says: pineapple-42` पंक्ति के साथ उत्तर देता है।

![वह बातचीत जिसमें एजेंट ने hello.txt पढ़ी और उसकी सामग्री के साथ उत्तर दिया](/blog-images/using-openhands-with-payperq/13-test-answer.png)

सेटअप पूरा हुआ: OpenHands PayPerQ के माध्यम से उत्तर दे रहा है। अनुरोधों की लागत [ppq.ai/account-activity](https://ppq.ai/account-activity) पर देखें।

> **सुझाव:** कोई दूसरा PayPerQ मॉडल इस्तेमाल करने के लिए **Agents** खोलें, `default` प्रोफ़ाइल पर **Edit** क्लिक करें, LLM प्रोफ़ाइल के पास पेंसिल पर क्लिक करें और **Advanced** टैब पर **Custom Model** बदलें। OpenHands के दस्तावेज़ सलाह देते हैं कि लंबे समय तक चलने वाले या उच्च-जोखिम वाले कार्यों के लिए "आप जो सबसे सशक्त मॉडल वहन कर सकते हैं" उसका उपयोग करें।

### समस्या निवारण

**इंस्टॉल के बाद `agent-canvas: command not found`।** क्या हुआ: शेल को वह कमांड नहीं मिल रही जो npm ने इंस्टॉल की थी। संभावित कारण: टर्मिनल इंस्टॉल से पहले खोला गया था, या npm की ग्लोबल `bin` डायरेक्टरी आपके `PATH` में नहीं है। समाधान: नया टर्मिनल खोलें और `agent-canvas` फिर से चलाएँ।

**स्टार्टअप विफल होता है और `uv` या `uvx` का उल्लेख करता है।** क्या हुआ: Agent Canvas अपना लोकल एजेंट सर्वर चलाने के लिए `uv` का उपयोग करता है। संभावित कारण: `uv` इंस्टॉल नहीं है। समाधान: इसे [uv इंस्टॉलेशन गाइड](https://docs.astral.sh/uv/getting-started/installation/) से इंस्टॉल करें, नया टर्मिनल खोलें, `uv --version` जाँचें और `agent-canvas` फिर से चलाएँ।

**स्टार्टअप कहता है कि पोर्ट 8000 पहले से उपयोग में है।** क्या हुआ: कोई दूसरा प्रोग्राम उस पोर्ट का उपयोग कर रहा है। समाधान: `agent-canvas --port 3000` चलाएँ और `http://localhost:3000` खोलें।

**एजेंट के उत्तर देने से पहले बातचीत ऑथेंटिकेशन या मॉडल त्रुटि के साथ विफल हो जाती है।** क्या हुआ: LLM प्रोफ़ाइल ने ऐसा अनुरोध भेजा जिसे PayPerQ या Agent Canvas ने अस्वीकार कर दिया। संभावित कारण: API कुंजी गायब है या गलत टाइप हुई है, मॉडल ID `openai/` से शुरू नहीं होती, या Base URL गलत है। समाधान: **Agents** खोलें, `default` प्रोफ़ाइल पर **Edit** क्लिक करें, LLM प्रोफ़ाइल के पास पेंसिल पर क्लिक करें और **Custom Model** (`openai/moonshotai/kimi-k3.1-pro`), **Base URL** (`https://api.ppq.ai/v1`) तथा [ppq.ai/api-docs](https://ppq.ai/api-docs) से ली गई कुंजी जाँचें। सेव करने के बाद नई बातचीत शुरू करें।

**`LLM Provider NOT provided`।** क्या हुआ: मॉडल के नाम में प्रोवाइडर की जानकारी नहीं है। संभावित कारण: **Custom Model** में `openai/` प्रीफ़िक्स नहीं है। समाधान: इसे `openai/` के बाद PayPerQ मॉडल ID पर सेट करें, उदाहरण के लिए `openai/moonshotai/kimi-k3.1-pro`।

## समस्याएँ?

कृपया PayPerQ साइट के नीचे दाईं ओर दिए गए कस्टमर कम्युनिकेशन चैटबॉट के माध्यम से, हमारे [Telegram चैनल](https://t.me/+ZjJDTazIrV0zNDFh) पर या [Discord](https://discord.gg/BmMntEShYg) पर हमसे संपर्क करें।

यह गाइड ओपन सोर्स है। अगर कोई चरण अब काम नहीं करता, तो [GitHub पर गाइड](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-openhands-with-payperq.md) खोलें और सुधार सुझाने के लिए पेंसिल आइकन का उपयोग करें, या [एक issue खोलें](https://github.com/PayPerQ/ppq-integration-guides/issues); बदलाव PayPerQ के किसी मेंटेनर की समीक्षा के बाद लाइव होते हैं।
