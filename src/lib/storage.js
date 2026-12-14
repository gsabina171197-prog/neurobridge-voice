import { useEffect, useState } from 'react'

// LocalStorage'a otomatik kaydedilen state.
// Tarayıcı depolamaya izin vermezse (gizli sekme vb.) uygulama yine çalışır, sadece kalıcı olmaz.
const PREFIX = 'neurobridge-voice:'

function read(key, fallback) {
  try {
    const raw = window.localStorage.getItem(PREFIX + key)
    return raw === null ? fallback : JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function usePersistentState(key, fallback) {
  const [value, setValue] = useState(() => read(key, fallback))
  useEffect(() => {
    try {
      window.localStorage.setItem(PREFIX + key, JSON.stringify(value))
    } catch {
      /* depolama kullanılamıyor: sessizce devam et */
    }
  }, [key, value])
  return [value, setValue]
}

export function clearAllData() {
  try {
    Object.keys(window.localStorage)
      .filter((k) => k.startsWith(PREFIX))
      .forEach((k) => window.localStorage.removeItem(k))
  } catch {
    /* yok say */
  }
}
