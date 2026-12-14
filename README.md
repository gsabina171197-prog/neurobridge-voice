# NeuroBridge Voice — Erişilebilir İletişim Panosu (AAC)

> **Her ses değerlidir.** Konuşmakta zorlanan bireylerin kartlara dokunarak cümle kurup bu cümleyi sesli okutabildiği, kişiselleştirilebilir bir alternatif ve destekleyici iletişim (AAC) web uygulaması.

**Canlı demo:** https://neurobridge-voice.netlify.app

**Proje sahibi:** Sabina Gasimova · TNC Group · Software Persona Yapay Zeka 32. Dönem · *Web Geliştirme; Yapay Zeka* eğitimi (Eğitmen: Onur Yalçın)

**Projedeki rolüm:** Proje sahibi, sistem tasarımcısı ve geliştirme süreci sorumlusu.  
**Toplam proje iş yüküne kişisel katkım:** yaklaşık %70 (öz değerlendirme; hesaplanmış kod satırı veya çalışma saati oranı değildir).

![Masaüstü görünüm](docs/ekran-goruntusu-masaustu.png)

## Proje hakkında

NeuroBridge AI; konuşma ve hareket yetisi kısıtlı bireylerin ileride beyin sinyalleriyle iletişim kurabilmesini hedefleyen bir araştırma ve ürün vizyonudur. **NeuroBridge Voice** bu vizyonun bugün kullanılabilen parçasıdır: herhangi bir donanım gerektirmeden telefon, tablet ve bilgisayarda çalışan bir iletişim panosu.

Uygulama tıbbi bir cihaz değildir; eğitim amaçlı bir prototiptir.

## Özellikler

| Özellik | Açıklama |
| --- | --- |
| Kartlarla cümle kurma | Kişiler, İhtiyaçlar, Eylemler ve Duygular kategorilerindeki kartlarla Türkçe cümle kurulur (ör. *Ben su istiyorum.*). |
| Sesli okuma | Tarayıcının yerleşik Web Speech API'si ile Türkçe seslendirme; hız ve ses seçimi ayarlanabilir. |
| Hızlı ifadeler | *Evet, Hayır, Teşekkür ederim* gibi kartlar dokunulduğu anda okunur. |
| Yardım düğmesi | Tek dokunuşla yardım ifadesi yanındakiler için sesli okunur ve ekranda gösterilir. Acil servisi aramaz, bildirim göndermez; ekrandaki not gerçek acil durumda 112'nin aranmasını hatırlatır. |
| Tarama modu (tek tuşla kullanım) | Vurgu kartlar üzerinde sırayla gezer; Boşluk/Enter tuşu veya büyük SEÇ düğmesi o anki öğeyi seçer. Elini kullanmakta zorlanan kullanıcılar için tasarlandı; ileride bu tek sinyal bir ayrı araştırma ve güvenlik doğrulaması gerektiren bir EEG tabanlı onay sinyali olarak araştırılabilir. |
| Akıllı öneriler | Kullanıcının kurduğu cümlelerden ardışık kart sıklıklarını öğrenir ve sonraki kartı önerir. |
| Kişiselleştirme | Kendi kartını ekleme (emoji + ifade), favoriler, son 15 cümlenin geçmişi. |
| Erişilebilirlik | Koyu, açık ve yüksek kontrast temalar; üç kart boyutu; klavye ile tam kullanım; ekran okuyucu etiketleri ve odak göstergeleri. |
| Çevrimdışı çalışma (PWA) | Telefonda "Ana ekrana ekle" ile uygulama gibi yüklenir; ilk başarılı önbelleklemeden sonra internet kesildiğinde de açılabilir. İletişim aracı için kritik bir özellik. |
| Gizlilik | Uygulama ayarları, kartlar, geçmiş ve öneri modeli LocalStorage’da saklanır. Web Speech API ses motorunun veri işleme biçimi tarayıcı/cihaza göre değişebilir. |

