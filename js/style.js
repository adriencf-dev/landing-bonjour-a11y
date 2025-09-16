console.log('JS chargé avec succès');

window.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const themeLabel  = document.getElementById('themeLabel');
  const themeIcon   = document.getElementById('themeIcon');
  const storageKey  = 'hty_theme';

  function applyTheme(theme){
    const isDark = theme === 'dark';
    root.setAttribute('data-theme', isDark ? 'dark' : 'light');
    if (themeToggle){
      themeToggle.setAttribute('aria-pressed', isDark ? 'true' : 'false');
      themeToggle.title = isDark ? 'Thème sombre activé' : 'Thème clair activé';
      themeToggle.setAttribute('aria-label', isDark ? 'Basculer en thème clair' : 'Basculer en thème sombre');
    }
    if (themeLabel) themeLabel.textContent = themeToggle?.getAttribute('aria-label') || '';
    if (themeIcon)  themeIcon.textContent  = isDark ? '🌙' : '☀️';

  }

  const saved = localStorage.getItem(storageKey);
  applyTheme(saved === 'dark' || saved === 'light' ? saved : 'light');

  if (themeToggle){
    themeToggle.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem(storageKey, next);
    });
  }

  const nav   = document.querySelector('nav[aria-label]');
  const links = nav ? [...nav.querySelectorAll('a')] : [];
  function updateAriaCurrent(){
    if (!links.length) return;
    const hash = window.location.hash || '#features';
    links.forEach(a => {
      if (a.getAttribute('href') === hash) a.setAttribute('aria-current','page');
      else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('hashchange', updateAriaCurrent);
  updateAriaCurrent();

  const startBtn = document.getElementById('startBtn');
  const mood     = document.getElementById('mood');
  if (startBtn && mood){
    startBtn.setAttribute('role','button');
    startBtn.setAttribute('aria-pressed','false');
    startBtn.addEventListener('click', () => {
      const pressed = startBtn.getAttribute('aria-pressed') === 'true';
      startBtn.setAttribute('aria-pressed', String(!pressed));
      mood.textContent = pressed
        ? 'Ambiance : apaisée, claire, inclusive.'
        : 'Ambiance : mode calme activé (contrastes adoucis, ombres réduites).';
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', ()=>{
      const id = a.getAttribute('href').slice(1);
      const target = document.getElementById(id);
      if (target){
        setTimeout(()=>{ target.setAttribute('tabindex','-1'); target.focus({preventScroll:true}); },150);
      }
    });
  });
});
