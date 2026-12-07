const STUDENT_EMAIL = 'luca.simeon@example.com';
const TRAINER_EMAIL = 'bunni.kuhn@example.com';
const SESSION_KEY = 'noels-taekwondo-user';
const TRAINING_KEY = 'noels-taekwondo-training';
const PARTICIPATION_KEY = 'noels-taekwondo-participation';
const ABSENCE_KEY = 'noels-taekwondo-absences';
const REGULAR_PARTICIPATION_KEY = 'noels-taekwondo-regular-participation';
const NOTIFICATIONS_KEY = 'noels-taekwondo-notifications';
const NOTIFICATION_READ_KEY = 'noels-taekwondo-notification-read-status';
const SPECIAL_TRAININGS_KEY = 'noels-taekwondo-special-trainings';
const CANCELLED_TRAININGS_KEY = 'noels-taekwondo-cancelled-trainings';
const TRAINER_MEMBER_STATUS_KEY = 'noels-taekwondo-demo-member-participation';
const TRAINER_MEMBER_ABSENCE_KEY = 'noels-taekwondo-demo-member-absences';
const TRAINER_SELECTED_TRAINING_KEY = 'noels-taekwondo-trainer-selected-training';
const NEXT_TRAINING_DATE = '2026-12-09';
const MONTH_NAMES = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
const TRAINING_SCHEDULE = {
  1: [
    { location: 'Pfäffikon', time: '19:00 Uhr', color: 'pfaeffikon' },
    { location: 'Frauenfeld', time: '19:15 Uhr', color: 'frauenfeld' },
  ],
  2: [],
  3: [
    { location: 'Pfäffikon', time: '19:00 Uhr', color: 'pfaeffikon' },
    { location: 'Frauenfeld', time: '19:15 Uhr', color: 'frauenfeld' },
    { location: 'Turbenthal', time: '14:15 Uhr', color: 'turbenthal' },
  ],
  4: [{ location: 'Frauenfeld', time: '18:30 Uhr', color: 'frauenfeld' }],
  5: [{ location: 'Turbenthal', time: '17:00 Uhr', color: 'turbenthal' }],
  6: [],
  0: [],
};
const TRAINER_LOCATIONS = ['Frauenfeld', 'Pfäffikon', 'Turbenthal'];
const TRAINER_MEMBERS = [
  { id: 'luca-simeon', first: 'Luca', last: 'Simeon', belt: 'Blaugurt', email: STUDENT_EMAIL },
  { id: 'anna-meier', first: 'Anna', last: 'Meier', belt: 'Gelbgurt' },
  { id: 'sophie-keller', first: 'Sophie', last: 'Keller', belt: 'Rotgurt' },
  { id: 'noah-weber', first: 'Noah', last: 'Weber', belt: 'Grüngurt' },
  { id: 'lea-fischer', first: 'Lea', last: 'Fischer', belt: 'Schwarzgurt' },
  { id: 'leon-mueller', first: 'Leon', last: 'Müller', belt: 'Blaugurt' },
  { id: 'nina-berger', first: 'Nina', last: 'Berger', belt: 'Grüngurt' },
];
const TRAINER_PROFILE_DATA = { first: 'Bunni', last: 'Kuhn', role: 'Trainer', locations: TRAINER_LOCATIONS };
const DEMO_NOTIFICATIONS = [
  {
    id: 'training-change-2026-12-09',
    title: 'Trainingsänderung am Mittwoch',
    category: 'Trainingsänderung',
    publishedAt: '2026-12-07',
    sender: 'Bunni Kuhn',
    targetLocations: ['Pfäffikon'],
    body: 'Das Training am Mittwoch findet ausnahmsweise von 18:30 bis 20:00 Uhr statt. Bitte sei zehn Minuten vor Trainingsbeginn im Dojang.',
  },
  {
    id: 'special-swimming-2026-12-05',
    title: 'Spezialtraining – Schwimmen',
    category: 'Spezialtraining',
    publishedAt: '2026-12-05',
    sender: 'Nina Keller',
    targetLocations: ['Alle Standorte'],
    body: 'Am Samstag treffen wir uns für ein gemeinsames Konditions- und Schwimmtraining. Bitte Badesachen, ein Handtuch und genügend zu trinken mitbringen. Treffpunkt ist um 09:45 Uhr beim Hallenbad.',
  },
  {
    id: 'holidays-2026-12-03',
    title: 'Weihnachtsferien',
    category: 'Allgemeine Information',
    publishedAt: '2026-12-03',
    sender: 'Trainerteam',
    targetLocations: ['Alle Standorte'],
    body: 'Vom 21. Dezember 2026 bis und mit 3. Januar 2027 finden keine regulären Trainings statt. Wir wünschen allen Mitgliedern erholsame Feiertage.',
  },
  {
    id: 'thanks-2026-11-30',
    title: 'Vielen Dank für euren Einsatz!',
    category: 'Allgemeine Information',
    publishedAt: '2026-11-30',
    sender: 'Noël Kurzen',
    targetLocations: ['Alle Standorte'],
    body: 'Vielen Dank an alle Schülerinnen, Schüler und Eltern für die Unterstützung am vergangenen Vereinsanlass. Gemeinsam war der Tag ein voller Erfolg.',
  },
  {
    id: 'cancellation-turbenthal-2026-11-28',
    title: 'Trainingsausfall in Turbenthal',
    category: 'Trainingsausfall',
    publishedAt: '2026-11-28',
    sender: 'Bunni Kuhn',
    targetLocations: ['Turbenthal'],
    body: 'Das Freitagstraining in Turbenthal fällt wegen einer Hallenbelegung aus. Bereits angemeldete Mitglieder müssen nichts weiter unternehmen.',
  },
  {
    id: 'cup-registration-2026-11-25',
    title: 'Anmeldung zum Nachwuchs-Cup',
    category: 'Veranstaltung oder Wettkampf',
    publishedAt: '2026-11-25',
    sender: 'Wettkampfteam',
    targetLocations: ['Alle Standorte'],
    body: 'Interessierte Mitglieder können sich bis zum 15. Dezember beim Trainerteam für den Nachwuchs-Cup anmelden. Weitere Informationen zu Kategorien und Treffpunkt folgen nach der Anmeldung.',
  },
];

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
const trainingCalendar = document.querySelector('#training-calendar');
const absenceManagement = document.querySelector('#absence-management');
const notificationCenter = document.querySelector('#notification-center');
const studentProfile = document.querySelector('#student-profile');
const trainerDashboard = document.querySelector('#trainer-dashboard');
const trainerParticipation = document.querySelector('#trainer-participation');
const trainerCalendar = document.querySelector('#trainer-calendar');
const trainerNotifications = document.querySelector('#trainer-notifications');
const trainerProfile = document.querySelector('#trainer-profile');
const appScreens = [loginScreen, studentDashboard, trainingCalendar, absenceManagement, notificationCenter, studentProfile, trainerDashboard, trainerParticipation, trainerCalendar, trainerNotifications, trainerProfile];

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
const notificationBadge = document.querySelector('#notification-badge');
const accountButton = document.querySelector('.account-button');
const accountPanel = document.querySelector('.account-panel');
const openCalendarButton = document.querySelector('#open-training-calendar');
const calendarBackButtons = document.querySelectorAll('[data-dashboard-link]');
const calendarGrid = document.querySelector('#calendar-grid');
const calendarMonth = document.querySelector('#calendar-month');
const calendarYear = document.querySelector('#calendar-year');
const previousMonthButton = document.querySelector('#previous-month');
const nextMonthButton = document.querySelector('#next-month');
const calendarDetailTitle = document.querySelector('#calendar-detail-title');
const calendarDetailContent = document.querySelector('#calendar-detail-content');
const openAbsenceButton = document.querySelector('#open-absence-management');
const openNotificationButton = document.querySelector('#open-notification-center');
const notificationList = document.querySelector('#notification-list');
const notificationUnreadSummary = document.querySelector('#notification-unread-summary');
const notificationFilterButtons = document.querySelectorAll('[data-notification-filter]');
const markAllNotificationsRead = document.querySelector('#mark-all-notifications-read');
const regularForm = document.querySelector('#regular-participation-form');
const regularEnabled = document.querySelector('#regular-enabled');
const regularStart = document.querySelector('#regular-start');
const regularEnd = document.querySelector('#regular-end');
const regularDaysContainer = document.querySelector('#regular-days');
const regularError = document.querySelector('#regular-error');
const absenceForm = document.querySelector('#absence-form');
const absenceStart = document.querySelector('#absence-start');
const absenceEnd = document.querySelector('#absence-end');
const absenceReason = document.querySelector('#absence-reason');
const absenceError = document.querySelector('#absence-error');
const absenceSubmit = document.querySelector('#absence-submit');
const absenceEditCancel = document.querySelector('#absence-edit-cancel');
const plannedAbsenceList = document.querySelector('#planned-absence-list');
const absenceHistoryBody = document.querySelector('#absence-history-body');
const toast = document.querySelector('#toast');
let toastTimer;
let calendarCursor;
let selectedCalendarDate;
let editingAbsenceId = null;
let currentNotificationFilter = 'all';
let trainerSelectedTraining = null;
let trainerParticipationFilter = 'all';
let trainerEditingMemberId = null;
let trainerCalendarCursor = null;
let trainerSelectedDate = null;
let trainerPendingCancellation = null;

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
    updateNotificationIndicators();
    return;
  }

  if (route === '#calendar') {
    if (user?.role !== 'student') {
      window.location.replace('#login');
      return;
    }
    showOnly(trainingCalendar);
    initializeCalendar();
    return;
  }

  if (route === '#absences') {
    if (user?.role !== 'student') {
      window.location.replace('#login');
      return;
    }
    showOnly(absenceManagement);
    initializeAbsenceManagement();
    return;
  }

  if (route === '#notifications') {
    if (user?.role !== 'student') {
      window.location.replace('#login');
      return;
    }
    showOnly(notificationCenter);
    initializeNotificationCenter();
    return;
  }

  if (route === '#profile') {
    if (user?.role !== 'student' || user.email !== STUDENT_EMAIL) {
      window.location.replace('#login');
      return;
    }
    renderStudentProfile(user);
    showOnly(studentProfile);
    return;
  }

  if (route === '#trainer') {
    if (user?.role !== 'trainer') {
      window.location.replace('#login');
      return;
    }
    showOnly(trainerDashboard);
    initializeTrainerDashboard();
    return;
  }

  if (route === '#trainer-participation') {
    if (user?.role !== 'trainer') { window.location.replace('#login'); return; }
    showOnly(trainerParticipation);
    initializeTrainerParticipation();
    return;
  }

  if (route === '#trainer-calendar') {
    if (user?.role !== 'trainer') { window.location.replace('#login'); return; }
    showOnly(trainerCalendar);
    initializeTrainerCalendar();
    return;
  }

  if (route === '#trainer-notifications') {
    if (user?.role !== 'trainer') { window.location.replace('#login'); return; }
    showOnly(trainerNotifications);
    initializeTrainerNotifications();
    return;
  }

  if (route === '#trainer-profile') {
    if (user?.role !== 'trainer') { window.location.replace('#login'); return; }
    showOnly(trainerProfile);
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
    window.location.hash = button.hasAttribute('data-logout-public') ? '#start' : '#login';
  });
});

