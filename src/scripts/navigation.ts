const root = document.documentElement;
const theme = document.querySelector<HTMLButtonElement>('.theme')!;
const header = document.querySelector<HTMLElement>('.site-head')!;
const menu = header.querySelector<HTMLButtonElement>('.menu')!;
const nav = header.querySelector('nav')!;

function displayTheme() {
  const night = root.dataset.theme === 'night';
  theme.setAttribute('aria-pressed', String(night));
  theme.title = night ? 'Switch to day' : 'Switch to night';
  document.querySelector('meta[name="theme-color"]')!.setAttribute('content', night ? '#060f26' : '#fffcf5');
}
displayTheme();
theme.addEventListener('click', () => {
  root.dataset.theme = root.dataset.theme === 'night' ? 'day' : 'night';
  displayTheme();
  try { localStorage.setItem('compass-theme', root.dataset.theme); } catch {}
});

function toggleMenu(open: boolean) {
  menu.setAttribute('aria-expanded', String(open));
  nav.toggleAttribute('data-open', open);
}
menu.addEventListener('click', event => {
  const open = !nav.hasAttribute('data-open');
  toggleMenu(open);
  if (open && event.detail === 0) nav.querySelector('a')?.focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target as Node)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.hasAttribute('data-open')) {
    toggleMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget as Node)) toggleMenu(false);
});
matchMedia('(max-width: 820px)').addEventListener('change', () => toggleMenu(false));

// Only home uses in-page navigation. Keep the active link in sync while scrolling.
const sections = Array.from(nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')).map(link => ({
  link, section: document.querySelector<HTMLElement>(link.hash)!,
}));
let active = sections[0];
function updateHeader() {
  const next = sections.filter(item => item.section.getBoundingClientRect().top <= header.offsetHeight + 60).pop() ?? sections[0];
  if (active !== next) {
    active.link.removeAttribute('aria-current');
    next.link.setAttribute('aria-current', 'location');
    active = next;
  }
}
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });
window.addEventListener('resize', updateHeader);
