import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { CATEGORIES, DEFAULT_CARDS, SOS_TEXT } from './data/cards.js'
import { usePersistentState, clearAllData } from './lib/storage.js'
import { speak, stopSpeaking, speechSupported, getTurkishVoices, buildSentence } from './lib/speech.js'
import { learnFromSentence, suggestNext, SEED_MODEL } from './lib/suggestions.js'
import SettingsPanel from './components/SettingsPanel.jsx'
import HistoryPanel from './components/HistoryPanel.jsx'
import AddCardForm from './components/AddCardForm.jsx'

const DEFAULT_SETTINGS = {
  theme: 'dark', // dark | light | contrast
  cardSize: 'm', // s | m | l
  rate: 1,
  voiceName: '',
  scanMode: false,
  scanSpeed: 1500,
  showSuggestions: true,
}

export default function App() {
  const [settings, setSettings] = usePersistentState('settings', DEFAULT_SETTINGS)
  const [customCards, setCustomCards] = usePersistentState('customCards', [])
  const [favorites, setFavorites] = usePersistentState('favorites', [])
  const [history, setHistory] = usePersistentState('history', [])
  const [model, setModel] = usePersistentState('suggestionModel', SEED_MODEL)

  const [category, setCategory] = useState('hizli')
  const [sentence, setSentence] = useState([]) // seçilen kartlar
  const [panel, setPanel] = useState(null) // 'settings' | 'history' | null
  const [sosActive, setSosActive] = useState(false)
  const [toast, setToast] = useState('')
  const [voices, setVoices] = useState([])
  const [scanIndex, setScanIndex] = useState(0)
  const liveRef = useRef(null)

  const s = { ...DEFAULT_SETTINGS, ...settings }
  const updateSettings = (patch) => setSettings((prev) => ({ ...DEFAULT_SETTINGS, ...prev, ...patch }))

  // Türkçe sesler tarayıcıda gecikmeli yüklenir
  useEffect(() => {
    if (!speechSupported) return
    const load = () => setVoices(getTurkishVoices())
    load()
    window.speechSynthesis.addEventListener?.('voiceschanged', load)
    return () => window.speechSynthesis.removeEventListener?.('voiceschanged', load)
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = s.theme
  }, [s.theme])

  const allCards = useMemo(() => [...DEFAULT_CARDS, ...customCards], [customCards])
  const cardById = useMemo(() => new Map(allCards.map((c) => [c.id, c])), [allCards])
  const allIds = useMemo(() => new Set(allCards.map((c) => c.id)), [allCards])

  const visibleCards = useMemo(() => {
    if (category === 'favoriler') return favorites.map((id) => cardById.get(id)).filter(Boolean)
    if (category === 'benim') return customCards
    return allCards.filter((c) => c.category === category)
  }, [category, allCards, customCards, favorites, cardById])

  const suggestions = useMemo(() => {
    if (!s.showSuggestions) return []
    const last = sentence.length ? sentence[sentence.length - 1].id : null
    return suggestNext(model, last, allIds).map((id) => cardById.get(id)).filter(Boolean)
  }, [model, sentence, allIds, cardById, s.showSuggestions])

  const sentenceText = buildSentence(sentence)

  const showToast = useCallback((msg, ms = 2200) => {
    setToast(msg)
    window.clearTimeout(showToast.t)
    showToast.t = window.setTimeout(() => setToast(''), ms)
  }, [])

  const announce = (text) => {
    if (liveRef.current) liveRef.current.textContent = text
  }

  // Canlı testte bulunan sorun: Türkçe ses yüklü olmayan tarayıcılarda metin yabancı aksanla okunuyor.
  // Böyle bir tarayıcıda ilk seslendirmede kullanıcı bir kez uyarılır.
  const voiceWarned = useRef(false)
  const warnIfNoTurkishVoice = () => {
    if (voiceWarned.current || !speechSupported) return
    if (window.speechSynthesis.getVoices().length && getTurkishVoices().length === 0) {
      voiceWarned.current = true
      showToast('Bu tarayıcıda Türkçe ses bulunamadı; okuma aksanlı olabilir. Chrome veya Edge önerilir.', 7000)
    }
  }

  // ---- Eylemler ----
  const addCard = (card) => {
    // "Hızlı" kartlar tek başına tam cümledir: anında seslendirilir
    if (card.category === 'hizli' && sentence.length === 0) {
      speak(card.label, { rate: s.rate, voiceName: s.voiceName })
      warnIfNoTurkishVoice()
      recordSentence([card], buildSentence([card]))
      return
    }
    setSentence((prev) => [...prev, card])
    announce(card.label)
  }

  const recordSentence = (cards, text) => {
    setHistory((prev) => [{ text, at: Date.now() }, ...prev.filter((h) => h.text !== text)].slice(0, 15))
    setModel((prev) => learnFromSentence(prev, cards.map((c) => c.id)))
    announce(text)
  }

  const speakSentence = () => {
    if (!sentence.length) return showToast('Önce kartlara dokunarak bir cümle kurun.')
    const ok = speak(sentenceText, { rate: s.rate, voiceName: s.voiceName })
    if (!ok) showToast('Bu tarayıcı sesli okumayı desteklemiyor. Cümle ekranda gösteriliyor.')
    else warnIfNoTurkishVoice()
    recordSentence(sentence, sentenceText)
  }

  const undo = () => setSentence((prev) => prev.slice(0, -1))
  const clear = () => {
    setSentence([])
    stopSpeaking()
  }
  const removeAt = (i) => setSentence((prev) => prev.filter((_, idx) => idx !== i))

  const copySentence = async () => {
    if (!sentenceText) return
    try {
      await navigator.clipboard.writeText(sentenceText)
      showToast('Cümle panoya kopyalandı.')
    } catch {
      showToast('Kopyalama desteklenmiyor.')
    }
  }

  const toggleFavorite = (id) =>
    setFavorites((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]))

  const triggerSos = () => {
    setSosActive(true)
    speak(SOS_TEXT, { rate: 0.95, voiceName: s.voiceName, volume: 1 })
    announce(SOS_TEXT)
  }
  const stopSos = () => {
    setSosActive(false)
    stopSpeaking()
  }

  const addCustomCard = (card) => {
    setCustomCards((prev) => [...prev, card])
    showToast(`“${card.label}” kartı eklendi.`)
  }
  const deleteCustomCard = (id) => {
    setCustomCards((prev) => prev.filter((c) => c.id !== id))
    setFavorites((prev) => prev.filter((x) => x !== id))
  }

  const resetAll = () => {
    clearAllData()
    window.location.reload()
  }

  // ---- Tarama modu (tek tuş / tek sinyal ile kullanım) ----
  // Vurgu sırayla kartların ve eylem düğmelerinin üzerinde gezer; kullanıcı tek bir
  // sinyalle (Boşluk tuşu, Enter veya büyük SEÇ düğmesi) o anki öğeyi seçer.
  // İleride bu tek sinyal bir göz kırpma veya EEG tabanlı "onay" olabilir (NeuroBridge Sense).
  const scanTargets = useMemo(() => {
    const t = visibleCards.map((card) => ({ type: 'card', card }))
    t.push({ type: 'speak' }, { type: 'undo' }, { type: 'nextCategory' })
    return t
  }, [visibleCards])

  useEffect(() => {
    if (!s.scanMode || panel) return
    const id = window.setInterval(() => setScanIndex((i) => (i + 1) % scanTargets.length), s.scanSpeed)
    return () => window.clearInterval(id)
  }, [s.scanMode, s.scanSpeed, scanTargets.length, panel])

  useEffect(() => setScanIndex(0), [category, s.scanMode])

  const selectScanTarget = useCallback(() => {
    const target = scanTargets[scanIndex % scanTargets.length]
    if (!target) return
    if (target.type === 'card') addCard(target.card)
    if (target.type === 'speak') speakSentence()
    if (target.type === 'undo') undo()
    if (target.type === 'nextCategory') {
      const ids = CATEGORIES.map((c) => c.id)
      setCategory(ids[(ids.indexOf(category) + 1) % ids.length])
    }
    setScanIndex(0)
  }) // her render'da güncel state'i görür

  useEffect(() => {
    if (!s.scanMode) return
    const onKey = (e) => {
      if (panel) return
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault()
        selectScanTarget()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [s.scanMode, panel, selectScanTarget])

  const scanned = s.scanMode ? scanTargets[scanIndex % scanTargets.length] : null
  const isScanned = (type, cardId) =>
    scanned && scanned.type === type && (type !== 'card' || scanned.card.id === cardId)

  return (
    <div className={`app size-${s.cardSize} ${s.scanMode ? 'scanning' : ''}`}>
      <a className="skip-link" href="#kartlar">Kartlara geç</a>

      <header className="topbar">
        <div className="brand">
          <svg viewBox="0 0 64 64" aria-hidden="true" className="logo">
            <rect width="64" height="64" rx="14" fill="#0C1935" />
            <path d="M14 40c6-14 12-14 18 0s12 14 18 0" fill="none" stroke="#62D7E8" strokeWidth="5" strokeLinecap="round" />
            <circle cx="14" cy="40" r="4" fill="#9C86FF" />
            <circle cx="50" cy="40" r="4" fill="#9C86FF" />
          </svg>
          <div>
            <h1>NeuroBridge Voice</h1>
            <p className="tagline">Her ses değerlidir.</p>
          </div>
        </div>
        <nav className="top-actions" aria-label="Uygulama menüsü">
          <button className="ghost" onClick={() => setPanel('history')} aria-haspopup="dialog" aria-label="Geçmiş">
            🕘 <span>Geçmiş</span>
          </button>
          <button className="ghost" onClick={() => setPanel('settings')} aria-haspopup="dialog" aria-label="Ayarlar">
            ⚙️ <span>Ayarlar</span>
          </button>
          <button className="sos" onClick={triggerSos} aria-label="Yardım ifadesini sesli oku">
            🚨 <span>YARDIM</span>
          </button>
        </nav>
      </header>

      {sosActive && (
        <div className="sos-banner" role="alert">
          <strong>Yardım ifadesi yanınızdakiler için sesli okundu.</strong>
          <span>“{SOS_TEXT}”</span>
          <small className="sos-note">Bu düğme acil servisi aramaz ve kimseye bildirim göndermez. Gerçek bir acil durumda 112'yi arayın.</small>
          <div className="sos-actions">
            <button onClick={triggerSos}>Tekrar oku</button>
            <button onClick={stopSos}>Kapat</button>
          </div>
        </div>
      )}

      <section className="sentence-bar" aria-label="Kurulan cümle">
        <div className="sentence" aria-live="polite">
          {sentence.length === 0 ? (
            <span className="placeholder">Kartlara dokunarak cümleni kur…</span>
          ) : (
            sentence.map((c, i) => (
              <button key={i} className="chip" onClick={() => removeAt(i)} title="Bu kelimeyi çıkar">
                <span aria-hidden="true">{c.emoji}</span> {c.label} <span className="x" aria-hidden="true">×</span>
                <span className="sr-only">(çıkarmak için dokun)</span>
              </button>
            ))
          )}
        </div>
        <div className="sentence-actions">
          <button className={`speak ${isScanned('speak') ? 'scan-focus' : ''}`} onClick={speakSentence}>
            🔊 Konuş
          </button>
          <button className={`secondary ${isScanned('undo') ? 'scan-focus' : ''}`} onClick={undo} disabled={!sentence.length}>
            ⌫ Geri al
          </button>
          <button className="secondary" onClick={clear} disabled={!sentence.length}>
            🗑 Temizle
          </button>
          <button className="secondary" onClick={copySentence} disabled={!sentence.length}>
            📋 Kopyala
          </button>
        </div>
        {sentenceText && <p className="preview">{sentenceText}</p>}
      </section>

      {suggestions.length > 0 && (
        <section className="suggestions" aria-label="Önerilen sonraki kartlar">
          <span className="label">Öneriler</span>
          {suggestions.map((c) => (
            <button key={c.id} className="suggestion" onClick={() => addCard(c)}>
              <span aria-hidden="true">{c.emoji}</span> {c.label}
            </button>
          ))}
        </section>
      )}

      <nav className="tabs" role="tablist" aria-label="Kart kategorileri">
        {CATEGORIES.map((c) => (
          <button
            key={c.id}
            role="tab"
            aria-selected={category === c.id}
            className={`tab ${category === c.id ? 'active' : ''} ${
              isScanned('nextCategory') && category === c.id ? 'scan-focus' : ''
            }`}
            onClick={() => setCategory(c.id)}
          >
            <span aria-hidden="true">{c.icon}</span> {c.label}
          </button>
        ))}
      </nav>

      <main id="kartlar" className="grid" role="tabpanel">
        {category === 'benim' && <AddCardForm onAdd={addCustomCard} />}
        {visibleCards.length === 0 && category === 'favoriler' && (
          <p className="empty">Henüz favori yok. Bir kartın köşesindeki ☆ işaretine dokunarak ekleyebilirsin.</p>
        )}
        {visibleCards.map((card) => (
          <div key={card.id} className={`card-wrap ${isScanned('card', card.id) ? 'scan-focus' : ''}`}>
            <button className={`card cat-${card.category}`} onClick={() => addCard(card)}>
              <span className="emoji" aria-hidden="true">
                {card.emoji}
              </span>
              <span className="card-label">{card.label}</span>
            </button>
            <button
              className={`fav ${favorites.includes(card.id) ? 'on' : ''}`}
              onClick={() => toggleFavorite(card.id)}
              aria-label={favorites.includes(card.id) ? `${card.label} favorilerden çıkar` : `${card.label} favorilere ekle`}
              tabIndex={s.scanMode ? -1 : 0}
            >
              {favorites.includes(card.id) ? '★' : '☆'}
            </button>
            {card.custom && category === 'benim' && (
              <button className="del" onClick={() => deleteCustomCard(card.id)} aria-label={`${card.label} kartını sil`}>
                ✕
              </button>
            )}
          </div>
        ))}
      </main>

      {s.scanMode && (
        <div className="scan-switch">
          <button onClick={selectScanTarget} aria-label="Vurgulanan öğeyi seç">
            SEÇ <small>(veya Boşluk tuşu)</small>
          </button>
        </div>
      )}

      <footer className="footer">
        NeuroBridge AI · Erişilebilir iletişim prototipi · Tıbbi cihaz değildir · Veriler yalnızca bu cihazda saklanır
      </footer>

      {panel === 'settings' && (
        <SettingsPanel
          settings={s}
          voices={voices}
          onChange={updateSettings}
          onClose={() => setPanel(null)}
          onReset={resetAll}
          onTest={() => speak('Merhaba, ben NeuroBridge Voice.', { rate: s.rate, voiceName: s.voiceName })}
        />
      )}
      {panel === 'history' && (
        <HistoryPanel
          history={history}
          onSpeak={(t) => speak(t, { rate: s.rate, voiceName: s.voiceName })}
          onClear={() => setHistory([])}
          onClose={() => setPanel(null)}
        />
      )}

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
      <div ref={liveRef} className="sr-only" aria-live="assertive" />
    </div>
  )
}
