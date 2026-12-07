const STUDENT_EMAIL = 'luca.simeon@example.com';
const TRAINER_EMAIL = 'bunni.kuhn@example.com';
const SESSION_KEY = 'noels-taekwondo-user';
const TRAINING_KEY = 'noels-taekwondo-training';
const PARTICIPATION_KEY = 'noels-taekwondo-participation';
const ABSENCE_KEY = 'noels-taekwondo-absences';
const NEXT_TRAINING_DATE = '2026-12-09';
const MONTH_NAMES = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const TRAINING_SCHEDULE = {
  1: [
    { location: 'Pfäffikon', time: '19:00 Uhr', color: 'pfaeffikon' },
    { location: 'Gelb', time: '19:15 Uhr', color: 'gelb' },
  ],
  2: [],
  3: [
    { location: 'Pfäffikon', time: '19:00 Uhr', color: 'pfaeffikon' },
    { location: 'Turbenthal', time: '14:15 Uhr', color: 'turbenthal' },
  ],
  4: [{ location: 'Frauenfeld', time: '18:30 Uhr', color: 'frauenfeld' }],
  5: [{ location: 'Turbenthal', time: '17:00 Uhr', color: 'turbenthal' }],
  6: [],
  0: [],
};

const siteHeader = document.querySelector('.site-header');
const publicMain = document.querySelector('body > main');
const siteFooter = document.querySelector('.site-footer');
const menuButton = document.querySelector('.menu-button');
const menu = document.querySelector('.main-menu');
const menuClose = document.querySelector('.menu-close');
const menuBackdrop = document.querySelector('.menu-backdrop');
const profileOpeners = document.querySelectorAll('[data-profile-open]');
const loginScreen = document.querySelector('#login-screen');
const studentDashboard = document.querySelector('#student-dashboard');
const trainerDashboard = document.querySelector('#trainer-dashboard');
const appScreens = [loginScreen, studentDashboard, trainerDashboard];

const loginForm = document.querySelector('#login-form');
const emailInput = document.querySelector('#login-email');
const passwordInput = document.querySelector('#login-password');
const loginError = document.querySelector('#login-error');
const passwordToggle = document.querySelector('.password-toggle');

const trainingCard = document.querySelector('#training-card');
const trainingStatus = document.querySelector('#training-status');
const trainingLocation = document.querySelector('#training-location');
const trainingError = document.querySelector('#training-error');
const joinButton = document.querySelector('#training-join');
const declineButton = document.querySelector('#training-decline');
const declinedOverlay = document.querySelector('#declined-overlay');
const resetDialog = document.querySelector('#reset-dialog');
const resetYes = document.querySelector('.confirm-yes');
const resetNo = document.querySelector('.confirm-no');

const notificationButton = document.querySelector('.notification-button');
const notificationPanel = document.querySelector('.notification-panel');
const accountButton = document.querySelector('.account-button');
const accountPanel = document.querySelector('.account-panel');
const toast = document.querySelector('#toast');
let toastTimer;

function getCurrentUser() {
  try {
    return JSON.parse(sessionStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
}

function setMenu(open) {
  if (open) menu.hidden = false;
  menu.classList.toggle('open', open);
  menu.setAttribute('aria-hidden', String(!open));
  menuButton.setAttribute('aria-expanded', String(open));
  menuBackdrop.hidden = !open;
  document.body.classList.toggle('menu-open', open);
}

function showOnly(screen) {
  const isPublic = !screen;
  siteHeader.hidden = !isPublic;
  publicMain.hidden = !isPublic;
  siteFooter.hidden = !isPublic;
  menu.hidden = !isPublic;
  if (!isPublic) setMenu(false);

  appScreens.forEach((item) => {
    item.hidden = item !== screen;
  });

  document.body.classList.toggle('portal-active', !isPublic);
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function routeForUser(user) {
  return user?.role === 'student' ? '#dashboard' : user?.role === 'trainer' ? '#trainer' : '#login';
}

function renderRoute() {
  const route = window.location.hash.toLowerCase();
  const user = getCurrentUser();

  if (route === '#login') {
    showOnly(loginScreen);
    return;
  }

  if (route === '#dashboard') {
    if (user?.role !== 'student') {
      window.location.replace('#login');
      return;
    }
    showOnly(studentDashboard);
    renderTrainingState();
    return;
  }

  if (route === '#trainer') {
    if (user?.role !== 'trainer') {
      window.location.replace('#login');
      return;
    }
    showOnly(trainerDashboard);
    return;
  }

  showOnly(null);
}

menuButton.addEventListener('click', () => setMenu(true));
menuClose.addEventListener('click', () => setMenu(false));
menuBackdrop.addEventListener('click', () => setMenu(false));
menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));

profileOpeners.forEach((button) => {
  button.addEventListener('click', () => {
    setMenu(false);
    window.location.hash = routeForUser(getCurrentUser());
  });
});

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const email = emailInput.value.trim().toLowerCase();
  const password = passwordInput.value.trim();

  loginError.hidden = true;
  emailInput.removeAttribute('aria-invalid');
  passwordInput.removeAttribute('aria-invalid');

  if (!email || !password) {
    loginError.textContent = 'Bitte gib deine E-Mail-Adresse und ein Passwort ein.';
    loginError.hidden = false;
    if (!email) emailInput.setAttribute('aria-invalid', 'true');
    if (!password) passwordInput.setAttribute('aria-invalid', 'true');
    return;
  }

  let user;
  if (email === STUDENT_EMAIL) {
    user = { email, role: 'student', name: 'Luca Simeon' };
  } else if (email === TRAINER_EMAIL) {
    user = { email, role: 'trainer', name: 'Bunni Kuhn' };
  } else {
    loginError.textContent = 'Diese E-Mail-Adresse ist für den Mitgliederbereich nicht freigeschaltet.';
    loginError.hidden = false;
    emailInput.setAttribute('aria-invalid', 'true');
    emailInput.focus();
    return;
  }

  sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
  loginForm.reset();
  passwordInput.type = 'password';
  passwordToggle.setAttribute('aria-pressed', 'false');
  window.location.hash = routeForUser(user);
});

