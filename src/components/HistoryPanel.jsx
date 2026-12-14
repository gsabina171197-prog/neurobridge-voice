import Panel from './Panel.jsx'

const fmt = (t) =>
  new Date(t).toLocaleString('tr-TR', { day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })

export default function HistoryPanel({ history, onSpeak, onClear, onClose }) {
  return (
    <Panel title="Son cümleler" onClose={onClose}>
      {history.length === 0 ? (
        <p className="hint">Henüz konuşulan bir cümle yok.</p>
      ) : (
        <ul className="history">
          {history.map((h) => (
            <li key={h.at}>
              <button onClick={() => onSpeak(h.text)}>
                <span>🔊 {h.text}</span>
                <time dateTime={new Date(h.at).toISOString()}>{fmt(h.at)}</time>
              </button>
            </li>
          ))}
        </ul>
      )}
      {history.length > 0 && (
        <button className="secondary" onClick={onClear}>
          Geçmişi temizle
        </button>
      )}
    </Panel>
  )
}
