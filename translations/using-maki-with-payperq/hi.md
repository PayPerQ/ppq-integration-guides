## Maki क्या है?

Maki Rust में लिखा गया एक टर्मिनल कोडिंग एजेंट है, जिसे यथासंभव कम टोकन खर्च करने के लिए बनाया गया है। यह टर्मिनल UI से आपकी रिपॉज़िटरी में कोड पढ़ता, खोजता, संपादित करता और चलाता है, और एक ही बाइनरी के रूप में आता है। इसे [github.com/tontinton/maki](https://github.com/tontinton/maki) पर खुले रूप में विकसित किया जाता है, और इसका दस्तावेज़ [maki.sh](https://maki.sh) पर है।

Maki के README के अनुसार, जो भी सेवा OpenAI या Anthropic API बोलती है, उसे कस्टम प्रोवाइडर के रूप में जोड़ा जा सकता है। यह गाइड इसी तरीके से PayPerQ को जोड़ती है, आपकी PayPerQ API key और बेस URL `https://api.ppq.ai/v1` का उपयोग करके।

## चरण-दर-चरण सेटअप

### 1. पूर्वापेक्षाएँ

- एक PayPerQ खाता और API key: [ppq.ai](https://ppq.ai) पर साइन इन करें और key को [ppq.ai/api-docs](https://ppq.ai/api-docs) से कॉपी करें।
- macOS, Linux या Windows: Maki की Quick Start में हर एक के लिए इंस्टॉलर है।

### 2. Maki इंस्टॉल करें

टर्मिनल में यह कमांड चलाएँ (macOS और Linux):

```bash
curl -fsSL https://maki.sh/install.sh | sh
```

इंस्टॉलर Maki डाउनलोड करता है और `maki v<version> installed to` के बाद इंस्टॉल फ़ोल्डर (`~/.local/bin`) प्रिंट करता है।

> **Windows:** Maki के दस्तावेज़ यह PowerShell कमांड देते हैं, जो `%LOCALAPPDATA%\maki` में इंस्टॉल करता है और उसे आपके यूज़र PATH में जोड़ देता है:
>
> `irm https://maki.sh/install.ps1 | iex`

नया टर्मिनल खोलें और इंस्टॉल जाँचने के लिए यह कमांड चलाएँ:

```bash
maki --version
```

अपेक्षित परिणाम: `maki 0.7.4` जैसी एक पंक्ति।

![इंस्टॉल के बाद maki का वर्शन दिखाता टर्मिनल](/blog-images/using-maki-with-payperq/01-install-check.png)

### 3. PayPerQ को कस्टम प्रोवाइडर के रूप में जोड़ें

टर्मिनल में यह कमांड चलाएँ। यह Maki का इंटरैक्टिव login शुरू करता है:

```bash
maki auth login
```

Maki प्रोवाइडरों की एक क्रमांकित सूची प्रिंट करता है। प्रॉम्प्ट के उत्तर क्रम से दें:

1. **Select [1-N]:** सूची के अंत में `Custom provider...` है। उसका नंबर (सूची में आख़िरी) टाइप करें और Enter दबाएँ।
2. **Provider name:** **payperq** टाइप करें और Enter दबाएँ। यही हर मॉडल ID का उपसर्ग (prefix) बनता है (`payperq/<model>`)।
3. **Protocol:** **1** टाइप करें (`openai`, OpenAI-संगत chat completions) और Enter दबाएँ।
   ![तीन विकल्पों वाला Protocol प्रॉम्प्ट](/blog-images/using-maki-with-payperq/05-custom-provider-protocol.png)
4. **Base URL:** **https://api.ppq.ai/v1** टाइप करें और Enter दबाएँ।
5. **API key (or Enter to skip):** `<your PayPerQ API key>` पेस्ट करें और Enter दबाएँ।
   ![API key प्रॉम्प्ट](/blog-images/using-maki-with-payperq/06-custom-provider-baseurl.png)

अपेक्षित परिणाम: Maki `✓ Configured: payperq`, एंडपॉइंट `https://api.ppq.ai/v1`, क्रेडेंशियल फ़ाइल `~/.local/state/maki/auth/payperq.json` और `Use with: maki -m payperq/<model>` प्रिंट करता है।

![payperq प्रोवाइडर के कॉन्फ़िगर होने की पुष्टि करता Maki](/blog-images/using-maki-with-payperq/07-custom-provider-configured.png)

> **नोट:** key प्रॉम्प्ट आपके पेस्ट किए गए टेक्स्ट को सादे रूप में दिखाता है, इसलिए इसे ऐसी जगह दर्ज करें जहाँ कोई आपकी स्क्रीन न देख सके।

> **वैकल्पिक तरीका:** login प्रोवाइडर को Maki की config डायरेक्टरी में `providers.toml` में लिखता है (दस्तावेज़ों के अनुसार Linux और macOS पर `~/.config/maki/providers.toml`, Windows पर `%APPDATA%\maki\providers.toml`)। आप वही प्रविष्टि `protocol = "openai"` और `base_url = "https://api.ppq.ai/v1"` के साथ हाथ से भी लिख सकते हैं; हर फ़ील्ड की सूची [Providers reference](https://maki.sh/docs/providers/#providerstoml) में है।

### 4. PayPerQ मॉडल के साथ Maki शुरू करें

जिस फ़ोल्डर में काम करना है, उसमें यह कमांड चलाएँ। `-m` में `provider/model-id` दिया जाता है:

```bash
maki -m payperq/moonshotai/kimi-k3.1-pro
```

अपेक्षित परिणाम: Maki का टर्मिनल UI खुलता है और नीचे की स्टेटस बार `payperq/moonshotai/kimi-k3.1-pro` पर समाप्त होती है।

> **नोट:** `moonshotai/kimi-k3.1-pro` एक उदाहरण है। लेखन के समय इसकी कीमत प्रति 1M इनपुट टोकन $2.11 और प्रति 1M आउटपुट टोकन $10.55 है; वर्तमान कीमतों और पूरे मॉडल कैटलॉग के लिए [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) देखें।

> **नोट:** Maki किसी मॉडल को आपके चुने हुए प्रोवाइडर नाम और [api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) के कैटलॉग में दिए `id` को जोड़कर लिखता है, इसलिए कैटलॉग प्रविष्टि `moonshotai/kimi-k3.1-pro` `payperq/moonshotai/kimi-k3.1-pro` बन जाती है। login `discover_models = true` सेट करता है, इसलिए Maki को अपनी कोई मॉडल सूची दिए बिना ही कैटलॉग के मॉडल `/model` में दिखते हैं।

### 5. प्रोवाइडर और मॉडल जाँचें

Maki प्रॉम्प्ट में यह टाइप करें और Enter दबाएँ। यह मॉडल पिकर खोलता है:

```text
/model
```

अपेक्षित परिणाम: एक सूची, जिसकी प्रविष्टियाँ `Custom (payperq)` जैसी दिखती हैं, और `moonshotai/kimi-k3.1-pro` के आगे `●` लगा होता है।

![सक्रिय PayPerQ मॉडल पर निशान के साथ मॉडल पिकर](/blog-images/using-maki-with-payperq/22-model-list-with-flag.png)

पिकर बंद करने के लिए Esc दबाएँ।

> **सुझाव:** बाद में मॉडल बदलने के लिए `/model` खोलें, सूची को फ़िल्टर करने के लिए मॉडल ID का कुछ हिस्सा टाइप करें और मनचाहे मॉडल पर Enter दबाएँ।

### 6. एक टेस्ट प्रॉम्प्ट भेजें

1. जिस फ़ोल्डर में आपने Maki शुरू किया था, उसमें किसी भी टेक्स्ट एडिटर से `hello.txt` नाम की एक टेक्स्ट फ़ाइल बनाएँ, जिसमें एक शब्द हो, जैसे `pineapple`।
2. Maki में यह प्रॉम्प्ट टाइप करें और Enter दबाएँ:

```text
Read hello.txt and reply with the word it contains
```

अपेक्षित परिणाम: Maki `hello.txt` के लिए एक `read>` पंक्ति दिखाता है, फिर मॉडल फ़ाइल में लिखे शब्द के साथ उत्तर देता है।

![hello.txt पढ़कर pineapple का उत्तर देता Maki](/blog-images/using-maki-with-payperq/23-test-prompt-final.png)

सेटअप पूरा हो गया: Maki अब PayPerQ के ज़रिए उत्तर दे रहा है। हर अनुरोध की लागत अपने [PayPerQ खाते के गतिविधि पृष्ठ](https://ppq.ai/account-activity) पर देखें; Maki के भीतर `/usage` सत्र के लिए हर मॉडल के टोकन दिखाता है।

### समस्या निवारण

**इंस्टॉल के बाद `maki: command not found`।** क्या हुआ: इंस्टॉल फ़ोल्डर इस टर्मिनल में आपके PATH पर नहीं है। ऐसी स्थिति में इंस्टॉलर `note: /home/<you>/.local/bin is not in PATH` प्रिंट करता है। संभावित कारण: टर्मिनल इंस्टॉल से पहले खोला गया था। समाधान (macOS और Linux): नया टर्मिनल खोलें; फिर भी विफल हो तो अपने शेल प्रोफ़ाइल में `export PATH="$HOME/.local/bin:$PATH"` जोड़ें (इंस्टॉलर जो पंक्ति सुझाता है) और नया टर्मिनल खोलें।

> **शेल प्रोफ़ाइल:** macOS पर डिफ़ॉल्ट शेल zsh है और प्रोफ़ाइल `~/.zshrc` है; अधिकांश Linux डिस्ट्रीब्यूशनों पर यह bash और `~/.bashrc` है; Windows पर PowerShell उस फ़ाइल को लोड करता है जिसका नाम `$PROFILE` में है। संपादन के बाद नया टर्मिनल खोलें।

**`/model` में `Custom (payperq)` पंक्ति पर `no key` या `offline` दिखता है।** क्या हुआ: Maki के पास प्रोवाइडर के लिए कोई संग्रहीत key नहीं है, या मॉडल सूची का अनुरोध विफल रहा। समाधान: दस्तावेज़ों के अनुसार, उस पंक्ति पर Enter दबाकर उसका login खोलें; यह पहले बेस URL (`https://api.ppq.ai/v1`) दिखाता है, फिर key माँगता है।

## समस्याएँ?

कृपया PayPerQ साइट के नीचे दाईं ओर दिए गए कस्टमर कम्युनिकेशन चैटबॉट के ज़रिए, हमारे [Telegram चैनल](https://t.me/+ZjJDTazIrV0zNDFh) पर या [Discord](https://discord.gg/BmMntEShYg) पर हमसे संपर्क करें।

यह गाइड ओपन सोर्स है। यदि कोई चरण अब काम नहीं करता, तो [GitHub पर गाइड](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-maki-with-payperq.md) खोलें और सुधार सुझाने के लिए पेंसिल आइकन का उपयोग करें, या [एक issue खोलें](https://github.com/PayPerQ/ppq-integration-guides/issues); PayPerQ मेंटेनर की समीक्षा के बाद बदलाव लाइव हो जाते हैं।
