import React from 'react';
import { PAGE_TEXT, SERVICES_GROUPS } from '../data/siteData';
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
            {PAGE_TEXT.services.tagLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
          <HandDrawnArrow className="services-arrow-svg" />
        </div>

        <div className="services-headline-wrap">
          <h2 className="services-headline">
            {PAGE_TEXT.services.headlinePre}
            <span className="brandworlds-underline-wrap">
              {PAGE_TEXT.services.headlineUnderline}
              <BrandworldsUnderline className="brandworlds-underline-svg" />
            </span>
          </h2>

          <h5 className="services-lead">
            {PAGE_TEXT.services.leadParagraphs.map((para, i) => (
              <React.Fragment key={i}>
                {para.split('\n').map((line, li) => (
                  <React.Fragment key={li}>
                    {li > 0 && <br />}
                    {line}
                  </React.Fragment>
                ))}
                {i < PAGE_TEXT.services.leadParagraphs.length - 1 && <br />}
              </React.Fragment>
            ))}
          </h5>

          <p className="services-bonus">{PAGE_TEXT.services.bonus}</p>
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
          {PAGE_TEXT.services.cta}
        </a>
      </div>
    </section>
  );
}
