# Test sonuçları

**Tarih:** 14.12.2026 (ilk çalıştırma 13.12.2026; yardım düğmesi değişikliğinden sonra yeniden çalıştırıldı) · **Ortam:** Chromium (Playwright, başsız) · **Test dosyası:** `tests/e2e.cjs`
**Test edilen sürüm:** Uygulamanın derlenmiş (production) hâli, yerel HTTP sunucusunda.

| Sonuç | Test |
| --- | --- |
| PASS | İlk yükleme: kartlar ve 7 kategori görünüyor |
| PASS | Kartlarla cümle kurma: "Ben su istiyorum." |
| PASS | Konuş: cümle geçmişe kaydediliyor |
| PASS | Geri al ve Temizle |
| PASS | Kullanımdan öğrenen öneri: "Ben" sonrası "su" öneriliyor |
| PASS | Favori ve kendi kartı sayfa yenilemeden sonra kalıcı (gerçek LocalStorage, sayfa gerçekten yenilendi) |
| PASS | Tarama modu: Boşluk tuşu vurgulanan kartı seçiyor |
| PASS | Yardım düğmesi uyarı bandını ve “acil servisi aramaz, 112'yi arayın” notunu gösteriyor |
| PASS | Yüksek kontrast tema uygulanıyor |
| PASS | Mobil (390 px genişlik): yatay taşma yok |
| PASS | Çevrimdışı: internet kesilince uygulama service worker önbelleğinden açılıyor (PWA) |
| PASS | Hiçbir JavaScript sayfa hatası yok |

**12 / 12 başarılı.**

## Sınırlılıklar
- Sesli okuma (Web Speech API) başsız tarayıcıda hoparlörden dinlenerek doğrulanamaz; telefonda ve bilgisayarda elle denenmelidir. Türkçe ses kalitesi cihazın işletim sistemine bağlıdır.
- Test ortamında internet erişimi olmadığından derleme Vite yerine aynı kaynak kodla esbuild üzerinden yapıldı. `npm run build` (Vite) sonucu yayından önce yerelde bir kez kontrol edilmelidir.

## Testleri yeniden çalıştırma
```bash
npm install
npm run build && npx vite preview --port 4173      # 1. terminal
npm i -D playwright && npx playwright install chromium
node tests/e2e.cjs http://localhost:4173/          # 2. terminal
```
