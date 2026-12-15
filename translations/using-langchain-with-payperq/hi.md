## LangChain क्या है?

[LangChain](https://www.langchain.com) भाषा मॉडलों पर एप्लिकेशन बनाने के लिए एक ओपन-सोर्स फ़्रेमवर्क है। यह प्रॉम्प्ट, चैट मॉडल, टूल और आउटपुट पार्सर जैसे सामान्य बिल्डिंग ब्लॉक देता है, जिन्हें आप चेन और एजेंट में जोड़ते हैं। यह Python और JavaScript दोनों के लिए उपलब्ध है।

LangChain इंटीग्रेशन पैकेजों के माध्यम से मॉडल प्रदाताओं से जुड़ता है। इसका OpenAI इंटीग्रेशन, `langchain-openai`, कस्टम बेस URL स्वीकार करता है, और इसी के ज़रिए यह PayPerQ से जुड़ता है। यह गाइड Python का उपयोग करती है।

## चरण-दर-चरण सेटअप

आपको `pip` के साथ Python 3, एक टर्मिनल, और क्रेडिट वाला PayPerQ खाता चाहिए।

### 1. प्रोजेक्ट फ़ोल्डर बनाएँ

फ़ोल्डर और उसमें वर्चुअल एनवायरमेंट बनाने के लिए ये कमांड चलाएँ:

```bash
mkdir payperq-langchain
```

```bash
cd payperq-langchain
```

```bash
python3 -m venv .venv
```

```bash
source .venv/bin/activate
```

अब आपका प्रॉम्प्ट `(.venv)` से शुरू होता है।

> **Windows:** PowerShell में, `source` कमांड के बजाय एनवायरमेंट को सक्रिय करने के लिए `.venv\Scripts\Activate.ps1` का उपयोग करें।

### 2. LangChain का OpenAI इंटीग्रेशन इंस्टॉल करें

चलाएँ:

```bash
pip install langchain-openai
```

आउटपुट में `Successfully installed` से शुरू होने वाली एक पंक्ति होती है, जिसमें `langchain-openai` सूचीबद्ध होता है।

### 3. अपनी PayPerQ API कुंजी सहेजें

[ppq.ai/api-docs](https://ppq.ai/api-docs) से अपनी API कुंजी कॉपी करें, फिर प्लेसहोल्डर की जगह अपनी कुंजी डालकर यह कमांड चलाएँ:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

यह कमांड कुछ प्रिंट नहीं करता। अब यह कुंजी इस टर्मिनल से शुरू किए गए प्रोग्रामों के लिए उपलब्ध है।

> **Windows:** PowerShell में `$env:PPQ_API_KEY = "<your PayPerQ API key>"` वेरिएबल को केवल मौजूदा विंडो के लिए सेट करता है। इसे नई विंडो के लिए भी बनाए रखने के लिए `setx PPQ_API_KEY "<your PayPerQ API key>"` चलाएँ और नया टर्मिनल खोलें।

### 4. मॉडल को कॉल करें

प्रोजेक्ट फ़ोल्डर में `hello.py` नाम की फ़ाइल इस सामग्री के साथ बनाएँ:

```python
import os
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="claude-sonnet-5.5",
    base_url="https://api.ppq.ai/v1",
    api_key=os.environ["PPQ_API_KEY"],
)

response = llm.invoke("Say hello in one short sentence.")
print(response.content)
```

इसे चलाएँ:

```bash
python hello.py
```

प्रोग्राम मॉडल की ओर से एक वाक्य का अभिवादन प्रिंट करता है, जैसे `Hello, it's nice to meet you!`।

> **नोट:** `ChatOpenAI` PayPerQ के हर चैट मॉडल के लिए सही क्लास है, जिनमें Claude और ओपन मॉडल भी शामिल हैं, क्योंकि PayPerQ इन सभी को OpenAI चैट फ़ॉर्मेट में उपलब्ध कराता है।

> **सुझाव:** जो मौजूदा प्रोग्राम बिना बेस URL के `ChatOpenAI` बनाता है, उसके कोड में कोई बदलाव नहीं करना पड़ता। जिस एनवायरमेंट में वह शुरू होता है, वहाँ `OPENAI_BASE_URL` को `https://api.ppq.ai/v1` पर और `OPENAI_API_KEY` को अपनी PayPerQ कुंजी पर सेट करें।

> **विकल्प:** JavaScript के लिए LangChain में, `@langchain/openai` से `ChatOpenAI` बनाते समय पता `configuration: { baseURL: 'https://api.ppq.ai/v1' }` के रूप में दें।

### 5. स्ट्रीमिंग चेन बनाएँ

`chain.py` नाम की फ़ाइल इस सामग्री के साथ बनाएँ:

```python
import os
from langchain_core.output_parsers import StrOutputParser
from langchain_core.prompts import ChatPromptTemplate
from langchain_openai import ChatOpenAI

llm = ChatOpenAI(
    model="gpt-6-luna",
    base_url="https://api.ppq.ai/v1",
    api_key=os.environ["PPQ_API_KEY"],
)

prompt = ChatPromptTemplate.from_template("Translate to {language}: {text}")
chain = prompt | llm | StrOutputParser()

for chunk in chain.stream({"language": "Spanish", "text": "Good morning, friend."}):
    print(chunk, end="", flush=True)
print()
```

इसे चलाएँ:

```bash
python chain.py
```

प्रोग्राम स्पेनिश अनुवाद, `Buenos días, amigo.`, प्रिंट करता है, जैसे-जैसे मॉडल उसे लिखता जाता है।

सेटअप पूरा हो गया। वही `llm` ऑब्जेक्ट LangChain के टूल और एजेंट के साथ भी काम करता है, और [मॉडल सूची](https://ppq.ai/models) का कोई भी चैट मॉडल ID कोड में दिए गए ID की जगह इस्तेमाल किया जा सकता है। आपके अनुरोध और उनकी लागत [ppq.ai/account-activity](https://ppq.ai/account-activity) पर सूचीबद्ध होती है।

### समस्या निवारण

**`Error code: 401` के साथ प्रमाणीकरण त्रुटि।** क्या हुआ: PayPerQ ने कुंजी को नहीं पहचाना। संभावित कारण: कुंजी पेस्ट करते समय कोई वर्ण छूट गया, या `PPQ_API_KEY` इस टर्मिनल में सेट नहीं है। समाधान: [ppq.ai/api-docs](https://ppq.ai/api-docs) से कुंजी फिर से कॉपी करें और चरण 3 दोहराएँ।

**`Error code: 400`, `is not a valid model ID` के साथ।** क्या हुआ: PayPerQ में उस नाम का कोई मॉडल नहीं है। संभावित कारण: टाइपो, या किसी अन्य प्रदाता का मॉडल ID। समाधान: ऐसा ID इस्तेमाल करें जो [मॉडल सूची](https://ppq.ai/models) में बिल्कुल वैसा ही दिखता हो।

**`KeyError: 'PPQ_API_KEY'`।** क्या हुआ: प्रोग्राम को एनवायरमेंट में कुंजी नहीं मिली। संभावित कारण: प्रोग्राम ऐसे नए टर्मिनल में चल रहा है जिसमें वेरिएबल मौजूद नहीं है। समाधान: जिस टर्मिनल में प्रोग्राम चला रहे हैं, उसमें चरण 3 दोहराएँ।

## समस्याएँ?

कृपया PayPerQ साइट के नीचे दाईं ओर दिए गए ग्राहक संचार चैटबॉट के माध्यम से, हमारे [Telegram चैनल](https://t.me/+ZjJDTazIrV0zNDFh) पर या [Discord](https://discord.gg/BmMntEShYg) पर हमसे संपर्क करें।

यह गाइड ओपन सोर्स है। यदि कोई चरण अब काम नहीं करता, तो [GitHub पर गाइड](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-langchain-with-payperq.md) खोलें और सुधार सुझाने के लिए पेंसिल आइकन का उपयोग करें, या [इश्यू खोलें](https://github.com/PayPerQ/ppq-integration-guides/issues); बदलाव PayPerQ मेंटेनर की समीक्षा के बाद लाइव होते हैं।
