import { useEffect, useRef, useState } from 'react';
import { BlessingsSection } from './components/BlessingsSection';
import { CountdownSection } from './components/CountdownSection';
import { EventsSection } from './components/EventsSection';
import { FamiliesSection } from './components/FamiliesSection';
import { FloatingDock } from './components/FloatingDock';
import { GaneshSection } from './components/GaneshSection';
import { GoldDustCanvas } from './components/GoldDustCanvas';
import { HeroSection } from './components/HeroSection';
import { LocationSection } from './components/LocationSection';
import { SvgSprites } from './components/SvgSprites';
import { WeddingGate } from './components/WeddingGate';
import { WEDDING } from './data/wedding';
import { createMusicController, type MusicController } from './utils/music';

function checkAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

function checkReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function App() {
  const autostart = checkAutostart();
  const [reducedMotion] = useState(checkReducedMotion);
  const [gateOpen, setGateOpen] = useState(autostart);
  const [gateDone, setGateDone] = useState(autostart);
  const [dockVisible, setDockVisible] = useState(autostart);
  const [musicOn, setMusicOn] = useState(false);

  const musicRef = useRef<MusicController | null>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add('js');
    if (!autostart) {
      html.classList.add('locked');
    } else {
      html.classList.remove('locked');
    }

    const controller = createMusicController(WEDDING.music.src, WEDDING.music.volume);
    musicRef.current = controller;

    return () => {
      html.classList.remove('locked');
      timersRef.current.forEach((id) => window.clearTimeout(id));
      timersRef.current = [];
      controller.destroy();
      musicRef.current = null;
    };
  }, [autostart]);

  useEffect(() => {
    const syncVisibility = () => {
      document.documentElement.classList.toggle('page-paused', document.hidden);
    };
    syncVisibility();
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      document.removeEventListener('visibilitychange', syncVisibility);
      document.documentElement.classList.remove('page-paused');
    };
  }, []);

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll('.rv, .rv-img'));
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('in'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.08 },
    );

    elements.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    let ticking = false;

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        ticking = false;
        const hero = document.getElementById('top');
        const y = window.scrollY || document.documentElement.scrollTop || 0;
        if (hero && y < hero.offsetHeight * 1.3) {
          document.documentElement.style.setProperty('--sy', String(y));
        }
        const fromEnd = Math.max(
          0,
          Math.min(900, document.documentElement.scrollHeight - window.innerHeight - y),
        );
        document.documentElement.style.setProperty('--sy-end', String(fromEnd));
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [reducedMotion]);

  const handleOpenGate = () => {
    if (gateOpen) return;
    setGateOpen(true);

    const isPlaying = musicRef.current?.start() ?? false;
    setMusicOn(isPlaying);

    const t1 = window.setTimeout(() => {
      document.documentElement.classList.remove('locked');
      setDockVisible(true);
    }, reducedMotion ? 0 : 1150);

    const t2 = window.setTimeout(() => {
      setGateDone(true);
    }, reducedMotion ? 50 : 2150);

    timersRef.current.push(t1, t2);
    window.scrollTo(0, 0);
  };

  const handleToggleMusic = () => {
    const next = musicRef.current?.toggle() ?? false;
    setMusicOn(next);
  };

  return (
    <div data-invitation-state={gateOpen ? 'open' : 'gate'}>
      <SvgSprites />
      <GoldDustCanvas reducedMotion={reducedMotion} />
      <WeddingGate isOpen={gateOpen} isDone={gateDone} onOpen={handleOpenGate} />

      <HeroSection />
      <main>
        <GaneshSection />
        <FamiliesSection />
        <EventsSection />
        <CountdownSection reducedMotion={reducedMotion} />
        <LocationSection />
        <BlessingsSection />
      </main>

      <FloatingDock
        visible={dockVisible}
        musicOn={musicOn}
        onToggleMusic={handleToggleMusic}
        reducedMotion={reducedMotion}
      />
    </div>
  );
}
