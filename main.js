'use strict';
document.documentElement.classList.add('js');
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
function closeMenu() {
  navigation.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded', 'false');
}
menuButton.addEventListener('click', () => {
  const open = menuButton.getAttribute('aria-expanded') !== 'true';
  menuButton.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
});
navigation.addEventListener('click', event => {
  if (event.target.closest('a')) closeMenu();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menuButton.focus();
  }
});

// Each gallery button owns its thumbnail, full-size URL and caption.
const photos = [...document.querySelectorAll('.gallery-item')];
const lightbox = document.querySelector('#lightbox');
const lightboxImage = document.querySelector('#lightbox-image');
const caption = document.querySelector('#lightbox-caption');
let photoIndex = 0;
function showPhoto(index) {
  photoIndex = (index + photos.length) % photos.length;
  const photo = photos[photoIndex];
  lightboxImage.src = photo.dataset.full;
  lightboxImage.alt = photo.querySelector('img').alt;
  caption.textContent = `${photoIndex + 1} / ${photos.length} · ${photo.dataset.caption}`;
}
photos.forEach((photo, index) => photo.addEventListener('click', () => {
  showPhoto(index);
  lightbox.showModal();
  document.body.classList.add('modal-open');
}));
document.querySelector('#lightbox-close').addEventListener('click', () => lightbox.close());
document.querySelector('#lightbox-prev').addEventListener('click', () => showPhoto(photoIndex - 1));
document.querySelector('#lightbox-next').addEventListener('click', () => showPhoto(photoIndex + 1));
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(photoIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) {
    const box = lightbox.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) lightbox.close();
  }
});
lightbox.addEventListener('close', () => {
  document.body.classList.remove('modal-open');
  photos[photoIndex].focus();
});

const form = document.querySelector('#rsvp-form');
const status = document.querySelector('#form-status');
const attendanceFields = document.querySelector('#attendance-fields');
function updateAttendance() {
  const declined = form.elements.attending.value === 'no';
  attendanceFields.hidden = declined;
  attendanceFields.querySelectorAll('input, select').forEach(field => { field.disabled = declined; });
}
form.addEventListener('change', updateAttendance);
form.addEventListener('input', () => {
  status.textContent = '';
  form.elements.fullName.setCustomValidity('');
});
// RSVPs are emailed to the couple through FormSubmit (a static-site form relay).
// The address is assembled at runtime so it never appears as plain text in the page.
const RSVP_ENDPOINT = `https://formsubmit.co/ajax/${['choe.kristie4', 'gmail.com'].join('@')}`;
async function submitRsvp(payload) {
  const response = await fetch(RSVP_ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      _subject: `Wedding RSVP: ${payload.fullName} (${payload.attending ? 'attending' : 'not attending'})`,
      _template: 'table',
      _replyto: payload.email,
      Name: payload.fullName,
      Email: payload.email,
      Attending: payload.attending ? 'Joyfully accepts' : 'Regretfully declines',
      Guests: payload.guests,
      Meal: payload.meal ?? '-',
      'Dietary restrictions': payload.dietary || '-',
      Message: payload.message || '-'
    })
  });
  const data = await response.json().catch(() => ({}));
  return { sent: response.ok && String(data.success) === 'true' };
}
const thanks = document.querySelector('#rsvp-thanks');
const submitButton = form.querySelector('[type=submit]');
const submitLabel = submitButton.querySelector('.button-label');
function setSending(sending) {
  submitButton.disabled = sending;
  submitButton.classList.toggle('is-sending', sending);
  submitButton.setAttribute('aria-busy', String(sending));
  submitLabel.textContent = sending ? 'Sending…' : 'Send RSVP';
}
function showThanks(payload) {
  const firstName = payload.fullName.split(/\s+/)[0];
  document.querySelector('#thanks-title').textContent = `Thank you, ${firstName}!`;
  document.querySelector('#thanks-text').textContent = payload.attending
    ? `Your RSVP for ${payload.guests} ${payload.guests === 1 ? 'guest' : 'guests'} is on its way to us. We can’t wait to celebrate with you in Seoul.`
    : 'Your reply is on its way to us. We’ll miss you, and we’re so grateful you let us know.';
  form.hidden = true;
  thanks.hidden = false;
  thanks.scrollIntoView({ behavior: 'smooth', block: 'center' });
  thanks.focus({ preventScroll: true });
}
document.querySelector('#rsvp-again').addEventListener('click', () => {
  form.reset();
  updateAttendance();
  status.textContent = '';
  thanks.hidden = true;
  form.hidden = false;
  form.elements.fullName.focus();
});
form.addEventListener('submit', async event => {
  event.preventDefault();
  const fullName = form.elements.fullName;
  fullName.setCustomValidity(fullName.value.trim() ? '' : 'Please enter your full name.');
  if (!form.reportValidity()) return;
  const values = new FormData(form);
  const attending = values.get('attending') === 'yes';
  const payload = {
    fullName: values.get('fullName').trim(),
    email: values.get('email').trim(),
    attending,
    guests: attending ? Number(values.get('guests')) : 0,
    meal: attending ? values.get('meal') : null,
    dietary: values.get('dietary').trim(),
    message: values.get('message').trim()
  };
  status.textContent = '';
  setSending(true);
  let sent = false;
  try {
    sent = (await submitRsvp(payload)).sent;
  } catch {
    sent = false;
  } finally {
    setSending(false);
  }
  if (sent) showThanks(payload);
  else status.textContent = 'Sorry, your RSVP didn’t go through. Please check your connection and try again in a moment.';
});
updateAttendance();

