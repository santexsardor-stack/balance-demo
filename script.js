'use strict';

const menuButton = document.getElementById('menu-toggle');
const navigation = document.getElementById('main-nav');
const mobile = window.matchMedia('(max-width: 42rem)');

function setMenu(open) {
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => {
  setMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

navigation.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
  if (mobile.matches && event.target.closest('a[href^="#"]')) setMenu(false);
  // Native anchor navigation preserves the hash, history, and focus destination.
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && mobile.matches && menuButton.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuButton.focus();
  }
});

mobile.addEventListener('change', () => {
  const focused = document.activeElement;
  setMenu(false);
  if (mobile.matches && navigation.contains(focused)) menuButton.focus();
  if (!mobile.matches && focused === menuButton) navigation.querySelector('a').focus();
});

menuButton.hidden = false;
