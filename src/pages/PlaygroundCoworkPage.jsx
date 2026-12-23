import React, { useState } from 'react';
import {
  COWORK_HERO_MEDIA,
  COWORK_PERKS,
  COWORK_PLANS,
  COWORK_VALUES,
} from '../data/siteData';
import { StickyHeader } from '../components/StickyHeader';
import {
  PlaygroundCollageHero,
  PlaygroundEditorialIntro,
  PlaygroundPerksGallery,
  PlaygroundValueRows,
} from '../components/PlaygroundSubSections';
import { Footer } from '../components/Footer';

const COUNTRY_CODES = [
  { label: 'PT (+351)', value: '+351' },
  { label: 'ES (+34)', value: '+34' },
  { label: 'FR (+33)', value: '+33' },
  { label: 'UK (+44)', value: '+44' },
  { label: 'US (+1)', value: '+1' },
  { label: 'DE (+49)', value: '+49' },
];

export function PlaygroundCoworkPage({ navigate, cartCount, onOpenCart }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+351');
  const [phone, setPhone] = useState('');
  const [scheduleVisit, setScheduleVisit] = useState(false);
  const [lookingFor, setLookingFor] = useState('A Drop-In-Day');
  const [formStatus, setFormStatus] = useState('');

  const scrollToForm = (presetPlan = null, checkVisit = false) => {
    if (presetPlan) setLookingFor(presetPlan);
    if (checkVisit) setScheduleVisit(true);
    const el = document.getElementById('cowork-booking-form');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setFormStatus('Please fill in your name and email.');
      return;
    }
    setFormStatus(
      `Thanks ${name}! Your ${lookingFor} request has been noted (${countryCode} ${phone || 'no phone'}).`
    );
    setName('');
    setEmail('');
    setPhone('');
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
        media={COWORK_HERO_MEDIA}
        eyebrow="Coworking"
        title="A Space For The Doers"
        subtitleLines={[
          'Everything you need to work hard easily.',
          'Focus, community, and a desk with a vibe.',
        ]}
        ctaLabel="Join The Playground"
        onCtaClick={() => scrollToForm()}
      />

      {/* 2. Editorial Intro */}
      <PlaygroundEditorialIntro
        eyebrow="This is the physical home of Studio Merge and The Social Magazine."
        lines={[
          'We open the floor to designers, coders, artists, writers... It’s a space for collision.',
          "If you want a silent library, this isn't it. If you want a creative community to bounce ideas off, you found it.",
        ]}
      />

      {/* 3. Three Hairline-Divided Value Rows */}
      <PlaygroundValueRows
        kicker="Some things you’ll only find here..."
        rows={COWORK_VALUES}
        footerSlot={
          <div className="pg-values-cta-wrap">
            <button
              type="button"
              className="btn-solid"
              onClick={() => scrollToForm(null, true)}
            >
              Book A Tour
            </button>
          </div>
        }
      />

      {/* 4. THE DESK PLANS */}
      <section className="cw-plans-section">
        <div className="cw-plans-header">
          <p className="cw-plans-kicker">
            Get your sit
            <br />
            at the table
          </p>
          <h2 className="cw-plans-title">THE DESK PLANS</h2>
        </div>

        <div className="cw-plans-grid">
          {COWORK_PLANS.map((plan) => (
            <div key={plan.id} className="cw-plan-card">
              <div className="cw-plan-card__media">
                <img
                  src={plan.image}
                  alt={plan.title.replace('\n', ' ')}
                  className="cw-plan-card__img"
                  style={{ objectPosition: plan.objectPosition }}
                />
              </div>

              <div className="cw-plan-card__body">
                <h5 className="cw-plan-card__title">{plan.title}</h5>
                <div className="cw-plan-card__details">
                  <p className="cw-plan-card__desc">{plan.description}</p>
                  <button
                    type="button"
                    className="btn-outline cw-plan-card__price-btn"
                    onClick={() => scrollToForm(plan.radioValue)}
                  >
                    {plan.price}
                  </button>
                  {plan.footnote && <p className="cw-plan-card__footnote">{plan.footnote}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="cw-plans-cta-wrap">
          <button type="button" className="btn-solid" onClick={() => scrollToForm()}>
            This Is For Me
          </button>
        </div>
      </section>

      {/* 5. The Perks / WHAT'S INCLUDED */}
      <PlaygroundPerksGallery
        kickerLines={['The perks']}
        title="WHAT’S INCLUDED"
        perks={COWORK_PERKS}
      />

      {/* 6. Tour CTA Banner ("Come For A Tour And A Coffee") */}
      <section className="pg-center-banner">
        <h4 className="pg-center-banner__eyebrow">Still Unsure?</h4>
        <h1 className="pg-center-banner__title">
          Come For A Tour
          <br />
          And A Coffee
        </h1>
        <h6 className="pg-center-banner__sub">No strings attached, just a vibe check.</h6>
        <button
          type="button"
          className="btn-solid"
          onClick={() => scrollToForm(null, true)}
        >
          Say Hello!
        </button>
      </section>

      {/* 7. "Let's Book Your Stay" Cowork Form */}
      <section id="cowork-booking-form" className="cw-form-section">
        <h4 className="pg-form-heading">Let&apos;s Book Your Stay</h4>

        <form className="cw-form" aria-label="CoWork" onSubmit={handleSubmit} noValidate>
          <div className="cw-form__row-2">
            <input
              type="text"
              className="pg-input-box"
              placeholder="Name"
              aria-label="Nome"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="email"
              className="pg-input-box"
              placeholder="eMail"
              aria-label="Email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="cw-form__row-2 cw-form__row-phone">
            <div className="cw-phone-box pg-input-box">
              <div className="cw-phone-select-wrap">
                <span className="cw-globe-icon" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="10" />
                    <line x1="2" y1="12" x2="22" y2="12" />
                    <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </span>
                <select
                  aria-label="Telefone. Phone. Select a country code"
                  className="cw-phone-select"
                  value={countryCode}
                  onChange={(e) => setCountryCode(e.target.value)}
                >
                  {COUNTRY_CODES.map((c) => (
                    <option key={c.value} value={c.value}>
                      {c.label}
                    </option>
                  ))}
                </select>
              </div>
              <input
                type="tel"
                className="cw-phone-input"
                placeholder="I Prefer That You Call Me"
                aria-label="Telefone. Phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <label className="cw-visit-check">
              <input
                type="checkbox"
                checked={scheduleVisit}
                onChange={(e) => setScheduleVisit(e.target.checked)}
              />
              <span className="cw-visit-check__box" aria-hidden="true" />
              <span>I Want To Schedule A Visit</span>
            </label>
          </div>

          <div className="cw-radio-group" role="radiogroup" aria-label="I'm looking for:">
            <p className="cw-radio-group__label">I&apos;m looking for: *</p>
            {['A Drop-In-Day', 'A Monthly Residence'].map((opt) => (
              <label key={opt} className="cw-radio-item">
                <input
                  type="radio"
                  name="lookingFor"
                  value={opt}
                  checked={lookingFor === opt}
                  onChange={() => setLookingFor(opt)}
                />
                <span className="cw-radio-item__circle" aria-hidden="true" />
                <span>{opt}</span>
              </label>
            ))}
          </div>

          <button type="submit" className="btn-solid cw-submit-btn">
            I&apos;m A Doer
          </button>

          {formStatus && <p className="pg-form-status">{formStatus}</p>}
        </form>
      </section>

      <Footer />
    </div>
  );
}
