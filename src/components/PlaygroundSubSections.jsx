import React, { useRef, useState } from 'react';

export function PlaygroundCollageHero({
  media,
  eyebrow,
  title,
  subtitleLines,
  ctaLabel,
  onCtaClick,
}) {
  return (
    <section className="pg-hero-section">
      <div className="pg-collage" aria-hidden="true">
        {media.map((item) => (
          <div key={item.id} className={`pg-collage__item ${item.slotClass}`}>
            {item.type === 'video' ? (
              <video
                src={item.src}
                poster={item.poster}
                autoPlay
                loop
                muted
                playsInline
                className="pg-collage__media"
              />
            ) : (
              <img src={item.src} alt={item.alt} className="pg-collage__media" />
            )}
          </div>
        ))}
      </div>

      {/* Mobile top 2 preview tiles matching live mobile snapshot */}
      <div className="pg-hero-mobile-strip">
        {media.slice(0, 2).map((item) => (
          <div key={item.id} className="pg-hero-mobile-strip__item">
            {item.type === 'video' ? (
              <video
                src={item.src}
                poster={item.poster}
                autoPlay
                loop
                muted
                playsInline
                className="pg-collage__media"
              />
            ) : (
              <img src={item.src} alt={item.alt} className="pg-collage__media" />
            )}
          </div>
        ))}
      </div>

      <div className="pg-hero-copy">
        <div className="pg-hero-heading-wrap">
          <p className="pg-hero-eyebrow">{eyebrow}</p>
          <h3 className="pg-hero-title">{title}</h3>
        </div>
        <h6 className="pg-hero-subtitle">
          {subtitleLines.map((line, i) => (
            <React.Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </React.Fragment>
          ))}
        </h6>
        <div className="pg-hero-cta-wrap">
          <button type="button" className="btn-solid" onClick={onCtaClick}>
            {ctaLabel}
          </button>
        </div>
      </div>

      {/* Mobile lower showcase tile matching live mobile snapshot */}
      {media[2] && (
        <div className="pg-hero-mobile-bottom-media">
          <img src={media[2].src} alt={media[2].alt} className="pg-collage__media" />
        </div>
      )}
    </section>
  );
}

export function PlaygroundEditorialIntro({ eyebrow, lines }) {
  return (
    <section className="pg-editorial-section">
      <p className="pg-editorial-eyebrow">{eyebrow}</p>
      <h5 className="pg-editorial-statement">
        {lines.map((line, i) => (
          <React.Fragment key={line}>
            {i > 0 && <br />}
            {line}
          </React.Fragment>
        ))}
      </h5>
    </section>
  );
}

export function PlaygroundValueRows({ kicker, rows, footerSlot }) {
  return (
    <section className="pg-values-section">
      <p className="pg-values-kicker">{kicker}</p>
      <div className="pg-values-list">
        {rows.map((row) => (
          <div key={row.title} className="pg-value-row">
            <h1 className="pg-value-row__title">{row.title}</h1>
            <p className="pg-value-row__desc">{row.description}</p>
          </div>
        ))}
      </div>
      {footerSlot}
    </section>
  );
}

export function PlaygroundPerksGallery({ kickerLines, title, perks }) {
  const trackRef = useRef(null);

  const scrollTrack = (dir) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth * 0.65, behavior: 'smooth' });
  };

  return (
    <section className="pg-perks-section">
      <div className="pg-perks-header">
        <p className="pg-perks-kicker">
          {kickerLines.map((line, i) => (
            <React.Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </React.Fragment>
          ))}
        </p>
        <h2 className="pg-perks-title">{title}</h2>
      </div>

      <div className="pg-perks-carousel-wrap">
        <button
          type="button"
          className="pg-perks-arrow pg-perks-arrow--prev"
          aria-label="Previous perk"
          onClick={() => scrollTrack(-1)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div ref={trackRef} className="pg-perks-track">
          {perks.map((perk) => (
            <div key={perk.title} className="pg-perk-card">
              <div className="pg-perk-card__copy">
                <h5 className="pg-perk-card__title">{perk.title}</h5>
                <p className="pg-perk-card__desc">{perk.description}</p>
              </div>
              <div className="pg-perk-card__media-wrap">
                <img src={perk.image} alt={perk.title} className="pg-perk-card__img" />
              </div>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="pg-perks-arrow pg-perks-arrow--next"
          aria-label="Next perk"
          onClick={() => scrollTrack(1)}
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </section>
  );
}

export function EventsGuideInlineForm({ buttonLabel = 'Download the Guide', fullWidthLayout = false }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setStatus('Please enter your name and email.');
      return;
    }
    setStatus('Thanks! Your Takeover Guide & Blueprint request is ready.');
    setName('');
    setEmail('');
  };

  return (
    <div className={fullWidthLayout ? 'ev-guide-form-wrap ev-guide-form-wrap--wide' : 'ev-guide-form-wrap'}>
      <form
        className={fullWidthLayout ? 'ev-guide-form ev-guide-form--wide' : 'ev-guide-form'}
        aria-label="Events Playground"
        onSubmit={handleSubmit}
        noValidate
      >
        <input
          type="text"
          className="pg-input-box"
          placeholder="Name"
          aria-label="Nome"
          required
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (status) setStatus('');
          }}
        />
        <input
          type="email"
          className="pg-input-box"
          placeholder="eMail"
          aria-label="Email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status) setStatus('');
          }}
        />
        <button type="submit" className="btn-solid pg-guide-submit-btn">
          {buttonLabel}
        </button>
      </form>
      {status && <p className="pg-form-status">{status}</p>}
    </div>
  );
}
