export function scrollToTarget(target: string | HTMLElement | number, immediate = false) {
  if (typeof window === 'undefined') return;
  const el = typeof target === 'string' ? document.getElementById(target) : target;
  if (el == null) return;
  const behavior: ScrollBehavior = immediate ? 'auto' : 'smooth';
  if (typeof el === 'number') window.scrollTo({ top: el, behavior });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 72, behavior });
}
