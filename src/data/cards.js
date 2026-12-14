// Varsayılan kart kütüphanesi.
// Semboller için sistem emojileri kullanılır (lisans gerektirmez).
// Türkçe cümle yapısına uygun olarak: Kişi → Nesne/İhtiyaç → Eylem  (ör. "Ben su istiyorum")

export const CATEGORIES = [
  { id: 'hizli', label: 'Hızlı', icon: '⚡' },
  { id: 'kisiler', label: 'Kişiler', icon: '🧑' },
  { id: 'ihtiyaclar', label: 'İhtiyaçlar', icon: '💧' },
  { id: 'eylemler', label: 'Eylemler', icon: '👉' },
  { id: 'duygular', label: 'Duygular', icon: '💜' },
  { id: 'favoriler', label: 'Favoriler', icon: '⭐' },
  { id: 'benim', label: 'Kartlarım', icon: '➕' },
]

export const DEFAULT_CARDS = [
  // Hızlı ifadeler (tek başına tam cümle)
  { id: 'evet', category: 'hizli', emoji: '✅', label: 'Evet' },
  { id: 'hayir', category: 'hizli', emoji: '❌', label: 'Hayır' },
  { id: 'tesekkur', category: 'hizli', emoji: '🙏', label: 'Teşekkür ederim' },
  { id: 'lutfen', category: 'hizli', emoji: '🤲', label: 'Lütfen' },
  { id: 'bilmiyorum', category: 'hizli', emoji: '🤷', label: 'Bilmiyorum' },
  { id: 'tekrar', category: 'hizli', emoji: '🔁', label: 'Tekrar söyler misin?' },
  { id: 'bekle', category: 'hizli', emoji: '✋', label: 'Bir dakika bekle' },
  { id: 'iyiyim', category: 'hizli', emoji: '👍', label: 'İyiyim' },

  // Kişiler
  { id: 'ben', category: 'kisiler', emoji: '🙋', label: 'Ben' },
  { id: 'sen', category: 'kisiler', emoji: '👤', label: 'Sen' },
  { id: 'annem', category: 'kisiler', emoji: '👩', label: 'Annem' },
  { id: 'babam', category: 'kisiler', emoji: '👨', label: 'Babam' },
  { id: 'hemsire', category: 'kisiler', emoji: '🧑‍⚕️', label: 'Hemşire' },
  { id: 'doktor', category: 'kisiler', emoji: '🩺', label: 'Doktor' },

  // İhtiyaçlar
  { id: 'su', category: 'ihtiyaclar', emoji: '💧', label: 'su' },
  { id: 'yemek', category: 'ihtiyaclar', emoji: '🍎', label: 'yemek' },
  { id: 'tuvalet', category: 'ihtiyaclar', emoji: '🚻', label: 'tuvalete gitmek' },
  { id: 'dinlenmek', category: 'ihtiyaclar', emoji: '🛏️', label: 'dinlenmek' },
  { id: 'ilac', category: 'ihtiyaclar', emoji: '💊', label: 'ilacımı' },
  { id: 'battaniye', category: 'ihtiyaclar', emoji: '🧣', label: 'battaniye' },
  { id: 'disari', category: 'ihtiyaclar', emoji: '🌳', label: 'dışarı çıkmak' },
  { id: 'eve', category: 'ihtiyaclar', emoji: '🏠', label: 'eve gitmek' },

  // Eylemler
  { id: 'istiyorum', category: 'eylemler', emoji: '👉', label: 'istiyorum' },
  { id: 'istemiyorum', category: 'eylemler', emoji: '🚫', label: 'istemiyorum' },
  { id: 'yardim', category: 'eylemler', emoji: '🤝', label: 'yardım et' },
  { id: 'gel', category: 'eylemler', emoji: '🫴', label: 'buraya gel' },
  { id: 'dur', category: 'eylemler', emoji: '🛑', label: 'dur' },
  { id: 'cevir', category: 'eylemler', emoji: '🔄', label: 'beni çevir' },

  // Duygular / durum
  { id: 'mutlu', category: 'duygular', emoji: '😊', label: 'mutluyum' },
  { id: 'uzgun', category: 'duygular', emoji: '😢', label: 'üzgünüm' },
  { id: 'agri', category: 'duygular', emoji: '🤕', label: 'ağrım var' },
  { id: 'yorgun', category: 'duygular', emoji: '😴', label: 'yorgunum' },
  { id: 'korku', category: 'duygular', emoji: '😨', label: 'korkuyorum' },
  { id: 'sicak', category: 'duygular', emoji: '🥵', label: 'sıcakladım' },
  { id: 'soguk', category: 'duygular', emoji: '🥶', label: 'üşüyorum' },
  { id: 'sikildim', category: 'duygular', emoji: '😐', label: 'sıkıldım' },
]

export const SOS_TEXT = 'Acil yardıma ihtiyacım var! Lütfen hemen yanıma gelin.'