function getParticipationMap() {
  try {
    const saved = JSON.parse(localStorage.getItem(PARTICIPATION_KEY));
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

function setParticipation(dateKey, state) {
  const participation = getParticipationMap();
  if (state.status === 'open') {
    delete participation[dateKey];
  } else {
    participation[dateKey] = {
      ...state,
      updatedAt: new Date().toISOString(),
    };
  }
  localStorage.setItem(PARTICIPATION_KEY, JSON.stringify(participation));

  if (dateKey === NEXT_TRAINING_DATE) {
    localStorage.setItem(TRAINING_KEY, JSON.stringify(state));
  }
}

function getAbsences() {
  try {
    const saved = JSON.parse(localStorage.getItem(ABSENCE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveAbsences(absences) {
  localStorage.setItem(ABSENCE_KEY, JSON.stringify(absences));
}

function getRegularSettings() {
  try {
    const saved = JSON.parse(localStorage.getItem(REGULAR_PARTICIPATION_KEY));
    return saved && typeof saved === 'object' ? saved : null;
  } catch {
    return null;
  }
}

function getAbsenceForDate(dateKey) {
  return getAbsences().find((absence) => absence?.start && absence?.end && dateKey >= absence.start && dateKey <= absence.end) || null;
}

function getTrainingState() {
  const absence = getAbsenceForDate(NEXT_TRAINING_DATE);
  if (absence) return { status: 'declined', location: '', source: 'absence', absenceId: absence.id };

  const syncedState = getParticipationMap()[NEXT_TRAINING_DATE];
  if (syncedState?.status === 'attending' || syncedState?.status === 'declined') return syncedState;

  try {
    const saved = JSON.parse(localStorage.getItem(TRAINING_KEY));
    if (saved?.status === 'attending' || saved?.status === 'declined') {
      setParticipation(NEXT_TRAINING_DATE, saved);
      return saved;
    }
  } catch {
    // Invalid local demo data is treated like a fresh state.
  }
  return { status: 'open', location: '' };
}

function saveTrainingState(state) {
  setParticipation(NEXT_TRAINING_DATE, state);
  renderTrainingState();
}

function isNextTrainingLocationCancelled(location) {
  if (!location) return false;
  return getTrainingsForDate(parseDateKey(NEXT_TRAINING_DATE)).some((training) => training.location === location && training.cancelled);
}

function renderTrainingState() {
  const state = getTrainingState();
  const isDeclined = state.status === 'declined';
  const isAttending = state.status === 'attending';
  const isAbsenceLocked = state.source === 'absence';
  const isCancellationLocked = isNextTrainingLocationCancelled(state.location);

  trainingCard.classList.toggle('is-declined', isDeclined);
  declinedOverlay.hidden = !isDeclined;
  trainingError.hidden = true;
  trainingStatus.className = 'training-status';

  if (isCancellationLocked) {
    trainingStatus.textContent = 'Training abgesagt';
    trainingStatus.classList.add('declined');
  } else if (isDeclined) {
    trainingStatus.textContent = state.source === 'absence' ? 'Längere Abwesenheit' : 'Abgemeldet';
    trainingStatus.classList.add('declined');
  } else if (isAttending) {
    trainingStatus.textContent = `Angemeldet · ${state.location}`;
    trainingStatus.classList.add('confirmed');
  } else {
    trainingStatus.textContent = 'Teilnahme noch offen';
  }

  trainingLocation.value = state.location || '';
  declinedOverlay.querySelector('strong').textContent = isAbsenceLocked
    ? 'Du bist für diesen Zeitraum als abwesend eingetragen.'
    : 'Du bist für dieses Training abgemeldet.';
  declinedOverlay.querySelector('span').textContent = isAbsenceLocked
    ? 'Die Teilnahme kann nach dem Bearbeiten oder Löschen der Abwesenheit wieder geändert werden.'
    : 'Klicke hier, um die Abmeldung zurückzuziehen.';
  trainingLocation.disabled = isAttending || isAbsenceLocked || isCancellationLocked;
  joinButton.disabled = isAttending || isAbsenceLocked || isCancellationLocked;
  declineButton.disabled = isAbsenceLocked || isCancellationLocked;
  joinButton.textContent = isAttending ? 'Angemeldet' : 'Anmelden';
}

joinButton.addEventListener('click', () => {
  const location = trainingLocation.value;
  if (!location) {
    trainingError.hidden = false;
    trainingLocation.focus();
    return;
  }
  if (isNextTrainingLocationCancelled(location)) {
    showToast('Dieses Training wurde abgesagt. Weitere Anmeldungen sind nicht möglich.');
    return;
  }

  saveTrainingState({ status: 'attending', location, source: 'manual' });
  showToast(`Du bist für das Training in ${location} angemeldet.`);
});

trainingLocation.addEventListener('change', () => {
  if (trainingLocation.value) trainingError.hidden = true;
});

declineButton.addEventListener('click', () => {
  const trainings = getTrainingsForDate(parseDateKey(NEXT_TRAINING_DATE));
  if (isNextTrainingLocationCancelled(trainingLocation.value) || (trainings.length && trainings.every((training) => training.cancelled))) {
    showToast('Das Training wurde abgesagt; deine ursprüngliche Teilnahme bleibt gespeichert.');
    return;
  }
  saveTrainingState({ status: 'declined', location: trainingLocation.value, source: 'manual' });
  showToast('Du wurdest vom Training abgemeldet.');
});

trainingCard.addEventListener('click', (event) => {
  if (event.target.closest('button, select, label')) return;
  if (getTrainingState().source === 'absence') {
    showToast('Dieses Training ist durch eine längere Abwesenheit gesperrt.');
    return;
  }
  if (getTrainingState().status === 'declined') resetDialog.showModal();
});

resetYes.addEventListener('click', () => {
  saveTrainingState({ status: 'open', location: '' });
  resetDialog.close();
  showToast('Die Abmeldung wurde zurückgezogen.');
});

resetNo.addEventListener('click', () => resetDialog.close());

function closeHeaderPanels() {
  accountPanel.hidden = true;
  accountButton.setAttribute('aria-expanded', 'false');
}

notificationButton.addEventListener('click', (event) => {
  event.stopPropagation();
  closeHeaderPanels();
  window.location.hash = '#notifications';
});

accountButton.addEventListener('click', (event) => {
  event.stopPropagation();
  const willOpen = accountPanel.hidden;
  closeHeaderPanels();
  accountPanel.hidden = !willOpen;
  accountButton.setAttribute('aria-expanded', String(willOpen));
});

accountPanel.addEventListener('click', (event) => event.stopPropagation());

openCalendarButton.addEventListener('click', () => {
  window.location.hash = '#calendar';
});

openNotificationButton.addEventListener('click', () => {
  window.location.hash = '#notifications';
});

calendarBackButtons.forEach((button) => {
  button.addEventListener('click', () => {
    window.location.hash = '#dashboard';
  });
});

function formatDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function parseDateKey(dateKey) {
  const [year, month, day] = dateKey.split('-').map(Number);
  return new Date(year, month - 1, day);
}

function todayAtMidnight() {
  const today = new Date();
  return new Date(today.getFullYear(), today.getMonth(), today.getDate());
}

function isPastDate(date) {
  return date < todayAtMidnight();
}

function getStoredArray(key) {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

function saveStoredArray(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function trainingIdentifier(dateKey, training) {
  return training.id || `regular-${dateKey}-${training.location}-${training.time}`.toLowerCase().replaceAll(/[^a-z0-9äöü-]+/gi, '-');
}

function getSpecialTrainings() {
  return getStoredArray(SPECIAL_TRAININGS_KEY);
}

function getCancelledTrainings() {
  return getStoredArray(CANCELLED_TRAININGS_KEY);
}

function getCancelledTraining(trainingId) {
  return getCancelledTrainings().find((entry) => entry.trainingId === trainingId) || null;
}

function getTrainingsForDate(date) {
  const dateKey = formatDateKey(date);
  const regular = (TRAINING_SCHEDULE[date.getDay()] || []).map((training) => ({
    ...training,
    id: trainingIdentifier(dateKey, training),
    date: dateKey,
    title: 'Taekwondo-Training',
    type: 'regular',
  }));
  const colorByLocation = { Frauenfeld: 'frauenfeld', Pfäffikon: 'pfaeffikon', Turbenthal: 'turbenthal' };
  const specials = getSpecialTrainings()
    .filter((training) => training.date === dateKey)
    .map((training) => ({ ...training, color: colorByLocation[training.location] || 'frauenfeld', type: 'special' }));
  return [...regular, ...specials].map((training) => ({
    ...training,
    cancelled: Boolean(getCancelledTraining(training.id)),
  }));
}

function findNextTrainingDate() {
  const date = todayAtMidnight();
  for (let index = 0; index < 90; index += 1) {
    if (getTrainingsForDate(date).length > 0) return new Date(date);
    date.setDate(date.getDate() + 1);
  }
  return todayAtMidnight();
}

function findFirstTrainingInMonth(year, month) {
  const days = new Date(year, month + 1, 0).getDate();
  for (let day = 1; day <= days; day += 1) {
    const date = new Date(year, month, day);
    if (getTrainingsForDate(date).length > 0) return date;
  }
  return new Date(year, month, 1);
}

function escapeHTML(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

function initializeCalendar() {
  if (!selectedCalendarDate) {
    selectedCalendarDate = findNextTrainingDate();
    calendarCursor = new Date(selectedCalendarDate.getFullYear(), selectedCalendarDate.getMonth(), 1);
  }

  if (calendarMonth.options.length === 0) {
    MONTH_NAMES.forEach((month, index) => {
      calendarMonth.add(new Option(month, String(index)));
    });

    const currentYear = new Date().getFullYear();
    const firstYear = Math.min(2025, currentYear - 2);
    const lastYear = Math.max(2032, currentYear + 5);
    for (let year = firstYear; year <= lastYear; year += 1) {
      calendarYear.add(new Option(String(year), String(year)));
    }
  }

  renderCalendar();
}

function renderCalendar() {
  const year = calendarCursor.getFullYear();
  const month = calendarCursor.getMonth();
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const previousMonthDays = new Date(year, month, 0).getDate();
  const participation = getParticipationMap();

  calendarMonth.value = String(month);
  calendarYear.value = String(year);
  calendarGrid.innerHTML = '';

  for (let cell = 0; cell < 42; cell += 1) {
    let day;
    let cellDate;
    let outsideMonth = false;

    if (cell < firstWeekday) {
      day = previousMonthDays - firstWeekday + cell + 1;
      cellDate = new Date(year, month - 1, day);
      outsideMonth = true;
    } else if (cell >= firstWeekday + daysInMonth) {
      day = cell - firstWeekday - daysInMonth + 1;
      cellDate = new Date(year, month + 1, day);
      outsideMonth = true;
    } else {
      day = cell - firstWeekday + 1;
      cellDate = new Date(year, month, day);
    }

    const dateKey = formatDateKey(cellDate);
    const trainings = getTrainingsForDate(cellDate);
    const absence = getAbsenceForDate(dateKey);
    const state = participation[dateKey];
    const status = absence ? 'declined' : state?.status;
    const isSelected = !outsideMonth && dateKey === formatDateKey(selectedCalendarDate);
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'calendar-day';
    button.setAttribute('role', 'gridcell');
    button.setAttribute('aria-label', `${day}. ${MONTH_NAMES[cellDate.getMonth()]} ${cellDate.getFullYear()}`);

    if (outsideMonth) {
      button.classList.add('outside-month');
      button.disabled = true;
    } else {
      button.dataset.date = dateKey;
    }
    if (isSelected) button.classList.add('is-selected');
    if (isPastDate(cellDate)) button.classList.add('is-past');
    if (status === 'attending') button.classList.add('is-attending');
    if (status === 'declined') button.classList.add('is-declined');

    const hasCancelledTraining = trainings.some((training) => training.cancelled);
    if (hasCancelledTraining) button.classList.add('has-cancelled-training');
    const statusIcon = status === 'attending'
      ? '<span class="calendar-status-icon attending" aria-label="Angemeldet">✓</span>'
      : status === 'declined'
        ? '<span class="calendar-status-icon declined" aria-label="Abgemeldet">×</span>'
        : '';
    const dots = trainings
      .map((training) => `${training.type === 'special' ? '<b class="student-special-star" title="Spezialtraining">☆</b>' : ''}<i class="location-dot location-${training.color}" title="${escapeHTML(training.location)}"></i>${training.cancelled ? '<b class="student-cancelled-mark" title="Abgesagt">×</b>' : ''}`)
      .join('');

    button.innerHTML = `
      <span class="calendar-day-top"><span class="calendar-day-number">${day}</span>${statusIcon}</span>
      <span class="calendar-dots" aria-label="${trainings.length ? 'Trainings vorhanden' : 'Keine Trainings'}">${dots}</span>
    `;
    calendarGrid.append(button);
  }

  renderCalendarDetail();
}

function renderCalendarDetail() {
  const dateKey = formatDateKey(selectedCalendarDate);
  const trainings = getTrainingsForDate(selectedCalendarDate);
  const participation = getParticipationMap()[dateKey] || { status: 'open', location: '', time: '' };
  const absence = getAbsenceForDate(dateKey);
  const isPast = isPastDate(selectedCalendarDate);

  calendarDetailTitle.textContent = new Intl.DateTimeFormat('de-CH', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(selectedCalendarDate);

  if (trainings.length === 0) {
    calendarDetailContent.innerHTML = '<div class="calendar-empty"><strong>Trainingsfreier Tag</strong><br />An diesem Tag finden keine regulären Trainings statt.</div>';
    return;
  }

  const absenceMarkup = absence
    ? `<div class="calendar-absence-note"><strong>Längere Abwesenheit gespeichert</strong><br />${escapeHTML(absence.reason || 'Für diesen Zeitraum bist du als abwesend eingetragen.')} Änderungen sind während der Abwesenheit gesperrt.</div>`
    : '';

  const trainingMarkup = trainings.map((training) => {
    const cancelled = training.cancelled;
    const selected = !absence && participation.status === 'attending'
      && participation.location === training.location
      && (!participation.time || participation.time === training.time);
    const declined = Boolean(absence) || (participation.status === 'declined'
      && (!participation.location || participation.location === training.location));
    const otherSelection = participation.status === 'attending' && !selected;
    let stateMarkup = '';
    let iconMarkup = '';
    let buttonLabel = otherSelection ? 'Anmeldung zu diesem Standort ändern' : 'Für dieses Training anmelden';
    let action = 'join';
    let buttonClass = 'calendar-training-action primary';

    if (cancelled) {
      stateMarkup = `<p class="calendar-registration-state declined">× Training abgesagt${selected ? ' · Deine Anmeldung bleibt gespeichert.' : '.'}</p>`;
      iconMarkup = '<span class="calendar-item-icon declined" aria-label="Abgesagt">×</span>';
      buttonLabel = 'Training abgesagt';
      buttonClass = 'calendar-training-action danger';
    } else if (selected) {
      stateMarkup = '<p class="calendar-registration-state">✓ Du bist angemeldet.</p>';
      iconMarkup = '<span class="calendar-item-icon" aria-label="Angemeldet">✓</span>';
      buttonLabel = 'Vom Training abmelden';
      action = 'decline';
      buttonClass = 'calendar-training-action danger';
    } else if (declined) {
      stateMarkup = '<p class="calendar-registration-state declined">× Du bist abgemeldet.</p>';
      iconMarkup = '<span class="calendar-item-icon declined" aria-label="Abgemeldet">×</span>';
      buttonLabel = 'Erneut für dieses Training anmelden';
    }

    const locked = isPast || Boolean(absence) || cancelled;
    if (isPast) buttonLabel = 'Vergangenes Training';
    if (absence) buttonLabel = 'Durch Abwesenheit gesperrt';
    if (cancelled) buttonLabel = 'Training abgesagt';

    return `
      <article class="calendar-training-item${selected && !cancelled ? ' selected-training' : ''}${declined ? ' declined-training' : ''}${cancelled ? ' cancelled-training' : ''}">
        <div>
          <h3 class="calendar-training-location"><i class="location-dot location-${training.color}"></i>${escapeHTML(training.location)}</h3>
          <p>${escapeHTML(training.title || 'Taekwondo-Training')}${training.type === 'special' ? ' · Spezialtraining' : ''}</p>
          <p class="calendar-training-time">${escapeHTML(training.time)}</p>
          ${stateMarkup}
        </div>
        ${iconMarkup}
        <button class="${buttonClass}" type="button" data-calendar-action="${action}" data-date="${dateKey}" data-location="${escapeHTML(training.location)}" data-time="${escapeHTML(training.time)}"${locked ? ' disabled' : ''}>${buttonLabel}</button>
      </article>
    `;
  }).join('');

  calendarDetailContent.innerHTML = `
    ${absenceMarkup}
    <div class="calendar-training-list">${trainingMarkup}</div>
    ${isPast ? '<p class="past-training-note">Vergangene Trainings können eingesehen, aber nicht nachträglich verändert werden.</p>' : ''}
  `;
}

function selectCalendarMonth(year, month) {
  calendarCursor = new Date(year, month, 1);
  selectedCalendarDate = findFirstTrainingInMonth(year, month);
  renderCalendar();
}

previousMonthButton.addEventListener('click', () => {
  selectCalendarMonth(calendarCursor.getFullYear(), calendarCursor.getMonth() - 1);
});

nextMonthButton.addEventListener('click', () => {
  selectCalendarMonth(calendarCursor.getFullYear(), calendarCursor.getMonth() + 1);
});

calendarMonth.addEventListener('change', () => {
  selectCalendarMonth(Number(calendarYear.value), Number(calendarMonth.value));
});

calendarYear.addEventListener('change', () => {
  selectCalendarMonth(Number(calendarYear.value), Number(calendarMonth.value));
});

calendarGrid.addEventListener('click', (event) => {
  const day = event.target.closest('[data-date]');
  if (!day) return;
  selectedCalendarDate = parseDateKey(day.dataset.date);
  renderCalendar();
});

calendarDetailContent.addEventListener('click', (event) => {
  const button = event.target.closest('[data-calendar-action]');
  if (!button || button.disabled) return;

  const state = {
    status: button.dataset.calendarAction === 'join' ? 'attending' : 'declined',
    location: button.dataset.location,
    time: button.dataset.time,
    source: 'manual',
  };
  setParticipation(button.dataset.date, state);
  renderCalendar();

  if (state.status === 'attending') {
    showToast(`Anmeldung für ${state.location} um ${state.time} gespeichert.`);
  } else {
    showToast(`Du bist vom Training in ${state.location} abgemeldet.`);
  }
});

openAbsenceButton.addEventListener('click', () => {
  window.location.hash = '#absences';
});

function renderRegularDayRows() {
  const dayNames = { 1: 'Montag', 3: 'Mittwoch', 4: 'Donnerstag', 5: 'Freitag' };
  regularDaysContainer.innerHTML = Object.entries(dayNames).map(([day, name]) => {
    const locations = TRAINING_SCHEDULE[day]
      .map((training) => training.location)
      .filter((location, index, values) => values.indexOf(location) === index);
    return `
      <div class="regular-day-row" data-regular-day="${day}">
        <label class="regular-day-toggle">
          <input type="checkbox" data-day-enabled="${day}" />
          <span class="custom-check" aria-hidden="true">✓</span>
          <span>${name}</span>
        </label>
        <select data-day-location="${day}" aria-label="Trainingsstandort für ${name}" disabled>
          ${locations.map((location) => `<option value="${escapeHTML(location)}">${escapeHTML(location)}</option>`).join('')}
        </select>
      </div>
    `;
  }).join('');
}

function updateRegularControls() {
  const enabled = regularEnabled.checked;
  regularStart.disabled = !enabled;
  regularEnd.disabled = !enabled;
  regularDaysContainer.querySelectorAll('[data-day-enabled]').forEach((checkbox) => {
    checkbox.disabled = !enabled;
    const select = regularDaysContainer.querySelector(`[data-day-location="${checkbox.dataset.dayEnabled}"]`);
    select.disabled = !enabled || !checkbox.checked;
  });
}

function defaultRegularDates() {
  const start = todayAtMidnight();
  const end = new Date(start);
  end.setFullYear(end.getFullYear() + 1);
  return { start: formatDateKey(start), end: formatDateKey(end) };
}

function populateRegularForm() {
  const defaults = defaultRegularDates();
  const settings = getRegularSettings() || { enabled: false, start: defaults.start, end: defaults.end, days: {} };
  regularEnabled.checked = Boolean(settings.enabled);
  regularStart.value = settings.start || defaults.start;
  regularEnd.value = settings.end || defaults.end;

  regularDaysContainer.querySelectorAll('[data-day-enabled]').forEach((checkbox) => {
    const savedDay = settings.days?.[checkbox.dataset.dayEnabled];
    checkbox.checked = Boolean(savedDay);
    const select = regularDaysContainer.querySelector(`[data-day-location="${checkbox.dataset.dayEnabled}"]`);
    if (savedDay?.location) select.value = savedDay.location;
  });
  updateRegularControls();
}

function applyRegularPlan(settings) {
  const participation = getParticipationMap();
  const todayKey = formatDateKey(todayAtMidnight());

  Object.entries(participation).forEach(([dateKey, state]) => {
    if (state?.source === 'regular' && dateKey >= todayKey) delete participation[dateKey];
  });

  if (settings.enabled) {
    const date = parseDateKey(settings.start);
    const end = parseDateKey(settings.end);
    while (date <= end) {
      const dateKey = formatDateKey(date);
      const plannedDay = settings.days?.[String(date.getDay())];
      if (dateKey >= todayKey && plannedDay && participation[dateKey]?.source !== 'manual') {
        const training = getTrainingsForDate(date).find((item) => item.location === plannedDay.location);
        if (training) {
          participation[dateKey] = {
            status: 'attending',
            location: training.location,
            time: training.time,
            source: 'regular',
            updatedAt: new Date().toISOString(),
          };
        }
      }
      date.setDate(date.getDate() + 1);
    }
  }

  localStorage.setItem(PARTICIPATION_KEY, JSON.stringify(participation));
  if (participation[NEXT_TRAINING_DATE]) {
    localStorage.setItem(TRAINING_KEY, JSON.stringify(participation[NEXT_TRAINING_DATE]));
  } else {
    try {
      const legacy = JSON.parse(localStorage.getItem(TRAINING_KEY));
      if (legacy?.source === 'regular') localStorage.removeItem(TRAINING_KEY);
    } catch {
      localStorage.removeItem(TRAINING_KEY);
    }
  }
}

function initializeAbsenceManagement() {
  if (regularDaysContainer.children.length === 0) renderRegularDayRows();
  populateRegularForm();
  renderPlannedAbsences();
  renderAbsenceHistory();

  if (!absenceStart.value || !absenceEnd.value) {
    const start = todayAtMidnight();
    const end = new Date(start);
    end.setDate(end.getDate() + 7);
    absenceStart.value = formatDateKey(start);
    absenceEnd.value = formatDateKey(end);
  }
}

regularEnabled.addEventListener('change', updateRegularControls);
regularDaysContainer.addEventListener('change', (event) => {
  if (event.target.matches('[data-day-enabled]')) updateRegularControls();
});

regularForm.addEventListener('submit', (event) => {
  event.preventDefault();
  regularError.hidden = true;
  const enabled = regularEnabled.checked;
  const start = regularStart.value;
  const end = regularEnd.value;
  const days = {};

  regularDaysContainer.querySelectorAll('[data-day-enabled]').forEach((checkbox) => {
    if (!checkbox.checked) return;
    const day = checkbox.dataset.dayEnabled;
    const select = regularDaysContainer.querySelector(`[data-day-location="${day}"]`);
    days[day] = { location: select.value };
  });

  if (enabled && (!start || !end || start > end)) {
    regularError.textContent = 'Bitte gib einen gültigen Zeitraum für die regelmässige Teilnahme ein.';
    regularError.hidden = false;
    return;
  }
  if (enabled && Object.keys(days).length === 0) {
    regularError.textContent = 'Bitte wähle mindestens einen regulären Trainingstag aus.';
    regularError.hidden = false;
    return;
  }

  const settings = { enabled, start, end, days, updatedAt: new Date().toISOString() };
  localStorage.setItem(REGULAR_PARTICIPATION_KEY, JSON.stringify(settings));
  applyRegularPlan(settings);
  showToast(enabled ? 'Regelmässige Teilnahme wurde gespeichert.' : 'Automatische Anmeldung wurde deaktiviert.');
});

function absenceOverlaps(start, end, ignoredId = null) {
  return getAbsences().some((absence) => absence.id !== ignoredId && start <= absence.end && end >= absence.start);
}

function resetAbsenceForm() {
  editingAbsenceId = null;
  absenceForm.reset();
  absenceSubmit.textContent = 'Abwesenheit erfassen';
  absenceEditCancel.hidden = true;
  absenceError.hidden = true;
  const start = todayAtMidnight();
  const end = new Date(start);
  end.setDate(end.getDate() + 7);
  absenceStart.value = formatDateKey(start);
  absenceEnd.value = formatDateKey(end);
}

absenceForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const start = absenceStart.value;
  const end = absenceEnd.value;
  absenceError.hidden = true;

  if (!start || !end || start > end) {
    absenceError.textContent = 'Das Enddatum muss am oder nach dem Startdatum liegen.';
    absenceError.hidden = false;
    return;
  }
  if (absenceOverlaps(start, end, editingAbsenceId)) {
    absenceError.textContent = 'Dieser Zeitraum überschneidet sich mit einer bereits geplanten Abwesenheit.';
    absenceError.hidden = false;
    return;
  }

  const absences = getAbsences();
  const record = {
    id: editingAbsenceId || `absence-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`,
    start,
    end,
    reason: absenceReason.value,
    updatedAt: new Date().toISOString(),
  };
  const existingIndex = absences.findIndex((absence) => absence.id === editingAbsenceId);
  if (existingIndex >= 0) absences[existingIndex] = record;
  else absences.push(record);
  saveAbsences(absences);
  resetAbsenceForm();
  renderPlannedAbsences();
  renderAbsenceHistory();
  showToast(existingIndex >= 0 ? 'Abwesenheit wurde aktualisiert.' : 'Abwesenheit wurde erfolgreich registriert.');
});

absenceEditCancel.addEventListener('click', resetAbsenceForm);

function formatDisplayDate(dateKey) {
  return new Intl.DateTimeFormat('de-CH', { day: '2-digit', month: '2-digit', year: 'numeric' }).format(parseDateKey(dateKey));
}

function renderPlannedAbsences() {
  const todayKey = formatDateKey(todayAtMidnight());
  const planned = getAbsences()
    .filter((absence) => absence.end >= todayKey)
    .sort((a, b) => a.start.localeCompare(b.start));

  if (planned.length === 0) {
    plannedAbsenceList.innerHTML = '<div class="empty-list">Keine zukünftigen Abwesenheiten geplant.</div>';
    return;
  }

  plannedAbsenceList.innerHTML = planned.map((absence) => `
    <article class="planned-absence-item">
      <span class="planned-absence-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M9 14l6 6M15 14l-6 6"/></svg></span>
      <div><strong>${formatDisplayDate(absence.start)} – ${formatDisplayDate(absence.end)}</strong><span>${escapeHTML(absence.reason || 'Keine Angabe')}</span></div>
      <div class="planned-absence-actions">
        <button type="button" data-edit-absence="${absence.id}" aria-label="Abwesenheit bearbeiten"><svg viewBox="0 0 24 24"><path d="m4 16-1 5 5-1L19 9l-4-4L4 16Z"/><path d="m13 7 4 4"/></svg></button>
        <button type="button" data-delete-absence="${absence.id}" aria-label="Abwesenheit löschen"><svg viewBox="0 0 24 24"><path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6"/></svg></button>
      </div>
    </article>
  `).join('');
}

plannedAbsenceList.addEventListener('click', (event) => {
  const editButton = event.target.closest('[data-edit-absence]');
  const deleteButton = event.target.closest('[data-delete-absence]');

  if (editButton) {
    const absence = getAbsences().find((item) => item.id === editButton.dataset.editAbsence);
    if (!absence) return;
    editingAbsenceId = absence.id;
    absenceStart.value = absence.start;
    absenceEnd.value = absence.end;
    absenceReason.value = absence.reason || '';
    absenceSubmit.textContent = 'Änderungen speichern';
    absenceEditCancel.hidden = false;
    document.querySelector('#absence-form-card').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  if (deleteButton) {
    const remaining = getAbsences().filter((absence) => absence.id !== deleteButton.dataset.deleteAbsence);
    saveAbsences(remaining);
    if (editingAbsenceId === deleteButton.dataset.deleteAbsence) resetAbsenceForm();
    renderPlannedAbsences();
    renderAbsenceHistory();
    showToast('Abwesenheit wurde gelöscht. Die ursprüngliche Teilnahmeplanung gilt wieder.');
  }
});

function getAbsenceHistory() {
  const todayKey = formatDateKey(todayAtMidnight());
  const entries = [];
  const seen = new Set();

  Object.entries(getParticipationMap()).forEach(([dateKey, state]) => {
    if (dateKey >= todayKey || state?.status !== 'declined') return;
    const key = `${dateKey}-${state.location || 'Kein Standort'}`;
    seen.add(key);
    entries.push({ date: dateKey, location: state.location || 'Kein Standort', status: 'Abgemeldet', demo: false });
  });

  getAbsences().forEach((absence) => {
    let date = parseDateKey(absence.start);
    const yesterday = todayAtMidnight();
    yesterday.setDate(yesterday.getDate() - 1);
    const end = parseDateKey(absence.end < todayKey ? absence.end : formatDateKey(yesterday));
    while (date <= end) {
      const dateKey = formatDateKey(date);
      getTrainingsForDate(date).forEach((training) => {
        const key = `${dateKey}-${training.location}`;
        if (!seen.has(key)) {
          seen.add(key);
          entries.push({ date: dateKey, location: training.location, status: 'Abgemeldet', demo: false });
        }
      });
      date.setDate(date.getDate() + 1);
    }
  });

  if (entries.length === 0) {
    return [
      { date: '2026-12-02', location: 'Pfäffikon', status: 'Abgemeldet', demo: true },
      { date: '2026-11-23', location: 'Frauenfeld', status: 'Abgemeldet', demo: true },
      { date: '2026-11-18', location: 'Turbenthal', status: 'Abgemeldet', demo: true },
      { date: '2026-11-05', location: 'Frauenfeld', status: 'Abgemeldet', demo: true },
    ];
  }
  return entries.sort((a, b) => b.date.localeCompare(a.date));
}

function renderAbsenceHistory() {
  absenceHistoryBody.innerHTML = getAbsenceHistory().map((entry) => `
    <tr><td>${formatDisplayDate(entry.date)}</td><td>${escapeHTML(entry.location)}</td><td>${entry.status}${entry.demo ? '<span class="demo-history-label">DEMO</span>' : ''}</td></tr>
  `).join('');
}

function getNotifications() {
  const saved = localStorage.getItem(NOTIFICATIONS_KEY);
  if (saved === null) {
    localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(DEMO_NOTIFICATIONS));
    return [...DEMO_NOTIFICATIONS];
  }
  try {
    const notifications = JSON.parse(saved);
    return Array.isArray(notifications) ? notifications : [];
  } catch {
    return [];
  }
}

function saveNotifications(notifications) {
  localStorage.setItem(NOTIFICATIONS_KEY, JSON.stringify(notifications));
}

function getNotificationReadStore() {
  try {
    const saved = JSON.parse(localStorage.getItem(NOTIFICATION_READ_KEY));
    return saved && typeof saved === 'object' ? saved : {};
  } catch {
    return {};
  }
}

function ensureInitialNotificationReadStatus(user, notifications) {
  if (!user?.email) return {};
  const store = getNotificationReadStore();
  if (!store[user.email]) {
    store[user.email] = {};
    notifications.slice(2).forEach((notification) => {
      store[user.email][notification.id] = true;
    });
    localStorage.setItem(NOTIFICATION_READ_KEY, JSON.stringify(store));
  }
  return store[user.email];
}

function getMemberNotificationLocations() {
  const settings = getRegularSettings();
  const selectedLocations = Object.values(settings?.days || {})
    .map((entry) => entry?.location)
    .filter(Boolean);
  return selectedLocations.length ? [...new Set(selectedLocations)] : ['Pfäffikon', 'Frauenfeld', 'Turbenthal'];
}

function getRelevantNotifications() {
  const memberLocations = getMemberNotificationLocations();
  return getNotifications()
    .filter((notification) => {
      const targets = Array.isArray(notification.targetLocations)
        ? notification.targetLocations
        : [notification.location || 'Alle Standorte'];
      return targets.includes('Alle Standorte') || targets.some((location) => memberLocations.includes(location));
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

function getNotificationStatus() {
  const user = getCurrentUser();
  const notifications = getRelevantNotifications();
  return {
    notifications,
    readStatus: ensureInitialNotificationReadStatus(user, notifications),
    user,
  };
}

function setNotificationRead(notificationId, isRead = true) {
  const user = getCurrentUser();
  if (!user?.email) return;
  const store = getNotificationReadStore();
  store[user.email] = store[user.email] || {};
  store[user.email][notificationId] = isRead;
  localStorage.setItem(NOTIFICATION_READ_KEY, JSON.stringify(store));
}

function getUnreadNotificationCount() {
  const { notifications, readStatus } = getNotificationStatus();
  return notifications.filter((notification) => !readStatus[notification.id]).length;
}

function updateNotificationIndicators() {
  const unreadCount = getUnreadNotificationCount();
  notificationBadge.textContent = unreadCount > 99 ? '99+' : String(unreadCount);
  notificationBadge.hidden = unreadCount === 0;
  notificationBadge.setAttribute('aria-label', `${unreadCount} ungelesene Mitteilungen`);
  notificationButton.setAttribute('aria-label', unreadCount
    ? `Mitteilungen öffnen, ${unreadCount} ungelesen`
    : 'Mitteilungen öffnen, alles gelesen');
  notificationUnreadSummary.textContent = unreadCount === 1 ? '1 ungelesen' : `${unreadCount} ungelesen`;
  markAllNotificationsRead.disabled = unreadCount === 0;
}

function notificationCategoryClass(category) {
  const categories = {
    'Allgemeine Information': 'general',
    'Trainingsänderung': 'change',
    'Trainingsausfall': 'cancelled',
    'Spezialtraining': 'special',
    'Veranstaltung oder Wettkampf': 'event',
  };
  return categories[category] || 'general';
}

function notificationIcon(category) {
  const icons = {
    'Trainingsänderung': '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/><path d="M12 14v3l2 1"/><circle cx="12" cy="16" r="4"/></svg>',
    'Trainingsausfall': '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18M8 14l8 6M16 14l-8 6"/></svg>',
    'Spezialtraining': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 8c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 4.4 2 2.2-2 4.4-2M2 13c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 4.4 2 2.2-2 4.4-2M2 18c2.2 0 2.2-2 4.4-2s2.2 2 4.4 2 2.2-2 4.4-2 2.2 2 4.4 2 2.2-2 4.4-2"/></svg>',
    'Veranstaltung oder Wettkampf': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 3h8v5a4 4 0 0 1-8 0V3Z"/><path d="M8 5H4v2a4 4 0 0 0 4 4M16 5h4v2a4 4 0 0 1-4 4M12 12v5M8 21h8M9 17h6"/></svg>',
    'Allgemeine Information': '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m3 11 17-6v12L3 11Z"/><path d="M7 12.5V19h4v-5"/></svg>',
  };
  return icons[category] || icons['Allgemeine Information'];
}

function formatNotificationDate(dateKey) {
  return new Intl.DateTimeFormat('de-CH', { day: '2-digit', month: '2-digit', year: 'numeric' })
    .format(parseDateKey(dateKey));
}

function renderNotificationList() {
  const { notifications, readStatus } = getNotificationStatus();
  const visibleNotifications = currentNotificationFilter === 'unread'
    ? notifications.filter((notification) => !readStatus[notification.id])
    : notifications;

  if (visibleNotifications.length === 0) {
    notificationList.innerHTML = `<div class="notification-empty"><strong>Keine ungelesenen Mitteilungen</strong><p>Du bist auf dem aktuellen Stand.</p></div>`;
    updateNotificationIndicators();
    return;
  }

  notificationList.innerHTML = visibleNotifications.map((notification) => {
    const unread = !readStatus[notification.id];
    const categoryClass = notificationCategoryClass(notification.category);
    const targets = Array.isArray(notification.targetLocations)
      ? notification.targetLocations
      : [notification.location || 'Alle Standorte'];
    return `
      <article class="notification-card category-${categoryClass}${unread ? ' is-unread' : ''}" data-notification-id="${escapeHTML(notification.id)}">
        <button class="notification-toggle" type="button" data-notification-toggle aria-expanded="false">
          <span class="notification-card-icon">${notificationIcon(notification.category)}</span>
          <span class="notification-card-heading">
            <span class="notification-category">${escapeHTML(notification.category)}${unread ? '<i class="notification-unread-dot" aria-label="Ungelesen"></i>' : ''}</span>
            <strong>${escapeHTML(notification.title)}</strong>
            <span class="notification-card-meta">${formatNotificationDate(notification.publishedAt)} · ${escapeHTML(targets.join(', '))}</span>
          </span>
          <svg class="notification-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>
        </button>
        <div class="notification-detail" hidden>
          <p>${escapeHTML(notification.body)}</p>
          <dl>
            <div><dt>Absender</dt><dd>${escapeHTML(notification.sender)}</dd></div>
            <div><dt>Standort</dt><dd>${escapeHTML(targets.join(', '))}</dd></div>
          </dl>
        </div>
      </article>
    `;
  }).join('');
  updateNotificationIndicators();
}

function initializeNotificationCenter() {
  getNotifications();
  notificationFilterButtons.forEach((button) => {
    const active = button.dataset.notificationFilter === currentNotificationFilter;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  renderNotificationList();
}

notificationFilterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    currentNotificationFilter = button.dataset.notificationFilter;
    initializeNotificationCenter();
  });
});

notificationList.addEventListener('click', (event) => {
  const toggle = event.target.closest('[data-notification-toggle]');
  if (!toggle) return;
  const card = toggle.closest('.notification-card');
  const detail = card.querySelector('.notification-detail');
  const isOpening = detail.hidden;
  detail.hidden = !isOpening;
  toggle.setAttribute('aria-expanded', String(isOpening));
  card.classList.toggle('is-expanded', isOpening);

  if (isOpening && card.classList.contains('is-unread')) {
    setNotificationRead(card.dataset.notificationId);
    if (currentNotificationFilter === 'unread') {
      renderNotificationList();
      showToast('Mitteilung wurde als gelesen markiert.');
      return;
    }
    card.classList.remove('is-unread');
    card.querySelector('.notification-unread-dot')?.remove();
    updateNotificationIndicators();
  }
});

markAllNotificationsRead.addEventListener('click', () => {
  const { notifications } = getNotificationStatus();
  notifications.forEach((notification) => setNotificationRead(notification.id));
  renderNotificationList();
  showToast('Alle Mitteilungen wurden als gelesen markiert.');
});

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
// Fiktive, schreibgeschützte Mitgliedsdaten für den bestehenden Demo-Account.
const STUDENT_PROFILE_DATA = { first: 'Luca', last: 'Simeon', age: 18, belt: '4. Kup – Blaugurt', beltColor: '#4479b9' };

function renderStudentProfile(user) {
  const profile = STUDENT_PROFILE_DATA;
  const values = {
    first: profile.first, last: profile.last, email: user.email,
    age: `${profile.age} Jahre`, belt: profile.belt,
    name: `${profile.first} ${profile.last}`,
    initials: `${profile.first[0]}${profile.last[0]}`, rank: profile.belt,
  };
  Object.entries(values).forEach(([key, value]) => {
    document.querySelector(`#member-profile-${key}`).textContent = value;
  });
  studentProfile.style.setProperty('--belt-color', profile.beltColor);
}

document.querySelectorAll('[data-student-profile-open]').forEach((button) => {
  button.addEventListener('click', () => {
    closeHeaderPanels();
    window.location.hash = '#profile';
  });
});

// Trainersicht: additive Demo-Verwaltung auf Basis der bestehenden Schülerdaten.
function trainerFormatDate(dateKey, withWeekday = false) {
  return new Intl.DateTimeFormat('de-CH', {
    ...(withWeekday ? { weekday: 'long' } : {}),
    day: '2-digit', month: '2-digit', year: 'numeric',
  }).format(parseDateKey(dateKey));
}

function trainerStatusLabel(status) {
  return status === 'attending' ? 'Angemeldet' : status === 'declined' ? 'Abgemeldet' : 'Offen';
}

function trainerStatusIcon(status) {
  return status === 'attending' ? '✓' : status === 'declined' ? '×' : '○';
}

function getTrainerMemberOverrides() {
  try {
    const saved = JSON.parse(localStorage.getItem(TRAINER_MEMBER_STATUS_KEY));
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

function getTrainerDemoAbsences() {
  const saved = localStorage.getItem(TRAINER_MEMBER_ABSENCE_KEY);
  if (saved === null) {
    const seed = [
      { id: 'demo-absence-sophie', memberId: 'sophie-keller', start: '2026-12-21', end: '2027-01-03', reason: 'Ferien' },
      { id: 'demo-absence-leon', memberId: 'leon-mueller', start: '2027-01-04', end: '2027-01-18', reason: 'Persönliche Gründe' },
    ];
    saveStoredArray(TRAINER_MEMBER_ABSENCE_KEY, seed);
    return seed;
  }
  return getStoredArray(TRAINER_MEMBER_ABSENCE_KEY);
}

function getMemberAbsenceForDate(memberId, dateKey) {
  if (memberId === 'luca-simeon') return getAbsenceForDate(dateKey);
  return getTrainerDemoAbsences().find((entry) => entry.memberId === memberId && dateKey >= entry.start && dateKey <= entry.end) || null;
}

function getTrainerMemberStatus(member, training) {
  if (getMemberAbsenceForDate(member.id, training.date)) return 'declined';
  if (member.id === 'luca-simeon') {
    const state = getParticipationMap()[training.date];
    if (!state) return 'open';
    if (state.status === 'attending') {
      return state.location === training.location && (!state.time || state.time === training.time) ? 'attending' : 'open';
    }
    if (state.status === 'declined' && (!state.location || state.location === training.location)) return 'declined';
    return 'open';
  }
  const overrides = getTrainerMemberOverrides();
  const override = overrides[training.id]?.[member.id];
  if (override) return override;
  const defaults = ['attending', 'attending', 'declined', 'open', 'attending', 'open', 'declined'];
  return defaults[TRAINER_MEMBERS.findIndex((entry) => entry.id === member.id) % defaults.length];
}

function setTrainerMemberStatus(memberId, training, status) {
  if (memberId === 'luca-simeon') {
    setParticipation(training.date, status === 'open'
      ? { status: 'open', location: '' }
      : { status, location: training.location, time: training.time, source: 'trainer' });
    return;
  }
  const overrides = getTrainerMemberOverrides();
  overrides[training.id] = overrides[training.id] || {};
  overrides[training.id][memberId] = status;
  localStorage.setItem(TRAINER_MEMBER_STATUS_KEY, JSON.stringify(overrides));
}

function getTrainerCounts(training) {
  const counts = { attending: 0, declined: 0, open: 0 };
  TRAINER_MEMBERS.forEach((member) => { counts[getTrainerMemberStatus(member, training)] += 1; });
  return counts;
}

function trainerStatsMarkup(counts) {
  return ['attending', 'declined', 'open'].map((status) => `<div class="trainer-stat ${status}"><strong>${counts[status]}</strong><span>${trainerStatusLabel(status)}</span></div>`).join('');
}

function trainerProgressMarkup(counts) {
  const total = Math.max(1, counts.attending + counts.declined + counts.open);
  return ['attending', 'declined', 'open'].map((status) => `<span style="width:${(counts[status] / total) * 100}%"></span>`).join('');
}

function findNextTrainerTraining(location, fromDate = todayAtMidnight()) {
  const cursor = new Date(fromDate);
  for (let index = 0; index < 370; index += 1) {
    const training = getTrainingsForDate(cursor).find((entry) => entry.location === location && !entry.cancelled);
    if (training) return training;
    cursor.setDate(cursor.getDate() + 1);
  }
  return null;
}

function setTrainerSelectedTraining(training) {
  trainerSelectedTraining = training;
  if (training) sessionStorage.setItem(TRAINER_SELECTED_TRAINING_KEY, JSON.stringify(training));
}

function getTrainerSelectedTraining() {
  if (trainerSelectedTraining) {
    const current = getTrainingsForDate(parseDateKey(trainerSelectedTraining.date)).find((entry) => entry.id === trainerSelectedTraining.id);
    if (current) return current;
  }
  try {
    const saved = JSON.parse(sessionStorage.getItem(TRAINER_SELECTED_TRAINING_KEY));
    if (saved?.id && saved?.date) {
      const current = getTrainingsForDate(parseDateKey(saved.date)).find((entry) => entry.id === saved.id);
      if (current) return current;
    }
  } catch { /* leerer Sitzungswert */ }
  return findNextTrainerTraining('Pfäffikon');
}

function initializeTrainerDashboard() {
  const locationSelect = document.querySelector('#trainer-dashboard-location');
  const training = findNextTrainerTraining(locationSelect.value) || findNextTrainerTraining(TRAINER_LOCATIONS[0]);
  if (!training) return;
  setTrainerSelectedTraining(training);
  const date = parseDateKey(training.date);
  const counts = getTrainerCounts(training);
  document.querySelector('#trainer-next-day').textContent = String(date.getDate()).padStart(2, '0');
  document.querySelector('#trainer-next-month-label').textContent = MONTH_NAMES[date.getMonth()].slice(0, 3).toUpperCase();
  document.querySelector('#trainer-next-title').textContent = training.title;
  document.querySelector('#trainer-next-date').textContent = `${trainerFormatDate(training.date, true)} · ${training.time}`;
  document.querySelector('#trainer-next-location-label').textContent = training.location;
  document.querySelector('#trainer-next-location-dot').className = `location-dot location-${training.color}`;
  document.querySelector('#trainer-next-type').textContent = training.type === 'special' ? 'Spezialtraining' : 'Reguläres Training';
  document.querySelector('#trainer-dashboard-stats').innerHTML = trainerStatsMarkup(counts);
  document.querySelector('#trainer-dashboard-progress').innerHTML = trainerProgressMarkup(counts);
  document.querySelector('#trainer-dashboard-group-count').textContent = `${TRAINER_MEMBERS.length} Mitglieder in dieser fiktiven Trainingsgruppe`;
}

document.querySelector('#trainer-dashboard-location').addEventListener('change', initializeTrainerDashboard);
document.querySelector('#trainer-open-participation').addEventListener('click', () => { window.location.hash = '#trainer-participation'; });
document.querySelectorAll('[data-trainer-nav]').forEach((button) => button.addEventListener('click', () => { window.location.hash = `#trainer-${button.dataset.trainerNav}`; }));
document.querySelectorAll('[data-trainer-dashboard]').forEach((button) => button.addEventListener('click', () => { window.location.hash = '#trainer'; }));

function initializeTrainerParticipation() {
  const training = getTrainerSelectedTraining() || findNextTrainerTraining('Pfäffikon');
  if (!training) return;
  setTrainerSelectedTraining(training);
  document.querySelector('#trainer-participation-summary').innerHTML = `<small>Training</small><h2>${escapeHTML(trainerFormatDate(training.date, true))} · ${escapeHTML(training.time)}</h2><p><i class="location-dot location-${training.color}"></i>${escapeHTML(training.location)}${training.type === 'special' ? ' · Spezialtraining' : ''}</p>`;
  renderTrainerParticipation();
}

function renderTrainerParticipation() {
  const training = getTrainerSelectedTraining();
  if (!training) return;
  const counts = getTrainerCounts(training);
  document.querySelector('#trainer-participation-stats').innerHTML = trainerStatsMarkup(counts);
  const search = document.querySelector('#trainer-member-search').value.trim().toLowerCase();
  const visible = TRAINER_MEMBERS.filter((member) => {
    const status = getTrainerMemberStatus(member, training);
    const matchesSearch = `${member.first} ${member.last} ${member.belt}`.toLowerCase().includes(search);
    return matchesSearch && (trainerParticipationFilter === 'all' || trainerParticipationFilter === status);
  });
  document.querySelector('#trainer-member-list').innerHTML = `<div class="trainer-member-header"><span>Name</span><span>Status</span><span>Aktion</span></div>${visible.length ? visible.map((member) => {
    const status = getTrainerMemberStatus(member, training);
    const absence = getMemberAbsenceForDate(member.id, training.date);
    const memberNote = `${escapeHTML(member.belt)}${member.id === 'luca-simeon' ? ' · Demo-Schülerkonto' : ''}${absence ? ' · Längere Abwesenheit' : ''}`;
    const editLabel = absence
      ? `Status von ${escapeHTML(member.first)} ${escapeHTML(member.last)} ist durch eine längere Abwesenheit festgelegt`
      : `Status von ${escapeHTML(member.first)} ${escapeHTML(member.last)} bearbeiten`;
    return `<div class="trainer-member-row"><div><strong>${escapeHTML(member.first)} ${escapeHTML(member.last)}</strong><small>${memberNote}</small></div><span class="trainer-member-status ${status}">${trainerStatusIcon(status)} ${trainerStatusLabel(status)}</span><button class="trainer-edit-status" type="button" data-trainer-member-edit="${member.id}" aria-label="${editLabel}"${absence ? ' disabled title="Längere Abwesenheiten haben Vorrang"' : ''}><svg viewBox="0 0 24 24"><path d="m4 16-1 5 5-1L19 9l-4-4L4 16Z"/><path d="m13 7 4 4"/></svg></button></div>`;
  }).join('') : '<div class="trainer-empty-row">Keine passenden Mitglieder gefunden.</div>'}`;
}

document.querySelector('#trainer-member-search').addEventListener('input', renderTrainerParticipation);
document.querySelectorAll('[data-trainer-status-filter]').forEach((button) => button.addEventListener('click', () => {
  trainerParticipationFilter = button.dataset.trainerStatusFilter;
  document.querySelectorAll('[data-trainer-status-filter]').forEach((entry) => entry.classList.toggle('is-active', entry === button));
  renderTrainerParticipation();
}));
document.querySelector('#trainer-member-list').addEventListener('click', (event) => {
  const button = event.target.closest('[data-trainer-member-edit]');
  if (!button) return;
  trainerEditingMemberId = button.dataset.trainerMemberEdit;
  const member = TRAINER_MEMBERS.find((entry) => entry.id === trainerEditingMemberId);
  document.querySelector('#trainer-status-member').textContent = `${member.first} ${member.last}`;
  document.querySelector('#trainer-status-select').value = getTrainerMemberStatus(member, getTrainerSelectedTraining());
  document.querySelector('#trainer-status-dialog').showModal();
});
document.querySelector('#trainer-status-save').addEventListener('click', (event) => {
  event.preventDefault();
  const training = getTrainerSelectedTraining();
  setTrainerMemberStatus(trainerEditingMemberId, training, document.querySelector('#trainer-status-select').value);
  document.querySelector('#trainer-status-dialog').close();
  renderTrainerParticipation();
  showToast('Teilnahmestatus wurde gespeichert.');
});

function initializeTrainerCalendar() {
  const selected = getTrainerSelectedTraining();
  if (!trainerSelectedDate) trainerSelectedDate = selected ? parseDateKey(selected.date) : findNextTrainingDate();
  if (!trainerCalendarCursor) trainerCalendarCursor = new Date(trainerSelectedDate.getFullYear(), trainerSelectedDate.getMonth(), 1);
  const monthSelect = document.querySelector('#trainer-calendar-month');
  const yearSelect = document.querySelector('#trainer-calendar-year');
  if (!monthSelect.options.length) {
    MONTH_NAMES.forEach((month, index) => monthSelect.add(new Option(month, String(index))));
    for (let year = 2025; year <= 2032; year += 1) yearSelect.add(new Option(String(year), String(year)));
  }
  renderTrainerCalendar();
}

function renderTrainerCalendar() {
  const year = trainerCalendarCursor.getFullYear();
  const month = trainerCalendarCursor.getMonth();
  document.querySelector('#trainer-calendar-month').value = String(month);
  document.querySelector('#trainer-calendar-year').value = String(year);
  const firstWeekday = (new Date(year, month, 1).getDay() + 6) % 7;
  const days = new Date(year, month + 1, 0).getDate();
  const previousDays = new Date(year, month, 0).getDate();
  let markup = '';
  for (let cell = 0; cell < 42; cell += 1) {
    let day; let date; let outside = false;
    if (cell < firstWeekday) { day = previousDays - firstWeekday + cell + 1; date = new Date(year, month - 1, day); outside = true; }
    else if (cell >= firstWeekday + days) { day = cell - firstWeekday - days + 1; date = new Date(year, month + 1, day); outside = true; }
    else { day = cell - firstWeekday + 1; date = new Date(year, month, day); }
    const dateKey = formatDateKey(date);
    const trainings = getTrainingsForDate(date);
    const markers = trainings.map((training) => `${training.type === 'special' ? '<b class="trainer-special-star">☆</b>' : ''}<i class="location-dot location-${training.color}"></i>${training.cancelled ? '<b class="trainer-cancelled-mark">×</b>' : ''}`).join('');
    markup += `<button class="trainer-calendar-day${outside ? ' outside' : ''}${dateKey === formatDateKey(trainerSelectedDate) ? ' selected' : ''}${trainings.some((entry) => entry.cancelled) ? ' cancelled' : ''}" type="button" ${outside ? 'disabled' : `data-trainer-date="${dateKey}"`}><strong>${day}</strong><span class="trainer-calendar-markers">${markers}</span></button>`;
  }
  document.querySelector('#trainer-calendar-grid').innerHTML = markup;
  renderTrainerCalendarDetail();
  renderTrainerUpcomingAbsences();
}

function renderTrainerCalendarDetail() {
  const dateKey = formatDateKey(trainerSelectedDate);
  const trainings = getTrainingsForDate(trainerSelectedDate);
  const container = document.querySelector('#trainer-calendar-detail');
  container.innerHTML = `<h2>${escapeHTML(trainerFormatDate(dateKey, true))}</h2><p>Trainingseinheiten am ausgewählten Tag</p>${trainings.length ? `<div class="trainer-training-admin-list">${trainings.map((training) => {
    const counts = getTrainerCounts(training);
    return `<article class="trainer-training-admin${training.cancelled ? ' cancelled' : ''}"><div class="trainer-training-admin-head"><div><h3><i class="location-dot location-${training.color}"></i>${escapeHTML(training.location)}</h3><p>${escapeHTML(training.title)} · ${escapeHTML(training.time)}</p></div><span class="trainer-tag">${training.type === 'special' ? 'Spezialtraining' : 'Reguläres Training'}</span></div><div class="trainer-stat-grid">${trainerStatsMarkup(counts)}</div><button class="trainer-cancel-training" type="button" data-trainer-cancel="${escapeHTML(training.id)}" ${training.cancelled || isPastDate(trainerSelectedDate) ? 'disabled' : ''}>${training.cancelled ? 'Training ist abgesagt' : isPastDate(trainerSelectedDate) ? 'Vergangenes Training' : 'Training absagen'}</button></article>`;
  }).join('')}</div>` : '<div class="trainer-empty-row">An diesem Tag finden keine Trainings statt.</div>'}`;
}

function renderTrainerUpcomingAbsences() {
  const todayKey = formatDateKey(todayAtMidnight());
  const entries = [
    ...getAbsences().filter((entry) => entry.end >= todayKey).map((entry) => ({ ...entry, memberId: 'luca-simeon' })),
    ...getTrainerDemoAbsences().filter((entry) => entry.end >= todayKey),
  ].sort((a, b) => a.start.localeCompare(b.start));
  document.querySelector('#trainer-upcoming-absences').innerHTML = entries.length ? entries.map((entry) => {
    const member = TRAINER_MEMBERS.find((item) => item.id === entry.memberId);
    return `<div class="trainer-absence-row"><span class="trainer-absence-icon">▣</span><div><strong>${escapeHTML(member ? `${member.first} ${member.last}` : 'Trainingsmitglied')}</strong><span>${formatDisplayDate(entry.start)} – ${formatDisplayDate(entry.end)}${entry.reason ? ` · ${escapeHTML(entry.reason)}` : ''}</span></div></div>`;
  }).join('') : '<div class="trainer-empty-row">Keine bevorstehenden längeren Abwesenheiten.</div>';
}

document.querySelector('#trainer-calendar-grid').addEventListener('click', (event) => {
  const day = event.target.closest('[data-trainer-date]');
  if (!day) return;
  trainerSelectedDate = parseDateKey(day.dataset.trainerDate);
  renderTrainerCalendar();
});
document.querySelector('#trainer-previous-month').addEventListener('click', () => { trainerCalendarCursor = new Date(trainerCalendarCursor.getFullYear(), trainerCalendarCursor.getMonth() - 1, 1); trainerSelectedDate = findFirstTrainingInMonth(trainerCalendarCursor.getFullYear(), trainerCalendarCursor.getMonth()); renderTrainerCalendar(); });
document.querySelector('#trainer-next-month').addEventListener('click', () => { trainerCalendarCursor = new Date(trainerCalendarCursor.getFullYear(), trainerCalendarCursor.getMonth() + 1, 1); trainerSelectedDate = findFirstTrainingInMonth(trainerCalendarCursor.getFullYear(), trainerCalendarCursor.getMonth()); renderTrainerCalendar(); });
document.querySelector('#trainer-calendar-month').addEventListener('change', (event) => { trainerCalendarCursor = new Date(Number(document.querySelector('#trainer-calendar-year').value), Number(event.target.value), 1); trainerSelectedDate = findFirstTrainingInMonth(trainerCalendarCursor.getFullYear(), trainerCalendarCursor.getMonth()); renderTrainerCalendar(); });
document.querySelector('#trainer-calendar-year').addEventListener('change', (event) => { trainerCalendarCursor = new Date(Number(event.target.value), Number(document.querySelector('#trainer-calendar-month').value), 1); trainerSelectedDate = findFirstTrainingInMonth(trainerCalendarCursor.getFullYear(), trainerCalendarCursor.getMonth()); renderTrainerCalendar(); });

document.querySelector('#trainer-create-special').addEventListener('click', () => {
  const date = trainerSelectedDate && !isPastDate(trainerSelectedDate) ? trainerSelectedDate : todayAtMidnight();
  document.querySelector('#trainer-special-date').value = formatDateKey(date);
  document.querySelector('#trainer-special-start').value = '10:00';
  document.querySelector('#trainer-special-end').value = '11:30';
  document.querySelector('#trainer-special-error').hidden = true;
  document.querySelector('#trainer-special-dialog').showModal();
});
document.querySelectorAll('[data-close-special]').forEach((button) => button.addEventListener('click', () => document.querySelector('#trainer-special-dialog').close()));
document.querySelector('#trainer-special-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const title = document.querySelector('#trainer-special-title').value.trim();
  const date = document.querySelector('#trainer-special-date').value;
  const start = document.querySelector('#trainer-special-start').value;
  const end = document.querySelector('#trainer-special-end').value;
  const error = document.querySelector('#trainer-special-error');
  error.hidden = true;
  if (!title || !date || !start || !end || start >= end || parseDateKey(date) < todayAtMidnight()) {
    error.textContent = 'Bitte erfasse einen gültigen zukünftigen Termin mit einer Endzeit nach der Startzeit.';
    error.hidden = false;
    return;
  }
  const special = {
    id: `special-${Date.now().toString(36)}`, title, date, start, end,
    time: `${start}–${end} Uhr`, location: document.querySelector('#trainer-special-location').value,
    equipment: document.querySelector('#trainer-special-equipment').value.trim(),
  };
  const specials = getSpecialTrainings();
  specials.push(special);
  saveStoredArray(SPECIAL_TRAININGS_KEY, specials);
  event.target.reset();
  document.querySelector('#trainer-special-dialog').close();
  trainerSelectedDate = parseDateKey(date);
  trainerCalendarCursor = new Date(trainerSelectedDate.getFullYear(), trainerSelectedDate.getMonth(), 1);
  renderTrainerCalendar();
  showToast('Spezialtraining wurde erstellt und ist im Schülerkalender sichtbar.');
});

document.querySelector('#trainer-calendar-detail').addEventListener('click', (event) => {
  const button = event.target.closest('[data-trainer-cancel]');
  if (!button || button.disabled) return;
  const training = getTrainingsForDate(trainerSelectedDate).find((entry) => entry.id === button.dataset.trainerCancel);
  if (!training) return;
  trainerPendingCancellation = training;
  document.querySelector('#trainer-cancel-description').textContent = `${training.title} am ${trainerFormatDate(training.date)} in ${training.location} (${training.time}). Bestehende Anmeldungen bleiben gespeichert.`;
  document.querySelector('#trainer-cancel-reason').value = '';
  document.querySelector('#trainer-cancel-dialog').showModal();
});

function publishTrainerNotification(notification) {
  const notifications = getNotifications();
  if (!notifications.some((entry) => entry.id === notification.id)) {
    notifications.push(notification);
    saveNotifications(notifications);
  }
}

document.querySelector('#trainer-confirm-cancel').addEventListener('click', (event) => {
  event.preventDefault();
  if (!trainerPendingCancellation || getCancelledTraining(trainerPendingCancellation.id)) return;
  const reason = document.querySelector('#trainer-cancel-reason').value.trim();
  const cancellations = getCancelledTrainings();
  cancellations.push({
    id: `cancel-${Date.now().toString(36)}`,
    trainingId: trainerPendingCancellation.id,
    date: trainerPendingCancellation.date,
    location: trainerPendingCancellation.location,
    time: trainerPendingCancellation.time,
    reason,
    cancelledAt: new Date().toISOString(),
  });
  saveStoredArray(CANCELLED_TRAININGS_KEY, cancellations);
  publishTrainerNotification({
    id: `cancelled-notice-${trainerPendingCancellation.id}`,
    title: `Trainingsausfall in ${trainerPendingCancellation.location}`,
    category: 'Trainingsausfall',
    publishedAt: formatDateKey(todayAtMidnight()),
    sender: `${TRAINER_PROFILE_DATA.first} ${TRAINER_PROFILE_DATA.last}`,
    targetLocations: [trainerPendingCancellation.location],
    body: `Das Training am ${trainerFormatDate(trainerPendingCancellation.date)} um ${trainerPendingCancellation.time} wurde abgesagt.${reason ? ` Grund: ${reason}.` : ''} Bestehende Anmeldungen bleiben gespeichert; es sind keine weiteren Anmeldungen möglich.`,
  });
  document.querySelector('#trainer-cancel-dialog').close();
  trainerPendingCancellation = null;
  renderTrainerCalendar();
  showToast('Training wurde abgesagt und die Mitteilung veröffentlicht.');
});

function trainerMessageDraft() {
  const equipment = document.querySelector('#trainer-message-equipment').value.trim();
  const body = document.querySelector('#trainer-message-body').value.trim();
  return {
    title: document.querySelector('#trainer-message-title').value.trim(),
    category: document.querySelector('#trainer-message-category').value,
    target: document.querySelector('#trainer-message-target').value,
    equipment,
    body: `${body}${equipment ? `\n\nBenötigte Ausrüstung: ${equipment}` : ''}`,
  };
}

function validateTrainerMessage(draft) {
  const error = document.querySelector('#trainer-message-error');
  error.hidden = true;
  if (!draft.title || !document.querySelector('#trainer-message-body').value.trim()) {
    error.textContent = 'Bitte erfasse einen Titel und einen Mitteilungstext.';
    error.hidden = false;
    return false;
  }
  return true;
}

function initializeTrainerNotifications() {
  renderTrainerPublishedNotifications();
}

function renderTrainerPublishedNotifications() {
  const notifications = getNotifications().sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
  document.querySelector('#trainer-published-list').innerHTML = notifications.length ? notifications.map((notification) => `<article class="trainer-published-item"><span class="notification-category">${escapeHTML(notification.category)}</span><h3>${escapeHTML(notification.title)}</h3><small>${formatNotificationDate(notification.publishedAt)} · ${escapeHTML((notification.targetLocations || ['Alle Standorte']).join(', '))} · ${escapeHTML(notification.sender)}</small><p>${escapeHTML(notification.body)}</p></article>`).join('') : '<div class="trainer-empty-row">Noch keine Mitteilungen veröffentlicht.</div>';
}

document.querySelector('#trainer-message-preview').addEventListener('click', () => {
  const draft = trainerMessageDraft();
  if (!validateTrainerMessage(draft)) return;
  document.querySelector('#trainer-message-preview-content').innerHTML = `<span class="notification-category">${escapeHTML(draft.category)}</span><h2>${escapeHTML(draft.title)}</h2><p>${escapeHTML(draft.body)}</p><small>Empfänger: ${escapeHTML(draft.target)}</small>`;
  document.querySelector('#trainer-message-preview-dialog').showModal();
});
document.querySelector('#trainer-message-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const draft = trainerMessageDraft();
  if (!validateTrainerMessage(draft)) return;
  publishTrainerNotification({
    id: `trainer-notice-${Date.now().toString(36)}`,
    title: draft.title,
    category: draft.category,
    publishedAt: formatDateKey(todayAtMidnight()),
    sender: `${TRAINER_PROFILE_DATA.first} ${TRAINER_PROFILE_DATA.last}`,
    targetLocations: [draft.target],
    body: draft.body,
    equipment: draft.equipment,
  });
  event.target.reset();
  renderTrainerPublishedNotifications();
  showToast('Mitteilung wurde veröffentlicht und an betroffene Mitglieder verteilt.');
});

window.addEventListener('hashchange', renderRoute);

renderRoute();
