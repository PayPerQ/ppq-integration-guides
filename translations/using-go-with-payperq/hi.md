## Go क्या है?

[Go](https://go.dev) Google द्वारा बनाई गई एक ओपन-सोर्स प्रोग्रामिंग भाषा है। यह एक सिंगल बाइनरी में कंपाइल होती है, इसकी स्टैंडर्ड लाइब्रेरी बड़ी है जिसमें HTTP क्लाइंट भी शामिल है, और इसका व्यापक रूप से सर्वर, कमांड-लाइन टूल और ऑटोमेशन के लिए उपयोग होता है।

PayPerQ का API OpenAI के चैट फ़ॉर्मैट का पालन करता है, इसलिए Go प्रोग्राम इसे दो तरीकों से कॉल कर सकता है: स्टैंडर्ड लाइब्रेरी के `net/http` पैकेज से, बिना किसी डिपेंडेंसी के, या OpenAI के आधिकारिक Go SDK से, जिसे PayPerQ पर इंगित करने के लिए सेट किया गया हो। यह गाइड स्टैंडर्ड लाइब्रेरी से शुरू होती है।

## चरण-दर-चरण सेटअप

आपको [go.dev/dl](https://go.dev/dl/) से Go का एक मौजूदा रिलीज़, एक टर्मिनल, और क्रेडिट वाला PayPerQ अकाउंट चाहिए।

### 1. एक मॉड्यूल बनाएँ

ये कमांड चलाएँ:

```bash
mkdir payperq-go
```

```bash
cd payperq-go
```

```bash
go mod init payperq-go
```

आख़िरी कमांड `go: creating new go.mod: module payperq-go` प्रिंट करती है।

### 2. अपनी PayPerQ API कुंजी सेव करें

[ppq.ai/api-docs](https://ppq.ai/api-docs) से अपनी API कुंजी कॉपी करें, फिर प्लेसहोल्डर की जगह अपनी कुंजी डालकर यह कमांड चलाएँ:

```bash
export PPQ_API_KEY="<your PayPerQ API key>"
```

कमांड कुछ भी प्रिंट नहीं करती। अब यह कुंजी इस टर्मिनल से शुरू किए गए प्रोग्रामों के लिए उपलब्ध है।

> **Windows:** PowerShell में `$env:PPQ_API_KEY = "<your PayPerQ API key>"` वेरिएबल को केवल मौजूदा विंडो के लिए सेट करता है। इसे नई विंडो के लिए भी बनाए रखने हेतु `setx PPQ_API_KEY "<your PayPerQ API key>"` चलाएँ और नया टर्मिनल खोलें।

### 3. चैट अनुरोध भेजें

प्रोजेक्ट फ़ोल्डर में `main.go` नाम की फ़ाइल बनाएँ और उसमें यह सामग्री डालें:

```go
package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"os"
)

type message struct {
	Role    string `json:"role"`
	Content string `json:"content"`
}

type chatRequest struct {
	Model    string    `json:"model"`
	Messages []message `json:"messages"`
}

type chatResponse struct {
	Choices []struct {
		Message message `json:"message"`
	} `json:"choices"`
}

func main() {
	body, err := json.Marshal(chatRequest{
		Model:    "gpt-6-luna",
		Messages: []message{{Role: "user", Content: "Say hello in one short sentence."}},
	})
	if err != nil {
		panic(err)
	}

	req, err := http.NewRequest("POST", "https://api.ppq.ai/v1/chat/completions", bytes.NewReader(body))
	if err != nil {
		panic(err)
	}
	req.Header.Set("Authorization", "Bearer "+os.Getenv("PPQ_API_KEY"))
	req.Header.Set("Content-Type", "application/json")

	resp, err := http.DefaultClient.Do(req)
	if err != nil {
		panic(err)
	}
	defer resp.Body.Close()

	data, err := io.ReadAll(resp.Body)
	if err != nil {
		panic(err)
	}
	if resp.StatusCode != http.StatusOK {
		fmt.Fprintf(os.Stderr, "HTTP %d: %s\n", resp.StatusCode, data)
		os.Exit(1)
	}

	var out chatResponse
	if err := json.Unmarshal(data, &out); err != nil {
		panic(err)
	}
	fmt.Println(out.Choices[0].Message.Content)
}
```

इसे चलाएँ:

```bash
go run .
```

प्रोग्राम मॉडल की ओर से एक छोटा अभिवादन प्रिंट करता है, जैसे `Hello!`।

### 4. OpenAI Go SDK पर स्विच करें

SDK टाइप्ड अनुरोध, स्ट्रीमिंग और रीट्राई जोड़ता है। इसे इंस्टॉल करें:

```bash
go get github.com/openai/openai-go/v3
```

आउटपुट में उन मॉड्यूल की सूची आती है जो जोड़े गए, जिनमें `github.com/openai/openai-go/v3` शामिल है।

`main.go` की सामग्री को इससे बदल दें:

```go
package main

import (
	"context"
	"fmt"
	"os"

	"github.com/openai/openai-go/v3"
	"github.com/openai/openai-go/v3/option"
)

func main() {
	client := openai.NewClient(
		option.WithBaseURL("https://api.ppq.ai/v1"),
		option.WithAPIKey(os.Getenv("PPQ_API_KEY")),
	)

	stream := client.Chat.Completions.NewStreaming(context.Background(), openai.ChatCompletionNewParams{
		Model: "claude-sonnet-5.5",
		Messages: []openai.ChatCompletionMessageParamUnion{
			openai.UserMessage("Count from 1 to 5, one number per line."),
		},
	})
	for stream.Next() {
		chunk := stream.Current()
		if len(chunk.Choices) > 0 {
			fmt.Print(chunk.Choices[0].Delta.Content)
		}
	}
	if err := stream.Err(); err != nil {
		panic(err)
	}
	fmt.Println()
}
```

इसे चलाएँ:

```bash
go run .
```

संख्याएँ 1 से 5 एक-एक पंक्ति में दिखाई देती हैं, जैसे-जैसे मॉडल उन्हें लिखता है।

सेटअप पूरा हुआ। [मॉडल सूची](https://ppq.ai/models) का कोई भी चैट मॉडल ID कोड में मौजूद ID की जगह इस्तेमाल किया जा सकता है। आपके अनुरोध और उनकी लागत [ppq.ai/account-activity](https://ppq.ai/account-activity) पर सूचीबद्ध होते हैं।

### समस्या निवारण

**`HTTP 401` के साथ `API key not found or has been revoked` या `Missing credentials`।** क्या हुआ: PayPerQ ने कुंजी को नहीं पहचाना, या उसे कोई कुंजी मिली ही नहीं। संभावित कारण: कुंजी पेस्ट करते समय कोई अक्षर छूट गया, या इस टर्मिनल में `PPQ_API_KEY` सेट नहीं है। समाधान: [ppq.ai/api-docs](https://ppq.ai/api-docs) से कुंजी फिर कॉपी करें और चरण 2 दोहराएँ।

**SDK से `json: cannot unmarshal string into Go value of type apierror.Error`।** क्या हुआ: SDK को PayPerQ से एक त्रुटि मिली जिसे वह पढ़ नहीं सका। संभावित कारण: API कुंजी गायब या गलत है, जो ऊपर वाली प्रविष्टि की ही समस्या है। समाधान: चरण 2 दोहराएँ, फिर प्रोग्राम दोबारा चलाएँ।

**`HTTP 400` के साथ `is not a valid model ID`।** क्या हुआ: PayPerQ के पास उस नाम का कोई मॉडल नहीं है। संभावित कारण: टाइपो, या किसी दूसरे प्रोवाइडर का मॉडल ID। समाधान: ऐसा ID इस्तेमाल करें जो [मॉडल सूची](https://ppq.ai/models) में ठीक वैसा ही दिखता हो।

## समस्या आ रही है?

कृपया PayPerQ साइट के निचले दाएँ कोने में मौजूद कस्टमर कम्युनिकेशन चैटबॉट के ज़रिए, हमारे [Telegram चैनल](https://t.me/+ZjJDTazIrV0zNDFh) पर या [Discord](https://discord.gg/BmMntEShYg) पर हमसे संपर्क करें।

यह गाइड ओपन सोर्स है। यदि कोई चरण अब काम नहीं करता, तो [GitHub पर गाइड](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-go-with-payperq.md) खोलें और सुधार प्रस्तावित करने के लिए पेंसिल आइकन का उपयोग करें, या [इश्यू खोलें](https://github.com/PayPerQ/ppq-integration-guides/issues); बदलाव PayPerQ मेंटेनर की समीक्षा के बाद लाइव होते हैं।
