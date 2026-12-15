/* Theme and mobile navigation only. No dependencies or dynamic content fetches. */
(() => {
  const root = document.documentElement;
  const media = matchMedia('(prefers-color-scheme: dark)');
  const themeButton = document.getElementById('theme-toggle');
  const symbol = document.getElementById('theme-symbol');
  const current = () => root.dataset.theme || (media.matches ? 'dark' : 'light');
  function updateThemeButton() {
    const dark = current() === 'dark';
    symbol.textContent = dark ? '☀' : '☾';
    themeButton.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    themeButton.title = themeButton.getAttribute('aria-label');
  }
  updateThemeButton();
  themeButton.addEventListener('click', () => {
    root.dataset.theme = current() === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem('portfolio-theme', root.dataset.theme); } catch (_) {}
    updateThemeButton();
  });
  media.addEventListener?.('change', updateThemeButton);
  const menu = document.getElementById('menu-toggle');
  const nav = document.getElementById('navigation');
  function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded','false'); }
  menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded',String(open)); });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click',closeMenu));
  document.addEventListener('keydown', e => { if(e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } });
  document.getElementById('year').textContent = new Date().getFullYear();
})();
