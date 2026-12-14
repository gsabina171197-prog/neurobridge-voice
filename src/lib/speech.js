// Tarayıcının yerleşik Web Speech API'si ile metin okuma (Text-to-Speech).
// İnternet bağlantısı veya ücretli bir servis gerektirmez.

export const speechSupported = typeof window !== 'undefined' && 'speechSynthesis' in window

export function getTurkishVoices() {
  if (!speechSupported) return []
  return window.speechSynthesis.getVoices().filter((v) => v.lang && v.lang.toLowerCase().startsWith('tr'))
}

export function speak(text, { rate = 1, voiceName = '', volume = 1 } = {}) {
  if (!speechSupported || !text) return false
  const synth = window.speechSynthesis
  synth.cancel() // önceki konuşmayı kes
  const u = new SpeechSynthesisUtterance(text)
  u.lang = 'tr-TR'
  u.rate = rate
  u.volume = volume
  const voices = synth.getVoices()
  const chosen =
    voices.find((v) => v.name === voiceName) || voices.find((v) => v.lang && v.lang.toLowerCase().startsWith('tr'))
  if (chosen) u.voice = chosen
  synth.speak(u)
  return true
}

export function stopSpeaking() {
  if (speechSupported) window.speechSynthesis.cancel()
}

// Seçilen kartlardan okunur bir cümle oluşturur: ilk harf büyük, sonda noktalama.
export function buildSentence(words) {
  if (!words.length) return ''
  let s = words.map((w) => w.label).join(' ').replace(/\s+/g, ' ').trim()
  s = s.charAt(0).toLocaleUpperCase('tr-TR') + s.slice(1)
  if (!/[.!?]$/.test(s)) s += '.'
  return s
}
