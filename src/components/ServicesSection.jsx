import React from 'react';
import { SERVICES_GROUPS } from '../data/siteData';
import { BrandworldsUnderline, HandDrawnArrow } from './SvgAssets';

export function ServicesSection({ navigate }) {
  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <section className="services-section">
      <div className="services-top">
        <div className="services-tag-col">
          <div className="services-tag-text">
            <p>This is</p>
            <p>what we do</p>
          </div>
          <HandDrawnArrow className="services-arrow-svg" />
        </div>

        <div className="services-headline-wrap">
          <h2 className="services-headline">
            We don’t design logos. We build{' '}
            <span className="brandworlds-underline-wrap">
              Brandworlds.
              <BrandworldsUnderline className="brandworlds-underline-svg" />
            </span>
          </h2>

          <h5 className="services-lead">
            A logo is great, but it’s lonely on its own. Your brand needs a place to live, a
            universe where every interaction feels consistent, intentional, and unmistakably you.
            <br />
            That’s what we call a Brandworld.
          </h5>

          <p className="services-bonus">
            (Bonus Points: You won’t have to juggle five different agencies)
          </p>
        </div>
      </div>

      <div className="services-matrix">
        {SERVICES_GROUPS.map((group) => (
          <div key={group.title} className="service-group">
            <p className="service-group__title">{group.title}</p>
            <div className="service-group__list">
              {group.items.map((item) => (
                <p key={item} className="service-group__item">
                  {item}
                </p>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="services-cta-wrap">
        <a href="/contact" className="btn-outline" onClick={(e) => go(e, '/contact')}>
          Yeah...This feels like a lot. Want to chat?
        </a>
      </div>
    </section>
  );
}
