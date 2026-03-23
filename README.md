# Foodieland

Верстка главной страницы кулинарного блога Foodieland по макету из Figma. Проект выполнен с использованием современного фронтенд-стартера с поддержкой JSX, SCSS и адаптивной верстки.

🔗 **Демо:** [Ссылка на Vercel]() 

📱 **Макет:** [Figma](https://www.figma.com/design/2z1GS5I1vYSuL2RiOnJK49/Foodieland?node-id=0-1&p=f&t=mZJuSAca4DqGZd5R-0)

## 📋 Реализованные секции

- **Header** — навигация по сайту
- **Hero** — главный баннер-слайдер с рецептом недели
- **Categories** — категории рецептов
- **Simple & Tasty Recipes** — простые и вкусные рецепты
- **Recipes** — секция с популярными рецептами
- **Banner** — промо-баннер с призывом подписаться
- **Instagram View** — галерея с фотографиями из Instagram
- **Subscribe** — форма подписки на рассылку 
- **Footer** — навигация и контакты

## 🛠 Технологии

Проект разработан на базе **[Friendly Frontend Starter](https://github.com/aleksanderlamkov/friendly-frontend-starter)**

- **Министа (Minista)** — легковесный фреймворк с поддержкой JSX без React
- **Vite** — быстрая сборка и HMR
- **SCSS** — препроцессор для стилизации
- **PostCSS** — автопрефиксер и конвертация px в rem
- **Адаптивная верстка** — медиазапросы для мобильных, планшетов и десктопов
- **ESLint, Stylelint, Prettier** — линтинг и автоформатирование кода

## 📁 Структура проекта

```csharp
├── public/               # Статичные файлы, не обрабатываемые сборщиком
├── src/
│   ├── assets/           # Изображения, иконки, фавиконки и шрифты
│   │   ├── favicons/     # Фавиконки для сайта
│   │   ├── fonts/        # Подключаемые шрифты (woff2 и пр.)
│   │   ├── icons/        # SVG-иконки (для спрайта)
│   │   └── images/       # Остальные изображения
│   │
│   ├── components/       # Мелкие переиспользуемые компоненты (Button, Input и т.п.)
│   ├── constants/        # Константы, enum’ы, конфиги, словари и пр.
│   ├── layouts/          # Структурные компоненты страницы (Header, Content, Section, Footer)
│   ├── modules/          # JavaScript-модули (например: OverlayMenu, InputMaskCollection)
│   ├── pages/            # Файлы страниц (Minista сам роутит всё отсюда)
│   ├── sections/         # Переиспользуемые секции страниц (Hero, About, Features и пр.)
│   ├── styles/           # Общие стили проекта (переменные, миксины, сбросы)
│   ├── utils/            # Утилитарные функции (например: pxToRem, debounce)
│   ├── global.jsx        # Общий layout для всех страниц (Minista Feature)
│   └── main.js           # Точка входа JavaScript-логики, запускающейся в браузере
│
├── .gitignore             # Список файлов и папок, игнорируемых Git
├── .prettierignore        # Список файлов и папок, игнорируемых Prettier
├── eslint.config.js       # Конфигурация ESLint (проверка JS/JSX-кода)
├── jsconfig.json          # Настройки путей и автодополнения для JS (используется IDE и сборщиком)
├── minista.config.js      # Конфигурация Minista
├── package.json           # Зависимости проекта, скрипты, метаинформация
├── package-lock.json      # Зафиксированные версии всех установленных пакетов
├── postcss.config.js      # Конфигурация PostCSS (preset-env, pxtorem и пр.)
├── prettier.config.js     # Настройки автоформатирования кода (Prettier)
├── README.md              # Документация по проекту (вы сейчас её читаете)
└── stylelint.config.js    # Конфигурация Stylelint (проверка CSS/SCSS)
```

## 🚀 Запуск проекта

```bash
# Установка зависимостей
npm install

# Запуск в режиме разработки
npm run start

# Сборка проекта
npm run build

# Локальный просмотр сборки
npm run preview


🎨 Адаптивность
Проект полностью адаптивен и корректно отображается на:

📱 Мобильных устройствах (360px и выше)

📟 Планшетах (768px и выше)

💻 Ноутбуках и десктопах (1024px и выше)
