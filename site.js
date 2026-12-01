/* Theme preference only. The research pages remain readable without JavaScript. */
(() => {
  'use strict';
  const root = document.documentElement;
  const buttons = Array.from(document.querySelectorAll('[data-theme-toggle]'));
  if (!buttons.length) return;
  const key = 'conversation-agent-theme';
  const preference = window.matchMedia('(prefers-color-scheme: dark)');
  let chosen = null;
  try {
    const saved = localStorage.getItem(key);
    if (saved === 'light' || saved === 'dark') chosen = saved;
  } catch (_) { /* Storage is optional. */ }
  const apply = () => {
    const current = chosen || (preference.matches ? 'dark' : 'light');
    root.dataset.theme = current;
    const next = current === 'dark' ? 'light' : 'dark';
    buttons.forEach(button => {
      button.hidden = false;
      button.textContent = next === 'dark' ? 'Dark theme' : 'Light theme';
      button.setAttribute('aria-label', `Switch to ${next} theme`);
    });
  };
  buttons.forEach(button => button.addEventListener('click', () => {
    chosen = root.dataset.theme === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(key, chosen); } catch (_) { /* Keep the session choice. */ }
    apply();
  }));
  preference.addEventListener('change', () => { if (chosen === null) apply(); });
  apply();
})();
