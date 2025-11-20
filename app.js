const seatLayout = [
  // F — стримерская
  { id: 1, label: '1', zone: 'F', type: 'pc', row: 6, col: 3 },
  { id: 2, label: '2', zone: 'F', type: 'pc', row: 6, col: 4 },
  { id: 3, label: '3', zone: 'F', type: 'pc', row: 6, col: 5 },
  { id: 4, label: '4', zone: 'F', type: 'pc', row: 7, col: 3 },
  { id: 5, label: '5', zone: 'F', type: 'pc', row: 7, col: 4 },
  { id: 6, label: '6', zone: 'F', type: 'pc', row: 7, col: 5 },
  // W — PlayStation 2
  { id: 7, label: 'PS 1', zone: 'W', type: 'ps', row: 3, col: 2 },
  { id: 8, label: 'PS 2', zone: 'W', type: 'ps', row: 2, col: 2 },
  // E — турнирная зона
  { id: 9, label: '7', zone: 'E', type: 'pc', row: 2, col: 5 },
  { id: 10, label: '8', zone: 'E', type: 'pc', row: 2, col: 6 },
  { id: 11, label: '9', zone: 'E', type: 'pc', row: 2, col: 7 },
  { id: 12, label: '10', zone: 'E', type: 'pc', row: 2, col: 8 },
  { id: 13, label: '11', zone: 'E', type: 'pc', row: 3, col: 5 },
  { id: 14, label: '12', zone: 'E', type: 'pc', row: 3, col: 6 },
  { id: 15, label: '13', zone: 'E', type: 'pc', row: 3, col: 7 },
  { id: 16, label: '14', zone: 'E', type: 'pc', row: 3, col: 8 },
  // Центральные столы
  { id: 17, label: '15', zone: 'R', type: 'pc', row: 2, col: 9 },
  { id: 18, label: '16', zone: 'R', type: 'pc', row: 2, col: 10 },
  // R — дуэли
  { id: 19, label: '17', zone: 'R', type: 'pc', row: 3, col: 9 },
  { id: 20, label: '18', zone: 'R', type: 'pc', row: 3, col: 10 },
  { id: 21, label: '19', zone: 'R', type: 'pc', row: 4, col: 9 },
  { id: 22, label: '20', zone: 'R', type: 'pc', row: 4, col: 10 },
  // N — тактическая
  { id: 23, label: '21', zone: 'N', type: 'pc', row: 5, col: 9 },
  { id: 24, label: '22', zone: 'N', type: 'pc', row: 5, col: 10 },
  { id: 25, label: '23', zone: 'N', type: 'pc', row: 6, col: 9 },
  { id: 26, label: '24', zone: 'N', type: 'pc', row: 6, col: 10 },
  // T — шутеры
  { id: 27, label: '25', zone: 'T', type: 'pc', row: 2, col: 12 },
  { id: 28, label: '26', zone: 'T', type: 'pc', row: 2, col: 13 },
  { id: 29, label: '27', zone: 'T', type: 'pc', row: 3, col: 12 },
  { id: 30, label: '28', zone: 'T', type: 'pc', row: 3, col: 13 },
  { id: 31, label: '29', zone: 'T', type: 'pc', row: 4, col: 13 },
  // L — правая нижняя зона
  { id: 32, label: '30', zone: 'L', type: 'pc', row: 7, col: 11 },
  { id: 33, label: '31', zone: 'L', type: 'pc', row: 7, col: 12 },
  { id: 34, label: '32', zone: 'L', type: 'pc', row: 7, col: 13 },
  { id: 35, label: '33', zone: 'L', type: 'pc', row: 8, col: 11 },
  { id: 36, label: '34', zone: 'L', type: 'pc', row: 8, col: 12 },
  // Q — VIP остров
  { id: 37, label: '35', zone: 'Q', type: 'vip', row: 7, col: 7 },
  { id: 38, label: '36', zone: 'Q', type: 'vip', row: 7, col: 8 },
  { id: 39, label: '37', zone: 'Q', type: 'vip', row: 8, col: 7 },
  { id: 40, label: '38', zone: 'Q', type: 'vip', row: 8, col: 8 },
];

const zoneBlocks = [
  { zone: 'W', label: 'PS двойки', type: 'ps', rows: [2, 4], cols: [2, 4] },
  { zone: 'F', label: 'Стримерская', type: 'pc', rows: [6, 8], cols: [3, 6] },
  { zone: 'E', label: 'Турнирная', type: 'pc', rows: [2, 4], cols: [5, 9] },
  { zone: 'R', label: 'Дуэли', type: 'pc', rows: [2, 5], cols: [9, 11] },
  { zone: 'N', label: 'Тактическая', type: 'pc', rows: [5, 7], cols: [9, 11] },
  { zone: 'T', label: 'Шутеры', type: 'pc', rows: [2, 5], cols: [12, 14] },
  { zone: 'L', label: 'Правая группа', type: 'pc', rows: [7, 9], cols: [11, 14] },
  { zone: 'Q', label: 'VIP остров', type: 'vip', rows: [7, 9], cols: [7, 9] },
];

