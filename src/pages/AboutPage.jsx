import React, { useEffect, useRef, useState } from 'react';
import {
  ABOUT_BRANDWORLDS,
  ABOUT_CULTURE_ITEMS,
  ABOUT_ETHOS_PARAGRAPHS,
  ABOUT_HERO_IMAGE,
  ABOUT_STUDIO_GALLERY,
  ABOUT_TEAM,
  CULTURE_PHOTOS,
} from '../data/siteData';
import { StickyHeader } from '../components/StickyHeader';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { InquirySection } from '../components/InquirySection';
import { Footer } from '../components/Footer';

export function AboutPage({ navigate, cartCount, onOpenCart }) {
  const ethosRef = useRef(null);
  const studioTrackRef = useRef(null);
  const mobileTrackRef = useRef(null);
  const [ethosProgress, setEthosProgress] = useState(0);
  const [activeCrewId, setActiveCrewId] = useState(null);

  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  useEffect(() => {
    const updateReveal = () => {
      const el = ethosRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const start = window.innerHeight * 0.85;
      const end = window.innerHeight * 0.15;
      const total = start - end + rect.height * 0.55;
      const raw = (start - rect.top) / total;
      setEthosProgress(Math.max(0, Math.min(1, raw)));
    };

    updateReveal();
    window.addEventListener('scroll', updateReveal, { passive: true });
    window.addEventListener('resize', updateReveal, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateReveal);
      window.removeEventListener('resize', updateReveal);
    };
  }, []);

  const scrollGallery = (ref, dir) => {
    const el = ref.current;
    if (!el) return;
    const step = el.clientWidth * 0.72;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const scrollToForm = (e) => {
    e.preventDefault();
    const form = document.querySelector('.inquiry-section');
    if (form) {
      form.scrollIntoView({ behavior: 'smooth' });
    } else {
      navigate('/contact');
    }
  };

  const allEthosLines = ABOUT_ETHOS_PARAGRAPHS.flat();
  const activeMember = ABOUT_TEAM.find((m) => m.id === activeCrewId) || null;
  const [bwEstrada, bwConfellows, bwNortada, bwProactive] = ABOUT_BRANDWORLDS;

  return (
    <div className="about-page">
      {/* 1. Hero ("THIS IS THE CREW") with overlaid white header */}
      <section className="about-hero-section">
        <img
          src={ABOUT_HERO_IMAGE}
          alt="Studio Merge team portrait"
          className="about-hero-bg"
        />

        <div className="about-hero-header-wrap">
          <StickyHeader
            navigate={navigate}
            cartCount={cartCount}
            onOpenCart={onOpenCart}
            activePath="/about"
            variant="overlay"
            hideMobileTrigger
          />
        </div>

        <div className="about-hero-content">
          <div className="about-hero-title-wrap">
            <span className="about-hero-eyebrow">
              Meet the
              <br />
              team
            </span>
            <h1 className="about-hero-title">THIS IS THE CREW</h1>
          </div>
          <h5 className="about-hero-subtitle">
            Real people obsessed with creating. No buzzwords, no egos, just collaboration.
          </h5>
        </div>
      </section>

      {/* 2. Sticky Dark Header (pins to top once scrolled past hero) */}
      <StickyHeader
        navigate={navigate}
        cartCount={cartCount}
        onOpenCart={onOpenCart}
        activePath="/about"
      />

      {/* 3. Studio Ethos ("About") with line-by-line scroll-driven reveal */}
      <section ref={ethosRef} className="about-ethos-section">
        <div className="about-ethos-label">About</div>

        <div className="about-ethos-copy about-ethos-copy--desktop">
          {ABOUT_ETHOS_PARAGRAPHS.map((paragraph, pIdx) => {
            const offset = pIdx === 0 ? 0 : ABOUT_ETHOS_PARAGRAPHS[0].length;
            return (
              <div key={pIdx} className="about-ethos-paragraph">
                {paragraph.map((line, lIdx) => {
                  const globalIdx = offset + lIdx;
                  const slice = 1 / allEthosLines.length;
                  const lineStart = globalIdx * slice * 0.85;
                  const lineEnd = lineStart + slice * 1.45;
                  const pct = Math.max(
                    0,
                    Math.min(1, (ethosProgress - lineStart) / (lineEnd - lineStart))
                  );
                  return (
                    <h4 key={globalIdx} className="about-ethos-line">
                      <span className="about-ethos-line__base">{line}</span>
                      <span
                        className="about-ethos-line__reveal"
                        style={{ clipPath: `inset(0 ${(1 - pct) * 100}% 0 0)` }}
                        aria-hidden="true"
                      >
                        {line}
                      </span>
                    </h4>
                  );
                })}
              </div>
            );
          })}
        </div>

        <div className="about-ethos-copy--mobile">
          <p>
            We are Studio Merge. Existing at the intersection of strategy and chaos (the good kind).
            Like the name suggests, we merge different disciplines like graphic design, web, art
            direction, and strategy to create cohesive brandworlds that actually work for you.
          </p>
          <p>
            Based in the iconic Mota Galiza building in Porto, we’re not just simple service
            providers; we are a hub. We believe that the best work happens when we blend your vision
            with our craft, turning &quot;vague ideas&quot; into showstopping visuals. We are
            collaborative by nature, helplessly experimental, and always up for a coffee.
          </p>
        </div>
      </section>

      {/* 4. Studio Culture & Interests ("We love our job but also...") */}
      <section className="about-culture-section">
        <div className="about-culture-left">
          <div>
            <p className="about-culture-eyebrow">We love our job but also...</p>
            <h2 className="about-culture-list">
              {ABOUT_CULTURE_ITEMS.map((item) => (
                <React.Fragment key={item}>
                  {item}
                  <br />
                </React.Fragment>
              ))}
            </h2>
          </div>

          <div className="about-culture-cta-wrap">
            <a href="#get-started" className="btn-solid" onClick={scrollToForm}>
              Let&apos;s Talk
            </a>
          </div>
        </div>

        <div className="about-culture-photos">
          {CULTURE_PHOTOS.map((photo) => (
            <div key={photo.src} className="about-culture-photo-wrap">
              <img src={photo.src} alt={photo.alt} className="about-culture-photo" />
            </div>
          ))}
        </div>
      </section>

      {/* 5. Mobile-only WHY NOT? Mantra (rendered above crew on mobile) */}
      <section className="about-mantra-mobile">
        <p className="about-mantra-mobile__eyebrow">
          Our
          <br />
          Mantra
        </p>
        <h2 className="about-mantra-mobile__title">WHY NOT?</h2>
        <p className="about-mantra-mobile__body">
          This simple yet powerful question powers our creativity and drives us to push boundaries.
          <br />
          It’s a reminder that innovation starts with curiosity and the courage to explore the
          unknown.
          <br />
          <br />
          Whether we’re designing a new product, crafting an unforgettable experience, or building
          lasting relationships with our clients, “Why not?” challenges us to think differently,
          take risks, and embrace new possibilities.
          <br />
          In a world full of conventions, we choose to ask, “Why not break them?”
        </p>
        <div className="about-mantra-mobile__cta">
          <a href="/contact" className="btn-outline" onClick={(e) => go(e, '/contact')}>
            We&apos;re On The Same Page
          </a>
        </div>
      </section>

      {/* 6. Desktop Studio Mantra ("Our Mantra / WHY NOT?") */}
      <section className="about-mantra-section">
        <div className="about-mantra-left">
          <div className="about-mantra-heading-row">
            <span className="about-mantra-eyebrow">
              Our
              <br />
              Mantra
            </span>
            <h2 className="about-mantra-title">WHY NOT?</h2>
          </div>

          <p className="about-mantra-body">
            This simple yet powerful question powers our creativity and drives us to push
            boundaries.
            <br />
            It’s a reminder that innovation starts with curiosity and the courage to explore the
            unknown.
            <br />
            <br />
            Whether we’re designing a new product, crafting an unforgettable experience, or building
            lasting relationships with our clients, “Why not?” challenges us to think differently,
            take risks, and embrace new possibilities.
            <br />
            In a world full of conventions, we choose to ask, “Why not break them?”
          </p>

          <a href="/contact" className="btn-outline" onClick={(e) => go(e, '/contact')}>
            We&apos;re On The Same Page
          </a>
        </div>

        <div className="about-mantra-right" aria-hidden="true">
          <div className="about-mantra-blur-text">
            <span>WHY</span>
            <span>NOT</span>
          </div>
        </div>
      </section>

      {/* 7. Interactive Crew & "Guest Starring" Constellation (Desktop) */}
      <section className="about-crew-section">
        <div className="about-crew-center">
          <div className="about-crew-center__top">
            <span className="about-crew-eyebrow">
              The
              <br />
              extended
              <br />
              cut
            </span>
            <h3 className="about-crew-heading">Guest Starring</h3>
          </div>
          <h5 className="about-crew-sub">
            A rotating lineup of our favorite specialists. We scale the squad to fit the project,
            pulling in the right minds for the right chaos.
          </h5>
        </div>

        {activeMember && (
          <div className="about-crew-portrait-stage" aria-hidden="true">
            <img
              src={activeMember.image}
              alt={activeMember.name}
              className="about-crew-portrait-img"
            />
          </div>
        )}

        {ABOUT_TEAM.map((member) => {
          const isActive = activeCrewId === member.id;
          return (
            <div
              key={member.id}
              className={`crew-member ${member.posClass}${isActive ? ' crew-member--active' : ''}`}
              style={{ '--crew-tilt': member.tilt }}
              onMouseEnter={() => setActiveCrewId(member.id)}
              onMouseLeave={() => setActiveCrewId(null)}
            >
              <h3 className="crew-member__name">{member.name}</h3>
              <p className="crew-member__role">{member.role}</p>
            </div>
          );
        })}
      </section>

      {/* 8. Mobile Crew Cards List */}
      <section className="about-crew-mobile">
        {ABOUT_TEAM.map((member) => (
          <div key={member.id} className="about-crew-mobile__row">
            <div className="about-crew-mobile__photo-wrap">
              <img
                src={member.image}
                alt={member.mobileName}
                className="about-crew-mobile__photo"
              />
            </div>
            <div className="about-crew-mobile__info">
              <h2 className="about-crew-mobile__name">{member.mobileName}</h2>
              <p className="about-crew-mobile__role">{member.role}</p>
            </div>
          </div>
        ))}
      </section>

      {/* 9. "A Studio That Feels Like Home" Horizontal Media Carousel */}
      <section className="about-studio-gallery-section">
        <h4 className="about-studio-gallery-title">
          A Studio That
          <br />
          Feels Like Home
        </h4>

        <div className="about-studio-carousel-wrap">
          <button
            type="button"
            className="about-carousel-btn about-carousel-btn--prev"
            aria-label="Previous Item"
            onClick={() => scrollGallery(studioTrackRef, -1)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div ref={studioTrackRef} className="about-studio-track">
            {ABOUT_STUDIO_GALLERY.map((item) => (
              <div
                key={item.id}
                className={`about-studio-slide about-studio-slide--${item.orientation}`}
              >
                {item.type === 'video' ? (
                  <video
                    src={item.src}
                    poster={item.poster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="about-studio-media"
                  />
                ) : (
                  <img src={item.src} alt={item.alt} className="about-studio-media" />
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            className="about-carousel-btn about-carousel-btn--next"
            aria-label="Next Item"
            onClick={() => scrollGallery(studioTrackRef, 1)}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* Mobile single-card carousel track */}
        <div className="about-studio-carousel-mobile-wrap">
          <button
            type="button"
            className="about-carousel-btn about-carousel-btn--prev"
            aria-label="Previous Item"
            onClick={() => scrollGallery(mobileTrackRef, -1)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <div ref={mobileTrackRef} className="about-studio-mobile-track">
            {ABOUT_STUDIO_GALLERY.map((item) => (
              <div key={item.id} className="about-studio-mobile-slide">
                {item.type === 'video' ? (
                  <video
                    src={item.src}
                    poster={item.poster}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="about-studio-media"
                  />
                ) : (
                  <img src={item.src} alt={item.alt} className="about-studio-media" />
                )}
              </div>
            ))}
          </div>

          <button
            type="button"
            className="about-carousel-btn about-carousel-btn--next"
            aria-label="Next Item"
            onClick={() => scrollGallery(mobileTrackRef, 1)}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        <div className="about-studio-footer-row">
          <span className="about-studio-cozy">Looks Cozy?</span>
          <a href="/playground" className="btn-outline" onClick={(e) => go(e, '/playground')}>
            You Should Try Our Co-Work
          </a>
        </div>
      </section>

      {/* 10. Made Here / Our Brandworlds (Desktop Only) */}
      <section className="about-brandworlds-section">
        <div className="about-brandworlds-header">
          <p className="about-brandworlds-kicker">
            Made
            <br />
            Here
          </p>
          <h3 className="about-brandworlds-title">Our Brandworlds</h3>
        </div>

        <div className="about-brandworlds-row-1">
          <a
            href={`/project/${bwEstrada.slug}`}
            className="work-card"
            onClick={(e) => go(e, `/project/${bwEstrada.slug}`)}
          >
            <div className="about-bw-media about-bw-media--estrada">
              <img src={bwEstrada.image} alt={bwEstrada.title} className="work-card__img" />
            </div>
            <h4 className="work-card__title">{bwEstrada.title}</h4>
            <p className="work-card__tags">{bwEstrada.tags}</p>
          </a>

          <a
            href={`/project/${bwConfellows.slug}`}
            className="work-card"
            onClick={(e) => go(e, `/project/${bwConfellows.slug}`)}
          >
            <div className="about-bw-media about-bw-media--confellows">
              <img src={bwConfellows.image} alt={bwConfellows.title} className="work-card__img" />
            </div>
            <h4 className="work-card__title">{bwConfellows.title}</h4>
            <p className="work-card__tags">{bwConfellows.tags}</p>
          </a>
        </div>

        <div className="about-brandworlds-row-2">
          <a
            href={`/project/${bwNortada.slug}`}
            className="work-card"
            onClick={(e) => go(e, `/project/${bwNortada.slug}`)}
          >
            <div className="about-bw-media about-bw-media--nortada">
              <img src={bwNortada.image} alt={bwNortada.title} className="work-card__img" />
            </div>
            <h4 className="work-card__title">{bwNortada.title}</h4>
            <p className="work-card__tags">{bwNortada.tags}</p>
          </a>

          <div className="about-bw-spacer" />

          <a
            href={`/project/${bwProactive.slug}`}
            className="work-card"
            onClick={(e) => go(e, `/project/${bwProactive.slug}`)}
          >
            <div className="about-bw-media about-bw-media--proactive">
              <img src={bwProactive.image} alt={bwProactive.title} className="work-card__img" />
            </div>
            <h4 className="work-card__title">{bwProactive.title}</h4>
            <p className="work-card__tags">{bwProactive.tags}</p>
          </a>
        </div>

        <div className="about-brandworlds-cta">
          <a href="/work" className="btn-outline" onClick={(e) => go(e, '/work')}>
            Okay, Show Me More
          </a>
        </div>
      </section>

      {/* 11. Testimonials (Desktop Only) */}
      <div className="work-desktop-only">
        <TestimonialsSection navigate={navigate} />
      </div>

      {/* 12. Get Started Form (Desktop + Mobile) */}
      <div id="get-started">
        <InquirySection />
      </div>

      {/* 13. Footer */}
      <Footer />
    </div>
  );
}
