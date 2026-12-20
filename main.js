// Make new-tab behaviour clear on hover and to screen readers.
for (const link of document.querySelectorAll('nav a[target="_blank"]')) {
  const label = link.getAttribute('aria-label') + ' (opens in a new tab)';
  link.title = label;
  link.setAttribute('aria-label', label);
}

const countdown = document.querySelector('#countdown');
const digits = countdown.querySelectorAll('b');
const clock = document.querySelector('#clock');
const deadline = Date.parse(document.querySelector('#return time').dateTime);
const abuja = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Africa/Lagos', hourCycle: 'h23',
  hour: '2-digit', minute: '2-digit', second: '2-digit'
});

function updateTime() {
  const now = Date.now();
  clock.textContent = abuja.format(now) + ' WAT';
  clock.dateTime = new Date(now).toISOString();
  const left = Math.ceil((deadline - now) / 1000);
  countdown.hidden = left <= 0;
  document.querySelector('#return').hidden = left <= 0;
  if (left <= 0) return;

  const units = [Math.floor(left / 86400), Math.floor(left / 3600) % 24, Math.floor(left / 60) % 60, left % 60];
  units.forEach((value, i) => {
    const next = String(value).padStart(2, '0');
    if (digits[i].textContent === next) return;
    digits[i].textContent = next;
    if (digits[i].animate && matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      digits[i].animate([{opacity: 0.45}, {opacity: 1}], 300);
    }
  });
}
updateTime();
setInterval(updateTime, 1000);
document.addEventListener('visibilitychange', updateTime);
