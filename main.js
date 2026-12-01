const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) {
      if (!isIntersecting) continue;

      observer.unobserve(target);
      if (reducedMotion.matches) continue;

      target.animate(
        [{ opacity: 0.25, transform: 'translateY(18px)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: 480, easing: 'ease-out' },
      );
    }
  }, { threshold: 0.12 });

  const sections = document.querySelectorAll('.services .section-head, .card, .about .section-head, .contact .section-head');
  sections.forEach((section) => observer.observe(section));
}
