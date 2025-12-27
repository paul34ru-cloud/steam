# Steam Price Checker

Веб-приложение для сравнения цен игр Steam в разных регионах (Казахстан, Россия, США).

## 🚀 Быстрый деплой на Vercel (бесплатно)

### Способ 1: Через GitHub (рекомендуется)

1. **Создайте репозиторий на GitHub**
   - Перейдите на [github.com](https://github.com) → New repository
   - Назовите его `steam-price-checker`
   - Нажмите Create repository

2. **Загрузите файлы**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/steam-price-checker.git
   git push -u origin main
   ```

3. **Подключите Vercel**
   - Перейдите на [vercel.com](https://vercel.com)
   - Нажмите "Add New Project"
   - Выберите ваш репозиторий `steam-price-checker`
   - Нажмите "Deploy"

4. **Готово!** 
   Через 1-2 минуты сайт будет доступен по адресу `https://steam-price-checker-xxx.vercel.app`

---

### Способ 2: Через Vercel CLI

1. **Установите Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Авторизуйтесь**
   ```bash
   vercel login
   ```

3. **Задеплойте**
   ```bash
   vercel --prod
   ```

---

## 📁 Структура проекта

```
steam-proxy/
├── api/
│   ├── steam.js      # API для получения данных об игре
│   └── search.js     # API для поиска игр
├── public/
│   └── index.html    # Фронтенд приложения
├── vercel.json       # Конфигурация Vercel
├── package.json      # Метаданные проекта
└── README.md         # Этот файл
```

## 🔧 API Endpoints

### GET /api/steam
Получение информации об игре.

**Параметры:**
- `appid` (обязательный) — App ID игры в Steam
- `cc` (опциональный) — Код страны (по умолчанию: KZ)

**Пример:**
```
/api/steam?appid=1091500&cc=KZ
```

### GET /api/search
Поиск игр по названию.

**Параметры:**
- `q` (обязательный) — Поисковый запрос (минимум 2 символа)

**Пример:**
```
/api/search?q=cyberpunk
```

## 💰 Курсы валют

Приложение использует фиксированные курсы для конвертации:
- 1 USD = 514 KZT
- 1 RUB = 6.5 KZT

## 🎮 Как найти App ID игры

1. Откройте страницу игры в Steam Store
2. Посмотрите URL: `https://store.steampowered.com/app/1091500/Cyberpunk_2077/`
3. Число после `/app/` — это App ID (в примере: `1091500`)

## 📝 Примеры популярных App ID

| Игра | App ID |
|------|--------|
| Cyberpunk 2077 | 1091500 |
| Elden Ring | 1245620 |
| Red Dead Redemption 2 | 1174180 |
| GTA V | 271590 |
| Dota 2 | 570 |
| Counter-Strike 2 | 730 |
| Baldur's Gate 3 | 1086940 |

## 📄 Лицензия

MIT — используйте как хотите!
