import { getUser } from './utils.js';

// --- Сортировка и поиск авто ---
function renderCarList(carsData) {
  const search = document.getElementById('carSearch') ? document.getElementById('carSearch').value.trim().toLowerCase() : "";
  const sort = document.getElementById('carSort') ? document.getElementById('carSort').value : "price_asc";
  let cars = carsData.slice();

  if (search) {
    cars = cars.filter(car =>
      car.brand.toLowerCase().includes(search) ||
      car.name.toLowerCase().includes(search)
    );
  }

  if (sort === 'price_asc') {
    cars.sort((a, b) => a.price_per_hour - b.price_per_hour);
  } else if (sort === 'price_desc') {
    cars.sort((a, b) => b.price_per_hour - a.price_per_hour);
  } else if (sort === 'popular') {
    cars.sort((a, b) => (b.rental_count || 0) - (a.rental_count || 0));
  }

  let html = '';
  cars.forEach(car => {
    html += `
      <div style="border:1px solid #ddd; border-radius:8px; padding:10px; margin:10px 0;">
        <img src="${car.image}" alt="${car.brand}" style="max-width:120px;float:left;margin-right:20px;">
        <b>${car.brand} ${car.name}</b><br>
        Цена: ${car.price_per_hour} ₽/час<br>
        <span style="font-size:13px;color:#888;">Популярность: ${car.rental_count || 0}</span><br>
        <button class="rent-btn" data-id="${car.id}">Арендовать</button>
        <div style="clear:both"></div>
      </div>
    `;
  });
  document.getElementById('carList').innerHTML = html;
  document.querySelectorAll('.rent-btn').forEach(btn => {
    btn.onclick = function() {
      window.location.href = `rental.html?id=${this.getAttribute('data-id')}`;
    };
  });
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('carList')) {
    let carsData = [];
    fetch('/cars')
      .then(res => res.json())
      .then(list => {
        carsData = list;
        renderCarList(carsData);
        if (document.getElementById('carSearch')) {
          document.getElementById('carSearch').addEventListener('input', () => renderCarList(carsData));
        }
        if (document.getElementById('carSort')) {
          document.getElementById('carSort').addEventListener('change', () => renderCarList(carsData));
        }
      });
  }
});