const storageKey = 'night-city-bookings';
const mapEl = document.getElementById('map');
const bookingForm = document.getElementById('bookingForm');
const selectedSeatEl = document.getElementById('selectedSeat');
const messageEl = document.getElementById('formMessage');
const bookingListEl = document.getElementById('bookingList');
const filterDateEl = document.getElementById('filterDate');
const filterZoneEl = document.getElementById('filterZone');
const statFreeEl = document.getElementById('statFree');

let selectedSeatId = null;
let seatButtons = new Map();

const sampleBookings = [
  {
    id: crypto.randomUUID(),
    seatId: 21,
    date: today(0),
    time: '18:00',
    duration: 120,
    name: 'K1dFlash',
    phone: '+79990000001',
    comment: 'CS2 микс',
  },
  {
    id: crypto.randomUUID(),
    seatId: 33,
    date: today(0),
    time: '20:00',
    duration: 180,
    name: 'Mira',
    phone: '+79990000002',
    comment: 'Турнирная тренировка',
  },
  {
    id: crypto.randomUUID(),
    seatId: 29,
    date: today(1),
    time: '16:30',
    duration: 120,
    name: 'ConsoleBro',
    phone: '+79990000003',
    comment: 'FIFA',
  },
];

let bookings = loadBookings();

init();

function init() {
  createMap();
  initForm();
  bindScrollButtons();
  renderBookings();
  updateSeatStates();
  updateStats();
}

function loadBookings() {
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored) {
      return JSON.parse(stored);
    }
    localStorage.setItem(storageKey, JSON.stringify(sampleBookings));
    return [...sampleBookings];
  } catch (err) {
    console.warn('localStorage недоступен, работаем в памяти');
    return [...sampleBookings];
  }
}

function persistBookings() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(bookings));
  } catch (err) {
    console.warn('Не удалось сохранить брони', err);
  }
}

function today(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

function createMap() {
  renderZones();
  renderSeats();
}

function renderZones() {
  const fragment = document.createDocumentFragment();
  zoneBlocks.forEach((block) => {
    const zoneEl = document.createElement('div');
    zoneEl.className = `map-zone map-zone--${block.type}`;
    zoneEl.dataset.zone = block.zone;
    zoneEl.style.gridColumn = `${block.cols[0]} / ${block.cols[1]}`;
    zoneEl.style.gridRow = `${block.rows[0]} / ${block.rows[1]}`;
    zoneEl.innerHTML = `<span>${block.zone} · ${block.label}</span>`;
    fragment.appendChild(zoneEl);
  });
  mapEl.appendChild(fragment);
}

function renderSeats() {
  seatLayout.forEach((seat) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `seat seat--${seat.type}`;
    btn.textContent = seat.label;
    btn.dataset.seatId = seat.id;
    btn.dataset.zone = seat.zone;
    btn.style.gridColumn = seat.col;
    btn.style.gridRow = seat.row;
    btn.addEventListener('click', () => handleSeatSelect(seat.id));
    mapEl.appendChild(btn);
    seatButtons.set(seat.id, btn);
  });
}

function initForm() {
  setFormDefaults();
  bookingForm.addEventListener('submit', handleSubmit);
  ['date', 'time', 'duration'].forEach((name) => {
    bookingForm[name].addEventListener('change', () => {
      updateSeatStates();
      updateStats();
      renderBookings();
    });
  });
  filterDateEl.value = today();
  filterDateEl.addEventListener('change', renderBookings);
  filterZoneEl.addEventListener('change', renderBookings);
}

function setFormDefaults() {
  if (!bookingForm.date.value) bookingForm.date.value = today();
  if (!bookingForm.time.value) bookingForm.time.value = '18:00';
}

function handleSeatSelect(seatId) {
  const seatBtn = seatButtons.get(seatId);
  if (seatBtn?.classList.contains('seat--booked')) {
    flashMessage('Это место занято на выбранное время', true);
    return;
  }
  selectedSeatId = seatId;
  seatButtons.forEach((btn) => btn.classList.remove('seat--selected'));
  seatBtn.classList.add('seat--selected');
  const seat = seatLayout.find((s) => s.id === seatId);
  const type = seat.type === 'pc' ? 'PC' : seat.type === 'ps' ? 'PlayStation' : 'VIP';
  selectedSeatEl.textContent = `№${seat.label} · зона ${seat.zone} (${type})`;
  messageEl.textContent = '';
}

