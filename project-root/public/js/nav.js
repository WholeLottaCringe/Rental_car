import { getUser, setUser } from './utils.js';

document.addEventListener('DOMContentLoaded', () => {
  const user = getUser();
  const loginNav = document.getElementById('loginNav');
  const profileNav = document.getElementById('profileNav');
  const logoutNav = document.getElementById('logoutNav');

  if (user) {
    if (loginNav) loginNav.style.display = 'none';
    if (profileNav) profileNav.style.display = '';
    if (logoutNav) logoutNav.style.display = '';
    if (logoutNav) {
      logoutNav.querySelector('a').onclick = () => {
        setUser(null);
        window.location.href = 'index.html';
      };
    }
  } else {
    if (loginNav) loginNav.style.display = '';
    if (profileNav) profileNav.style.display = 'none';
    if (logoutNav) logoutNav.style.display = 'none';
  }
});