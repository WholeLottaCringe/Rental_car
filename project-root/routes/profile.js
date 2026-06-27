const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const db = require('../db');

// --- ПРОФИЛЬ ---
router.get('/profile/:id', async (req, res) => {
  const { id } = req.params;
  try {
    const [users] = await db.query('SELECT id, name, email, phone FROM users WHERE id = ?', [id]);
    if (users.length === 0) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }
    res.json(users[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/profile/:id', async (req, res) => {
  const { id } = req.params;
  const { name, phone } = req.body;
  try {
    await db.query('UPDATE users SET name = ?, phone = ? WHERE id = ?', [name, phone, id]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

router.put('/profile/:id/password', async (req, res) => {
  const { id } = req.params;
  const { oldPassword, newPassword } = req.body;
  try {
    const [users] = await db.query('SELECT password FROM users WHERE id = ?', [id]);
    if (users.length === 0) {
      return res.status(404).json({ error: 'Пользователь не найден' });
    }
    const user = users[0];
    const match = await bcrypt.compare(oldPassword, user.password);
    if (!match) {
      return res.status(403).json({ error: 'Старый пароль неверен' });
    }
    const hash = await bcrypt.hash(newPassword, 10);
    await db.query('UPDATE users SET password = ? WHERE id = ?', [hash, id]);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- МОИ АРЕНДЫ ---
router.get('/profile/:id/rentals', async (req, res) => {
  try {
    await db.query(
      "UPDATE rentals SET rental_status = 'finished' WHERE user_id = ? AND rental_status = 'active' AND end_date < NOW()",
      [req.params.id]
    );
    const [result] = await db.query(
      `SELECT rentals.*, cars.brand, cars.name
         FROM rentals
         JOIN cars ON rentals.car_id = cars.id
         WHERE rentals.user_id = ?
         ORDER BY rentals.start_date DESC`,
      [req.params.id]
    );
    res.json(result);
  } catch (err2) {
    return res.status(500).json({ error: "Ошибка базы данных" });
  }
});

module.exports = router;