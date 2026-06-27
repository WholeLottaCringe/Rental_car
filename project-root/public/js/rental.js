import { getUser } from './utils.js';

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('rentalForm')) {
    const urlParams = new URLSearchParams(window.location.search);
    const carId = urlParams.get('id');
    fetch(`/car/${carId}`)
      .then(res => res.json())
      .then(car => {
        document.getElementById('carInfo').innerHTML = `
          <h2>${car.brand} ${car.name}</h2>
          <p>Цена: ${car.price_per_hour} ₽/час</p>
          <img src="${car.image}" alt="${car.brand}" style="max-width:200px;">
        `;
        const startInput = document.getElementById('start_date');
        const endInput = document.getElementById('end_date');
        const nowISO = new Date().toISOString().slice(0,16);
        startInput.min = nowISO;
        endInput.min = nowISO;

        function updatePrice() {
          const start = new Date(startInput.value);
          const end = new Date(endInput.value);
          const diffMinutes = Math.ceil((end - start) / (1000 * 60));
          if (diffMinutes > 0) {
            const total = Math.round((car.price_per_hour * diffMinutes) / 60);
            document.getElementById('priceInfo').innerText = `Итого: ${total} ₽ (${diffMinutes} мин)`;
          } else {
            document.getElementById('priceInfo').innerText = '';
          }
        }
        startInput.addEventListener('change', updatePrice);
        endInput.addEventListener('change', updatePrice);
      });

    document.getElementById('rentalForm').onsubmit = async function(e) {
      e.preventDefault();
      const user = getUser();
      if (!user) {
        document.getElementById('rentalResult').innerText = "Сначала войдите в аккаунт!";
        return;
      }
      const city = document.getElementById('city').value;
      const start = document.getElementById('start_date').value;
      const end = document.getElementById('end_date').value;

      const now = new Date();
      const startDate = new Date(start);
      const endDate = new Date(end);
      if (startDate < now) {
        document.getElementById('rentalResult').innerText = "Дата и время начала не могут быть в прошлом!";
        return;
      }
      if (endDate <= startDate) {
        document.getElementById('rentalResult').innerText = "Дата окончания должна быть позже даты начала!";
        return;
      }

      const res = await fetch('/rent', {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ car_id: carId, user_id: user.id, city, start_date: start, end_date: end })
      });
      const data = await res.json();
      if (data.success) {
        document.getElementById('rentalResult').innerText = `Бронирование успешно! Итоговая сумма: ${data.total_price} ₽`;
      } else {
        document.getElementById('rentalResult').innerText = data.error || "Ошибка";
      }
    };
  }
});