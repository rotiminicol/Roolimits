import React, { useState } from 'react';
import { TESTIMONIALS } from '../data/siteData';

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
          Love letters
          <br />
          from our
          <br />
          clients
        </h2>
        <p className="testimonials-sub">
          We believe the process should be just as enjoyable as the launch party. Here are some of our favorite notes from recent projects.
        </p>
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
            Tell Me More
          </a>

          <div className="testimonial-nav">
            <button
              type="button"
              className={`testimonial-nav__btn ${index === 0 ? 'testimonial-nav__btn--muted' : ''}`}
              onClick={handlePrev}
            >
              Previous
            </button>
            <button
              type="button"
              className={`testimonial-nav__btn ${index === TESTIMONIALS.length - 1 ? 'testimonial-nav__btn--muted' : ''}`}
              onClick={handleNext}
            >
              Next
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
