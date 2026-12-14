import Panel from './Panel.jsx'
import { speechSupported } from '../lib/speech.js'

export default function SettingsPanel({ settings, voices, onChange, onClose, onReset, onTest }) {
  return (
    <Panel title="Ayarlar" onClose={onClose}>
      <fieldset>
        <legend>Görünüm</legend>
        <div className="seg" role="radiogroup" aria-label="Tema">
          {[
            ['dark', 'Koyu'],
            ['light', 'Açık'],
            ['contrast', 'Yüksek kontrast'],
          ].map(([v, l]) => (
            <button key={v} role="radio" aria-checked={settings.theme === v} className={settings.theme === v ? 'on' : ''} onClick={() => onChange({ theme: v })}>
              {l}
            </button>
          ))}
        </div>
        <div className="seg" role="radiogroup" aria-label="Kart boyutu">
          {[
            ['s', 'Küçük kart'],
            ['m', 'Orta'],
            ['l', 'Büyük kart'],
          ].map(([v, l]) => (
            <button key={v} role="radio" aria-checked={settings.cardSize === v} className={settings.cardSize === v ? 'on' : ''} onClick={() => onChange({ cardSize: v })}>
              {l}
            </button>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend>Ses</legend>
        {!speechSupported && <p className="warn">Bu tarayıcı sesli okumayı desteklemiyor. Chrome, Edge veya Safari önerilir.</p>}
        <label className="field">
          Konuşma hızı: <strong>{settings.rate.toFixed(1)}×</strong>
          <input type="range" min="0.6" max="1.4" step="0.1" value={settings.rate} onChange={(e) => onChange({ rate: Number(e.target.value) })} />
        </label>
        <label className="field">
          Türkçe ses
          <select value={settings.voiceName} onChange={(e) => onChange({ voiceName: e.target.value })}>
            <option value="">Otomatik</option>
            {voices.map((v) => (
              <option key={v.name} value={v.name}>
                {v.name}
              </option>
            ))}
          </select>
        </label>
        <button className="secondary" onClick={onTest}>
          🔊 Sesi dene
        </button>
      </fieldset>

      <fieldset>
        <legend>Tek tuşla kullanım (tarama modu)</legend>
        <p className="hint">
          Vurgu kartların üzerinde sırayla gezer; Boşluk tuşu, Enter veya ekrandaki büyük SEÇ düğmesi o anki öğeyi seçer. Elini
          kullanmakta zorlanan kullanıcılar için tasarlandı; NeuroBridge vizyonunda bu tek sinyal ileride bir göz kırpma veya EEG
          tabanlı onay sinyali olabilir.
        </p>
        <label className="switch">
          <input type="checkbox" checked={settings.scanMode} onChange={(e) => onChange({ scanMode: e.target.checked })} />
          Tarama modunu aç
        </label>
        <label className="field">
          Tarama hızı: <strong>{(settings.scanSpeed / 1000).toFixed(1)} sn</strong>
          <input type="range" min="800" max="3000" step="100" value={settings.scanSpeed} onChange={(e) => onChange({ scanSpeed: Number(e.target.value) })} />
        </label>
      </fieldset>

      <fieldset>
        <legend>Akıllı öneriler</legend>
        <label className="switch">
          <input type="checkbox" checked={settings.showSuggestions} onChange={(e) => onChange({ showSuggestions: e.target.checked })} />
          Sonraki kart önerilerini göster
        </label>
        <p className="hint">Öneriler, bu cihazda kurduğun cümlelerden öğrenilir ve hiçbir yere gönderilmez.</p>
      </fieldset>

      <button
        className="danger"
        onClick={() => {
          if (window.confirm('Tüm kartların, favorilerin, geçmiş ve ayarlar silinsin mi?')) onReset()
        }}
      >
        Tüm verileri sıfırla
      </button>
    </Panel>
  )
}
