import { useState } from 'react'
import { CATEGORIES } from '../data/cards.js'

// Kullanıcının kendi kartlarını eklemesi (ör. evcil hayvanının adı, sevdiği yemek).
export default function AddCardForm({ onAdd }) {
  const [emoji, setEmoji] = useState('🙂')
  const [label, setLabel] = useState('')
  const [category, setCategory] = useState('benim')

  const submit = (e) => {
    e.preventDefault()
    const text = label.trim()
    if (!text) return
    onAdd({
      id: `ozel-${Date.now()}`,
      category,
      emoji: emoji.trim() || '🙂',
      label: text,
      custom: true,
    })
    setLabel('')
  }

  return (
    <form className="add-card" onSubmit={submit}>
      <h3>Yeni kart ekle</h3>
      <div className="add-row">
        <label>
          Simge
          <input value={emoji} onChange={(e) => setEmoji(e.target.value)} maxLength={4} aria-label="Kart simgesi (emoji)" />
        </label>
        <label className="grow">
          Kelime veya ifade
          <input value={label} onChange={(e) => setLabel(e.target.value)} placeholder="ör. Kedim Pamuk" maxLength={40} required />
        </label>
        <label>
          Kategori
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {CATEGORIES.filter((c) => c.id !== 'favoriler').map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <button type="submit" className="speak">
          Ekle
        </button>
      </div>
    </form>
  )
}
