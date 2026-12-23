import React from 'react';
import { PLAYGROUND_PANELS } from '../data/siteData';
import { StickyHeader } from '../components/StickyHeader';

export function PlaygroundPage({ navigate, cartCount, onOpenCart }) {
  const go = (e, path) => {
    e.preventDefault();
    navigate(path);
  };

  return (
    <div className="playground-page">
      <div className="playground-header-wrap">
        <StickyHeader
          navigate={navigate}
          cartCount={cartCount}
          onOpenCart={onOpenCart}
          activePath="/playground"
          variant="overlay"
        />
      </div>

      <main className="playground-split">
        {PLAYGROUND_PANELS.map((panel) => (
          <section
            key={panel.id}
            className={`playground-panel playground-panel--${panel.id}`}
          >
            <picture className="playground-panel__picture">
              <source media="(max-width: 767px)" srcSet={panel.mobileImage} />
              <img
                src={panel.desktopImage}
                alt={panel.alt}
                className="playground-panel__bg"
                style={{ objectPosition: panel.objectPosition }}
              />
            </picture>

            <div className="playground-panel__scrim" aria-hidden="true" />

            <div className="playground-panel__content">
              <p className="playground-panel__eyebrow">{panel.eyebrow}</p>
              <h1 className="playground-panel__title">{panel.title}</h1>
              <h5 className="playground-panel__subtitle">
                {panel.subtitleLines.map((line, idx) => (
                  <React.Fragment key={line}>
                    {idx > 0 && <br />}
                    {line}
                  </React.Fragment>
                ))}
              </h5>
              <a
                href={panel.href}
                className="playground-panel__cta"
                onClick={(e) => go(e, panel.href)}
              >
                <span>{panel.ctaLabel}</span>
              </a>
            </div>
          </section>
        ))}
      </main>
    </div>
  );
}
