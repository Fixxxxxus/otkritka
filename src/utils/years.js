// Склонение и фраза под фотографией истории.
// Сейчас получается так: «Мне 5 лет, тебе 29».

export function yearsWord(age) {
  const value = Math.abs(Number(age))
  const n = value % 100
  const last = n % 10
  if (Number.isNaN(value)) return 'лет'
  if (n > 10 && n < 20) return 'лет'
  if (last === 1) return 'год'
  if (last >= 2 && last <= 4) return 'года'
  return 'лет'
}

export function formatAges(memory) {
  return `Мне ${memory.myAge} ${yearsWord(memory.myAge)}, тебе ${memory.momAge}`
}
