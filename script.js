// Navigation is the only enhancement; all content and links work without JavaScript.
const links = [...document.querySelectorAll('nav a')];
const sections = links.map(link => document.querySelector(link.hash));

function markCurrentSection() {
  const offset = document.querySelector('header').offsetHeight + 40;
  let active = 0;
  sections.forEach((section, index) => {
    if (section.getBoundingClientRect().top <= offset) active = index;
  });
  if (links[active].hasAttribute('aria-current')) return;
  links.forEach(link => link.removeAttribute('aria-current'));
  links[active].setAttribute('aria-current', 'location');
}

markCurrentSection();
window.addEventListener('scroll', markCurrentSection, { passive: true });
window.addEventListener('resize', markCurrentSection);
