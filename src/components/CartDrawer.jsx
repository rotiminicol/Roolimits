import React from 'react';

export function CartDrawer({ open, onClose, items, onRemove, onClear }) {
  if (!open) return null;
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <div className="cart-backdrop" onClick={onClose} role="dialog" aria-label="Shopping cart">
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              paddingBottom: '20px',
              borderBottom: '1px solid #C8CACB',
            }}
          >
            <h2 style={{ fontFamily: 'var(--font-medium)', fontSize: '28px', fontWeight: 400 }}>
              Cart ({items.reduce((s, i) => s + i.qty, 0)})
            </h2>
            <button
              type="button"
              onClick={onClose}
              style={{ fontSize: '16px', textDecoration: 'underline' }}
            >
              Close
            </button>
          </div>

          {items.length === 0 ? (
            <p style={{ marginTop: '32px', color: '#7a7a78', fontSize: '16px' }}>
              Your cart is empty.
            </p>
          ) : (
            <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {items.map((item) => (
                <div
                  key={item.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                    paddingBottom: '14px',
                    borderBottom: '1px solid rgba(24,24,24,0.12)',
                  }}
                >
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                    {item.image && (
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: '52px',
                          height: '52px',
                          objectFit: 'cover',
                          backgroundColor: '#181818',
                          flexShrink: 0,
                        }}
                      />
                    )}
                    <div>
                      <p style={{ fontSize: '16px', lineHeight: 1.2 }}>{item.name}</p>
                      <p style={{ fontSize: '14px', color: '#7a7a78', marginTop: '4px' }}>
                        Qty {item.qty} · {Number(item.price).toFixed(2).replace('.', ',')} €
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    style={{ fontSize: '14px', textDecoration: 'underline', flexShrink: 0 }}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div style={{ borderTop: '1px solid #181818', paddingTop: '20px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '20px',
                marginBottom: '16px',
              }}
            >
              <span>Total</span>
              <span>{total.toFixed(2).replace('.', ',')} €</span>
            </div>
            <button
              type="button"
              onClick={onClear}
              style={{
                width: '100%',
                height: '44px',
                backgroundColor: '#181818',
                color: '#F2F2F0',
                fontSize: '16px',
              }}
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
