import React, { useState } from 'react';

export function Footer() {
  const [hoveredSlot, setHoveredSlot] = useState(null);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState('');

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      setSubscribed('Please enter a valid email address.');
      return;
    }
    setSubscribed('Subscribed — welcome to Merge.');
    setNewsletterEmail('');
  };

  return (
    <footer className="site-footer">
      {/* Row 1: Address / Drop By For A Coffee */}
      <div className="footer-row">
        <div>
          <a
            href="https://maps.app.goo.gl/SL2zhF5ZDXwK3bxY8"
            target="_blank"
            rel="noreferrer"
            className="footer-left__item footer-left__item--shift"
            onMouseEnter={() => setHoveredSlot('address')}
            onMouseLeave={() => setHoveredSlot(null)}
          >
            Rua Calouste Gulbenkian,
            <br />
            Loja 3, Porto, Portugal
          </a>
        </div>
        <div className="footer-hover-slot">
          <h3
            className={`footer-hover-title ${
              hoveredSlot === 'address' ? 'footer-hover-title--visible' : ''
            }`}
          >
            Drop By For A
            <br />
            Coffee
          </h3>
        </div>
      </div>

      {/* Row 2: Newsletter */}
      <div className="footer-row">
        <div>
          <p className="footer-left__item">Keep Up With Everything</p>
        </div>
        <div>
          <form className="footer-subscribe-form" onSubmit={handleSubscribe}>
            <input
              type="email"
              className="footer-subscribe-input"
              placeholder="Email"
              value={newsletterEmail}
              onChange={(e) => setNewsletterEmail(e.target.value)}
              aria-label="Email"
              required
            />
            <button type="submit" className="footer-subscribe-btn">
              Submit
            </button>
            {subscribed && <p className="footer-subscribe-feedback">{subscribed}</p>}
          </form>
        </div>
      </div>

      {/* Row 3: Email / Talk To A Human */}
      <div className="footer-row">
        <div>
          <a
            href="mailto:hello@studio-merge.com"
            className="footer-left__item footer-left__item--shift"
            onMouseEnter={() => setHoveredSlot('email')}
            onMouseLeave={() => setHoveredSlot(null)}
          >
            hello@studio-merge.com
          </a>
        </div>
        <div className="footer-hover-slot">
          <h3
            className={`footer-hover-title ${
              hoveredSlot === 'email' ? 'footer-hover-title--visible' : ''
            }`}
          >
            Talk To A Human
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
            <a href="https://www.instagram.com/studio.merge/" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://www.linkedin.com/company/studiomerge" target="_blank" rel="noreferrer">
              Linkedin
            </a>
            <a
              href="https://mergingideas.substack.com/?utm_source=global-search"
              target="_blank"
              rel="noreferrer"
            >
              Substack
            </a>
          </div>
        </div>
        <div className="footer-hover-slot">
          <h3
            className={`footer-hover-title ${
              hoveredSlot === 'social' ? 'footer-hover-title--visible' : ''
            }`}
          >
            Follow Or DM Us
          </h3>
        </div>
      </div>
    </footer>
  );
}
