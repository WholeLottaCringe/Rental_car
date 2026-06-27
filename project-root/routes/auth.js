const express = require('express');
const router = express.Router();
const bcrypt = require('bcrypt');
const db = require('../db');

// --- РЕГИСТРАЦИЯ ---
router.post('/register', async (req, res) => {
  const { name, email, password, phone } = req.body;
  try {
    const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length > 0) {
      return res.status(409).json({ error: 'Email уже зарегистрирован' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    await db.query(
      'INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)',
      [name, email, hashedPassword, phone]
    );
    res.status(201).json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// --- ВХОД ---
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const [users] = await db.query('SELECT * FROM users WHERE email = ?', [email]);
    if (users.length === 0) {
      return res.status(401).json({ error: 'Неверный email или пароль' });
    }
    const user = users[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({ error: 'Неверный email или пароль' });
    }
    res.json({ id: user.id, name: user.name, email: user.email, phone: user.phone });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;