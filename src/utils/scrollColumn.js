// The page scrolls inside the shell's content column (.main-content). An #anchor jump or
// scrollIntoView() would also scroll <html>, whose `overflow: hidden` only hides its scroll bar:
// the header went off the top and a blank strip showed at the bottom. Only the column scrolls.
const scrollBehavior = () => (window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

export const scrollColumnTo = (element, offset = 0, behavior = scrollBehavior()) => {
  const column = element.closest('.main-content');
  if (!column) {
    element.scrollIntoView({ behavior, block: 'start' });
    return;
  }
  const top = element.getBoundingClientRect().top - column.getBoundingClientRect().top + column.scrollTop - offset;
  column.scrollTo({ top: Math.max(0, top), behavior });
};
