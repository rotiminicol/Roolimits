import React, { useState } from 'react';
import { PAGE_TEXT, TESTIMONIALS } from '../data/siteData';

export function TestimonialsSection({ navigate }) {
  const [index, setIndex] = useState(0);
  const current = TESTIMONIALS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="testimonials-section">
      <div>
        <h2 className="testimonials-heading">
          {PAGE_TEXT.testimonials.headingLines.map((line, i) => (
            <React.Fragment key={line}>
              {i > 0 && <br />}
              {line}
            </React.Fragment>
          ))}
        </h2>
        <p className="testimonials-sub">{PAGE_TEXT.testimonials.sub}</p>
      </div>

      <div className="testimonial-stage" aria-live="polite">
        <p className="testimonial-quote">{current.quote}</p>
        <p className="testimonial-author">{current.author}</p>

        <div className="testimonial-controls">
          <a
            href={current.href}
            className="testimonial-link"
            onClick={(e) => {
              e.preventDefault();
              navigate(current.href);
            }}
          >
            {PAGE_TEXT.testimonials.linkLabel}
          </a>

          <div className="testimonial-nav">
            <button
              type="button"
              className={`testimonial-nav__btn ${index === 0 ? 'testimonial-nav__btn--muted' : ''}`}
              onClick={handlePrev}
            >
              {PAGE_TEXT.testimonials.prevLabel}
            </button>
            <button
              type="button"
              className={`testimonial-nav__btn ${index === TESTIMONIALS.length - 1 ? 'testimonial-nav__btn--muted' : ''}`}
              onClick={handleNext}
            >
              {PAGE_TEXT.testimonials.nextLabel}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
