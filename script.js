const button = document.querySelector('.menu-btn');
const links = document.querySelector('.nav-links');
if (button && links) {
  button.addEventListener('click', () => links.classList.toggle('open'));
}
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => links?.classList.remove('open'));
});
document.getElementById('year')?.append(new Date().getFullYear());
