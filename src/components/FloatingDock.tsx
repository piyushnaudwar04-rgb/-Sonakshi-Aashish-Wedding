import type React from 'react';

interface FloatingDockProps {
  visible: boolean;
  musicOn: boolean;
  onToggleMusic: () => void;
  reducedMotion: boolean;
}

export function FloatingDock({
  visible,
  musicOn,
  onToggleMusic,
  reducedMotion,
}: FloatingDockProps) {
  const handleGo = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <nav className={`dock${visible ? ' show' : ''}`} id="dock" aria-label="Sections">
      <a href="#events" onClick={(e) => handleGo(e, 'events')}>
        Events
      </a>
      <a href="#location" onClick={(e) => handleGo(e, 'location')}>
        Venue
      </a>
      <span className="sep" />
      <button
        type="button"
        id="musicBtn"
        aria-pressed={musicOn}
        aria-label={musicOn ? 'Mute music' : 'Play music'}
        title="Music"
        onClick={onToggleMusic}
      >
        {musicOn ? (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 9v6h4l5 4V5L8 9z" />
            <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />
          </svg>
        ) : (
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M4 9v6h4l5 4V5L8 9z" />
            <path d="M17 9l5 6M22 9l-5 6" />
          </svg>
        )}
      </button>
    </nav>
  );
}
