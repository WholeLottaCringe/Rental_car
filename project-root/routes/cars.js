const express = require('express');
const router = express.Router();
const db = require('../db');

const carPopularity = {}; 

async function generateCarPopularity() {
  try {
    const [cars] = await db.query('SELECT id FROM cars');
    cars.forEach(car => {
      carPopularity[car.id] = Math.floor(Math.random() * 41) + 20;
    });
    console.log('Сгенерирована популярность для авто:', carPopularity);
  } catch (err) {
    console.error('Ошибка получения списка авто:', err);
  }
}

function incrementCarPopularity(carId) {
  if (carPopularity[carId] !== undefined) {
    carPopularity[carId]++;
  }
}

generateCarPopularity();

router.get('/cars', async (req, res) => {
  try {
    const [cars] = await db.query('SELECT * FROM cars');
    cars.forEach(car => {
      car.rental_count = carPopularity[car.id] ?? 0;
    });
    res.json(cars);
  } catch (err) {
    res.status(500).json({ error: 'Ошибка базы данных' });
  }
});

router.get('/car/:id', async (req, res) => {
  try {
    const [result] = await db.query('SELECT * FROM cars WHERE id = ?', [req.params.id]);
    if (result.length === 0) return res.status(404).json({ error: 'Автомобиль не найден' });
    result[0].rental_count = carPopularity[result[0].id] ?? 0;
    res.json(result[0]);
  } catch (err) {
    res.status(500).json({ error: 'Ошибка базы данных' });
  }
});

module.exports = {
  router,
  carPopularity,
  incrementCarPopularity
};