<p>
  <img src="docs/ekran-goruntusu-mobil.png" alt="Mobil görünüm" width="260">
  <img src="docs/ekran-goruntusu-ayarlar.png" alt="Ayarlar paneli" width="520">
</p>

## Kullanılan teknolojiler

- **React 19** (bileşen tabanlı arayüz, hook'lar)
- **Vite 6** (geliştirme sunucusu ve derleme)
- **Saf CSS** (CSS değişkenleriyle tema sistemi, responsive grid)
- **Web Speech API** (metin okuma, ücretsiz ve tarayıcı içinde)
- **LocalStorage** (kalıcı veri)
- **PWA:** Web App Manifest + Service Worker (çevrimdışı önbellek)
- **Playwright** (uçtan uca testler)
- **Netlify** (yayınlama)

## Kurulum

Gereksinim: Node.js 18 veya üstü.

```bash
git clone https://github.com/gsabina171197-prog/neurobridge-voice.git
cd neurobridge-voice
npm install
npm run dev      # http://localhost:5173
npm run build    # yayın dosyaları dist/ klasörüne
```

## Yayınlama (Netlify)

**Yol A — GitHub ile (önerilen, teslim için gerekli):**

1. Netlify'da **Add new site → Import an existing project → GitHub** ile bu depoyu seç.
2. Build ayarları `netlify.toml` dosyasından otomatik okunur: komut `npm run build`, yayın klasörü `dist`.
3. **Deploy** de; birkaç dakika içinde canlı link oluşur.

**Yol B — Derleme yapmadan, sürükle-bırak:** Teslim paketindeki `neurobridge-voice-hazir-site.zip` dosyasını aç ve içindeki klasörü https://app.netlify.com/drop sayfasına sürükle. Netlify hemen canlı bir link verir.

## Testler

`tests/e2e.cjs` 12 uçtan uca tarayıcı testi içerir (cümle kurma, geçmiş, öneriler, kalıcı favoriler, tarama modu, yardım düğmesi ve güvenlik notu, tema, mobil görünüm, çevrimdışı açılma). 14.12.2026'da yeniden çalıştırıldı: 12/12 başarılı (esbuild derlemesi; Vite derlemesi ve cihazda ses ayrıca kontrol edilmeli): [docs/test-sonuclari.md](docs/test-sonuclari.md).

## Güvenlik ve gizlilik notları

- Kullanıcının yazdığı kart metinleri React tarafından metin olarak işlenir (HTML olarak yorumlanmaz), bu, doğrudan HTML enjeksiyonu riskini azaltır; kapsamlı güvenlik denetimi yapılmadı.
- Uygulamanın kendi sunucu API’si yoktur; geçmiş, favoriler ve öneri modeli tarayıcı LocalStorage alanındadır. Ortak cihazlarda bu kayıtlar diğer kullanıcılarca görülebilir; ses motorunun yerel/ağ kullanımı cihaza bağlıdır. Ayarlar › "Tüm verileri sıfırla" hepsini siler.

## Proje yapısı

```
src/
  App.jsx                  Ana ekran: cümle çubuğu, öneriler, kategoriler, kartlar, tarama modu
  components/
    SettingsPanel.jsx      Tema, kart boyutu, ses ve tarama ayarları
    HistoryPanel.jsx       Son konuşulan cümleler
    AddCardForm.jsx        Kendi kartını ekleme formu
    Panel.jsx              Erişilebilir yan panel (diyalog)
  data/cards.js            Varsayılan kart kütüphanesi
  lib/speech.js            Web Speech API yardımcıları ve cümle oluşturma
  lib/storage.js           LocalStorage'a bağlı state hook'u
  lib/suggestions.js       Kullanımdan öğrenen sonraki kart önerisi
public/
  manifest.webmanifest     PWA tanımı (ad, ikon, tema rengi)
  sw.js                    Çevrimdışı önbellek (service worker)
tests/e2e.cjs              Uçtan uca testler
```

## Kişisel katkım, teknik sorumluluklarım ve proje liderliğim

**Sabina Gasimova — Proje sahibi, sistem tasarımcısı ve AI destekli geliştirme süreci sorumlusu**

NeuroBridge Voice projesinin fikir aşamasından canlı yayına ve teslimata kadar uzanan sürecini ben yönettim. Çalışmam yalnızca yapay zekaya istem vermekten ibaret değildi; ürün vizyonunu oluşturmayı, yazılım gereksinimlerini belirlemeyi, mimari kararları almayı, teknik çıktıları karşılaştırmayı, revizyonları yönetmeyi, canlı uygulamayı test etmeyi ve teslimat kalitesini kontrol etmeyi kapsadı. Claude ve ChatGPT, özellikle kaynak kod üretiminde ve teknik düzenlemelerde yardımcı araçlar olarak kullanıldı. Projenin kapsamı, öncelikleri, kararları ve nihai çıktıların değerlendirilmesi benim sorumluluğumdaydı.

### 1. Ürün vizyonu ve yazılım gereksinimleri analizi

- NeuroBridge AI fikrini, konuşma ve hareket yetisi kısıtlı bireylerin iletişimini destekleme hedefi doğrultusunda geliştirdim; yazılım gereksinimleri dokümanını (SRS) hazırladım.
- Uzun vadeli araştırma vizyonundan bağımsız, bugün ek donanım gerektirmeden kullanılabilecek bir AAC web uygulamasının kapsamını belirledim.
- Türkçe kartlarla cümle oluşturma, seslendirme, hızlı ifadeler, yardım düğmesi, favoriler, geçmiş, kişiselleştirme ve tarama modunu ürün gereksinimleri olarak tanımladım.
- Erişilebilirlik, mobil kullanım, çevrimdışı erişim ve gizlilik konularını ürünün temel kalite beklentileri olarak ele aldım.

### 2. Sistem mimarisi ve teknik kararlar

- NeuroBridge AI vizyonunu dört modüllü bir mimariye ayırdım: **Adapt** (Python ile kişiselleştirme), **Sense** (EEG sinyal sınıflandırma ve makine öğrenmesi), **Voice** (AAC iletişim arayüzü) ve **Impact** (marka ve içerik).
- Voice modülünün bağımsız çalışmasını ve gelecekte araştırılabilecek EEG tabanlı seçim sinyali için uygun bir kullanım yaklaşımına sahip olmasını hedefledim. Tek tuşlu tarama modunu bu nedenle temel gereksinim olarak belirledim. Mevcut sürümde BCI/EEG entegrasyonu bulunmamaktadır.
- React, Vite, CSS, Web Speech API, LocalStorage, PWA ve Netlify kullanımına ilişkin teknik tercihleri değerlendirdim ve onayladım.
- Kart seçimi, cümle oluşturma, seslendirme ve kişiselleştirme işlevlerinin kullanıcı ihtiyaçlarına uygun bütünleşik bir deneyim sunmasına yönelik geliştirmeyi yönlendirdim.

### 3. AI destekli yazılım geliştirme ve revizyon yönetimi

- Claude ve ChatGPT ile ayrı geliştirme çıktıları oluşturdum; iki revizyon turunda bu çıktıları karşılaştırarak eksikleri ve tutarsızlıkları değerlendirdim.
- Birleşik sürüm için gerekli değişiklikleri belirledim, düzeltme taleplerini ilettim ve revizyonlardan sonra çıktıları kontrol ederek kabul ettim.
- Türkçe seslendirme, kart yönetimi, tarama modu, mobil görünüm ve erişilebilirlik gereksinimlerinin geliştirme boyunca korunmasını takip ettim.
- Yapay zekanın ürettiği kodu doğrudan nihai teslimat kabul etmek yerine, gereksinimlere uygunluk ve kullanıcı deneyimi açısından değerlendirme ve iyileştirme sürecini yönettim.

### 4. Kalite kontrolü, test ve sorumlu kullanım

- Test kanıtı bulunan bir proje teslimi yapılmasını istedim. Otomatik test senaryolarının hazırlanması ve teknik hata düzeltmelerinde yapay zeka desteği kullandım.
- Canlı uygulamada kart seçimi, cümle oluşturma, Konuş ve Yardım düğmelerini bizzat test ettim.
- Türkçe ses paketi bulunmayan tarayıcılardaki aksan sorununu tespit ettim; Türkçe ses seçimi ve işletim sistemi ses paketiyle ilgili çözüm önerisini dokümantasyona ekledim.
- Tıbbi iddialardan kaçınılması, düşünce okuma iddiasında bulunulmaması ve yardım düğmesinin acil servis yerine geçmediğinin açıklanması gibi sorumlu kullanım kurallarını belirledim ve çıktılarda kontrol ettim.
- Rakip bilgileri için resmî kaynaklara dayalı doğrulama ilkesini benimsedim. Otomatik testlerin kapsamı ve kalan doğrulama ihtiyaçları için yukarıdaki Testler bölümünü esas aldım.

### 5. GitHub, canlı yayın ve teslimat yönetimi

- GitHub deposunu oluşturdum, kodu yükledim ve README düzenlemelerini gerçekleştirdim.
- Netlify ile GitHub bağlantısını kurdum; `npm run build` komutunu ve `dist` yayın klasörü ayarını kontrol ederek uygulamayı yayına aldım.
- Canlı siteyi ve herkese açık erişimi kontrol ettim; Colab, GitHub ve Netlify bağlantılarını gizli pencerede doğruladım.
- Proje dokümantasyonunu, diğer modül raporlarını, bağlantıları ve ekran çıktılarını inceleyerek teslim öncesindeki gerekli düzeltmeleri yönettim.

### Toplam proje iş yükü — kişisel katkı öz değerlendirmesi

| İş paketi | Kişisel sorumluluğum | Değerlendirmeye esas çıktı |
| --- | --- | --- |
| Fikir ve gereksinim analizi | Ürün vizyonu, SRS, kapsam ve öncelikler | Gereksinimler ve ürün özellikleri |
| Sistem mimarisi | Dört modüllü yapı, Voice kapsamı ve teknoloji kararları | Mimari yaklaşım ve proje yapısı |
| Geliştirme yönetimi | İstemler, iki araçla karşılaştırma, iki revizyon turu ve kabul kararları | Birleştirilmiş uygulama sürümü |
| Kalite ve erişilebilirlik | Canlı işlev kontrolleri, sorun tespiti ve sorumlu kullanım kriterleri | Test dokümanı, canlı uygulama ve sınırlılıklar |
| Yayınlama | GitHub deposu, Netlify bağlantısı ve erişim kontrolleri | Kaynak kod deposu ve canlı demo |
| Dokümantasyon ve teslimat | Redaksiyon, bağlantı doğrulaması ve son çıktı kontrolü | README ve teslimat materyalleri |

| Katkı türü | Tahmini toplam iş yükü payı |
| --- | ---: |
| **Sabina Gasimova — kişisel analiz, tasarım, teknik yönlendirme, revizyon, canlı test, yayınlama ve teslimat çalışmaları** | **≈ %70** |
| Claude ve ChatGPT — kod üretimi, teknik çözüm önerileri, otomatik test desteği ve taslak dokümantasyon | ≈ %30 |
| **Toplam** | **%100** |

> **Değerlendirme yöntemi:** Bu dağılım, proje sahibinin tüm proje yaşam döngüsündeki iş paketleri ve sorumlulukları üzerinden yaptığı yaklaşık öz değerlendirmedir. Ölçülmüş süreye, commit sayısına veya kod satırı sayımına dayanmaz; bağımsız olarak doğrulanmış bir oran değildir. Kaynak kodun büyük bölümü AI desteğiyle üretilmiştir. %70 ifadesi, kodun %70'ini manuel olarak yazdığım anlamına gelmez.

## Yapay zekanın kullanımı ve insan denetimi

Yapay zeka asistanı olarak **Claude (Anthropic)** ve **ChatGPT (OpenAI)** kullanıldı. Bu araçlar uygulamanın gerçekleştirilmesinde teknik destek sağladı; ürün gereksinimleri, mimari yönlendirme, revizyon kararları ve nihai değerlendirme benim sorumluluğumdaydı.

| Aşama | Yapay zekadan alınan destek | Benim katkım ve kontrolüm |
| --- | --- | --- |
| Planlama | Ekran, kart kategorisi ve veri modeli önerileri. | Ürün vizyonunu, dört modüllü mimariyi, SRS'yi ve Voice kapsamını belirledim; önerileri gereksinimlere göre değerlendirdim. |
| Bileşen üretimi | React bileşenleri, LocalStorage ve Web Speech API kodu. | Temel işlevleri ve teknik tercihleri belirledim; farklı geliştirme çıktılarını karşılaştırarak değişiklikleri yönettim. |
| Arayüz ve erişilebilirlik | Temalar, responsive ızgara ve erişilebilirlik seçenekleri. | Erişilebilirliği temel gereksinim olarak tanımladım; canlı sitede görünümü ve kullanımı kontrol ettim. |
| PWA ve otomatik test | Service worker ve 12 Playwright senaryosu. | Test kanıtı talep ettim; yayın sürecini kontrol ettim ve canlı uygulamanın temel işlevlerini kendim denedim. Test koşulları için Testler bölümüne bakınız. |
| Hata ayıklama | Mobil görünüm, panel odağı ve önbellek sorunlarına yönelik düzenlemeler. | Revizyon turlarında eksikleri belirledim; düzeltmeleri değerlendirdim ve canlı sitede yeniden kontrol ettim. Türkçe seslendirme sorununu tespit edip çözümünü belgeledim. |
| Yayınlama ve teslimat | Teknik yayınlama ve dokümantasyon önerileri. | GitHub ve Netlify işlemlerini gerçekleştirdim; bağlantıları doğruladım, README ve teslimat materyallerini redakte ettim. |

**Katkı şeffaflığı:** Yapay zeka desteği, kaynak kod üretiminde önemli bir rol oynamıştır. Kişisel katkım ise projenin fikrini ve gereksinimlerini oluşturma, sistem tasarımı, geliştirmeyi yönlendirme, kalite kontrolü ve çalışan ürünün teslim edilmesi sorumluluklarını kapsamaktadır.

Kullandığım örnek istemler:

- "React ile kartlara tıklayınca Türkçe cümle kuran ve Web Speech API ile sesli okuyan bir AAC panosu yaz; favoriler ve geçmiş LocalStorage'da saklansın."
- "Elini kullanamayan kullanıcılar için tek tuşla çalışan bir tarama modu ekle; vurgu kartlar üzerinde sırayla gezsin, Boşluk tuşu seçsin."
- "Uygulamayı koyu, açık ve yüksek kontrast temalarıyla WCAG kontrast kurallarına uygun hale getir."

## Sınırlılıklar ve sonraki adımlar

- Seslendirme kalitesi tarayıcı ve işletim sisteminin Türkçe sesine bağlıdır. Türkçe ses yüklü değilse metin yabancı aksanla okunur: Edge veya Chrome'da **Ayarlar** panelinden Türkçe bir ses seçin ya da Windows'ta *Ayarlar → Saat ve dil → Konuşma → Ses ekle → Türkçe* yolunu izleyin. Android telefonlarda Türkçe ses genellikle hazırdır.
- Semboller sistem emojileridir; ileride lisanslı bir AAC sembol seti eklenebilir.
- Sonraki araştırma: EEG göz durumu ile istemli seçim arasındaki ayrımı, hatalı tetiklemeleri ve kullanıcı kontrolünü test etmek. Henüz BCI entegrasyonu yoktur.

## Lisans

MIT
