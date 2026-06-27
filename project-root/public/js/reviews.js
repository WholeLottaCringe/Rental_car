import { getUser, renderStarView, safeRating } from './utils.js';

// --- Ввод 10 целых звёзд ---
function renderStarInput(rating = 10) {
  let html = '';
  for (let i = 1; i <= 10; i++) {
    html += `<span class="star-rate" data-val="${i}" style="font-size:2em;cursor:pointer;color:${i <= rating ? '#fc0' : '#ccc'}">&#9733;</span>`;
  }
  document.getElementById('starInput').innerHTML = html;
  document.querySelectorAll('.star-rate').forEach(star => {
    star.onclick = function() {
      const val = parseInt(this.getAttribute('data-val'));
      document.getElementById('reviewRating').value = val;
      renderStarInput(val);
    };
  });
}

// --- Отрисовка отзывов ---
function loadReviews() {
  fetch('/reviews')
    .then(res => res.json())
    .then(revs => {
      let html = '';
      if (revs.length === 0) html = '<div>Пока нет отзывов.</div>';
      revs.forEach(r => {
        html += `
          <div style="border-bottom:1px solid #eee; margin:10px 0; padding:10px 0;">
            <b>${r.name}:</b> 
            <span class="star-view">${renderStarView(safeRating(r.rating))}</span>
            <span style="font-size:14px;color:#666;">(${safeRating(r.rating)})</span><br>
            ${r.text}
          </div>`;
      });
      document.getElementById('reviewsList').innerHTML = html;
    });
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('reviewsList')) {
    loadReviews();
  }
  if (document.getElementById('reviewForm')) {
    renderStarInput(10);
    document.getElementById('reviewForm').onsubmit = async function(e) {
      e.preventDefault();
      const user = getUser();
      if (!user) {
        document.getElementById('reviewResult').innerText = "Сначала войдите в аккаунт!";
        return;
      }
      const text = document.getElementById('reviewText').value;
      const rating = parseInt(document.getElementById('reviewRating').value, 10);
      const res = await fetch('/reviews', {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ user_id: user.id, text, rating })
      });
      const data = await res.json();
      document.getElementById('reviewResult').innerText = data.success ? "Спасибо за отзыв!" : (data.error || "Ошибка");
      if (data.success) {
        document.getElementById('reviewText').value = '';
        renderStarInput(10);
        loadReviews();
      }
    };
  }
});