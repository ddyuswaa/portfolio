import { useLayoutEffect } from 'react';
import Hero from '../components/Hero';
import Skills from '../components/Skills';
import About from './About';
import Projects from './Projects';
import GitHub from './GitHub';
import Contact from './Contact';

const REVEAL_SELECTOR = [
  '#main-content .section-heading',
  '#main-content .about-lead',
  '#main-content .experience-note',
  '#main-content .skill-group',
  '#main-content .project-card',
  '#main-content .github-summary',
  '#main-content .github-state',
  '#main-content .contact-layout > div',
  '#main-content .contact-list',
].join(', ');

export default function Home() {
  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const getTargets = () => [...document.querySelectorAll(REVEAL_SELECTOR)];

    const revealAll = () => {
      getTargets().forEach((el) => {
        el.classList.add('is-visible');
        el.dataset.revealBound = 'true';
      });
    };

    if (prefersReducedMotion || !('IntersectionObserver' in window)) {
      revealAll();
      return undefined;
    }

    let observer;
    let fallbackTimer;

    const bindTargets = () => {
      const targets = getTargets().filter((el) => el.dataset.revealBound !== 'true');
      if (!targets.length) return;

      const siblingCounts = new WeakMap();
      targets.forEach((el) => {
        const parent = el.parentElement;
        const siblingIndex = parent ? (siblingCounts.get(parent) ?? 0) : 0;
        if (parent) siblingCounts.set(parent, siblingIndex + 1);

        const delayMs = Math.min(siblingIndex * 65, 325);
        el.style.setProperty('--reveal-delay', `${delayMs}ms`);
        el.dataset.revealBound = 'true';
        el.classList.add('reveal-pending');
        observer?.observe(el);
      });
    };

    try {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });

      bindTargets();
      fallbackTimer = window.setTimeout(revealAll, 2400);
    } catch {
      revealAll();
    }

    const handleRefresh = () => {
      bindTargets();
    };
    window.addEventListener('portfolio:reveal-refresh', handleRefresh);

    return () => {
      window.clearTimeout(fallbackTimer);
      window.removeEventListener('portfolio:reveal-refresh', handleRefresh);
      observer?.disconnect();
    };
  }, []);

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <GitHub />
      <Contact />
    </>
  );
}
