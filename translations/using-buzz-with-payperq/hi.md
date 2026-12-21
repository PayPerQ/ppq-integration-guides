## Buzz क्या है?

Buzz, Block का एक वर्कस्पेस है जहाँ लोग और AI एजेंट एक ही चैनल, डायरेक्ट मैसेज और प्रोजेक्ट साझा करते हैं। इसका डेस्कटॉप ऐप आपको कम्युनिटी जॉइन करने, चैनलों में चैट करने और अपने ही कंप्यूटर पर Claude, Codex, Goose या Pi जैसे एजेंट चलाने देता है, जो आपको सीधे बातचीत के भीतर ही जवाब देते हैं।

Buzz में Goose एजेंट हार्नेस शामिल है। इसकी सेटिंग्स में आप मॉडल प्रोवाइडर चुनते हैं और उसकी की डालते हैं, और इसी तरह यह गाइड Buzz को PayPerQ से जोड़ती है। Buzz का कोड ओपन सोर्स है: [github.com/block/buzz](https://github.com/block/buzz) और [github.com/block/buzz-app](https://github.com/block/buzz-app) पर।

## स्टेप-बाय-स्टेप सेटअप

### 1. पहले से ज़रूरी चीज़ें

- एक PayPerQ अकाउंट और API की। की को [ppq.ai/api-docs](https://ppq.ai/api-docs) से कॉपी करें।
- macOS, Linux या Windows। Goose एजेंट तीनों पर चलता है।
- जॉइन करने के लिए एक Buzz कम्युनिटी: इनवाइट लिंक या कम्युनिटी का पता, और एक मौजूदा प्राइवेट की (`nsec1…`)। नीचे दिए स्टेप्स उसी की से जॉइन करते हैं।

### 2. Buzz इंस्टॉल करें

एक कमांड चलाएँ: [Buzz रिलीज़ पेज](https://github.com/block/buzz-app/releases) से `.deb` पैकेज डाउनलोड करें (फ़ाइल का नाम `Buzz_<version>_amd64.deb` है), फिर जिस फ़ोल्डर में आपने उसे डाउनलोड किया है वहाँ से इसे इंस्टॉल करें:

```bash
sudo apt install ./Buzz_<version>_amd64.deb
```

यह पैकेज एक `Buzz` कमांड इंस्टॉल करता है। उसे शुरू करें:

```bash
Buzz
```

Buzz विंडो एक पीली वेलकम स्क्रीन के साथ खुलती है, जिसमें तीन विकल्प होते हैं: **I'm new to Buzz**, **I've used Buzz before** और **Join with an invite link**।

![Buzz की पहली लॉन्च स्क्रीन](/blog-images/using-buzz-with-payperq/01-first-launch.png)

> **macOS:** [buzz.xyz](https://buzz.xyz) या रिलीज़ पेज से अपने Mac के लिए `.dmg` डाउनलोड करें और उसे खोलें।

> **Windows:** रिलीज़ पेज से `Buzz_<version>_x64_unsigned.exe` डाउनलोड करें और उसे चलाएँ। Buzz का README बताता है कि Windows इंस्टॉलर अनसाइन्ड है।

> **विकल्प:** Linux रिलीज़ में एक AppImage भी शामिल होता है (`Buzz_<version>_x86_64.AppImage`)।

### 3. कम्युनिटी जॉइन करें

प्रॉम्प्ट्स का एक-एक करके जवाब दें:

1. **Welcome screen.** **Join with an invite link** पर क्लिक करें।
2. **Join a community.** अपनी कम्युनिटी का इनवाइट लिंक या पता **Community address or invite link** में पेस्ट करें और **Continue** पर क्लिक करें।
3. **Connect to your community.** प्राइवेट की के साथ आगे बढ़ने के लिए **Use an existing key** पर क्लिक करें।
   ![मौजूदा की से अपनी कम्युनिटी से कनेक्ट करना](/blog-images/using-buzz-with-payperq/05-connect-community-options.png)
4. **Enter your private key.** अपनी `nsec1…` की **Private key (nsec)** में पेस्ट करें और **Continue with this key** पर क्लिक करें।
   ![प्राइवेट की डालने की स्क्रीन](/blog-images/using-buzz-with-payperq/06-private-key-field.png)
5. **Join Community.** कार्ड में कम्युनिटी का नाम और पता दिखता है। **Join** पर क्लिक करें।
6. **Set up your profile.** एक **Display name** टाइप करें और **Continue** पर क्लिक करें।
7. **Main window.** अगर 'Meet the new sidebar' टूर खुल जाए, तो उसे **×** बटन से बंद करें। अब साइडबार में **Activity**, **Agents** और **Create an agent** दिखते हैं।

> **नोट:** Buzz का README बताता है कि Buzz जिस कम्युनिटी को होस्ट करता है, वहाँ आप साइन-इन पेज पर पहुँचते हैं, और किसी भी अन्य कम्युनिटी में भी **Use an existing key** से अकाउंट बनाए बिना आगे बढ़ा जा सकता है। **Sign in with Builderlab** इसके बजाय ईमेल अकाउंट से साइन-इन करता है। वेलकम स्क्रीन पर **I'm new to Buzz** उसी अकाउंट को बनाने का रास्ता है।

### 4. Goose प्रोवाइडर के तौर पर PayPerQ जोड़ें

Buzz का Goose एजेंट अपना मॉडल प्रोवाइडर और की **Settings → Agent setup → Harness defaults → Goose** से लेता है। प्रॉम्प्ट्स का एक-एक करके जवाब दें:

1. ऊपर दाएँ कोने में अपने अवतार पर क्लिक करें, फिर **Settings**, फिर बाईं सूची में **Agent setup** पर क्लिक करें।
   ![Goose रो वाला Agent setup पेज](/blog-images/using-buzz-with-payperq/12-agent-setup-harness-defaults.png)
2. **Goose** रो में **Set up Goose** पर क्लिक करें।
3. **Provider** सूची खोलें, उसके सर्च बॉक्स में `openai` टाइप करें और **OpenAI** चुनें।
4. **API key.** `<your PayPerQ API key>` पेस्ट करें। फ़ील्ड में की नहीं, डॉट्स दिखते हैं।
   ![मास्क किया गया API key फ़ील्ड](/blog-images/using-buzz-with-payperq/19-key-masked.png)
5. **Host.** `https://api.ppq.ai` टाइप करें। **Base URL** और बाक़ी वैकल्पिक फ़ील्ड खाली रहने दें।
   ![OpenAI प्रोवाइडर के फ़ील्ड](/blog-images/using-buzz-with-payperq/16-openai-provider-fields.png)
6. **Save defaults** पर क्लिक करें। डायलॉग बंद हो जाता है और **Goose** रो में अब एक **Default model** दिखता है।
   ![Goose डिफ़ॉल्ट्स सेव हो गए](/blog-images/using-buzz-with-payperq/20-goose-defaults-saved.png)

> **नोट:** **Host** फ़ील्ड प्रोवाइडर का पता है, जो डिफ़ॉल्ट रूप से `https://api.openai.com` होता है। उसे `https://api.ppq.ai` से बदलने पर एजेंट की रिक्वेस्ट PayPerQ को भेजी जाती हैं।

### 5. एजेंट बनाएँ

1. **Settings** बंद करें, साइडबार में **Agents** खोलें और **Create your first agent** पर क्लिक करें। **Create agent** डायलॉग खुलता है।
   ![Create agent डायलॉग](/blog-images/using-buzz-with-payperq/26-create-agent-dialog.png)
2. **Name.** `PPQ Goose` टाइप करें।
3. **Harness.** डायलॉग में शुरू में **Builderlab** चुना हुआ होता है। **Harness** मेन्यू खोलें और **Local** के अंतर्गत **Goose** चुनें। **Model** रो में एक डिफ़ॉल्ट मॉडल दिखता है।
   ![हार्नेस के तौर पर Goose चुना गया](/blog-images/using-buzz-with-payperq/29-goose-harness-selected.png)
4. **Create agent** पर क्लिक करें। दाईं ओर एजेंट की प्रोफ़ाइल खुल जाती है।

### 6. मॉडल चुनें

एजेंट की प्रोफ़ाइल पर, **Identity** टैब के अंतर्गत:

1. **Model** मेन्यू खोलें और **Custom model** चुनें।
2. मॉडल ID `moonshotai/kimi-k3.1-pro` टाइप करें और **Use model** पर क्लिक करें।
3. **Save** पर क्लिक करें, जो प्रोफ़ाइल के नीचे दिखता है।

> **नोट:** लिखने के समय `moonshotai/kimi-k3.1-pro` की क़ीमत प्रति 1M इनपुट टोकन $2.11 और प्रति 1M आउटपुट टोकन $10.55 है। ताज़ा क़ीमतों के लिए [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) देखें।

> **नोट:** **Model** मेन्यू में दिखने वाली IDs PayPerQ के कैटलॉग [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) से आती हैं; किसी कैटलॉग एंट्री का `id` फ़ील्ड ही वह मॉडल ID है जो आप टाइप करते हैं। Goose एजेंट अपना जवाब चैट में Buzz के `send` टूल को कॉल करके पोस्ट करता है, इसलिए ऐसा मॉडल चुनें जिसकी कैटलॉग एंट्री में `tools` को `supported_parameters` में सूचीबद्ध किया गया हो।

### 7. एजेंट का प्रोवाइडर और मॉडल जाँचें

एजेंट की प्रोफ़ाइल पर **Identity** टैब पढ़ें। उसमें **Harness: Goose**, **Provider: OpenAI** और **Model: moonshotai/kimi-k3.1-pro** दिखना चाहिए।

![Goose, OpenAI और मॉडल दिखाती एजेंट प्रोफ़ाइल](/blog-images/using-buzz-with-payperq/54-profile-gpt-5.4-mini-saved.png)

### 8. एक टेस्ट प्रॉम्प्ट भेजें

1. बाएँ साइडबार के नीचे **+** पर क्लिक करें और **New chat** चुनें। मैसेज बॉक्स में **PPQ Goose** टैग होता है।
2. प्रॉम्प्ट टाइप करें, फिर Enter दबाएँ:

```text
Reply with the word OK
```

3. जवाब का इंतज़ार करें। **PPQ Goose** चैट में **OK** रिप्लाई करता है।

![PPQ Goose एजेंट का चैट जवाब](/blog-images/using-buzz-with-payperq/55-new-chat-answer-ok.png)

सेटअप पूरा हो गया: Buzz का Goose एजेंट अब PayPerQ पर चलता है। हर रिक्वेस्ट की लागत [ppq.ai/account-activity](https://ppq.ai/account-activity) पर देखें। किसी दूसरे मॉडल का उपयोग करने के लिए एजेंट की प्रोफ़ाइल पर **Model** बदलें, **Save** पर क्लिक करें और एक **New chat** शुरू करें।

### समस्या-समाधान

**I'm new to Buzz पर क्लिक करने के बाद `Couldn't sign in. Sign-in did not finish. Try again.`।** क्या हुआ: नए अकाउंट का साइन-इन पूरा नहीं हुआ। संभावित कारण: साइन-इन ब्राउज़र में चलता है और किसी भी ब्राउज़र ने उसे पूरा नहीं किया। समाधान: वापस जाएँ और ब्राउज़र में साइन-इन पूरा करें, या स्टेप 3 की तरह **Join with an invite link** और **Use an existing key** का उपयोग करें।

**चैट में आपका मैसेज दिखता है, पर एजेंट का कोई जवाब नहीं आता।** क्या हुआ: मॉडल ने Buzz के `send` टूल को कॉल किए बिना सादा टेक्स्ट लौटा दिया, इसलिए चैट में कुछ भी पोस्ट नहीं हुआ। संभावित कारण: चुना गया मॉडल भरोसेमंद तरीक़े से टूल कॉल नहीं करता। समाधान: एजेंट की प्रोफ़ाइल पर **Model** को `moonshotai/kimi-k3.1-pro` पर सेट करें, **Save** पर क्लिक करें और एक **New chat** शुरू करें। पहले से मौजूद बातचीत वही मॉडल इस्तेमाल करती रह सकती है जिससे वह शुरू हुई थी।

**बातचीत में `Goose's provider rejected its API key or sign-in.` दिखता है, या Buzz कहता है कि Goose में API की नहीं है।** क्या हुआ: Goose प्रोवाइडर के साथ ऑथेंटिकेट नहीं कर सका। संभावित कारण: **Settings → Agent setup → Goose** में की गायब है या उसमें टाइपिंग की ग़लती है। समाधान: वह डायलॉग फिर से खोलें, [ppq.ai/api-docs](https://ppq.ai/api-docs) से `<your PayPerQ API key>` को **API key** में पेस्ट करें और **Save defaults** पर क्लिक करें।

## कोई दिक्कत है?

कृपया PayPerQ साइट के नीचे दाएँ कोने में मौजूद कस्टमर कम्युनिकेशन चैटबॉट से, हमारे [Telegram चैनल](https://t.me/+ZjJDTazIrV0zNDFh) में या [Discord](https://discord.gg/BmMntEShYg) पर हमसे संपर्क करें।

यह गाइड ओपन सोर्स है। अगर कोई स्टेप अब काम नहीं करता, तो [GitHub पर गाइड](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-buzz-with-payperq.md) खोलें और सुधार प्रस्तावित करने के लिए पेंसिल आइकन का उपयोग करें, या [एक इशू खोलें](https://github.com/PayPerQ/ppq-integration-guides/issues); बदलाव PayPerQ मेंटेनर के रिव्यू के बाद लाइव होते हैं।
