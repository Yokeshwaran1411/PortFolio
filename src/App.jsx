import React, { useEffect } from 'react';
import ScrollProgress from './components/ScrollProgress';
import Scanlines from './components/Scanlines';
import CursorGlow from './components/CursorGlow';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Journey from './components/Journey';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Process from './components/Process';
import Contact from './components/Contact';
import RollingStats from './components/RollingStats';
import Footer from './components/Footer';
import ViewerCounter from './components/ViewerCounter';

export default function App() {
  useEffect(() => {
    // Intersection observer for reveal animations on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px 0px -20px 0px' }
    );

    const observeReveals = () => {
      const revealElements = document.querySelectorAll('.reveal:not(.in)');
      revealElements.forEach((el) => observer.observe(el));
    };

    observeReveals();

    const mutationObserver = new MutationObserver(() => {
      observeReveals();
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <>
      <ScrollProgress />
      <Scanlines />
      <CursorGlow />
      <Navbar />
      <main id="home">
        <Hero />
        <About />
        <Journey />
        <TechStack />
        <Projects />
        <Certifications />
        {/* <Process /> */}
        <Contact />
        <RollingStats />
      </main>
      <Footer />
      <ViewerCounter />
    </>
  );
}
