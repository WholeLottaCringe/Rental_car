я# Аренда авто — почасовая

Учебный проект: сервис почасовой аренды автомобилей. **Stack:** Express + MySQL + vanilla HTML/CSS/JS.

## Запуск

```bash
cd project-root
cp .env.example .env   # настроить доступ к БД
npm install
npm start              # http://localhost:3001
```

## Структура

```
project-root/
├── server.js               # точка входа
├── db.js                   # подключение к БД
├── routes/                 # API роуты (auth, cars, rental, profile, reviews)
├── database/rent_car.sql   # схема + демо-данные
└── public/                 # фронтенд (HTML/CSS/JS)
```
