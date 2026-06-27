import { setUser } from './utils.js';

document.addEventListener('DOMContentLoaded', () => {
  // Логин
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.onsubmit = async (e) => {
      e.preventDefault();
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const res = await fetch('/login', {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ email, password })
      });
      const data = await res.json();
      if (data.id) {
        setUser(data);
        window.location.href = "profile.html";
      } else {
        document.getElementById('loginResult').innerText = data.error || "Ошибка входа";
      }
    };
  }

  // Регистрация
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    registerForm.onsubmit = async (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const password = document.getElementById('password').value;
      const phone = document.getElementById('phone').value;
      const res = await fetch('/register', {
        method: 'POST', headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ name, email, password, phone })
      });
      const data = await res.json();
      if (data.success) {
        document.getElementById('registerResult').innerText = "Регистрация успешна! Теперь войдите.";
        setTimeout(() => window.location.href = "login.html", 1000);
      } else {
        document.getElementById('registerResult').innerText = data.error || "Ошибка регистрации";
      }
    };
  }
});