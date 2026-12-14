// NeuroBridge Voice — uçtan uca tarayıcı testleri (Playwright).
// Çalıştırma: npm run build && npx vite preview --port 4173  (ayrı terminalde)
//             npm i -D playwright && npx playwright install chromium && node tests/e2e.cjs http://localhost:4173/
const { chromium } = require('playwright')
const URL = process.argv[2] || 'http://localhost:4173/'

;(async () => {
  const browser = await chromium.launch()
  const ctx = await browser.newContext()
  const p = await ctx.newPage()
  const errors = []
  p.on('pageerror', (e) => errors.push(String(e)))
  const results = []
  const test = async (name, fn) => {
    try { await fn(); results.push(['PASS', name]) } catch (e) { results.push(['FAIL', name + ' — ' + e.message]) }
  }
  const card = (t) => p.locator('.grid').getByText(t, { exact: true })
  const expect = (cond, msg) => { if (!cond) throw new Error(msg) }

  await p.goto(URL); await p.evaluate(() => localStorage.clear()); await p.reload()

  await test('İlk yükleme: kartlar ve kategoriler görünüyor', async () => {
    expect((await p.locator('.card').count()) > 0, 'kart yok')
    expect((await p.getByRole('tab').count()) === 7, 'kategori sayısı 7 değil')
  })
  await test('Kartlarla cümle kurma: "Ben su istiyorum."', async () => {
    await p.getByRole('tab', { name: /Kişiler/ }).click(); await card('Ben').click()
    await p.getByRole('tab', { name: /İhtiyaçlar/ }).click(); await card('su').click()
    await p.getByRole('tab', { name: /Eylemler/ }).click(); await card('istiyorum').click()
    expect((await p.locator('.preview').textContent()) === 'Ben su istiyorum.', 'cümle yanlış')
  })
  await test('Konuş: cümle geçmişe kaydediliyor', async () => {
    await p.getByRole('button', { name: /Konuş/ }).click()
    await p.getByRole('button', { name: 'Geçmiş' }).click()
    expect((await p.locator('.history li').count()) === 1, 'geçmiş boş'); await p.keyboard.press('Escape')
  })
  await test('Geri al ve Temizle', async () => {
    await p.getByRole('button', { name: /Geri al/ }).click()
    expect((await p.locator('.chip').count()) === 2, 'geri al çalışmadı')
    await p.getByRole('button', { name: /Temizle/ }).click()
    expect((await p.locator('.chip').count()) === 0, 'temizle çalışmadı')
  })
  await test('Kullanımdan öğrenen öneri: "Ben" sonrası "su" öneriliyor', async () => {
    await p.getByRole('tab', { name: /Kişiler/ }).click(); await card('Ben').click()
    const s = await p.locator('.suggestion').allTextContents()
    expect(s.some((t) => t.includes('su')), 'öneri yok'); await p.getByRole('button', { name: /Temizle/ }).click()
  })
  await test('Favori ve kendi kartı sayfa yenilemeden sonra kalıcı (gerçek LocalStorage)', async () => {
    await p.getByRole('button', { name: 'Annem favorilere ekle' }).click()
    await p.getByRole('tab', { name: /Kartlarım/ }).click()
    await p.getByPlaceholder('ör. Kedim Pamuk').fill('Kedim Pamuk'); await p.getByRole('button', { name: 'Ekle', exact: true }).click()
    await p.reload()
    await p.getByRole('tab', { name: /Favoriler/ }).click(); expect((await card('Annem').count()) === 1, 'favori kayboldu')
    await p.getByRole('tab', { name: /Kartlarım/ }).click(); expect((await card('Kedim Pamuk').count()) === 1, 'özel kart kayboldu')
  })
  await test('Tarama modu: Boşluk tuşu vurgulanan kartı seçiyor', async () => {
    await p.getByRole('button', { name: 'Ayarlar' }).click(); await p.getByText('Tarama modunu aç').click(); await p.keyboard.press('Escape')
    await p.getByRole('tab', { name: /İhtiyaçlar/ }).click(); await p.waitForTimeout(1700); await p.keyboard.press('Space')
    expect((await p.locator('.chip').count()) === 1, 'tarama seçimi çalışmadı')
    await p.getByRole('button', { name: 'Ayarlar' }).click(); await p.getByText('Tarama modunu aç').click(); await p.keyboard.press('Escape')
    await p.getByRole('button', { name: /Temizle/ }).click()
  })
  await test('Yardım düğmesi uyarı bandını ve "acil servisi aramaz" notunu gösteriyor', async () => {
    await p.getByRole('button', { name: /Yardım ifadesini/ }).click(); expect((await p.locator('.sos-banner').count()) === 1, 'bant yok')
    expect((await p.locator('.sos-note').textContent()).includes('112'), 'güvenlik notu yok')
    await p.getByRole('button', { name: 'Kapat', exact: true }).click()
  })
  await test('Yüksek kontrast tema uygulanıyor', async () => {
    await p.getByRole('button', { name: 'Ayarlar' }).click(); await p.getByRole('radio', { name: 'Yüksek kontrast' }).click(); await p.keyboard.press('Escape')
    expect((await p.evaluate(() => document.documentElement.dataset.theme)) === 'contrast', 'tema değişmedi')
  })
  await test('Mobil (390 px): yatay taşma yok', async () => {
    await p.setViewportSize({ width: 390, height: 844 })
    expect(await p.evaluate(() => document.documentElement.scrollWidth <= 390), 'yatay taşma var')
  })
  await test('Çevrimdışı: internet kesilince uygulama açılıyor (PWA)', async () => {
    await p.waitForTimeout(500); await ctx.setOffline(true); await p.reload()
    expect((await p.locator('.card').count()) > 0, 'çevrimdışı açılmadı'); await ctx.setOffline(false)
  })
  await test('Sayfa hatası (JavaScript) yok', async () => expect(errors.length === 0, errors.join('; ')))

  for (const [s, n] of results) console.log(`${s} | ${n}`)
  await browser.close()
  process.exit(results.every((r) => r[0] === 'PASS') ? 0 : 1)
})()
