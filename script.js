const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const opened = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', opened);
  menuButton.textContent = opened ? '×' : '☰';
});

nav.addEventListener('click', () => {
  nav.classList.remove('open');
  menuButton.setAttribute('aria-expanded', 'false');
  menuButton.textContent = '☰';
});

document.querySelector('#estimateForm').addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const area = Number(new FormData(form).get('area'));
  const estimate = Math.round(area * 12900 / 10000) * 10000;
  form.querySelector('.form-status').textContent = `Ориентир: от ${estimate.toLocaleString('ru-RU')} ₽. Это демонстрационная форма — заявка никуда не отправлена.`;
});
