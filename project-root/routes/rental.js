const express = require('express');
const router = express.Router();
const db = require('../db');
const { incrementCarPopularity } = require('./cars');

// --- БРОНИРОВАНИЕ ---
router.post('/rent', async (req, res) => {
  const { user_id, car_id, start_date, end_date, city } = req.body;
  try {
    const now = new Date();
    const start = new Date(start_date);
    const end = new Date(end_date);
    if (start < now) return res.status(400).json({ error: 'Дата и время начала не могут быть в прошлом!' });
    if (end <= start) return res.status(400).json({ error: 'Дата окончания должна быть позже даты начала!' });

    const [cars] = await db.query('SELECT price_per_hour FROM cars WHERE id = ?', [car_id]);
    if (cars.length === 0) return res.status(404).json({ error: 'Машина не найдена' });
    const pricePerHour = cars[0].price_per_hour;

    const diffMinutes = Math.ceil((end - start) / (1000 * 60));
    if (diffMinutes <= 0) return res.status(400).json({ error: 'Ошибка в датах' });

    const total = Math.round((pricePerHour * diffMinutes) / 60);

    await db.query(
      'INSERT INTO rentals (user_id, car_id, start_date, end_date, city, rental_status) VALUES (?, ?, ?, ?, ?, ?)',
      [user_id, car_id, start_date, end_date, city, 'active']
    );

    // --- Увеличиваем счетчик аренд ---
    incrementCarPopularity(car_id);

    res.json({ success: true, total_price: total });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- Завершить аренду досрочно ---
router.put('/rentals/:id/finish', async (req, res) => {
  const { id } = req.params;
  try {
    await db.query('UPDATE rentals SET rental_status = ? WHERE id = ?', ['finished', id]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- Продлить аренду ---
router.put('/rentals/:id/extend', async (req, res) => {
  const { id } = req.params;
  const { new_end_date } = req.body;
  try {
    const now = new Date();
    const newEnd = new Date(new_end_date);
    if (newEnd < now) return res.status(400).json({ error: 'Новая дата окончания не может быть в прошлом!' });

    const [rentals] = await db.query('SELECT end_date FROM rentals WHERE id = ?', [id]);
    if (rentals.length === 0) {
      return res.status(404).json({ error: 'Аренда не найдена' });
    }
    const oldEnd = new Date(rentals[0].end_date);
    if (newEnd <= oldEnd) {
      return res.status(400).json({ error: 'Новая дата окончания должна быть позже текущей даты окончания!' });
    }

    await db.query('UPDATE rentals SET end_date = ? WHERE id = ?', [new_end_date, id]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;