function handleSubmit(event) {
  event.preventDefault();
  const formData = new FormData(bookingForm);
  if (!selectedSeatId) {
    flashMessage('Сначала выберите место на карте', true);
    return;
  }

  const booking = {
    id: crypto.randomUUID(),
    seatId: selectedSeatId,
    date: formData.get('date'),
    time: formData.get('time'),
    duration: Number(formData.get('duration')),
    name: formData.get('name').trim(),
    phone: formData.get('phone').trim(),
    comment: formData.get('comment').trim(),
  };

  if (isSeatBooked(booking, bookings)) {
    flashMessage('Выбранное время уже занято, попробуйте другое окно', true);
    return;
  }

  bookings.push(booking);
  bookings.sort(sortBookings);
  persistBookings();
  renderBookings();
  updateSeatStates();
  updateStats();
  flashMessage('Бронь сохранена! Оператор свяжется с вами для подтверждения.', false);
  bookingForm.reset();
  setFormDefaults();
  updateSeatStates();
  updateStats();
  selectedSeatEl.textContent = 'Пока не выбрано';
  selectedSeatId = null;
  seatButtons.forEach((btn) => btn.classList.remove('seat--selected'));
}

function sortBookings(a, b) {
  if (a.date === b.date) {
    return a.time.localeCompare(b.time);
  }
  return a.date.localeCompare(b.date);
}

function updateSeatStates() {
  const date = bookingForm.date.value;
  const time = bookingForm.time.value;
  const duration = Number(bookingForm.duration.value);
  seatLayout.forEach((seat) => {
    const btn = seatButtons.get(seat.id);
    btn.classList.remove('seat--booked');
    btn.disabled = false;
    if (date && time && duration) {
      const booking = { seatId: seat.id, date, time, duration };
      if (isSeatBooked(booking, bookings)) {
        btn.classList.add('seat--booked');
        btn.disabled = true;
        if (selectedSeatId === seat.id) {
          selectedSeatId = null;
          selectedSeatEl.textContent = 'Пока не выбрано';
        }
      }
    }
  });
}

function isSeatBooked(candidate, list) {
  return list.some((booking) => {
    if (booking.seatId !== candidate.seatId) return false;
    if (booking.date !== candidate.date) return false;
    const [start, end] = getWindow(candidate.time, candidate.duration);
    const [bStart, bEnd] = getWindow(booking.time, booking.duration);
    return windowsOverlap(start, end, bStart, bEnd);
  });
}

function getWindow(time, duration) {
  const [hours, minutes] = time.split(':').map(Number);
  const start = hours * 60 + minutes;
  return [start, start + duration];
}

function windowsOverlap(start, end, otherStart, otherEnd) {
  return Math.max(start, otherStart) < Math.min(end, otherEnd);
}

function flashMessage(text, isError) {
  messageEl.textContent = text;
  messageEl.style.color = isError ? 'var(--danger)' : 'var(--accent)';
}

function renderBookings() {
  const dateFilter = filterDateEl.value;
  const zoneFilter = filterZoneEl.value;
  bookingListEl.innerHTML = '';
  const filtered = bookings.filter((booking) => {
    if (dateFilter && booking.date !== dateFilter) return false;
    if (zoneFilter && zoneFilter !== 'all') {
      const seat = seatLayout.find((s) => s.id === booking.seatId);
      return seat?.zone === zoneFilter;
    }
    return true;
  });

  if (!filtered.length) {
    bookingListEl.innerHTML = '<p class="muted">Нет броней по выбранным фильтрам.</p>';
    return;
  }

  const template = document.getElementById('bookingCard');
  filtered.sort(sortBookings).forEach((booking) => {
    const seat = seatLayout.find((s) => s.id === booking.seatId);
    const clone = template.content.cloneNode(true);
    clone.querySelector('[data-seat]').textContent = seat.label;
    clone.querySelector('[data-zone]').textContent = `Зона ${seat.zone}`;
    clone.querySelector('[data-time]').textContent = `${formatTimeRange(booking.time, booking.duration)} · ${booking.date}`;
    clone.querySelector('[data-user]').textContent = booking.name;
    clone.querySelector('[data-meta]').textContent = booking.comment || booking.phone;
    bookingListEl.appendChild(clone);
  });
}

function formatTimeRange(time, duration) {
  const [start, end] = getWindow(time, duration);
  return `${minutesToTime(start)} – ${minutesToTime(end)}`;
}

function minutesToTime(total) {
  const hours = Math.floor(total / 60)
    .toString()
    .padStart(2, '0');
  const minutes = (total % 60).toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

function updateStats() {
  const date = bookingForm.date.value;
  const time = bookingForm.time.value;
  const duration = Number(bookingForm.duration.value);
  if (!date || !time) {
    statFreeEl.textContent = seatLayout.length;
    return;
  }
  const freeCount = seatLayout.filter((seat) =>
    !isSeatBooked({ seatId: seat.id, date, time, duration }, bookings)
  ).length;
  statFreeEl.textContent = freeCount;
}

function bindScrollButtons() {
  document.querySelectorAll('[data-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.scroll;
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}
