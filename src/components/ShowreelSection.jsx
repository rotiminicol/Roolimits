import React, { useEffect, useRef, useState } from 'react';
import { SHOWREEL_MEDIA } from '../data/siteData';

export function ShowreelSection() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      // As the top of the showreel section approaches the top of viewport, expand width from 49% to 98%
      const start = window.innerHeight * 0.55;
      const end = -window.innerHeight * 0.05;
      const raw = (start - rect.top) / (start - end);
      const clamped = Math.max(0, Math.min(1, raw));
      setScrollProgress(clamped);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMute = () => {
    if (!videoRef.current) return;
    const next = !muted;
    videoRef.current.muted = next;
    setMuted(next);
  };

  const reelWidthPercent = 49 + scrollProgress * 49;
  const captionOpacity = Math.max(0.15, 1 - scrollProgress * 1.1);

  return (
    <section ref={sectionRef} className="showreel-section">
      <div className="showreel-stage">
        <div className="showreel-captions" style={{ opacity: captionOpacity }}>
          <p className="showreel-caption">
            Fuelled by effusive brainstorming sessions and genuine collaboration.
          </p>
          <div />
          <p className="showreel-caption">
            Turning your “I have a vague idea” into a complete visual universe you can’t stop staring at.
          </p>
        </div>

        <div
          className="showreel-video-shell"
          style={{ '--reel-width': `${reelWidthPercent.toFixed(2)}%` }}
        >
          <video
            ref={videoRef}
            className="showreel-video"
            src={SHOWREEL_MEDIA.videoUrl}
            poster={SHOWREEL_MEDIA.posterUrl}
            autoPlay
            loop
            muted={muted}
            playsInline
          />
          <button
            type="button"
            className="showreel-mute-btn"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute showreel' : 'Mute showreel'}
            title={muted ? 'Unmute' : 'Mute'}
          >
            {muted ? (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <line x1="23" y1="9" x2="17" y2="15" />
                <line x1="17" y1="9" x2="23" y2="15" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M11 5L6 9H2v6h4l5 4V5z" />
                <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
                <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
