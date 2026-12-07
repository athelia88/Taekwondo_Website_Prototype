const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('.main-menu');
const menuClose = document.querySelector('.menu-close');
const menuBackdrop = document.querySelector('.menu-backdrop');
const profileDialog = document.querySelector('.profile-dialog');
const profileOpeners = document.querySelectorAll('[data-profile-open]');
const dialogClose = document.querySelector('.dialog-close');
const dialogConfirm = document.querySelector('.dialog-confirm');

function setMenu(open) {
  menu.classList.toggle('open', open);
  menu.setAttribute('aria-hidden', String(!open));
  menuButton.setAttribute('aria-expanded', String(open));
  menuBackdrop.hidden = !open;
  document.body.classList.toggle('menu-open', open);
}

menuButton.addEventListener('click', () => setMenu(true));
menuClose.addEventListener('click', () => setMenu(false));
menuBackdrop.addEventListener('click', () => setMenu(false));

menu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => setMenu(false));
});

function openProfile() {
  setMenu(false);
  profileDialog.showModal();
}

profileOpeners.forEach((button) => button.addEventListener('click', openProfile));
dialogClose.addEventListener('click', () => profileDialog.close());
dialogConfirm.addEventListener('click', () => profileDialog.close());

profileDialog.addEventListener('click', (event) => {
  const bounds = profileDialog.getBoundingClientRect();
  const outside =
    event.clientX < bounds.left ||
    event.clientX > bounds.right ||
    event.clientY < bounds.top ||
    event.clientY > bounds.bottom;
  if (outside) profileDialog.close();
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('open')) setMenu(false);
});