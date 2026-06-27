// --- Работа с пользователем в localStorage ---
export function getUser() {
  try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
}
export function setUser(user) {
  if (user) localStorage.setItem('user', JSON.stringify(user));
  else localStorage.removeItem('user');
}

// --- Форматирование даты ---
export function formatDate(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  return d.toLocaleString('ru-RU', {
    day: '2-digit', month: '2-digit', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });
}

// --- Безопасный рейтинг ---
export function safeRating(raw) {
  const n = parseInt(raw, 10);
  if (Number.isFinite(n) && n >= 0) return n;
  return 0;
}

// --- Рисуем звёзды (только просмотр) ---
export function renderStarView(rating) {
  rating = safeRating(rating);
  let html = '';
  for (let i = 1; i <= 10; i++) {
    html += `<span style="color:${i <= rating ? '#fc0' : '#ccc'};font-size:1.3em">&#9733;</span>`;
  }
  return html;
}