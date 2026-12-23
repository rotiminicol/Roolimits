import React, { useState } from 'react';
import { NAV_ITEMS } from '../data/siteData';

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
          Merge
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
          <span>CART</span>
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
          MENU
        </button>
      )}

      {mobileOpen && (
        <div className="mobile-menu-overlay" role="dialog" aria-label="Mobile menu">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <a href="/" className="top-bar__logo" onClick={(e) => handleNav(e, '/')}>
              Merge
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              style={{ fontSize: '18px', border: '1px solid #181818', padding: '8px 14px' }}
            >
              CLOSE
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
            <a href="mailto:hello@studio-merge.com" style={{ fontSize: '16px' }}>
              hello@studio-merge.com
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenCart();
              }}
              style={{ fontSize: '16px', textDecoration: 'underline' }}
            >
              CART ({cartCount})
            </button>
          </div>
        </div>
      )}
    </>
  );
}
