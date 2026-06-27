DROP DATABASE rent_car;
CREATE DATABASE rent_car;
USE rent_car;

-- Таблица пользователей
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  phone VARCHAR(30) NOT NULL
);

-- Таблица автомобилей
CREATE TABLE IF NOT EXISTS cars (
  id INT AUTO_INCREMENT PRIMARY KEY,
  brand VARCHAR(50) NOT NULL,
  name VARCHAR(50) NOT NULL,
  image VARCHAR(200) NOT NULL,
  price_per_hour INT NOT NULL
);

-- Таблица бронирований
CREATE TABLE IF NOT EXISTS rentals (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  car_id INT NOT NULL,
  start_date DATETIME NOT NULL,
  end_date DATETIME NOT NULL,
  city VARCHAR(100) NOT NULL,
  rental_status VARCHAR(20) NOT NULL DEFAULT 'active',
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (car_id) REFERENCES cars(id) ON DELETE CASCADE
);

-- Таблица отзывов c оценкой (rating)
CREATE TABLE IF NOT EXISTS reviews (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  text TEXT NOT NULL,
  rating INT NOT NULL,
  date DATETIME NOT NULL,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Пример пользователей (id 1, 2, 3)
INSERT INTO users (name, email, password, phone) VALUES
('Алексей', 'alex@example.com', '$2b$10$Bdb6iIK9Y0grhynVwztlNO/tWelXO/3xhtxtP6Hp0L0QrmijntIey', '79990001122'),
('Мария', 'maria@example.com', '$2b$10$nb3WB1Dn4cVPja6EJpYbn.T4IEhDbpbNHkyqyO1ALbnA14ULZSJR2', '79990001123'),
('Иван', 'ivan@example.com', '$2b$10$kxS46.BAqRNEeLDxu7ks3uo2f7x2gzumB0KbmTTCPxqf3PISiQJAW', '79990001124');

-- Пример наполнения автомобилей (50 машин)
INSERT INTO cars (brand, name, image, price_per_hour) VALUES
('Toyota', 'Camry', 'cars/toyota-camry.jpg', 400),
('Hyundai', 'Solaris', 'cars/hyundai-solaris.jpg', 300),
('Kia', 'Rio', 'cars/kia-rio.jpg', 320),
('BMW', 'X5', 'cars/bmw-x5.jpg', 800),
('Mazda', 'CX-5', 'cars/mazda-cx-5.jpg', 500),
('Volkswagen', 'Polo', 'cars/volkswagen-polo.jpg', 350),
('Renault', 'Logan', 'cars/renault-logan.jpg', 270),
('Skoda', 'Octavia', 'cars/skoda-octavia.jpg', 370),
('Ford', 'Focus', 'cars/ford-focus.jpg', 340),
('Nissan', 'Qashqai', 'cars/nissan-qashqai.jpg', 480),
('Mercedes-Benz', 'E 200', 'cars/mercedes-benz-e-200.jpg', 850),
('Audi', 'A4', 'cars/audi-a4.jpg', 650),
('Lada', 'Vesta', 'cars/lada-vesta.jpg', 250),
('Toyota', 'RAV4', 'cars/toyota-rav4.jpg', 500),
('Honda', 'Civic', 'cars/honda-civic.jpg', 380),
('Hyundai', 'Creta', 'cars/hyundai-creta.jpg', 370),
('Kia', 'Sportage', 'cars/kia-sportage.jpg', 460),
('Volkswagen', 'Tiguan', 'cars/volkswagen-tiguan.jpg', 530),
('Ford', 'Kuga', 'cars/ford-kuga.jpg', 500),
('Nissan', 'X-Trail', 'cars/nissan-x-trail.jpg', 520),
('Mazda', '3', 'cars/mazda-3.jpg', 390),
('BMW', '3 Series', 'cars/bmw-3-series.jpg', 700),
('Audi', 'Q5', 'cars/audi-q5.jpg', 750),
('Toyota', 'Corolla', 'cars/toyota-corolla.jpg', 350),
('Renault', 'Sandero', 'cars/renault-sandero.jpg', 240),
('Skoda', 'Rapid', 'cars/skoda-rapid.jpg', 320),
('Kia', 'Ceed', 'cars/kia-ceed.jpg', 380),
('Volkswagen', 'Jetta', 'cars/volkswagen-jetta.jpg', 400),
('Ford', 'Mondeo', 'cars/ford-mondeo.jpg', 420),
('Nissan', 'Almera', 'cars/nissan-almera.jpg', 310),
('Lada', 'Granta', 'cars/lada-granta.jpg', 210),
('Hyundai', 'Elantra', 'cars/hyundai-elantra.jpg', 330),
('Mazda', '6', 'cars/mazda-6.jpg', 420),
('Honda', 'Accord', 'cars/honda-accord.jpg', 410),
('BMW', '5 Series', 'cars/bmw-5-series.jpg', 900),
('Toyota', 'Land Cruiser', 'cars/toyota-land-cruiser.jpg', 1200),
('Kia', 'Optima', 'cars/kia-optima.jpg', 430),
('Skoda', 'Superb', 'cars/skoda-superb.jpg', 470),
('Volkswagen', 'Passat', 'cars/volkswagen-passat.jpg', 490),
('Renault', 'Duster', 'cars/renault-duster.jpg', 390),
('Ford', 'EcoSport', 'cars/ford-ecosport.jpg', 370),
('Nissan', 'Murano', 'cars/nissan-murano.jpg', 870),
('Mazda', 'CX-9', 'cars/mazda-cx-9.jpg', 950),
('Audi', 'A6', 'cars/audi-a6.jpg', 800),
('Toyota', 'Hilux', 'cars/toyota-hilux.jpg', 900),
('Kia', 'Sorento', 'cars/kia-sorento.jpg', 600),
('Hyundai', 'Tucson', 'cars/hyundai-tucson.jpg', 550),
('Lada', 'XRAY', 'cars/lada-xray.jpg', 260),
('Skoda', 'Kodiaq', 'cars/skoda-kodiaq.jpg', 540),
('Volkswagen', 'Touareg', 'cars/volkswagen-touareg.jpg', 1050);

INSERT INTO reviews (user_id, text, rating, date) VALUES
(1, 'Отличная машина, чистая и ухоженная!', 9, NOW()),
(2, 'Всё понравилось, кроме расхода топлива.', 7, NOW() - INTERVAL 1 DAY),
(3, 'Удобно, но машина была чуть грязная.', 6, NOW() - INTERVAL 2 DAY),
(1, 'Очень быстро оформили аренду, спасибо!', 10, NOW() - INTERVAL 3 DAY);

