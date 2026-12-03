(() => {
  const main = document.querySelector('main.account-page');
  if (!main) return;

  const revealTargets = [];
  const hasAnswerContent = (node) => Boolean(node.querySelector('p, ul, ol, article, table, a, details'));

  const finishImmediately = () => {
    revealTargets.forEach((target) => target.classList.add('sc-qa-centered', 'sc-qa-moving-left', 'sc-qa-left', 'sc-qa-line', 'sc-qa-visible'));
  };

  main.querySelectorAll('section').forEach((section) => {
    const sectionName = typeof section.className === 'string' ? section.className.toLowerCase() : '';
    if (/intro|hero|faq|questions/.test(sectionName)) return;

    if (section.classList.contains('lp-section')) {
      const heading = section.querySelector(':scope > .lp-section-heading');
      if (!heading) return;
      const answer = document.createElement('div');
      answer.className = 'sc-qa-answer';
      const answerTrack = document.createElement('div');
      answerTrack.className = 'sc-qa-answer-track';
      while (heading.nextSibling) answerTrack.append(heading.nextSibling);
      answer.append(answerTrack);
      const prompt = document.createElement('div');
      prompt.className = 'sc-qa-prompt';
      prompt.append(heading);
      const layout = document.createElement('div');
      layout.className = 'sc-qa-layout';
      layout.style.setProperty('--sc-qa-center-offset', `${layout.clientWidth / 2}px`);
      layout.append(prompt, answer);
      section.append(layout);
      section.classList.add('sc-qa-section', 'sc-qa-legal', 'sc-qa-prepared');
      heading.classList.add('sc-qa-question');
      revealTargets.push(section);
      return;
    }

    const candidates = [...section.querySelectorAll('div[class*="grid"], div[class*="layout"]')];
    const layout = candidates.find((candidate) => {
      const children = [...candidate.children];
      if (children.length < 2) return false;
      const headingIndex = children.findIndex((child) => child.querySelector('h2'));
      return headingIndex >= 0 && children.slice(headingIndex + 1).some(hasAnswerContent);
    });
    if (!layout) return;

    const children = [...layout.children];
    const headingIndex = children.findIndex((child) => child.querySelector('h2'));
    const heading = children[headingIndex];
    const answerNode = children.slice(headingIndex + 1).find(hasAnswerContent);
    if (!heading || !answerNode) return;

    layout.classList.add('sc-qa-layout');
    layout.style.setProperty('--sc-qa-center-offset', `${layout.clientWidth / 2}px`);
    heading.classList.add('sc-qa-question');
    const answer = document.createElement('div');
    answer.className = 'sc-qa-answer';
    const answerTrack = document.createElement('div');
    answerTrack.className = 'sc-qa-answer-track';
    layout.insertBefore(answer, answerNode);
    answerTrack.append(answerNode);
    answer.append(answerTrack);
    const prompt = document.createElement('div');
    prompt.className = 'sc-qa-prompt';
    prompt.append(heading);
    layout.prepend(prompt);
    section.classList.add('sc-qa-section', 'sc-qa-prepared');
    revealTargets.push(section);
  });

  if (!revealTargets.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    finishImmediately();
    return;
  }

  const updateCenterOffsets = () => revealTargets.forEach((section) => {
    section.querySelectorAll('.sc-qa-layout').forEach((layout) => {
      layout.style.setProperty('--sc-qa-center-offset', `${layout.clientWidth / 2}px`);
    });
  });
  updateCenterOffsets();
  window.addEventListener('resize', updateCenterOffsets, { passive: true });

  const startReveal = (section) => {
    if (section.classList.contains('sc-qa-centered')) return;
    section.classList.add('sc-qa-centered');
    const question = section.querySelector('.sc-qa-question');
    if (!question) {
      section.classList.add('sc-qa-moving-left', 'sc-qa-left', 'sc-qa-line', 'sc-qa-visible');
      return;
    }

    // Wait for the centered pose to paint before starting the travel. Then
    // sequence the divider and answer off real transition events, not timers.
    requestAnimationFrame(() => requestAnimationFrame(() => {
      let travelFinished = false;
      const finishTravel = () => {
        if (travelFinished) return;
        travelFinished = true;
        section.classList.add('sc-qa-left', 'sc-qa-line');
        window.setTimeout(() => section.classList.add('sc-qa-visible'), 70);
      };
      const onTravelEnd = (event) => {
        if (event.target !== question || event.propertyName !== 'transform') return;
        question.removeEventListener('transitionend', onTravelEnd);
        finishTravel();
      };

      question.addEventListener('transitionend', onTravelEnd);
      section.classList.add('sc-qa-moving-left');
      // Mobile keeps the question in place, and reduced/overridden transitions
      // may emit no transitionend; this fallback keeps the sequence complete.
      const travelFallback = window.matchMedia('(max-width: 760px)').matches ? 110 : 700;
      window.setTimeout(finishTravel, travelFallback);
    }));
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const section = entry.target;
      const sectionHeight = entry.boundingClientRect.height;
      const triggerRatio = sectionHeight <= window.innerHeight ? 0.82 : 0.35;
      if (entry.isIntersecting && entry.intersectionRatio >= triggerRatio) {
        observer.unobserve(section);
        startReveal(section);
      }
    });
  }, { threshold: [0, 0.35, 0.82], rootMargin: '0px' });

  revealTargets.forEach((target) => observer.observe(target));
})();
