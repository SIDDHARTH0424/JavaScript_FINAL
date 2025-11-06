import { format, log } from './helper.js';

// Function to start a countdown timer
export function start(duration, el) {
  let t = duration;
  const id = setInterval(function () {
    el.textContent = 'Next session starts in ' + format(t);
    if (t < 60) el.style.color = 'red'; else el.style.color = '';
    t = t - 1;
    if (t < 0) {
      clearInterval(id);
      el.style.color = '';
      el.textContent = 'Session Started!';
      log('countdown done');
    }
  }, 1000);
  return id;
}

// Function to highlight the currently active session
export function highlight() {
  const items = document.querySelectorAll('.session');
  const h = new Date().getHours();
  items.forEach(function (el) {
    const hour = parseInt(el.dataset.time.split(':')[0], 10);
    if (hour === h) el.classList.add('active'); else el.classList.remove('active');
  });
}


