import React from 'react';
import {
  EVENTS_HERO_MEDIA,
  EVENTS_PERKS,
  EVENTS_STYLES,
  EVENTS_VALUES,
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
        eyebrow="Events"
        title="Host Your Next Big Thing"
        subtitleLines={[
          'Stop hosting in boring boxes.',
          'A living studio ready to be inhabited by your next project.',
        ]}
        ctaLabel="Claim Your Space"
        onCtaClick={scrollToGuide}
      />

      {/* 2. Editorial Intro */}
      <PlaygroundEditorialIntro
        eyebrow="This is where Studio Merge opens its doors to the outside world."
        lines={[
          'We’re not another void space rental for events... we provide a creative ecosystem for collision. Whether you are launching a brand, recording a podcast, or hosting a masterclass, our Playground adapts to your vision.',
          "If you want soul, history, and a curated vibe, you're in the right place.",
        ]}
      />

      {/* 3. Three Hairline-Divided Value Rows + Inline Guide Form */}
      <PlaygroundValueRows
        kicker="Some things you’ll only find here..."
        rows={EVENTS_VALUES}
        footerSlot={
          <div className="ev-inline-guide-wrap">
            <EventsGuideInlineForm buttonLabel="Download the Guide" />
          </div>
        }
      />

      {/* 4. Choose your style / TAILORED TAKEOVERS */}
      <section className="ev-styles-section">
        <p className="ev-styles-kicker">
          Choose
          <br />
          your style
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
                    This Is For Me
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 5. A Cherry on Top / THE PERKS */}
      <PlaygroundPerksGallery
        kickerLines={['A Cherry', 'on Top']}
        title="THE PERKS"
        perks={EVENTS_PERKS}
      />

      {/* 6. Center Blueprint CTA Banner */}
      <section className="pg-center-banner">
        <h4 className="pg-center-banner__eyebrow">Let’s start planning</h4>
        <h1 className="pg-center-banner__title ev-blueprint-title">
          DOWNLOAD
          <br />
          THE BLUEPRINT
        </h1>
        <h6 className="pg-center-banner__sub">
          Get the full Takeover Guide with all the
          <br />
          technical specs, and pricing
        </h6>
        <button type="button" className="btn-solid" onClick={scrollToGuide}>
          Get the Guide
        </button>
      </section>

      {/* 7. Bottom "Get Your Guide" Form */}
      <section id="events-guide-form" className="ev-bottom-form-section">
        <h4 className="pg-form-heading">Get Your Guide</h4>
        <EventsGuideInlineForm buttonLabel="Download the Guide" fullWidthLayout />
      </section>

      <Footer />
    </div>
  );
}
