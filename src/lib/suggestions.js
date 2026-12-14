// Kullanım geçmişinden öğrenen basit "sonraki kart" önerisi.
// Her konuşulan cümlede ardışık kart çiftleri sayılır (A → B).
// Bir kart seçildiğinde, en sık arkasından gelen kartlar önerilir.
// Veriler yalnızca kullanıcının kendi tarayıcısında (LocalStorage) tutulur.

export function learnFromSentence(model, cardIds) {
  const next = { ...model }
  const seq = ['__start__', ...cardIds]
  for (let i = 0; i < seq.length - 1; i++) {
    const a = seq[i]
    const b = seq[i + 1]
    next[a] = { ...(next[a] || {}) }
    next[a][b] = (next[a][b] || 0) + 1
  }
  return next
}

export function suggestNext(model, lastId, availableIds, limit = 4) {
  const key = lastId || '__start__'
  const counts = model[key] || {}
  return Object.entries(counts)
    .filter(([id]) => availableIds.has(id))
    .sort((a, b) => b[1] - a[1])
    .slice(0, limit)
    .map(([id]) => id)
}

// İlk kullanımda boş kalmaması için birkaç başlangıç örüntüsü (kullanıcı kullandıkça bunların önüne geçer).
export const SEED_MODEL = {
  __start__: { ben: 2, evet: 1, hayir: 1 },
  ben: { su: 1, yemek: 1, dinlenmek: 1 },
  su: { istiyorum: 2 },
  yemek: { istiyorum: 2 },
  dinlenmek: { istiyorum: 2 },
  tuvalet: { istiyorum: 2 },
  annem: { gel: 1 },
}
