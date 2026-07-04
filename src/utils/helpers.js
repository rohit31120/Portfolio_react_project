/**
 * Smoothly scroll to a section by id, accounting for the sticky navbar height.
 */
export function scrollToSection(id, offset = 72) {
  const el = document.querySelector(id);
  if (!el) return;
  const top = el.getBoundingClientRect().top + window.pageYOffset - offset;
  window.scrollTo({ top, behavior: 'smooth' });
}

/**
 * Debounce a function call — used for scroll/resize listeners.
 */
export function debounce(fn, delay = 150) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}
