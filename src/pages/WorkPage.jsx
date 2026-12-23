import React, { useRef, useState } from 'react';
import {
  MOBILE_WORK_CARDS,
  SHOWREEL_MEDIA,
  WORK_FEATURED_CARDS,
  WORK_INVENTORY,
} from '../data/siteData';
import { StickyHeader } from '../components/StickyHeader';
import { RightwardArrow } from '../components/SvgAssets';
import { ServicesSection } from '../components/ServicesSection';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { InquirySection } from '../components/InquirySection';
import { Footer } from '../components/Footer';

const WORK_SHOWREEL_POSTER =
  'https://static.wixstatic.com/media/337c1e_0390e4d705ac4c9d8f65d918c6ac2d7af000.jpg/v1/fill/w_1392,h_532,al_c,q_85,usm_0.33_1.00_0.00,enc_avif,quality_auto/337c1e_0390e4d705ac4c9d8f65d918c6ac2d7af000.jpg';

export function WorkPage({ navigate, cartCount, onOpenCart }) {
  const videoRef = useRef(null);
  const [muted, setMuted] = useState(true);
  const [paused, setPaused] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);
  const [visitedIds, setVisitedIds] = useState([]);

  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setPaused(false);
    } else {
      videoRef.current.pause();
      setPaused(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    const next = !muted;
    videoRef.current.muted = next;
    setMuted(next);
  };

  const handleInventoryEnter = (item) => {
    if (!item.previewImage) {
      setHoveredId(null);
      return;
    }
    setHoveredId(item.id);
    setVisitedIds((prev) => (prev.includes(item.id) ? prev : [...prev, item.id]));
  };

  const handleInventoryLeave = () => {
    setHoveredId(null);
  };

  const activeInventoryItem = WORK_INVENTORY.find((item) => item.id === hoveredId) || null;

  return (
    <div className="work-page">
      {/* 1. Pinned Top Header */}
      <StickyHeader
        navigate={navigate}
        cartCount={cartCount}
        onOpenCart={onOpenCart}
        activePath="/work"
      />

      {/* 2. Desktop Split Hero: Sticky Attitude Intro (Left) + 4 Featured Showcase Cards (Right) */}
      <section className="work-hero-section">
        <div className="work-hero-grid">
          <div className="work-hero-sticky-col">
            <h6 className="work-hero-statement">
              We don&apos;t have a <em>house style</em>.<br />
              We have a <em>house attitude.</em>
              <br />
              Whether it’s a massive heritage brand
              <br />
              or a niche cultural festival, the goal is
              <br />
              always the same: make it memorable.
              <br />
              <span className="work-hero-statement__cta-row">
                <strong>Judge for yourself.</strong>
                <RightwardArrow className="work-hero-arrow-svg" />
              </span>
            </h6>
          </div>

          <div className="work-hero-cards-col">
            {WORK_FEATURED_CARDS.map((card) => (
              <div key={card.id} className="work-hero-item">
                <div className="work-hero-item__caption">
                  <p className="work-hero-item__title">{card.title}</p>
                  <p className="work-hero-item__tags">{card.tags}</p>
                </div>

                <a
                  href={`/project/${card.slug}`}
                  className="work-hero-item__media-link"
                  aria-label={card.title}
                  onClick={(e) => go(e, `/project/${card.slug}`)}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="work-hero-item__img"
                    style={{ objectPosition: card.objectPosition }}
                  />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* 3. Centered CTA Button */}
        <div className="work-need-cta-wrap">
          <a href="/contact" className="btn-outline" onClick={(e) => go(e, '/contact')}>
            This is what I need!
          </a>
        </div>

        {/* 4. Full-Width Showreel Player */}
        <div className="work-showreel-wrap">
          <div className="work-showreel-frame">
            <video
              ref={videoRef}
              className="showreel-video"
              src={SHOWREEL_MEDIA.videoUrl}
              poster={WORK_SHOWREEL_POSTER}
              autoPlay
              loop
              muted={muted}
              playsInline
              onClick={togglePlay}
            />
            <button
              type="button"
              className="work-showreel-play-btn"
              onClick={togglePlay}
              aria-label={paused ? 'SHOWREEL S_LOGO.mp4 Play video' : 'SHOWREEL S_LOGO.mp4 Pause video'}
              title={paused ? 'Play' : 'Pause'}
            >
              {paused ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <polygon points="6,4 20,12 6,20" />
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <rect x="6" y="4" width="4" height="16" />
                  <rect x="14" y="4" width="4" height="16" />
                </svg>
              )}
            </button>
            <button
              type="button"
              className="showreel-mute-btn"
              onClick={toggleMute}
              aria-label={muted ? 'Unmute' : 'Mute'}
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

      {/* 5. Mobile-only Full-Width Showreel + CTA (top of mobile /work) */}
      <section className="mobile-work-top">
        <div className="work-showreel-frame work-showreel-frame--mobile">
          <video
            className="showreel-video"
            src={SHOWREEL_MEDIA.videoUrl}
            poster={WORK_SHOWREEL_POSTER}
            autoPlay
            loop
            muted={muted}
            playsInline
          />
          <button
            type="button"
            className="showreel-mute-btn"
            onClick={toggleMute}
            aria-label={muted ? 'Mute' : 'Unmute'}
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

        <div className="mobile-work-cta-wrap">
          <a href="/contact" className="btn-outline" onClick={(e) => go(e, '/contact')}>
            This is what I need!
          </a>
        </div>
      </section>

      {/* 6. Our Inventory Section */}
      <section className="inventory-section">
        <div className="inventory-header">
          <div className="inventory-header__kicker">
            <p>The full log.</p>
            <p>2020 — 2026</p>
          </div>
          <h3 className="inventory-header__title">Our Inventory</h3>
        </div>

        {/* Desktop 25-row typographic list with hover-indent & center-right floating preview */}
        <div className="inventory-list" onMouseLeave={handleInventoryLeave}>
          {WORK_INVENTORY.map((item) => {
            const isHovered = hoveredId === item.id;
            const isDimmed = hoveredId !== item.id && visitedIds.includes(item.id);
            const isClickable = Boolean(item.slug);

            return (
              <div
                key={item.id}
                className={`inventory-row${isHovered ? ' inventory-row--active' : ''}${
                  isDimmed ? ' inventory-row--dimmed' : ''
                }`}
                onMouseEnter={() => handleInventoryEnter(item)}
              >
                <div className="inventory-row__year">{item.year}</div>

                <div className="inventory-row__title-col">
                  {item.isSoonRow ? (
                    <div className="inventory-soon-titles">
                      <h4 className="inventory-row__title">{item.title}</h4>
                      <h4 className="inventory-row__title">{item.secondTitle}</h4>
                    </div>
                  ) : isClickable ? (
                    <h4 className="inventory-row__title">
                      <a
                        href={`/project/${item.slug}`}
                        className="inventory-row__link"
                        onClick={(e) => go(e, `/project/${item.slug}`)}
                      >
                        {item.title}
                      </a>
                    </h4>
                  ) : (
                    <h4 className="inventory-row__title">{item.title}</h4>
                  )}
                </div>

                <div className="inventory-row__disciplines">
                  {item.isSoonRow ? (
                    <a
                      href="/contact"
                      className="inventory-row__soon-link"
                      onClick={(e) => go(e, '/contact')}
                    >
                      {item.disciplines}
                    </a>
                  ) : (
                    <p>{item.disciplines}</p>
                  )}
                </div>
              </div>
            );
          })}

          {activeInventoryItem?.previewImage && (
            <div className="inventory-preview-floating" aria-hidden="true">
              <img
                src={activeInventoryItem.previewImage}
                alt={activeInventoryItem.title}
                className="inventory-preview-floating__img"
              />
            </div>
          )}
        </div>

        {/* Mobile stacked inventory list */}
        <div className="mobile-inventory-list">
          {MOBILE_WORK_CARDS.map((card, idx) => (
            <div key={`${card.slug}-${idx}`} className="mobile-inventory-card">
              <a
                href={`/project/${card.slug}`}
                className="mobile-inventory-card__img-link"
                aria-label={card.title}
                onClick={(e) => go(e, `/project/${card.slug}`)}
              >
                <img
                  src={card.image}
                  alt={card.title}
                  className="mobile-inventory-card__img"
                />
              </a>
              <h1 className="mobile-inventory-card__title">
                <a href={`/project/${card.slug}`} onClick={(e) => go(e, `/project/${card.slug}`)}>
                  {card.title}
                </a>
              </h1>
            </div>
          ))}

          <div className="mobile-inventory-chat-wrap">
            <a href="/contact" className="btn-outline" onClick={(e) => go(e, '/contact')}>
              Yeah...This feels like a lot. Want to chat?
            </a>
          </div>
        </div>
      </section>

      {/* 7. Services (Desktop) */}
      <div className="work-desktop-only">
        <ServicesSection navigate={navigate} />
      </div>

      {/* 8. Testimonials (Desktop) */}
      <div className="work-desktop-only">
        <TestimonialsSection navigate={navigate} />
      </div>

      {/* 9. Inquiry Form (Desktop + Mobile) */}
      <InquirySection />

      {/* 10. Footer */}
      <Footer />
    </div>
  );
}
