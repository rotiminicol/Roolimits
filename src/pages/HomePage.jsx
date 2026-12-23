import React from 'react';
import {
  CULTURE_PHOTOS,
  FEATURED_PROJECTS,
  NAV_ITEMS,
  PAGE_TEXT,
  SITE_SETTINGS,
} from '../data/siteData';
import { ShowreelSection } from '../components/ShowreelSection';
import { ServicesSection } from '../components/ServicesSection';
import { StickyHeader } from '../components/StickyHeader';
import { MantraParticles } from '../components/MantraParticles';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { InquirySection } from '../components/InquirySection';
import { Footer } from '../components/Footer';

export function HomePage({ navigate, cartCount, onOpenCart }) {
  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  const [saoPedro, europride, tribeca, share] = FEATURED_PROJECTS;
  const H = PAGE_TEXT.home;

  return (
    <div>
      {/* 1. Top Bar */}
      <div className="top-bar">
        <div className="top-bar__left">
          <p>
            {H.topBar.leftPrefix}
            <a
              href={H.topBar.leftLinkUrl}
              target="_blank"
              rel="noreferrer"
              className="top-bar__underline"
            >
              {H.topBar.leftLinkText}
            </a>
          </p>
          <p>{H.topBar.leftLine2}</p>
        </div>

        <a href="/" className="top-bar__logo" onClick={(e) => go(e, '/')}>
          {SITE_SETTINGS.siteName}
        </a>

        <div className="top-bar__right">
          <p>{H.topBar.rightLine1}</p>
          <p>
            <a
              href={H.topBar.rightLinkPath}
              className="top-bar__underline"
              onClick={(e) => go(e, H.topBar.rightLinkPath)}
            >
              {H.topBar.rightLinkText}
            </a>
          </p>
        </div>
      </div>

      {/* 2. Hero Headline */}
      <section className="hero-headline-section">
        <h1 className="hero-headline">
          {H.heroTitleLines.map((line, i) => (
            <React.Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </React.Fragment>
          ))}
        </h1>
      </section>

      {/* 3. Hero Inline Navigation Strip */}
      <section className="hero-nav-section">
        <nav className="nav-items-row" aria-label="Hero section navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.num}
              href={item.path}
              className="nav-item"
              onClick={(e) => go(e, item.path)}
            >
              <span className="nav-item__num">{item.num}</span>
              <span className="nav-item__label">{item.label}</span>
            </a>
          ))}
        </nav>
      </section>

      {/* 4. Showreel Video + Side Captions */}
      <ShowreelSection />

      {/* 5. Brandworlds + Services Matrix */}
      <ServicesSection navigate={navigate} />

      {/* 6. Sticky Header (positioned below Services, sticks to top on scroll) */}
      <StickyHeader navigate={navigate} cartCount={cartCount} onOpenCart={onOpenCart} />

      {/* 7. Featured Work Asymmetric Showcase */}
      <section className="work-section">
        <div className="work-header">
          <p className="work-header__kicker">
            {H.workKickerLines.map((line, i) => (
              <React.Fragment key={line}>
                {i > 0 && <br />}
                {line}
              </React.Fragment>
            ))}
          </p>
          <h3 className="work-header__title">{H.workTitle}</h3>
        </div>

        <div className="work-row-1">
          <a
            href={`/project/${saoPedro.slug}`}
            className="work-card"
            onClick={(e) => go(e, `/project/${saoPedro.slug}`)}
          >
            <div className="work-card__media work-card__media--sao-pedro">
              <img src={saoPedro.image} alt={saoPedro.title} className="work-card__img" />
            </div>
            <h4 className="work-card__title">{saoPedro.title}</h4>
            <p className="work-card__tags">{saoPedro.tags}</p>
          </a>

          <a
            href={`/project/${europride.slug}`}
            className="work-card"
            onClick={(e) => go(e, `/project/${europride.slug}`)}
          >
            <div className="work-card__media work-card__media--europride">
              <img src={europride.image} alt={europride.title} className="work-card__img" />
            </div>
            <h4 className="work-card__title">{europride.title}</h4>
            <p className="work-card__tags">{europride.tags}</p>
          </a>
        </div>

        <div className="work-row-2">
          <a
            href={`/project/${tribeca.slug}`}
            className="work-card"
            onClick={(e) => go(e, `/project/${tribeca.slug}`)}
          >
            <div className="work-card__media work-card__media--tribeca">
              <img src={tribeca.image} alt={tribeca.title} className="work-card__img" />
            </div>
            <h4 className="work-card__title">{tribeca.title}</h4>
            <p className="work-card__tags">{tribeca.tags}</p>
          </a>

          <div />

          <a
            href={`/project/${share.slug}`}
            className="work-card"
            onClick={(e) => go(e, `/project/${share.slug}`)}
          >
            <div className="work-card__media work-card__media--share">
              <img src={share.image} alt={share.title} className="work-card__img" />
            </div>
            <h4 className="work-card__title">{share.title}</h4>
            <p className="work-card__tags">{share.tags}</p>
          </a>
        </div>

        <div className="work-cta-wrap">
          <a href="/work" className="btn-outline" onClick={(e) => go(e, '/work')}>
            {H.workCta}
          </a>
        </div>
      </section>

      {/* 8. Our Mantra Split Section */}
      <section className="mantra-section">
        <div className="mantra-left">
          <div className="mantra-title-row">
            <div className="mantra-kicker">
              <p>{H.mantra.kickerLine1}</p>
              <p>{H.mantra.kickerLine2}</p>
            </div>
            <h2 className="mantra-heading">{H.mantra.title}</h2>
          </div>

          <div className="mantra-copy">
            {H.mantra.paragraphs.map((para, i) => (
              <p key={i}>
                {para.split('\n').map((line, li) => (
                  <React.Fragment key={li}>
                    {li > 0 && <br />}
                    {line}
                  </React.Fragment>
                ))}
              </p>
            ))}
          </div>

          <div className="mantra-cta">
            <a href="/contact" className="btn-outline" onClick={(e) => go(e, '/contact')}>
              {H.mantra.cta}
            </a>
          </div>
        </div>

        <MantraParticles />
      </section>

      {/* 9. Team & Culture Section */}
      <section className="culture-section">
        <div className="culture-left">
          <div>
            <p className="culture-kicker">{H.culture.kicker}</p>
            <h2 className="culture-list">
              {H.culture.items.map((item, i) => (
                <React.Fragment key={item + i}>
                  {item}
                  <br />
                </React.Fragment>
              ))}
            </h2>
          </div>

          <div className="culture-cta">
            <a href="/about" className="btn-solid" onClick={(e) => go(e, '/about')}>
              {H.culture.cta}
            </a>
          </div>
        </div>

        <div className="culture-photos">
          {CULTURE_PHOTOS.map((photo) => (
            <div key={photo.src} className="culture-photo-card">
              <img
                src={photo.src}
                alt={photo.alt}
                className="culture-photo"
                style={{ objectPosition: photo.objectPosition }}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 10. Love Letters From Our Clients */}
      <TestimonialsSection navigate={navigate} />

      {/* 11. Get Started Inquiry Form */}
      <InquirySection />

      {/* 12. Footer */}
      <Footer />
    </div>
  );
}
