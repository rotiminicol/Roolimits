import React from 'react';
import {
  EVENTS_HERO_MEDIA,
  EVENTS_PERKS,
  EVENTS_STYLES,
  EVENTS_VALUES,
  PAGE_TEXT,
} from '../data/siteData';
import { StickyHeader } from '../components/StickyHeader';
import {
  EventsGuideInlineForm,
  PlaygroundCollageHero,
  PlaygroundEditorialIntro,
  PlaygroundPerksGallery,
  PlaygroundValueRows,
} from '../components/PlaygroundSubSections';
import { Footer } from '../components/Footer';

export function PlaygroundEventsPage({ navigate, cartCount, onOpenCart }) {
  const M = PAGE_TEXT.manUnited;
  const scrollToGuide = () => {
    const el = document.getElementById('events-guide-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="pg-subpage">
      <StickyHeader
        navigate={navigate}
        cartCount={cartCount}
        onOpenCart={onOpenCart}
        activePath="/playground"
      />

      {/* 1. Collage Hero */}
      <PlaygroundCollageHero
        media={EVENTS_HERO_MEDIA}
        eyebrow={M.hero.eyebrow}
        title={M.hero.title}
        subtitleLines={M.hero.subtitleLines}
        ctaLabel={M.hero.ctaLabel}
        onCtaClick={scrollToGuide}
      />

      {/* 2. Editorial Intro */}
      <PlaygroundEditorialIntro
        eyebrow={M.editorial.eyebrow}
        lines={M.editorial.lines}
      />

      {/* 3. Three Hairline-Divided Value Rows + Inline Guide Form */}
      <PlaygroundValueRows
        kicker={M.valuesKicker}
        rows={EVENTS_VALUES}
        footerSlot={
          <div className="ev-inline-guide-wrap">
            <EventsGuideInlineForm buttonLabel="Get Updates" />
          </div>
        }
      />

      {/* 4. Choose your style / THE FILM */}
      <section className="ev-styles-section">
        <p className="ev-styles-kicker">
          {M.stylesKickerLines.map((line, i) => (
            <React.Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </React.Fragment>
          ))}
        </p>

        <div className="ev-styles-grid">
          {EVENTS_STYLES.map((style) => (
            <div key={style.id} className="ev-style-col">
              <div className="ev-style-col__top">
                <h5 className="ev-style-col__title">{style.title}</h5>
                <p className="ev-style-col__desc">{style.description}</p>
              </div>
              {style.hasCta && (
                <div className="ev-style-col__cta">
                  <button type="button" className="btn-solid" onClick={scrollToGuide}>
                    {M.styleCta}
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 5. A Cherry on Top / THE PERKS */}
      <PlaygroundPerksGallery
        kickerLines={M.perksKickerLines}
        title={M.perksTitle}
        perks={EVENTS_PERKS}
      />

      {/* 6. Center Blueprint CTA Banner */}
      <section className="pg-center-banner">
        <h4 className="pg-center-banner__eyebrow">{M.banner.eyebrow}</h4>
        <h1 className="pg-center-banner__title ev-blueprint-title">
          {M.banner.titleLines.map((line, i) => (
            <React.Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </React.Fragment>
          ))}
        </h1>
        <h6 className="pg-center-banner__sub">
          {M.banner.subLines.map((line, i) => (
            <React.Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </React.Fragment>
          ))}
        </h6>
        <button type="button" className="btn-solid" onClick={scrollToGuide}>
          {M.banner.cta}
        </button>
      </section>

      {/* 7. Bottom "Get Your Guide" Form */}
      <section id="events-guide-form" className="ev-bottom-form-section">
        <h4 className="pg-form-heading">{M.formHeading}</h4>
        <EventsGuideInlineForm buttonLabel="Get Updates" fullWidthLayout />
      </section>

      <Footer />
    </div>
  );
}
