/* Ovládání osobní části ročenky. */
(() => {
  'use strict';
  const copyButton = document.querySelector('[data-copy-discord]');
  const copyFeedback = document.querySelector('.copy-feedback');
  const name = window.SITE_CONFIG.discordUsername;
  copyButton.hidden = false;
  copyButton.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(name);
      copyFeedback.textContent = `Discord zkopírován: ${name}`;
    } catch {
      copyFeedback.textContent = `Zkopíruj jméno ručně: ${name}`;
    }
  });

  const clock = document.getElementById('portfolio-clock');
  const pragueTime = new Intl.DateTimeFormat('cs-CZ', {
    timeZone: 'Europe/Prague', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  });
  let clockTimer;
  function updateClock() {
    clearTimeout(clockTimer);
    const now = new Date();
    clock.dateTime = now.toISOString();
    clock.textContent = pragueTime.format(now);
    clockTimer = setTimeout(updateClock, 60_000 - now.getTime() % 60_000);
  }
  updateClock();
  document.querySelectorAll('[data-portfolio-live]').forEach(element => { element.hidden = false; });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) updateClock(); });

  const calmButton = document.getElementById('calm-toggle');
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const storage = window.siteStorage;
  let userCalm = storage.get('borik-calm') === 'true';
  function updateMotion() {
    const calm = reducedMotion.matches || userCalm;
    document.documentElement.toggleAttribute('data-calm', calm);
    calmButton.setAttribute('aria-pressed', String(calm));
    calmButton.disabled = reducedMotion.matches;
    calmButton.textContent = reducedMotion.matches ? 'Klidný režim (systém)' : 'Klidný režim';
  }
  updateMotion();
  calmButton.hidden = false;
  calmButton.addEventListener('click', () => {
    userCalm = !userCalm;
    storage.set('borik-calm', String(userCalm));
    updateMotion();
  });
  reducedMotion.addEventListener('change', updateMotion);
})();
