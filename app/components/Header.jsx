'use client';

export default function Header({
  wishCount,
  cartCount,
  onOpenSearch,
  onOpenWishlist,
  onOpenCart,
  onOpenMenu,
  onSelectCategory,
  activeNav,
  onGoHome,
}) {
  return (
    <>
      {/* Announcement Marquee Banner */}
      <div className="ab" role="region" aria-label="Special Offers">
        <span>
          Free insured shipping across India ✦ Canvas prints from ₹1,499 ✦ Easy 7-day returns ✦ Handcrafted gallery wraps ✦ Free insured shipping across India ✦ Canvas prints from ₹1,499 ✦ Easy 7-day returns
        </span>
      </div>

      {/* Main Header */}
      <header role="banner">
        <button
          className="ic"
          onClick={onOpenMenu}
          aria-label="Open navigation menu"
          id="btn-menu"
        >
          ☰
        </button>

        <a href="#" className="logo" onClick={(e) => { e.preventDefault(); onGoHome(); }} id="logo-brand">
          N &amp; V Arte
        </a>

        <button
          className="sbar"
          onClick={onOpenSearch}
          aria-label="Search artwork by artist, style or theme"
          id="btn-search-trigger"
        >
          <svg
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-4-4" />
          </svg>
          Search artwork, artist or theme...
        </button>

        <button
          className="ic"
          onClick={onOpenWishlist}
          aria-label={`Saved artworks (${wishCount})`}
          id="btn-wishlist-trigger"
        >
          <span>♡</span>
          {wishCount > 0 && <span className="badge-count" id="wish-count">{wishCount}</span>}
        </button>

        <button
          className="ic"
          onClick={onOpenCart}
          aria-label={`Cart (${cartCount})`}
          id="btn-cart-trigger"
        >
          <svg
            viewBox="0 0 24 24"
            width="22"
            height="22"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M6 8h12l-1 12H7L6 8z" />
            <path d="M9 8a3 3 0 016 0" />
          </svg>
          {cartCount > 0 && <span className="badge-count" id="cart-count">{cartCount}</span>}
        </button>
      </header>

      {/* Collections Sub-Navigation */}
      <nav className="tn" aria-label="Curated Collections">
        <button
          className={activeNav === 'best' ? 'active' : ''}
          onClick={() => onSelectCategory('best')}
          id="nav-bestsellers"
        >
          Best Sellers
        </button>
        <button
          className={activeNav === 'canvas' ? 'active' : ''}
          onClick={() => onSelectCategory('canvas')}
          id="nav-canvas"
        >
          Canvas Wall Art
        </button>
        <button
          className={activeNav === 'bundles' ? 'active' : ''}
          onClick={() => onSelectCategory('bundles')}
          id="nav-bundles"
        >
          Bundles
        </button>
        <button
          className={activeNav === 'hot' ? 'active' : ''}
          onClick={() => onSelectCategory('hot')}
          id="nav-hot"
        >
          Hot Releases
        </button>
        <button
          className={activeNav === 'custom' ? 'active' : ''}
          onClick={() => onSelectCategory('custom')}
          id="nav-custom"
        >
          Custom Art
        </button>
      </nav>
    </>
  );
}
