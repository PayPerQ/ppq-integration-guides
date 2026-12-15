## Warp क्या है?

Warp बिल्ट-इन एजेंट वाला एक टर्मिनल है, जिसे Warp (https://www.warp.dev) ने बनाया है। आप किसी भी टर्मिनल की तरह कमांड चलाते हैं और उसी विंडो से प्राकृतिक भाषा में किसी एजेंट से बात करते हैं।

Warp के दस्तावेज़ एक कस्टम इन्फ़रेंस एंडपॉइंट का वर्णन करते हैं: यह एक सेटिंग है जो लोकल Warp एजेंट रन को किसी भी OpenAI-संगत एंडपॉइंट से जोड़ती है। अनुरोध Warp के सर्वरों के माध्यम से भेजे जाते हैं, इसलिए एंडपॉइंट किसी सार्वजनिक URL पर उपलब्ध होना चाहिए, और `https://api.ppq.ai` ऐसा ही है।

## चरण-दर-चरण सेटअप

### 1. पूर्वापेक्षाएँ

- एक PayPerQ अकाउंट और [ppq.ai/api-docs](https://ppq.ai/api-docs) से API की।
- एक Warp अकाउंट। Warp के दस्तावेज़ों के अनुसार macOS (Intel और Apple silicon), Windows (x86_64 और ARM64) और Linux (x86_64 और ARM64) समर्थित हैं।

### 2. Warp इंस्टॉल करें

Debian या Ubuntu पर `.deb` पैकेज इंस्टॉल करने के लिए एक कमांड चलाएँ। [app.warp.dev/download?package=deb](https://app.warp.dev/download?package=deb) से x64 पैकेज डाउनलोड करें, फिर फ़ाइल वाले फ़ोल्डर से यह चलाएँ:

```
sudo apt install ./<file>.deb
```

अपेक्षित परिणाम: `warp-terminal` इंस्टॉल हो जाता है और Warp आपके एप्लिकेशन मेनू में दिखाई देता है।

> **macOS:** Warp के दस्तावेज़ों के अनुसार, [warp.dev/download](https://www.warp.dev/download) से Warp डाउनलोड करें और उसे Applications में ड्रैग करें, या `brew install --cask warp` चलाएँ।

> **Windows:** Warp के दस्तावेज़ों के अनुसार, [warp.dev/download](https://www.warp.dev/download) से इंस्टॉलर डाउनलोड करें, या PowerShell में `winget install Warp.Warp` चलाएँ।

> **Linux:** Fedora, Arch और अन्य डिस्ट्रीब्यूशन के लिए [Warp के इंस्टॉलेशन पेज](https://docs.warp.dev/getting-started/quickstart/installation-and-setup/) पर दिए गए विकल्प देखें।

### 3. Warp शुरू करें और साइन इन करें

अपने एप्लिकेशन मेनू से Warp शुरू करें। पहली बार चलाने पर आने वाली स्क्रीनों का क्रम से उत्तर दें:

1. **Welcome to Warp:** **Get started** पर क्लिक करें।
2. **Customize your Warp:** इसमें टैब स्टाइलिंग, टूल्स पैनल और कोड रिव्यू दिखाए जाते हैं। पहली दो स्क्रीन में से हर एक पर **Next** पर क्लिक करें।
3. **Create an account:** **Continue** पर क्लिक करें और अपने Warp अकाउंट से साइन इन करें।
   ![Skip और Continue के साथ Warp की Create an account स्क्रीन](/blog-images/using-warp-with-payperq/03-create-account.png)

> **नोट:** **Skip** चुनने पर "Continue without signing in? Without an account, you won't have access to Warp's AI features." दिखाई देता है। एजेंट इस्तेमाल करने के लिए साइन इन करें।

![साइन इन छोड़ने पर दिखने वाला डायलॉग](/blog-images/using-warp-with-payperq/04-continue-without-signing-in.png)

अपेक्षित परिणाम: Warp विंडो एक सेशन के साथ खुलती है। अगला चरण, यानी PayPerQ को कस्टम इन्फ़रेंस एंडपॉइंट के रूप में जोड़ना, [Warp के कस्टम इन्फ़रेंस एंडपॉइंट दस्तावेज़](https://docs.warp.dev/agents/inference/custom-inference-endpoint/) में बताया गया है। जब आप PayPerQ मॉडल इस्तेमाल करेंगे, तो उपयोग और लागत [ppq.ai/account-activity](https://ppq.ai/account-activity) पर सूचीबद्ध होंगी।

## समस्या निवारण

### Warp शुरू नहीं होता और `libasound.so.2` के गायब होने की सूचना देता है

कारण: ALSA साउंड लाइब्रेरी इंस्टॉल नहीं है, जो न्यूनतम Ubuntu या Debian इंस्टॉल में हो सकता है। समाधान: `sudo apt install libasound2t64` चलाएँ (पुराने रिलीज़ में पैकेज का नाम `libasound2` है), फिर Warp को दोबारा शुरू करें।

### Warp कहता है "Without an account, you won't have access to Warp's AI features"

कारण: आपने साइन इन छोड़ दिया था। समाधान: अपने Warp अकाउंट से साइन इन करें; एजेंट और अन्य AI सुविधाओं के लिए यह ज़रूरी है।

## कोई समस्या?

कृपया PayPerQ साइट के नीचे दाईं ओर दिए गए ग्राहक संवाद चैटबॉट के माध्यम से, हमारे [Telegram चैनल](https://t.me/+ZjJDTazIrV0zNDFh) पर या [Discord](https://discord.gg/BmMntEShYg) पर हमसे संपर्क करें।

यह गाइड ओपन सोर्स है। यदि कोई चरण अब काम नहीं करता, तो [GitHub पर गाइड](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-warp-with-payperq.md) खोलें और सुधार सुझाने के लिए पेंसिल आइकन का उपयोग करें, या [एक इश्यू खोलें](https://github.com/PayPerQ/ppq-integration-guides/issues); बदलाव PayPerQ मेंटेनर की समीक्षा के बाद लाइव होते हैं।
