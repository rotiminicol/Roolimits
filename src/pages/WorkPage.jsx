import React, { useRef, useState } from 'react';
import {
  MOBILE_WORK_CARDS,
  PAGE_TEXT,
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
  const W = PAGE_TEXT.work;

  const renderStatementLine = (line, idx) => {
    if (typeof line === 'string') return line;
    if (line && typeof line === 'object' && line.text) {
      const { text, em } = line;
      if (em && text.includes(em)) {
        const [before, after] = text.split(em);
        return (
          <React.Fragment>
            {before}
            <em>{em}</em>
            {after}
          </React.Fragment>
        );
      }
      return text;
    }
    return String(line ?? '');
  };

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
              {W.heroStatement.map((line, i) => (
                <React.Fragment key={i}>
                  {i > 0 && <br />}
                  {renderStatementLine(line, i)}
                </React.Fragment>
              ))}
              <span className="work-hero-statement__cta-row">
                <strong>{W.heroCta}</strong>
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

                {card.slug ? (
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
                ) : (
                  <div className="work-hero-item__media-link work-hero-item__media-link--placeholder">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="work-hero-item__img"
                      style={{ objectPosition: card.objectPosition }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 3. Centered CTA Button */}
        <div className="work-need-cta-wrap">
          <a href="/contact" className="btn-outline" onClick={(e) => go(e, '/contact')}>
            {PAGE_TEXT.work.ctaLabel}
          </a>
        </div>

        {/* 4. Full-Width Showreel Player */}
        <div className="work-showreel-wrap">
          <div className="work-showreel-frame">
            <video
              ref={videoRef}
              className="showreel-video"
              src={SHOWREEL_MEDIA.videoUrl}
              poster={PAGE_TEXT.work.showreelPoster}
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
              aria-label={paused ? 'Showreel Play video' : 'Showreel Pause video'}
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
            poster={PAGE_TEXT.work.showreelPoster}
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
            {PAGE_TEXT.work.ctaLabel}
          </a>
        </div>
      </section>

      {/* 6. Our Inventory Section */}
      <section className="inventory-section">
        <div className="inventory-header">
          <div className="inventory-header__kicker">
            {PAGE_TEXT.work.inventoryKickerLines.map((line, i) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <h3 className="inventory-header__title">{PAGE_TEXT.work.inventoryTitle}</h3>
        </div>

        {/* Desktop 25-row typographic list with hover-indent & center-right floating preview */}
        <div className="inventory-list" onMouseLeave={handleInventoryLeave}>
          {WORK_INVENTORY.map((item) => {
            const isHovered = hoveredId === item.id;
            const isDimmed = hoveredId !== item.id && visitedIds.includes(item.id);
            const href = item.externalUrl || (item.slug ? `/project/${item.slug}` : null);
            const isClickable = Boolean(href);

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
                        href={href}
                        className="inventory-row__link"
                        {...(item.externalUrl
                          ? { target: '_blank', rel: 'noreferrer' }
                          : {
                              onClick: (e) => go(e, href),
                            })}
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
            <div key={`${card.slug || card.title}-${idx}`} className="mobile-inventory-card">
              {card.image ? (
                <a
                  href={card.externalUrl || `/project/${card.slug}`}
                  className="mobile-inventory-card__img-link"
                  aria-label={card.title}
                  {...(card.externalUrl
                    ? { target: '_blank', rel: 'noreferrer' }
                    : { onClick: (e) => go(e, `/project/${card.slug}`) })}
                >
                  <img
                    src={card.image}
                    alt={card.title}
                    className="mobile-inventory-card__img"
                  />
                </a>
              ) : null}
              <h1 className="mobile-inventory-card__title">
                {card.slug || card.externalUrl ? (
                  <a
                    href={card.externalUrl || `/project/${card.slug}`}
                    {...(card.externalUrl
                      ? { target: '_blank', rel: 'noreferrer' }
                      : { onClick: (e) => go(e, `/project/${card.slug}`) })}
                  >
                    {card.title}
                  </a>
                ) : (
                  card.title
                )}
              </h1>
            </div>
          ))}

          <div className="mobile-inventory-chat-wrap">
            <a href="/contact" className="btn-outline" onClick={(e) => go(e, '/contact')}>
              {PAGE_TEXT.work.ctaLabel}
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
