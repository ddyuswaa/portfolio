import { useLayoutEffect } from 'react';
import Hero from '../components/Hero';
import Skills from '../components/Skills';
import About from './About';
import Projects from './Projects';
import Contact from './Contact';

export default function Home() {
  useLayoutEffect(() => {
    const sections = [...document.querySelectorAll('#main-content > section:not(#home)')];
    if (!sections.length) return undefined;

    const revealAll = () => sections.forEach((section) => section.classList.add('is-visible'));
    if (!('IntersectionObserver' in window)) {
      revealAll();
      return undefined;
    }

    let observer;
    let fallbackTimer;
    try {
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -8% 0px' });

      sections.forEach((section) => {
        section.classList.add('reveal-pending');
        observer.observe(section);
      });
      fallbackTimer = window.setTimeout(revealAll, 2400);
    } catch {
      revealAll();
    }

    return () => {
      window.clearTimeout(fallbackTimer);
      observer?.disconnect();
    };
  }, []);

  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Contact />
    </>
  );
}
