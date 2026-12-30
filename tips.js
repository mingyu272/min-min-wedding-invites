'use strict';
// Travel tips are saved in the couple's own Google Sheet through an Apps Script web app.
// Paste that web app's address (it ends in /exec) between the quotes.
const TIPS_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzjlTOhP_q_YWgePup2GRzqBNkK_kPfEoSvUxQEOi-x9E3ggAXB0FBaO7kMP-Lh6iqj0A/exec';

(() => {
  const message = siteLanguage.message;
  function keepLanguage() {
    document.querySelectorAll('[data-keep-lang]').forEach(link => {
      const [address, hash] = link.getAttribute('href').split('#');
      const page = address.split('?')[0] + (siteLanguage.current === 'en' ? '?lang=en' : '');
      link.setAttribute('href', hash ? `${page}#${hash}` : page);
    });
  }
  document.addEventListener('site-language', keepLanguage);
  keepLanguage();

  const form = document.querySelector('#tip-form');
  if (form) {
    const button = form.querySelector('[type=submit]');
    const label = button.querySelector('.button-label');
    const status = document.querySelector('#tip-status');
    const setSending = sending => {
      button.disabled = sending;
      button.classList.toggle('is-sending', sending);
      label.textContent = message(sending ? 'tips.sending' : 'tips.send');
    };
    form.addEventListener('input', () => { status.textContent = ''; });
    document.addEventListener('site-language', () => {
      status.textContent = '';
      setSending(button.disabled);
    });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      status.textContent = '';
      setSending(true);
      try {
        // A plain-text body keeps this a simple request, which Apps Script requires.
        const response = await fetch(TIPS_ENDPOINT, { method: 'POST', body: JSON.stringify(Object.fromEntries(new FormData(form))) });
        const result = await response.json();
        if (!TIPS_ENDPOINT || !result.ok) throw new Error('Tip not saved');
        form.reset();
        window.location.href = `tips.html?thanks=1${siteLanguage.current === 'en' ? '&lang=en' : ''}`;
      } catch {
        status.textContent = message('tips.sendError');
      } finally {
        setSending(false);
      }
    });
  }

  const list = document.querySelector('#tips-list');
  if (!list) return;
  const note = document.querySelector('#tips-message');
  const notice = document.querySelector('#tips-notice');
  const thanked = new URLSearchParams(window.location.search).has('thanks');
  let state = 'loading';
  let tips = [];
  function add(parent, tag, className, text) {
    const element = document.createElement(tag);
    element.className = className;
    element.textContent = text;
    parent.append(element);
  }
  function render() {
    notice.hidden = !thanked;
    notice.textContent = message('tips.thanks');
    note.hidden = state === 'ready' && tips.length > 0;
    note.textContent = message(state === 'loading' ? 'tips.loading' : state === 'error' ? 'tips.loadError' : 'tips.empty');
    list.replaceChildren(...tips.map(tip => {
      const item = document.createElement('li');
      const kind = ['food', 'sight'].includes(tip.kind) ? tip.kind : 'other';
      const translated = siteLanguage.current === 'en' && tip.tipEn;
      add(item, 'span', 'tip-kind', message(`tips.${kind}`));
      add(item, 'h2', 'tip-place', translated && tip.placeEn && tip.placeEn !== tip.place ? `${tip.placeEn} · ${tip.place}` : tip.place);
      add(item, 'p', 'tip-text', translated ? tip.tipEn : tip.tip);
      if (translated) add(item, 'p', 'tip-original', `${message('tips.original')} ${tip.tip}`);
      if (tip.nickname) add(item, 'p', 'tip-author', `${message('tips.by')} ${tip.nickname}`);
      return item;
    }));
  }
  document.addEventListener('site-language', render);
  render();
  fetch(TIPS_ENDPOINT || 'tips-not-connected')
    .then(response => response.json())
    .then(result => { tips = result.tips; state = 'ready'; })
    .catch(() => { state = 'error'; })
    .finally(render);
})();