passwordToggle.addEventListener('click', () => {
  const showPassword = passwordInput.type === 'password';
  passwordInput.type = showPassword ? 'text' : 'password';
  passwordToggle.setAttribute('aria-pressed', String(showPassword));
  passwordToggle.setAttribute('aria-label', showPassword ? 'Passwort ausblenden' : 'Passwort anzeigen');
});

document.querySelector('.forgot-password').addEventListener('click', () => {
  showToast('Im Prototyp ist keine Passwort-Wiederherstellung erforderlich.');
});

document.querySelectorAll('[data-logout]').forEach((button) => {
  button.addEventListener('click', () => {
    sessionStorage.removeItem(SESSION_KEY);
    closeHeaderPanels();
    window.location.hash = '#login';
  });
});

function getTrainingState() {
  try {
    const saved = JSON.parse(localStorage.getItem(TRAINING_KEY));
    if (saved?.status === 'attending' || saved?.status === 'declined') return saved;
  } catch {
    // Invalid local demo data is treated like a fresh state.
  }
  return { status: 'open', location: '' };
}

function saveTrainingState(state) {
  localStorage.setItem(TRAINING_KEY, JSON.stringify(state));
  renderTrainingState();
}

function renderTrainingState() {
  const state = getTrainingState();
  const isDeclined = state.status === 'declined';
  const isAttending = state.status === 'attending';

  trainingCard.classList.toggle('is-declined', isDeclined);
  declinedOverlay.hidden = !isDeclined;
  trainingError.hidden = true;
  trainingStatus.className = 'training-status';

  if (isDeclined) {
    trainingStatus.textContent = 'Abgemeldet';
    trainingStatus.classList.add('declined');
  } else if (isAttending) {
    trainingStatus.textContent = `Angemeldet · ${state.location}`;
    trainingStatus.classList.add('confirmed');
  } else {
    trainingStatus.textContent = 'Teilnahme noch offen';
  }

  trainingLocation.value = state.location || '';
  trainingLocation.disabled = isAttending;
  joinButton.disabled = isAttending;
  joinButton.textContent = isAttending ? 'Angemeldet' : 'Anmelden';
}

joinButton.addEventListener('click', () => {
  const location = trainingLocation.value;
  if (!location) {
    trainingError.hidden = false;
    trainingLocation.focus();
    return;
  }

  saveTrainingState({ status: 'attending', location });
  showToast(`Du bist für das Training in ${location} angemeldet.`);
});

trainingLocation.addEventListener('change', () => {
  if (trainingLocation.value) trainingError.hidden = true;
});

declineButton.addEventListener('click', () => {
  saveTrainingState({ status: 'declined', location: trainingLocation.value });
  showToast('Du wurdest vom Training abgemeldet.');
});

trainingCard.addEventListener('click', (event) => {
  if (event.target.closest('button, select, label')) return;
  if (getTrainingState().status === 'declined') resetDialog.showModal();
});

resetYes.addEventListener('click', () => {
  saveTrainingState({ status: 'open', location: '' });
  resetDialog.close();
  showToast('Die Abmeldung wurde zurückgezogen.');
});

resetNo.addEventListener('click', () => resetDialog.close());

function closeHeaderPanels() {
  notificationPanel.hidden = true;
  accountPanel.hidden = true;
  notificationButton.setAttribute('aria-expanded', 'false');
  accountButton.setAttribute('aria-expanded', 'false');
}

notificationButton.addEventListener('click', (event) => {
  event.stopPropagation();
  const willOpen = notificationPanel.hidden;
  closeHeaderPanels();
  notificationPanel.hidden = !willOpen;
  notificationButton.setAttribute('aria-expanded', String(willOpen));
});

accountButton.addEventListener('click', (event) => {
  event.stopPropagation();
  const willOpen = accountPanel.hidden;
  closeHeaderPanels();
  accountPanel.hidden = !willOpen;
  accountButton.setAttribute('aria-expanded', String(willOpen));
});

notificationPanel.addEventListener('click', (event) => event.stopPropagation());
accountPanel.addEventListener('click', (event) => event.stopPropagation());

document.querySelectorAll('[data-coming-soon]').forEach((button) => {
  button.addEventListener('click', () => showToast(button.dataset.comingSoon));
});

function showToast(message) {
  window.clearTimeout(toastTimer);
  toast.textContent = message;
  toast.hidden = false;
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

document.addEventListener('click', closeHeaderPanels);
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('open')) setMenu(false);
});
window.addEventListener('hashchange', renderRoute);

renderRoute();
