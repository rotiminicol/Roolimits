import React, { useMemo, useState } from 'react';
import { StickyHeader } from '../components/StickyHeader';
import { Footer } from '../components/Footer';
import {
  STORE_CATEGORIES,
  STORE_COLORS,
  STORE_PRODUCTS,
  STORE_SIZES,
  STORE_SORT_OPTIONS,
} from '../data/siteData';

export function formatEuro(value) {
  return `${Number(value).toFixed(2).replace('.', ',')} €`;
}

export function StorePage({
  navigate,
  categorySlug = 'all-products',
  cartCount,
  onOpenCart,
  onAddToCart,
}) {
  const [priceOpen, setPriceOpen] = useState(true);
  const [colorOpen, setColorOpen] = useState(false);
  const [sizeOpen, setSizeOpen] = useState(false);

  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(25);
  const [selectedColors, setSelectedColors] = useState([]);
  const [selectedSizes, setSelectedSizes] = useState([]);
  const [sortBy, setSortBy] = useState('recommended');
  const [sortMenuOpen, setSortMenuOpen] = useState(false);
  const [hoveredId, setHoveredId] = useState(null);

  const activeCategory =
    STORE_CATEGORIES.find((cat) => cat.slug === categorySlug) || STORE_CATEGORIES[0];

  const toggleSelection = (list, setList, value) => {
    setList(list.includes(value) ? list.filter((item) => item !== value) : [...list, value]);
  };

  const hasActiveFilters =
    minPrice > 0 || maxPrice < 25 || selectedColors.length > 0 || selectedSizes.length > 0;

  const clearFilters = () => {
    setMinPrice(0);
    setMaxPrice(25);
    setSelectedColors([]);
    setSelectedSizes([]);
  };

  const filteredProducts = useMemo(() => {
    const matches = STORE_PRODUCTS.filter((product) => {
      if (!product.categories.includes(activeCategory.slug)) return false;
      if (product.price < minPrice || product.price > maxPrice) return false;
      if (
        selectedColors.length > 0 &&
        !selectedColors.some((color) => product.colors.includes(color))
      ) {
        return false;
      }
      if (
        selectedSizes.length > 0 &&
        !selectedSizes.some((size) => product.sizes.includes(size))
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...matches];
    if (sortBy === 'newest') {
      sorted.sort((a, b) => a.newestOrder - b.newestOrder);
    } else if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'name-desc') {
      sorted.sort((a, b) => b.name.localeCompare(a.name));
    }
    return sorted;
  }, [activeCategory.slug, minPrice, maxPrice, selectedColors, selectedSizes, sortBy]);

  const currentSortLabel =
    STORE_SORT_OPTIONS.find((opt) => opt.value === sortBy)?.label || 'Recommended';

  return (
    <div className="store-page">
      <StickyHeader
        navigate={navigate}
        cartCount={cartCount}
        onOpenCart={onOpenCart}
        activePath="/category/all-products"
        showMobileMenu
      />

      <main className="store-main">
        {/* Hero Title Row */}
        <section className="store-hero" aria-label="Store heading">
          <p className="store-hero__eyebrow">
            Limited
            <br />
            Runs &amp; Print
          </p>
          <h1 className="store-hero__title">
            The Curated
            <br />
            Goods
          </h1>
        </section>

        {/* Breadcrumb */}
        <nav className="store-breadcrumb" aria-label="Breadcrumb">
          <button
            type="button"
            className="store-breadcrumb__link"
            onClick={() => navigate('/')}
          >
            Home
          </button>
          <span className="store-breadcrumb__sep" aria-hidden="true">
            &gt;
          </span>
          <span className="store-breadcrumb__current">{activeCategory.label}</span>
        </nav>

        {/* Main Split: Sidebar Filters + Product Grid */}
        <section className="store-catalog">
          <aside className="store-sidebar" aria-label="Product filters">
            <div className="store-sidebar__section">
              <h2 className="store-sidebar__heading">Search</h2>
              <ul className="store-cat-list">
                {STORE_CATEGORIES.map((category) => {
                  const isActive = category.slug === activeCategory.slug;
                  return (
                    <li key={category.slug}>
                      <button
                        type="button"
                        className={`store-cat-btn ${isActive ? 'is-active' : ''}`}
                        onClick={() => navigate(`/category/${category.slug}`)}
                      >
                        {category.label}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="store-sidebar__section">
              <div className="store-filter-header">
                <h2 className="store-sidebar__heading">Filter</h2>
                {hasActiveFilters && (
                  <button
                    type="button"
                    className="store-clear-filters"
                    onClick={clearFilters}
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Price Filter Accordion */}
              <div className="store-filter-group">
                <button
                  type="button"
                  className="store-filter-trigger"
                  aria-expanded={priceOpen}
                  onClick={() => setPriceOpen((prev) => !prev)}
                >
                  <span>Price</span>
                  <span aria-hidden="true">{priceOpen ? '−' : '+'}</span>
                </button>
                {priceOpen && (
                  <div className="store-filter-body">
                    <div className="store-price-slider">
                      <div className="store-price-slider__track" />
                      <div
                        className="store-price-slider__fill"
                        style={{
                          left: `${(minPrice / 25) * 100}%`,
                          right: `${100 - (maxPrice / 25) * 100}%`,
                        }}
                      />
                      <input
                        type="range"
                        min={0}
                        max={25}
                        step={1}
                        value={minPrice}
                        aria-label="Minimum price"
                        onChange={(e) => {
                          const next = Number(e.target.value);
                          setMinPrice(Math.min(next, maxPrice));
                        }}
                      />
                      <input
                        type="range"
                        min={0}
                        max={25}
                        step={1}
                        value={maxPrice}
                        aria-label="Maximum price"
                        onChange={(e) => {
                          const next = Number(e.target.value);
                          setMaxPrice(Math.max(next, minPrice));
                        }}
                      />
                    </div>
                    <div className="store-price-bounds">
                      <span>€{minPrice}</span>
                      <span>€{maxPrice}</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Color Filter Accordion */}
              <div className="store-filter-group">
                <button
                  type="button"
                  className="store-filter-trigger"
                  aria-expanded={colorOpen}
                  onClick={() => setColorOpen((prev) => !prev)}
                >
                  <span>Color</span>
                  <span aria-hidden="true">{colorOpen ? '−' : '+'}</span>
                </button>
                {colorOpen && (
                  <div className="store-filter-body store-check-list">
                    {STORE_COLORS.map((color) => {
                      const checked = selectedColors.includes(color.name);
                      return (
                        <label key={color.name} className="store-check-item">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              toggleSelection(selectedColors, setSelectedColors, color.name)
                            }
                          />
                          <span
                            className="store-color-dot"
                            style={{ backgroundColor: color.hex }}
                            aria-hidden="true"
                          />
                          <span>{color.name}</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Size Filter Accordion */}
              <div className="store-filter-group">
                <button
                  type="button"
                  className="store-filter-trigger"
                  aria-expanded={sizeOpen}
                  onClick={() => setSizeOpen((prev) => !prev)}
                >
                  <span>Size</span>
                  <span aria-hidden="true">{sizeOpen ? '−' : '+'}</span>
                </button>
                {sizeOpen && (
                  <div className="store-filter-body store-check-list">
                    {STORE_SIZES.map((size) => {
                      const checked = selectedSizes.includes(size);
                      return (
                        <label key={size} className="store-check-item">
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() =>
                              toggleSelection(selectedSizes, setSelectedSizes, size)
                            }
                          />
                          <span>{size}</span>
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* Products Area */}
          <div className="store-content">
            <div className="store-toolbar">
              <p className="store-count">
                {filteredProducts.length} {filteredProducts.length === 1 ? 'product' : 'products'}
              </p>

              <div className="store-sort">
                <button
                  type="button"
                  className="store-sort__trigger"
                  aria-expanded={sortMenuOpen}
                  onClick={() => setSortMenuOpen((prev) => !prev)}
                >
                  <span>Sort by: {currentSortLabel}</span>
                  <span className="store-sort__chevron" aria-hidden="true">
                    ▾
                  </span>
                </button>
                {sortMenuOpen && (
                  <div className="store-sort__menu" role="listbox" aria-label="Sort by">
                    {STORE_SORT_OPTIONS.map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        role="option"
                        aria-selected={sortBy === option.value}
                        className={`store-sort__option ${
                          sortBy === option.value ? 'is-selected' : ''
                        }`}
                        onClick={() => {
                          setSortBy(option.value);
                          setSortMenuOpen(false);
                        }}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="store-empty">
                <p>No products match the selected filters.</p>
                <button type="button" className="store-empty__reset" onClick={clearFilters}>
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="store-grid">
                {filteredProducts.map((product) => {
                  const isHovered = hoveredId === product.id;
                  const imgSrc =
                    isHovered && product.images[1] ? product.images[1] : product.images[0];
                  return (
                    <article
                      key={product.id}
                      className="store-card"
                      onMouseEnter={() => setHoveredId(product.id)}
                      onMouseLeave={() => setHoveredId(null)}
                    >
                      <button
                        type="button"
                        className="store-card__media"
                        onClick={() => navigate(`/product-page/${product.slug}`)}
                        aria-label={product.name}
                      >
                        {product.badge && (
                          <span className="store-card__badge">{product.badge}</span>
                        )}
                        <img src={imgSrc} alt={product.name} loading="lazy" />
                      </button>

                      <div className="store-card__info">
                        <button
                          type="button"
                          className="store-card__title"
                          onClick={() => navigate(`/product-page/${product.slug}`)}
                        >
                          {product.name}
                        </button>

                        <div className="store-card__price-row">
                          {product.originalPrice != null && (
                            <span className="store-card__price-old">
                              {formatEuro(product.originalPrice)}
                            </span>
                          )}
                          <span className="store-card__price">{formatEuro(product.price)}</span>
                        </div>

                        <p className="store-card__vat">VAT Included</p>
                      </div>

                      {product.inStock && (
                        <button
                          type="button"
                          className="store-card__cta"
                          onClick={() =>
                            onAddToCart(
                              {
                                id: product.id,
                                name: product.name,
                                price: product.price,
                                image: product.images[0],
                              },
                              1
                            )
                          }
                        >
                          Add To Cart
                        </button>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer navigate={navigate} />
    </div>
  );
}

export function StoreProductPage({ navigate, slug, cartCount, onOpenCart, onAddToCart }) {
  const productIndex = STORE_PRODUCTS.findIndex(
    (item) => item.slug === slug || decodeURIComponent(item.slug) === decodeURIComponent(slug)
  );
  const currentIndex = productIndex >= 0 ? productIndex : 0;
  const product = STORE_PRODUCTS[currentIndex];
  const prevProduct =
    STORE_PRODUCTS[(currentIndex - 1 + STORE_PRODUCTS.length) % STORE_PRODUCTS.length];
  const nextProduct = STORE_PRODUCTS[(currentIndex + 1) % STORE_PRODUCTS.length];

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [returnOpen, setReturnOpen] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);

  const uniqueImages = useMemo(() => {
    const imgs = product.images.filter(Boolean);
    return imgs.length > 0 ? Array.from(new Set(imgs)) : [];
  }, [product.images]);

  const maxQty = product.stockLeft > 0 ? product.stockLeft : 1;

  const handleSelectNav = (targetSlug) => {
    setSelectedImage(0);
    setQuantity(1);
    navigate(`/product-page/${targetSlug}`);
  };

  const handleAdd = () => {
    if (!product.inStock) return;
    onAddToCart(
      {
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
      },
      quantity
    );
  };

  return (
    <div className="store-page">
      <StickyHeader
        navigate={navigate}
        cartCount={cartCount}
        onOpenCart={onOpenCart}
        activePath="/category/all-products"
        showMobileMenu
      />

      <main className="pdp-main">
        <div className="pdp-top-bar">
          <nav className="store-breadcrumb pdp-breadcrumb" aria-label="Breadcrumb">
            <button
              type="button"
              className="store-breadcrumb__link"
              onClick={() => navigate('/')}
            >
              HOME
            </button>
            <span aria-hidden="true">&gt;</span>
            <button
              type="button"
              className="store-breadcrumb__link"
              onClick={() => navigate('/category/all-products')}
            >
              All Products
            </button>
            <span aria-hidden="true">&gt;</span>
            <span className="store-breadcrumb__current">{product.name}</span>
          </nav>

          <div className="pdp-prev-next">
            <button
              type="button"
              onClick={() => handleSelectNav(prevProduct.slug)}
              aria-label={`Previous product: ${prevProduct.name}`}
            >
              &lsaquo; Previous
            </button>
            <span aria-hidden="true">|</span>
            <button
              type="button"
              onClick={() => handleSelectNav(nextProduct.slug)}
              aria-label={`Next product: ${nextProduct.name}`}
            >
              Next &rsaquo;
            </button>
          </div>
        </div>

        <section className="pdp-grid">
          {/* Gallery */}
          <div className="pdp-gallery">
            {uniqueImages.length > 1 && (
              <div className="pdp-thumbs" role="tablist" aria-label="Product images">
                {uniqueImages.map((src, idx) => (
                  <button
                    key={src}
                    type="button"
                    role="tab"
                    aria-selected={selectedImage === idx}
                    className={`pdp-thumb ${selectedImage === idx ? 'is-active' : ''}`}
                    onClick={() => setSelectedImage(idx)}
                  >
                    <img src={src} alt={`${product.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}

            <div className="pdp-stage">
              <img src={uniqueImages[selectedImage] || uniqueImages[0]} alt={product.name} />
            </div>
          </div>

          {/* Product Details */}
          <div className="pdp-details">
            <h1 className="pdp-title">{product.name}</h1>

            <div className="pdp-price-wrap">
              <div className="pdp-price-row">
                {product.originalPrice != null && (
                  <span className="pdp-price-old">{formatEuro(product.originalPrice)}</span>
                )}
                <span className="pdp-price">{formatEuro(product.price)}</span>
              </div>
              <p className="pdp-vat">VAT Included</p>
            </div>

            <div className="pdp-description">
              {product.description.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
            </div>

            {product.inStock ? (
              <>
                <div className="pdp-qty-block">
                  <label htmlFor="pdp-qty-input" className="pdp-qty-label">
                    Quantity *
                  </label>
                  <div className="pdp-qty-row">
                    <div className="pdp-qty-control">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        disabled={quantity <= 1}
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      >
                        −
                      </button>
                      <input
                        id="pdp-qty-input"
                        type="number"
                        min={1}
                        max={maxQty}
                        value={quantity}
                        onChange={(e) => {
                          const parsed = Number(e.target.value) || 1;
                          setQuantity(Math.min(maxQty, Math.max(1, parsed)));
                        }}
                      />
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        disabled={quantity >= maxQty}
                        onClick={() => setQuantity((q) => Math.min(maxQty, q + 1))}
                      >
                        +
                      </button>
                    </div>
                    {product.stockLeft > 0 && product.stockLeft <= 5 && (
                      <span className="pdp-stock-note">
                        Only {product.stockLeft} left in stock
                      </span>
                    )}
                  </div>
                </div>

                <div className="pdp-actions">
                  <button type="button" className="pdp-btn-primary" onClick={handleAdd}>
                    Add to Cart
                  </button>
                  <button type="button" className="pdp-btn-primary" onClick={handleAdd}>
                    Buy Now
                  </button>
                </div>
              </>
            ) : (
              <div className="pdp-actions">
                <button type="button" className="pdp-btn-disabled" disabled>
                  Sold Out
                </button>
              </div>
            )}

            {/* Policy Accordion */}
            <div className="pdp-policy">
              <button
                type="button"
                className="pdp-policy__trigger"
                aria-expanded={returnOpen}
                onClick={() => setReturnOpen((prev) => !prev)}
              >
                <span>Return Policy</span>
                <span aria-hidden="true">{returnOpen ? '−' : '+'}</span>
              </button>
              {returnOpen && (
                <p className="pdp-policy__body">No refunds or returns are accepted.</p>
              )}
            </div>

            {/* Social / Share */}
            <div className="pdp-share">
              <a
                href="https://www.instagram.com/we.are.merge/"
                target="_blank"
                rel="noreferrer"
                className="pdp-share__item"
              >
                Instagram
              </a>
              <button
                type="button"
                className="pdp-share__item"
                onClick={() => {
                  if (navigator.clipboard) {
                    navigator.clipboard.writeText(window.location.href).catch(() => {});
                  }
                  setCopiedLink(true);
                  setTimeout(() => setCopiedLink(false), 1800);
                }}
              >
                {copiedLink ? 'Link Copied' : 'Share Link'}
              </button>
            </div>
          </div>
        </section>
      </main>

      <Footer navigate={navigate} />
    </div>
  );
}
