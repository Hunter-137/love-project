# 💌 Приглашение на свидание

Одностраничное интерактивное приглашение на свидание. Девушка проходит 5 шагов, а её выбор (дата, время, еда) уходит тебе в Telegram отдельным сообщением.

Стек: **Vite + React**. Отправка в Telegram — через **Netlify-функцию**, поэтому токен бота хранится на сервере и **не попадает в браузер**.

---

## 1. Установка

```bash
npm install
```

## 2. Переменные окружения

Создай файл `.env` в корне (скопируй из `.env.example`) и заполни:

```env
TELEGRAM_BOT_TOKEN=123456789:AA...   # токен от @BotFather
TELEGRAM_CHAT_ID=123456789           # id чата, куда придёт сообщение
```

Как получить `TELEGRAM_CHAT_ID`:
- напиши своему боту любое сообщение;
- открой `https://api.telegram.org/bot<ТВОЙ_ТОКЕН>/getUpdates` и найди `"chat":{"id": ...}`;
- или напиши боту [@userinfobot](https://t.me/userinfobot) — он пришлёт твой id.

> Файл `.env` уже в `.gitignore` — он не попадёт в репозиторий.

## 3. Локальный запуск

Чтобы заодно работала отправка в Telegram, запускай через Netlify CLI — он поднимает Vite **и** серверную функцию:

```bash
npx netlify dev
```

Откроется на `http://localhost:8888`. Запрос уходит на `/.netlify/functions/send-invite`.

Если нужен только фронт без Telegram (функция вернёт ошибку) — можно `npm run dev` (Vite на `5173`).

## 4. Деплой на Netlify

1. Залей проект на GitHub.
2. На [netlify.com](https://app.netlify.com) → **Add new site → Import from Git** → выбери репозиторий.
3. Build-настройки подхватятся из `netlify.toml` автоматически (`npm run build`, папка `dist`, функции в `netlify/functions`).
4. **Site settings → Environment variables** → добавь `TELEGRAM_BOT_TOKEN` и `TELEGRAM_CHAT_ID` (те же значения, что в `.env`).
5. Deploy. Готово 🎉

## 5. Залить на GitHub (с нуля)

```bash
git init
git add .
git commit -m "Date invitation app"
git branch -M main
git remote add origin https://github.com/<твой-логин>/<репозиторий>.git
git push -u origin main
```

---

## Структура

```
netlify/functions/send-invite.js   # серверная отправка в Telegram
src/App.jsx                         # автомат из 5 шагов
src/components/                     # карточки шагов + анимация сердец
src/lib/                            # данные о еде и форматирование даты
```