// Start the uploaded song automatically where browser policy permits.
(() => {
  const music = document.querySelector('#wedding-music');
  const control = document.querySelector('.music-control');
  const toggle = document.querySelector('#music-toggle');
  const label = document.querySelector('#music-label');
  const message = document.querySelector('#music-status');
  if (!music || !control || !toggle) return;
  control.hidden = false;
  music.volume = 0.65;
  let userStopped = false;
  let hasStarted = false;
  function render() {
    const playing = !music.paused;
    toggle.setAttribute('aria-pressed', String(playing));
    toggle.setAttribute('aria-label', playing ? 'Pause wedding music' : 'Play wedding music');
    toggle.title = playing ? 'Pause music' : 'Play music';
    label.textContent = playing ? 'Music on' : 'Music off';
  }
  async function start() {
    if (userStopped || document.hidden) return;
    try {
      await music.play();
      if (userStopped) music.pause();
      else message.textContent = '';
    } catch (error) {
      // A blocked autoplay stays quiet: the next natural interaction retries it.
      if (error.name !== 'NotAllowedError' && error.name !== 'AbortError') {
        message.textContent = 'Music is temporarily unavailable.';
      }
    }
    render();
  }
  function firstInteraction(event) {
    if (userStopped || hasStarted || event.target.closest?.('.music-control, audio')) return;
    if (event.type === 'keydown' && (event.ctrlKey || event.metaKey || event.altKey || ['Shift', 'Control', 'Alt', 'Meta', 'Escape'].includes(event.key))) return;
    start();
  }
  toggle.addEventListener('click', () => {
    if (!music.paused) {
      userStopped = true;
      music.pause();
    } else {
      userStopped = false;
      start();
    }
    render();
  });
  music.addEventListener('playing', () => {
    hasStarted = true;
    userStopped = false;
    message.textContent = '';
    render();
  });
  music.addEventListener('play', render);
  music.addEventListener('pause', () => {
    if (hasStarted) userStopped = true;
    render();
  });
  music.addEventListener('error', () => {
    render();
    message.textContent = 'Music is temporarily unavailable.';
  });
  for (const type of ['click', 'pointerup', 'touchend', 'keydown']) {
    document.addEventListener(type, firstInteraction, { passive: true });
  }
  music.addEventListener('canplay', () => {
    if (!hasStarted && !userStopped) start();
  });
  window.addEventListener('pageshow', () => {
    if (!hasStarted && !userStopped) start();
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && !hasStarted && !userStopped) start();
  });
  render();
  start();
})();

// Fade sections in as they scroll into view.
(() => {
  const sections = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    sections.forEach(section => section.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  sections.forEach(section => observer.observe(section));
})();

// Countdown to 4:00 PM KST, June 12, 2027.
(() => {
  const fields = {
    days: document.querySelector('[data-cd="days"]'),
    hours: document.querySelector('[data-cd="hours"]'),
    minutes: document.querySelector('[data-cd="minutes"]')
  };
  if (!fields.days) return;
  const target = Date.parse('2027-06-12T16:00:00+09:00');
  function tick() {
    const left = Math.max(0, target - Date.now());
    const minutes = Math.floor(left / 60000);
    fields.days.textContent = Math.floor(minutes / 1440);
    fields.hours.textContent = Math.floor(minutes / 60) % 24;
    fields.minutes.textContent = minutes % 60;
  }
  tick();
  setInterval(tick, 30000);
})();
