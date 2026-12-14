# NeuroBridge Voice — Erişilebilir İletişim Panosu (AAC)

> **Her ses değerlidir.** Konuşmakta zorlanan bireylerin kartlara dokunarak cümle kurup bu cümleyi sesli okutabildiği, kişiselleştirilebilir bir alternatif ve destekleyici iletişim (AAC) web uygulaması.

**Canlı demo:** Henüz yayın bağlantısı doğrulanmadı. Netlify yayını sonrası gerçek bağlantı eklenmelidir.
**Proje sahibi:** Sabina Gasimova · TNC Group · Software Persona Yapay Zeka 32. Dönem · *Web Geliştirme; Yapay Zeka* eğitimi (Eğitmen: Onur Yalçın)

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
git clone https://github.com/<kullanici-adi>/neurobridge-voice.git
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

## Yapay zekanın kullanımı

Bu projede yapay zeka asistanı olarak **Claude (Anthropic)** kullanıldı. Yapay zekanın kullanıldığı aşamalar:

| Aşama | Yapay zekadan alınan destek | Benim katkım ve kontrolüm |
| --- | --- | --- |
| Planlama | Uygulama fikri, ekranlar, kart kategorileri ve veri modeli AI desteğiyle tasarlandı. | NeuroBridge temasını seçtim; dört bağımsız eğitim çıktısını tek vizyonda birleştirmeyi ve AAC iletişim panosunu web projesi olarak geliştirmeyi belirledim. |
| Bileşen üretimi | React bileşenleri, LocalStorage ve Web Speech API kodu AI desteğiyle üretildi. | Türkçe kartlarla cümle kurma, sesli okuma ve favorileri saklama gereksinimlerini proje kapsamına aldım. Kaynak kodun kişisel incelemesi teslim öncesi tamamlanacak. |
| Stil | Tema, responsive ızgara ve erişilebilirlik seçenekleri AI desteğiyle tasarlandı. | Profesyonel ve erişilebilir arayüzü proje hedefi olarak seçtim; kendi cihazımda kontrast ve mobil kullanım kontrolü henüz belgelenmedi. |
| PWA ve testler | Service worker ve Playwright senaryoları AI desteğiyle hazırlandı; gönderilen test kaydı 12/12 başarılı bildiriyor. | Çalışan ve test kanıtı olan bir teslimat istedim. 12 testi bizzat yaptığımı iddia etmiyorum; Vite derlemesi ve cihazdaki ses kontrolü teslim öncesi gerekli. |
| Hata ayıklama | Gönderilen dokümana göre mobil görünüm, panel odağı ve önbellek sorunları AI yardımıyla ele alındı. | Eksiklerin incelenmesini ve giderilmesini talep ettim. Düzeltmelerin kendi cihazımda yeniden doğrulanması bekleniyor. |
| Dokümantasyon | README ve teslimat rehberi Claude/ChatGPT desteğiyle düzenlendi. | Projelerin ayrı paketlenmesini, README katkı bölümünün tamamlanmasını ve rakip kaynaklarının doğrulanmasını talep ettim; teslimden önce metni ve bağlantıları kontrol edeceğim. |

**Katkı şeffaflığı:** Kişisel olarak gerçekleştirdiğim doğrulanmamış kodlama, test veya yayınlama adımlarını tamamlanmış gibi göstermiyorum. Kod ve rapor üretiminde AI desteği kullanıldı; proje seçimim, gereksinimlerim ve kapsam kararlarım yukarıda ayrıştırıldı.

Kullandığım örnek istemler:

- "React ile kartlara tıklayınca Türkçe cümle kuran ve Web Speech API ile sesli okuyan bir AAC panosu yaz; favoriler ve geçmiş LocalStorage'da saklansın."
- "Elini kullanamayan kullanıcılar için tek tuşla çalışan bir tarama modu ekle; vurgu kartlar üzerinde sırayla gezsin, Boşluk tuşu seçsin."
- "Uygulamayı koyu, açık ve yüksek kontrast temalarıyla WCAG kontrast kurallarına uygun hale getir."

## Sınırlılıklar ve sonraki adımlar

- Seslendirme kalitesi tarayıcı ve işletim sisteminin Türkçe sesine bağlıdır.
- Semboller sistem emojileridir; ileride lisanslı bir AAC sembol seti eklenebilir.
- Sonraki araştırma: EEG göz durumu ile istemli seçim arasındaki ayrımı, hatalı tetiklemeleri ve kullanıcı kontrolünü test etmek. Henüz BCI entegrasyonu yoktur.

## Lisans

MIT
