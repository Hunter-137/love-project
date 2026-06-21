// Серверная функция: принимает выбор девушки и шлёт его в Telegram.
// Токен и chat_id читаются из переменных окружения и НЕ попадают в браузер.

export const handler = async (event) => {
  if (event.httpMethod !== 'POST') {
    return json(405, { error: 'Method not allowed' })
  }

  // .trim() — на случай лишних пробелов/переноса строки при копировании в дашборд
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim()
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim()
  if (!token || !chatId) {
    console.error('TELEGRAM_BOT_TOKEN или TELEGRAM_CHAT_ID не заданы')
    return json(500, {
      error: 'Telegram credentials are not configured',
      hasToken: Boolean(token),
      hasChatId: Boolean(chatId),
    })
  }

  let data
  try {
    data = JSON.parse(event.body || '{}')
  } catch {
    return json(400, { error: 'Invalid JSON body' })
  }

  const { date, time, food } = data
  if (!date || !time || !food) {
    return json(400, { error: 'Missing date, time or food' })
  }

  const text =
    '💌 Новое приглашение на свидание!\n\n' +
    `📅 Дата: ${date}\n` +
    `🕐 Время: ${time}\n` +
    `🍽 Что хочет: ${food}`

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ chat_id: chatId, text }),
    })

    const payload = await res.json().catch(() => ({}))
    if (!res.ok || payload.ok === false) {
      // description приходит от Telegram (напр. "Unauthorized", "chat not found").
      // Токен здесь НЕ светим — только текст ошибки.
      console.error('Telegram API error:', res.status, payload)
      return json(502, {
        error: 'Telegram API error',
        error_code: payload.error_code,
        description: payload.description,
      })
    }

    return json(200, { ok: true })
  } catch (err) {
    console.error('Не удалось обратиться к Telegram:', err)
    return json(500, { error: 'Failed to reach Telegram' })
  }
}

function json(statusCode, body) {
  return {
    statusCode,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }
}
