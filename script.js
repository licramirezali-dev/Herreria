const menuToggle = document.getElementById('menu-toggle');
const menu = document.getElementById('menu');

// Abrir/cerrar menú al tocar las 3 barras
menuToggle.addEventListener('click', () => {
  menu.classList.toggle('active');
});

// Cerrar menú cuando tocás un link
document.querySelectorAll('.menu a').forEach(link => {
  link.addEventListener('click', () => {
    menu.classList.remove('active');
  });
});