import { getUser, setUser, formatDate } from './utils.js';

document.addEventListener('DOMContentLoaded', () => {
  // Профиль
  const profileInfo = document.getElementById('profileInfo');
  if (profileInfo) {
    const user = getUser();
    if (!user) {
      profileInfo.innerHTML = "Необходимо <a href='login.html'>войти</a>!";
      return;
    }
    fetch(`/profile/${user.id}`)
      .then(res => res.json())
      .then(data => {
        profileInfo.innerHTML = `
          <b>Имя:</b> ${data.name}<br>
          <b>Email:</b> ${data.email}<br>
          <b>Телефон:</b> ${data.phone}<br>
          <button id="logoutBtn">Выйти</button>
        `;
        document.getElementById('logoutBtn').onclick = () => {
          setUser(null);
          window.location.href = "index.html";
        };
      });

    // Мои аренды
    const rentalsList = document.getElementById('rentalsList');
    if (rentalsList) {
      fetch(`/profile/${user.id}/rentals`)
        .then(res => res.json())
        .then(rentals => {
          let html = '';
          rentals.forEach(r => {
            html += `<div style="border:1px solid #eee;margin:10px 0;padding:10px;border-radius:7px">
              <b>${r.brand} ${r.name}</b><br>
              ${r.city}, с ${formatDate(r.start_date)} по ${formatDate(r.end_date)}<br>`;
            if (r.rental_status === 'active') {
              html += `
                <button class="finish-btn" data-id="${r.id}">Завершить досрочно</button>
                <button class="extend-btn" data-id="${r.id}">Продлить</button>
              `;
            } else {
              html += `<div style="color:#a22;">Аренда завершена</div>`;
            }
            html += `</div>`;
          });
          rentalsList.innerHTML = html;

          rentalsList.querySelectorAll('.finish-btn').forEach(btn => {
            btn.onclick = async function() {
              const id = this.getAttribute('data-id');
              if (!confirm('Завершить аренду сейчас?')) return;
              const res = await fetch(`/rentals/${id}/finish`, { method: 'PUT' });
              const data = await res.json();
              if (data.success) location.reload();
              else alert('Ошибка: ' + (data.error || ''));
            };
          });
          rentalsList.querySelectorAll('.extend-btn').forEach(btn => {
            btn.onclick = function() {
              const id = this.getAttribute('data-id');
              showExtendModal(id, async (newDate) => {
                const res = await fetch(`/rentals/${id}/extend`, {
                  method: 'PUT',
                  headers: {'Content-Type': 'application/json'},
                  body: JSON.stringify({ new_end_date: newDate })
                });
                const data = await res.json();
                if (data.success) location.reload();
                else alert('Ошибка: ' + (data.error || ''));
              });
            };
          });
        });
    }

    // Смена пароля
    const passwordForm = document.getElementById('passwordForm');
    if (passwordForm) {
      passwordForm.onsubmit = async function(e) {
        e.preventDefault();
        const oldPassword = document.getElementById('oldPassword').value;
        const newPassword = document.getElementById('newPassword').value;
        const res = await fetch(`/profile/${user.id}/password`, {
          method: 'PUT', headers: {'Content-Type': 'application/json'},
          body: JSON.stringify({ oldPassword, newPassword })
        });
        const data = await res.json();
        document.getElementById('passwordResult').innerText = data.success ? "Пароль изменён" : (data.error || "Ошибка");
      };
    }
  }
});

// --- Модалка для продления аренды ---
function showExtendModal(rentalId, onOk) {
  let modal = document.getElementById('extendModal');
  if (!modal) {
    modal = document.createElement('div');
    modal.id = "extendModal";
    modal.style = "display:none; position:fixed; top:0; left:0; right:0; bottom:0; background:#000a; z-index:1000;";
    modal.innerHTML = `
      <div style="background:#fff; max-width:340px; margin:100px auto; border-radius:8px; padding:22px; box-shadow:0 8px 32px #0005;">
        <h3>Продлить аренду</h3>
        <label for="newEndDate">Новая дата и время окончания:</label><br>
        <input type="datetime-local" id="newEndDate" style="width:100%; margin:12px 0 18px 0;">
        <br>
        <button id="extendConfirmBtn" style="margin-right:8px;">OK</button>
        <button id="extendCancelBtn">Отмена</button>
      </div>
    `;
    document.body.appendChild(modal);
  }
  modal.style.display = 'block';
  document.getElementById('newEndDate').value = '';
  document.getElementById('extendConfirmBtn').onclick = function() {
    const value = document.getElementById('newEndDate').value;
    if (!value) {
      alert('Выберите дату и время!');
      return;
    }
    modal.style.display = 'none';
    onOk(value.replace('T', ' ') + ':00');
  };
  document.getElementById('extendCancelBtn').onclick = function() {
    modal.style.display = 'none';
  };
}