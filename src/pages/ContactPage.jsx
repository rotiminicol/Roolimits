import React, { useState } from 'react';
import { StickyHeader } from '../components/StickyHeader';
import { InquirySection } from '../components/InquirySection';
import { Footer } from '../components/Footer';
import { CONTACT_FAQS, PAGE_TEXT } from '../data/siteData';

export function ContactPage({ navigate, cartCount, onOpenCart }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleItem = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <div className="contact-page">
      <StickyHeader
        navigate={navigate}
        cartCount={cartCount}
        onOpenCart={onOpenCart}
        activePath="/contact"
        showMobileMenu
      />

      <main className="contact-main">
        {/* Top Hero Header */}
        <section className="contact-hero" aria-label="Questions and answers intro">
          <p className="contact-hero__eyebrow">{PAGE_TEXT.contact.eyebrow}</p>
          <h1 className="contact-hero__title">
            {PAGE_TEXT.contact.titleLines.map((line, i) => (
              <React.Fragment key={line}>
                {i > 0 && <br />}
                {line}
              </React.Fragment>
            ))}
          </h1>
        </section>

        {/* FAQ Accordion */}
        <section className="contact-faq" aria-label="Questions and answers">
          {CONTACT_FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.id} className="contact-faq__item">
                <button
                  type="button"
                  className="contact-faq__trigger"
                  aria-expanded={isOpen}
                  aria-controls={item.id}
                  onClick={() => toggleItem(idx)}
                >
                  <span className="contact-faq__question">{item.question}</span>
                  <span className="contact-faq__icon" aria-hidden="true">
                    {isOpen ? (
                      <svg width="26" height="2" viewBox="0 0 26 2" fill="none">
                        <line x1="0" y1="1" x2="26" y2="1" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    ) : (
                      <svg width="26" height="26" viewBox="0 0 26 26" fill="none">
                        <line x1="0" y1="13" x2="26" y2="13" stroke="currentColor" strokeWidth="1.5" />
                        <line x1="13" y1="0" x2="13" y2="26" stroke="currentColor" strokeWidth="1.5" />
                      </svg>
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div id={item.id} className="contact-faq__panel">
                    {item.answers.map((paragraph, pIdx) => (
                      <p key={pIdx} className="contact-faq__answer">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </section>
      </main>

      <InquirySection />
      <Footer navigate={navigate} />
    </div>
  );
}
