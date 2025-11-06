import { log, to12 } from './helper.js';

// Function to change background color and font size based on screen size
export function onResize() {
  if (window.innerWidth < 600) {
    document.body.style.background = '';
  } else {
    document.body.style.background = '';
  }
  if (window.innerWidth < 500) {
    document.body.style.fontSize = '14px';
  } else {
    document.body.style.fontSize = '16px';
  }
}

// Function to add dynamic behavior (event delegation)
export function bind() {
  const box = document.getElementById('sessions');
  box.addEventListener('click', function (e) {
    if (e.target.classList && e.target.classList.contains('session')) {
      document.querySelectorAll('.session').forEach(function (el) { el.style.background = ''; });
      e.target.style.background = 'yellow';
      alert('You selected: ' + e.target.textContent);
    }
  });
}

// Initialize the Add Session button behavior
export function initAdd() {
  const btn = document.getElementById('addSessionBtn');
  const box = document.getElementById('sessions');
  if (!btn || !box) return;
  btn.addEventListener('click', function () {
    const title = prompt('Enter session title:', 'New Topic');
    if (title === null) return;
    const timeStr = prompt('Enter session time (HH:MM, 24h):', '12:00');
    if (timeStr === null) return;
    const ok = /^\d{2}:\d{2}$/.test(timeStr);
    if (!ok) { alert('Invalid time format. Use HH:MM.'); return; }
    const div = document.createElement('div');
    div.className = 'session';
    div.dataset.time = timeStr;
    div.textContent = title + ' - ' + to12(timeStr);
    box.appendChild(div);
    log('added ' + title + ' at ' + timeStr);
  });
}


