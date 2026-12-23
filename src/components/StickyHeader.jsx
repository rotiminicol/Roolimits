import React, { useState } from 'react';
import { NAV_ITEMS, PAGE_TEXT, SITE_SETTINGS } from '../data/siteData';

export function StickyHeader({
  navigate,
  cartCount,
  onOpenCart,
  activePath,
  variant = 'sticky',
  hideMobileTrigger = false,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (e, path) => {
    e.preventDefault();
    setMobileOpen(false);
    navigate(path);
  };

  const isOverlay = variant === 'overlay';

  return (
    <>
      <header className={isOverlay ? 'sticky-header sticky-header--overlay' : 'sticky-header'}>
        <a href="/" className="sticky-header__logo" onClick={(e) => handleNav(e, '/')}>
          {PAGE_TEXT.header.logo || SITE_SETTINGS.siteName}
        </a>

        <nav className="sticky-header__nav" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const isActive = activePath === item.path;
            return (
              <a
                key={item.num}
                href={item.path}
                className={`nav-item${isActive ? ' nav-item--active' : ''}`}
                onClick={(e) => handleNav(e, item.path)}
              >
                <span className="nav-item__num">{item.num}</span>
                <span className="nav-item__label">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          className="cart-btn"
          onClick={onOpenCart}
          aria-label={`Cart with ${cartCount} items`}
        >
          <span>{PAGE_TEXT.header.cartLabel}</span>
          <span className="cart-btn__badge">{cartCount}</span>
        </button>
      </header>

      {!hideMobileTrigger && (
        <button
          type="button"
          className="mobile-menu-fab"
          onClick={() => setMobileOpen(true)}
          aria-haspopup="dialog"
        >
          {PAGE_TEXT.header.menuLabel}
        </button>
      )}

      {mobileOpen && (
        <div className="mobile-menu-overlay" role="dialog" aria-label="Mobile menu">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <a href="/" className="top-bar__logo" onClick={(e) => handleNav(e, '/')}>
              {PAGE_TEXT.header.logo || SITE_SETTINGS.siteName}
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              style={{ fontSize: '18px', border: '1px solid #181818', padding: '8px 14px' }}
            >
              {PAGE_TEXT.header.closeLabel}
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {NAV_ITEMS.map((item) => (
              <a
                key={item.num}
                href={item.path}
                onClick={(e) => handleNav(e, item.path)}
                style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}
              >
                <span style={{ fontSize: '14px', marginTop: '4px' }}>{item.num}</span>
                <span style={{ fontFamily: 'var(--font-medium)', fontSize: '42px', lineHeight: 1 }}>
                  {item.label}
                </span>
              </a>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <a href={`mailto:${SITE_SETTINGS.email}`} style={{ fontSize: '16px' }}>
              {SITE_SETTINGS.email}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCart();
              }}
              style={{ fontSize: '16px', textDecoration: 'underline' }}
            >
              {PAGE_TEXT.header.cartLabel} ({cartCount})
            </button>
          </div>
        </div>
      )}
    </>
  );
}
