import { useEffect, useRef } from 'react'

// Erişilebilir yan panel (diyalog): Esc ile kapanır, açılınca odak panele taşınır.
export default function Panel({ title, onClose, children }) {
  const ref = useRef(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose

  useEffect(() => {
    const previous = document.activeElement
    ref.current?.focus()
    const onKey = (e) => e.key === 'Escape' && closeRef.current()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      previous?.focus?.() // kapanınca odağı açan düğmeye geri ver
    }
  }, [])

  return (
    <div className="overlay" onClick={() => closeRef.current()}>
      <aside
        className="panel"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        tabIndex={-1}
        ref={ref}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="panel-head">
          <h2>{title}</h2>
          <button className="ghost" onClick={() => closeRef.current()} aria-label="Kapat">
            ✕
          </button>
        </div>
        {children}
      </aside>
    </div>
  )
}
