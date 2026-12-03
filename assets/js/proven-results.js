/**
 * SUCCEEDCAPITAL BROKERAGE - PROVEN RESULTS SMOOTH COUNTER
 * Smooth requestAnimationFrame animation for destination numbers
 */

(function () {
  'use strict';

  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  function animateCounter(el) {
    const target = parseFloat(el.getAttribute('data-target'));
    if (isNaN(target)) return;

    const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
    const duration = parseInt(el.getAttribute('data-duration') || '2200', 10);
    const startValue = 0;
    const startTime = performance.now();

    function update(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easeOutQuart(progress);
      const currentValue = startValue + (target - startValue) * easedProgress;

      el.textContent = currentValue.toFixed(decimals);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        el.textContent = target.toFixed(decimals);
      }
    }

    requestAnimationFrame(update);
  }

  function initProvenCounters() {
    const sections = document.querySelectorAll('.proven-results-section');
    if (!sections.length) return;

    sections.forEach((section) => {
      let hasAnimated = false;

      const observer = new IntersectionObserver(
        (entries, obs) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !hasAnimated) {
              hasAnimated = true;
              obs.unobserve(entry.target);

              // Animate all counters inside this section
              const counters = section.querySelectorAll('.proven-counter');
              counters.forEach((counter) => {
                animateCounter(counter);
              });
            }
          });
        },
        {
          threshold: 0.12,
          rootMargin: '0px 0px -30px 0px'
        }
      );

      observer.observe(section);
    });
  }

  // Run on load or immediately if DOM is already ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initProvenCounters);
  } else {
    initProvenCounters();
  }

  // Expose globally
  window.initProvenCounters = initProvenCounters;
})();
