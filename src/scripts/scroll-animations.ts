// IntersectionObserver for scroll-triggered animations
// Usage: add data-animate="fade-in-up" or data-animate="fade-in" to any element
// For stagger: add data-animate-stagger to parent

function initScrollAnimations(): void {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) {
    // Still reveal elements immediately for accessibility
    const elements = document.querySelectorAll('[data-animate], [data-animate-stagger] > *');
    elements.forEach((el: Element) => {
      const htmlEl = el as HTMLElement;
      htmlEl.style.opacity = '1';
      htmlEl.style.transform = 'none';
    });
    return;
  }

  const observer = new IntersectionObserver((entries: IntersectionObserverEntry[]) => {
    entries.forEach((entry: IntersectionObserverEntry) => {
      if (entry.isIntersecting) {
        const el = entry.target as HTMLElement;
        const animation = el.dataset.animate;
        if (animation) {
          el.classList.add(`animate-${animation}`);
        }
        observer.unobserve(el);
      }
    });
  }, {
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1,
  });

  // Observe elements with data-animate
  document.querySelectorAll('[data-animate]').forEach((el: Element) => observer.observe(el));

  // Observe children of data-animate-stagger containers
  document.querySelectorAll('[data-animate-stagger] > *').forEach((el: Element) => {
    const htmlEl = el as HTMLElement;
    htmlEl.dataset.animate = 'fade-in-up';
    observer.observe(htmlEl);
  });
}

// Initialize on page load
document.addEventListener('astro:page-load', initScrollAnimations);

// Also run immediately for any elements already in view
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initScrollAnimations);
} else {
  initScrollAnimations();
}