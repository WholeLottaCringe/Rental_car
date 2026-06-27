const express = require('express');
const router = express.Router();
const db = require('../db');

// --- Получить отзывы ---
router.get('/reviews', async (req, res) => {
  try {
    const [reviews] = await db.query(
      `SELECT reviews.id, reviews.user_id, users.name, reviews.text, reviews.rating, reviews.date
       FROM reviews
       JOIN users ON reviews.user_id = users.id
       ORDER BY reviews.date DESC`
    );
    res.json(reviews);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- Добавить отзыв ---
router.post('/reviews', async (req, res) => {
  const { user_id, text, rating } = req.body;
  if (!user_id || !text || rating === undefined || rating === null || rating === '' || Number(rating) < 1 || Number(rating) > 10) {
    return res.status(400).json({ error: "Некорректные данные для отзыва (user_id, text, rating)!" });
  }

  try {
    await db.query(
      'INSERT INTO reviews (user_id, text, rating, date) VALUES (?, ?, ?, NOW())',
      [user_id, text, rating]
    );
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;