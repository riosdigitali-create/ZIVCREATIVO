const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const motion = document.querySelector('#motion');
const header = document.querySelector('.bridge');
const menu = header.querySelector('.nav-toggle');
const compact = matchMedia('(max-width: 960px)');

window.zivScrollMetrics = () => ({
  top: scrollY,
  max: Math.max(1, document.documentElement.scrollHeight - innerHeight),
  height: innerHeight
});

function showMenu(open) {
  header.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
}
menu.addEventListener('click', () => showMenu(!header.classList.contains('open')));
document.addEventListener('click', event => {
  if (!header.contains(event.target) || event.target.closest('a')) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('open')) {
    showMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) showMenu(false);
});
compact.addEventListener('change', () => showMenu(false));

const progress = document.querySelector('#progress');
const links = [...header.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));
function updatePage() {
  const {top, max} = window.zivScrollMetrics();
  progress.style.transform = 'scaleX(' + Math.min(1, top / max) + ')';
  const current = sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .4);
  links.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updatePage, {passive: true});
window.addEventListener('resize', updatePage);
new ResizeObserver(updatePage).observe(document.querySelector('main'));
updatePage();

function pause(paused) {
  document.body.classList.toggle('paused', paused);
  motion.textContent = paused ? 'Activar movimiento' : 'Pausar movimiento';
  motion.setAttribute('aria-pressed', String(paused));
}
pause(reduced.matches);
reduced.addEventListener('change', () => pause(reduced.matches));
motion.addEventListener('click', () => pause(!document.body.classList.contains('paused')));

function replay() {
  if (reduced.matches) return;
  pause(false);
  document.querySelectorAll('.stars').forEach(layer => {
    layer.getAnimations().forEach(animation => { animation.currentTime = 0; });
  });
}
document.querySelector('.watch').addEventListener('click', replay);
document.querySelector('#launch-replay').addEventListener('click', replay);

for (const container of document.querySelectorAll('.hero, footer')) {
  const layer = document.createElement('div');
  layer.className = 'stars';
  layer.setAttribute('aria-hidden', 'true');
  for (let i = 0; i < 76; i++) {
    const dot = document.createElement('i');
    dot.style.left = Math.random() * 100 + '%';
    dot.style.top = Math.random() * 100 + '%';
    layer.append(dot);
  }
  container.prepend(layer);
}
