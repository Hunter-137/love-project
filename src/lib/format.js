// "2026-06-25" -> "25 июня 2026 г."
export function formatDateRu(iso) {
  if (!iso) return ''
  const [y, m, d] = iso.split('-').map(Number)
  const date = new Date(y, m - 1, d)
  if (Number.isNaN(date.getTime())) return iso
  return new Intl.DateTimeFormat('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

// "16:00" -> "16:00" (passthrough, kept for a single formatting seam)
export function formatTime(time) {
  return time || ''
}
