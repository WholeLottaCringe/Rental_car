require('dotenv').config();
const express = require('express');
const app = express();
const cors = require('cors');
const path = require('path');
const carsModule = require('./routes/cars'); 
const rentalRouter = require('./routes/rental');
const authRouter = require('./routes/auth');
const profileRouter = require('./routes/profile');
const reviewsRouter = require('./routes/reviews');

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', authRouter);
app.use('/', profileRouter);
app.use('/', carsModule.router);
app.use('/', rentalRouter);
app.use('/', reviewsRouter);

app.get('/api/config', (req, res) => {
  res.json({ ymapsKey: process.env.YMAPS_API_KEY || '' });
});

app.listen(3001, () => {
  console.log('Server running at http://localhost:3001');
});