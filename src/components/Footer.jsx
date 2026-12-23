import React, { useState } from 'react';
import { PAGE_TEXT, SITE_SETTINGS } from '../data/siteData';

export function Footer() {
  const [hoveredSlot, setHoveredSlot] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState('');

  const ft = PAGE_TEXT.footer;

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      setSubscribed(ft.subscribeError);
      return;
    }
    setSubscribed(ft.subscribeSuccess);
    setNewsletterEmail('');
  };

  const socials = [
    { label: 'Instagram', url: SITE_SETTINGS.instagramUrl },
    { label: 'TikTok', url: SITE_SETTINGS.tiktokUrl },
  ];

  return (
    <footer className="site-footer">
      {/* Row 1: Address / Drop By For A Coffee */}
      <div className="footer-row">
        <div>
          <a
            href={ft.addressUrl}
            target="_blank"
            rel="noreferrer"
            className="footer-left__item footer-left__item--shift"
            onMouseEnter={() => setHoveredSlot('address')}
            onMouseLeave={() => setHoveredSlot(null)}
          >
            {ft.addressLines.map((line, i) => (
              <React.Fragment key={line}>
                {i > 0 && <br />}
                {line}
              </React.Fragment>
            ))}
          </a>
        </div>
        <div className="footer-hover-slot">
          <h3
            className={`footer-hover-title ${
              hoveredSlot === 'address' ? 'footer-hover-title--visible' : ''
            }`}
          >
            {ft.coffeeTitleLines.map((line, i) => (
              <React.Fragment key={line}>
                {i > 0 && <br />}
                {line}
              </React.Fragment>
            ))}
          </h3>
        </div>
      </div>

      {/* Row 2: Newsletter */}
      <div className="footer-row">
        <div>
          <p className="footer-left__item">{ft.newsletterLabel}</p>
        </div>
        <div>
          <form className="footer-subscribe-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              className="footer-subscribe-input"
              placeholder={ft.emailPlaceholder}
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              aria-label="Email"
              required
            />
            <button type="submit" className="footer-subscribe-btn">
              {ft.subscribeLabel}
            </button>
            {subscribed && <p className="footer-subscribe-feedback">{subscribed}</p>}
          </form>
        </div>
      </div>

      {/* Row 3: Email / Talk To A Human */}
      <div className="footer-row">
        <div>
          <a
            href={`mailto:${SITE_SETTINGS.email}`}
            className="footer-left__item footer-left__item--shift"
            onMouseEnter={() => setHoveredSlot('email')}
            onMouseLeave={() => setHoveredSlot(null)}
          >
            {SITE_SETTINGS.email}
          </a>
        </div>
        <div className="footer-hover-slot">
          <h3
            className={`footer-hover-title ${
              hoveredSlot === 'email' ? 'footer-hover-title--visible' : ''
            }`}
          >
            {ft.emailHoverTitle}
          </h3>
        </div>
      </div>

      {/* Row 4: Socials / Follow Or DM Us */}
      <div className="footer-row">
        <div>
          <div
            className="footer-socials"
            onMouseEnter={() => setHoveredSlot('social')}
            onMouseLeave={() => setHoveredSlot(null)}
          >
            {socials.map((s) => (
              <a key={s.label} href={s.url} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <div className="footer-hover-slot">
          <h3
            className={`footer-hover-title ${
              hoveredSlot === 'social' ? 'footer-hover-title--visible' : ''
            }`}
          >
            {ft.socialsHoverTitle}
          </h3>
        </div>
      </div>
    </footer>
  );
}
