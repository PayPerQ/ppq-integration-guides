## Codewhale nedir?

[Codewhale](https://codewhale.net), masaüstünüz ve terminaliniz için Rust ile yazılmış, açık kaynaklı bir kodlama ajanıdır. Sitesi, Codewhale'in her modelle çalıştığını belirtir: yerleşik bir sağlayıcıyı, OpenAI uyumlu herhangi bir uç noktayı veya kendi makinenizdeki bir modeli kullanabilir, modeli turlar arasında değiştirebilirsiniz. Deponuzun içinde çalışır ve bir Codewhale hesabı gerektirmez.

PayPerQ, OpenAI uyumlu bir API sunar; dolayısıyla Codewhale onu model sağlayıcısı olarak kullanabilir. Bu rehberde terminal uygulaması ve `https://api.ppq.ai/v1` adresine yönlendirilmiş yerleşik `openai` sağlayıcısı kullanılır.

## Adım Adım Kurulum

### 1. Ön koşullar

- Bir PayPerQ hesabı ve API anahtarı. Anahtarı "Your API Key" kutusundan kopyalamak için [ppq.ai/api-docs](https://ppq.ai/api-docs) sayfasını açın.
- Codewhale için macOS 13 veya üzeri, Linux x64 ya da Windows (terminal uygulaması); bkz. [kurulum sayfası](https://codewhale.net/en/install).

### 2. Codewhale'i kurun

Bir terminalde şu komutu çalıştırın:

```bash
curl -fsSL https://codewhale.net/install.sh | sh
```

Kurulum programı `codewhale` komutunu `~/.local/bin` içine yerleştirir. Komut sonradan bulunamazsa Sorun Giderme bölümüne bakın.

> **Kabuk profili:** macOS'ta varsayılan kabuk zsh'dir ve profil `~/.zshrc` dosyasıdır; çoğu Linux dağıtımında kabuk bash'tir ve profil `~/.bashrc` dosyasıdır; Windows'ta PowerShell, `$PROFILE` ile adı verilen dosyayı yükler. Dosyayı düzenledikten sonra yeni bir terminal açın.

> **Windows:** Codewhale kurulum sayfası PowerShell için şu komutu verir: `winget install --id HunterBown.CodeWhale --exact --source winget`. Pencereyi kapatın, PowerShell'i yeniden açın ve bir sonraki komutla devam edin.

Yeni bir terminal açın, ardından kurulumu doğrulamak için şu komutu çalıştırın:

```bash
codewhale --version
```

Çıktı olarak `codewhale 0.10.5` ve ardından parantez içinde kısa bir commit kimliği yazdırılır (sürüm numarası daha yeni olabilir).

### 3. Codewhale'i PayPerQ'ya yönlendirin

Bu komutları sırayla çalıştırın. Her biri Codewhale'in yapılandırma dosyasına bir ayar yazar ve `set <key>` yazdırır.

Yerleşik OpenAI uyumlu sağlayıcıyı kullanmak için bir komut çalıştırın:

```bash
codewhale config set provider openai
```

PayPerQ uç noktasını ayarlamak için bir komut çalıştırın:

```bash
codewhale config set providers.openai.base_url https://api.ppq.ai/v1
```

Modeli ayarlamak için bir komut çalıştırın:

```bash
codewhale config set default_text_model moonshotai/kimi-k3.1-pro
```

> **Not:** `moonshotai/kimi-k3.1-pro` modeli, yazıldığı sırada 1 milyon girdi token'ı için $2.11, 1 milyon çıktı token'ı için $10.55 tutarındadır. Güncel fiyatlar için [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresine bakın.

> **Not:** Bu yalnızca bir örnek modeldir. [https://api.ppq.ai/v1/models](https://api.ppq.ai/v1/models) adresindeki katalog, `id` alanında kullanabileceğiniz tüm model kimliklerini listeler; Codewhale bu kimliği model adı olarak alır. Codewhale'in ajanı araç çağırdığı için `supported_parameters` içinde `tools` yer alan bir model seçin.

Anahtarınızı Codewhale'in yapılandırma dosyasına kaydetmek için bir komut çalıştırın. Yer tutucuyu kendi anahtarınızla değiştirin:

```bash
codewhale config set providers.openai.api_key "<your PayPerQ API key>"
```

Anahtarı göstermeden `set providers.openai.api_key` yazdırır.

> **Not:** Codewhale anahtarı şu sırayla arar ve ilk eşleşen kazanır: komut satırındaki `--api-key`, `~/.codewhale/config.toml` içindeki `api_key`, `codewhale auth set` tarafından yazılan gizli bilgi deposu, ardından sağlayıcının ortam değişkeni (`OPENAI_API_KEY`). Belgelere göre, yeni bir ortam değişkeni dışa aktarmak daha önce kaydedilmiş bir anahtarın yerini almaz.

### 4. Etkin sağlayıcıyı ve modeli kontrol edin

Codewhale'in anahtar için hangi kaynağı kullandığını görmek üzere bir komut çalıştırın:

```bash
codewhale auth status --provider openai
```

`route: https://api.ppq.ai/v1`, `model: moonshotai/kimi-k3.1-pro` ve `active source: config` ifadelerini, ardından anahtarınızın son dört karakterini görmelisiniz.

### 5. Codewhale'i başlatın ve bir test istemi gönderin

Bir proje klasörüne gidin (git deposu gerekmez) ve Codewhale'i başlatmak için bir komut çalıştırın:

```bash
codewhale
```

Codewhale başladığında şu adımları sırayla izleyin:

1. **Trust this workspace?** Codewhale, klasördeki yönergelerle ve dosyalarla çalışıp çalışmayacağını sorarsa **1** tuşuna basın (güven ve devam et).
   ![Çalışma alanına güvenilip güvenilmeyeceğini soran Codewhale](/blog-images/using-codewhale-with-payperq/19-trust-workspace.png)
2. Giriş kutusu açılır ve altındaki alt bilgi `OpenAI-compatible · moonshotai/kimi-k3.1-pro` olarak görünür. Giriş kutusuna şu komutu yazıp Enter'a basın:

   ```text
   /status
   ```

   `Route:` satırı `openai · moonshotai/kimi-k3.1-pro` olmalıdır.

   ![Rotayı gösteren Codewhale /status çıktısı](/blog-images/using-codewhale-with-payperq/21-status.png)
3. Giriş kutusuna şu istemi yazıp Enter'a basın; `calc.py` yerine klasörünüzdeki küçük bir dosyayı yazın:

   ```text
   Read calc.py and tell me in one sentence what it does. Do not edit anything.
   ```

   Codewhale dosyayı okur ve sohbette dosyayı tek cümleyle açıklayan bir yanıt verir.

   ![PayPerQ üzerinden yanıt veren Codewhale](/blog-images/using-codewhale-with-payperq/22-test-prompt-answer.png)

Kurulum tamamlandı. Her isteğin kullanımını ve maliyetini [ppq.ai/account-activity](https://ppq.ai/account-activity) sayfasında kontrol edin. Başka bir model seçmek için katalogdaki bir kimlikle `codewhale config set default_text_model <model ID>` komutunu çalıştırın veya Codewhale içinde `/model` yazın (Codewhale belgeleri, oturumda model seçimi için `/model` komutunu belirtir).

### Sorun Giderme

**Kurulumdan sonra `codewhale: command not found`.** Ne oldu: kurulumu yaptığınız kabuk PATH satırını henüz almadı. Olası neden: kurulum programı `~/.local/bin` satırını kabuğunuzun başlangıç dosyasına ekledi, ancak açık kabuklar bu dosyayı yeniden okumaz. Çözüm: yeni bir terminal açın veya kurulum sayfasında belirtildiği gibi aynı kabukta `export PATH="$HOME/.local/bin:$PATH"; hash -r` komutunu çalıştırın.

**Alt bilgide `model not connected` görünüyor ve mesajlar kuyruğa alınıyor.** Ne oldu: Codewhale'in etkin rota için anahtarı yok. Olası neden: anahtar, `openai` sağlayıcısında özel bir uç noktanın kullanmadığı `codewhale auth set` ile kaydedildi. Çözüm: anahtarı `codewhale config set providers.openai.api_key "<your PayPerQ API key>"` ile yapılandırma dosyasına kaydedin, ardından Codewhale'i yeniden başlatın.

**Bir istem gönderdikten sonra `401 Invalid API key`.** Ne oldu: PayPerQ anahtarı reddetti. Olası neden: yanlış yazılmış bir anahtar veya öncelik sırasında daha üstte olan bir kaynakta kayıtlı farklı bir anahtar (bkz. 3. adımdaki Not). Çözüm: hangi kaynağın etkin olduğunu görmek için `codewhale auth status --provider openai` komutunu çalıştırın, ardından doğru anahtarı yeniden kaydedin veya kayıtlı olanı `codewhale auth clear --provider openai` ile temizleyin.

## Sorun mu yaşıyorsunuz?

Lütfen PayPerQ sitesinin sağ altındaki müşteri iletişim sohbet robotu aracılığıyla, [Telegram kanalımızdan](https://t.me/+ZjJDTazIrV0zNDFh) veya [Discord](https://discord.gg/BmMntEShYg) üzerinden bize ulaşın.

Bu rehber açık kaynaklıdır. Bir adım artık çalışmıyorsa [GitHub'daki rehberi](https://github.com/PayPerQ/ppq-integration-guides/blob/main/guides/using-codewhale-with-payperq.md) açın ve düzeltme önermek için kalem simgesini kullanın ya da [bir issue açın](https://github.com/PayPerQ/ppq-integration-guides/issues); değişiklikler bir PayPerQ bakımcısı inceledikten sonra yayına alınır.
