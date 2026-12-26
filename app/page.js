'use client';

import { useState, useEffect, useMemo } from 'react';
import rawPaintings from './data/paintings.json';
import { XR, CG, RMS } from './data/constants';
import { price, med, sz, lay } from './utils/formatters';

import Header from './components/Header';
import CategoryCarousel from './components/CategoryCarousel';
import RoomShowcase from './components/RoomShowcase';
import PaintingCard from './components/PaintingCard';
import ProductDetailModal from './components/ProductDetailModal';
import WallPreview3DModal from './components/WallPreview3DModal';
import FiltersModal from './components/FiltersModal';
import SearchModal from './components/SearchModal';
import CartDrawer from './components/CartDrawer';
import AccountModal from './components/AccountModal';
import CheckoutModal from './components/CheckoutModal';
import CustomArtModal from './components/CustomArtModal';
import BundlesModal from './components/BundlesModal';
import Footer from './components/Footer';

export default function Home() {
  // Merge extra rooms mapping XR into paintings
  const paintings = useMemo(() => {
    return rawPaintings.map((p) => {
      const extra = XR[p.id] || [];
      const rooms = [...new Set([...(p.rm || []), ...extra])];
      return { ...p, rm: rooms };
    });
  }, []);

  // Local storage state
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [customReviews, setCustomReviews] = useState({});
  const [account, setAccount] = useState({});
  const [toastMessage, setToastMessage] = useState('');

  // Filters state
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    room: '',
    layout: '',
    maxPrice: 700000,
    medium: '',
    artist: '',
    style: '',
    size: '',
    colors: [],
    sort: '',
    onlySaved: false,
  });

  const [activeNav, setActiveNav] = useState('');

  // Modals state
  const [activeDetailId, setActiveDetailId] = useState(null);
  const [wall3DConfig, setWall3DConfig] = useState(null); // { ids: [], room: 'modern' }
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isCustomArtOpen, setIsCustomArtOpen] = useState(false);
  const [isBundlesOpen, setIsBundlesOpen] = useState(false);
  const [infoModal, setInfoModal] = useState(null); // { title, content }

  // Initialize from localStorage
  useEffect(() => {
    try {
      const savedWish = JSON.parse(localStorage.getItem('nv_wishlist') || '[]');
      const savedCart = JSON.parse(localStorage.getItem('nv_cart') || '[]');
      const savedRev = JSON.parse(localStorage.getItem('nv_reviews') || '{}');
      const savedAcct = JSON.parse(localStorage.getItem('nv_account') || '{}');
      setWishlist(savedWish);
      setCart(savedCart);
      setCustomReviews(savedRev);
      setAccount(savedAcct);
    } catch (e) {
      // LocalStorage unavailable
    }
  }, []);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 2200);
  };

  // Wishlist handler
  const handleToggleWish = (id) => {
    setWishlist((prev) => {
      const isSaved = prev.includes(id);
      const updated = isSaved ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem('nv_wishlist', JSON.stringify(updated));
      } catch (e) {}
      triggerToast(isSaved ? 'Removed from saved works' : 'Saved to wishlist');
      return updated;
    });
  };

  // Cart handler
  const handleAddToCart = (id, sizeIndex = -1) => {
    const key = `${id}:${sizeIndex}`;
    setCart((prev) => {
      if (prev.includes(key)) {
        triggerToast('Artwork is already in your cart');
        return prev;
      }
      const updated = [...prev, key];
      try {
        localStorage.setItem('nv_cart', JSON.stringify(updated));
      } catch (e) {}
      triggerToast('Added to cart');
      return updated;
    });
  };

  const handleRemoveCartItem = (key) => {
    setCart((prev) => {
      const updated = prev.filter((k) => k !== key);
      try {
        localStorage.setItem('nv_cart', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  const handleAddBundleToCart = (ids) => {
    setCart((prev) => {
      const updated = [...prev];
      ids.forEach((id) => {
        const key = `${id}:-1`;
        if (!updated.includes(key)) updated.push(key);
      });
      try {
        localStorage.setItem('nv_cart', JSON.stringify(updated));
      } catch (e) {}
      triggerToast('Complete bundle set added to cart');
      setIsBundlesOpen(false);
      setIsCartOpen(true);
      return updated;
    });
  };

  // Review handler
  const handleAddReview = (id, rating, author, text) => {
    setCustomReviews((prev) => {
      const existing = prev[id] || [];
      const updated = { ...prev, [id]: [[rating, author, text], ...existing] };
      try {
        localStorage.setItem('nv_reviews', JSON.stringify(updated));
      } catch (e) {}
      return updated;
    });
  };

  // Account handler
  const handleSaveAccount = (acctData) => {
    setAccount(acctData);
    try {
      localStorage.setItem('nv_account', JSON.stringify(acctData));
    } catch (e) {}
    triggerToast('Account details saved');
  };

  // Filtered paintings list
  const filteredPaintings = useMemo(() => {
    return paintings
      .filter((p) => {
        // Search query
        if (filters.search) {
          const q = filters.search.toLowerCase();
          const match =
            p.t.toLowerCase().includes(q) ||
            p.a.toLowerCase().includes(q) ||
            p.st.toLowerCase().includes(q) ||
            p.m.toLowerCase().includes(q);
          if (!match) return false;
        }

        // Category
        if (filters.category && !(p.cg || []).includes(filters.category)) {
          return false;
        }

        // Room
        if (filters.room && !(p.rm || []).includes(filters.room)) {
          return false;
        }

        // Layout
        if (filters.layout && lay(p) !== filters.layout) {
          return false;
        }

        // Max price
        if (price(p) > (filters.maxPrice || 700000)) {
          return false;
        }

        // Medium
        if (filters.medium && med(p) !== filters.medium) {
          return false;
        }

        // Artist
        if (filters.artist && p.a !== filters.artist) {
          return false;
        }

        // Style
        if (filters.style && p.st !== filters.style) {
          return false;
        }

        // Size
        if (filters.size && sz(p) !== filters.size) {
          return false;
        }

        // Color swatches
        if (filters.colors?.length > 0) {
          const matchesColor = filters.colors.some((c) => (p.c || []).includes(c));
          if (!matchesColor) return false;
        }

        // Only saved wishlist
        if (filters.onlySaved && !wishlist.includes(p.id)) {
          return false;
        }

        // Nav collection special filters
        if (activeNav === 'best' && !p.rv?.some((r) => r[0] === 5)) {
          return false;
        }
        if (activeNav === 'hot' && p.y < 2025) {
          return false;
        }

        return true;
      })
      .sort((a, b) => {
        const so = filters.sort;
        if (so === 'lo') return price(a) - price(b);
        if (so === 'hi') return price(b) - price(a);
        if (so === 'pop') return (b.pop || 0) - (a.pop || 0);
        if (so === 'new') return b.y - a.y || b.id - a.id;
        if (so === 'disc') return (b.ds || 0) - (a.ds || 0);
        return a.id - b.id;
      });
  }, [paintings, filters, wishlist, activeNav]);

  const activeTitle = useMemo(() => {
    if (filters.onlySaved) return 'Your Saved Artworks';
    if (filters.category) return `${filters.category} Collection`;
    if (filters.room) return `Curated Paintings for ${filters.room}`;
    if (activeNav === 'best') return 'Best Sellers (5-Star Reviews)';
    if (activeNav === 'hot') return 'Hot Releases (New in 2025-2026)';
    if (activeNav === 'canvas') return 'Canvas Wall Art';
    return 'Featured Paintings & Prints';
  }, [filters, activeNav]);

  const totalCartAmount = useMemo(() => {
    return cart.reduce((sum, cartKey) => {
      const [pId, sizeIdx] = String(cartKey).split(':');
      const painting = paintings.find((p) => p.id === +pId);
      return sum + (painting ? price(painting, sizeIdx != null ? +sizeIdx : -1) : 0);
    }, 0);
  }, [cart, paintings]);

  const activeDetailPainting = useMemo(() => {
    return paintings.find((p) => p.id === activeDetailId) || null;
  }, [paintings, activeDetailId]);

  return (
    <>
      <Header
        wishCount={wishlist.length}
        cartCount={cart.length}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenWishlist={() => {
          setFilters((prev) => ({ ...prev, onlySaved: !prev.onlySaved }));
          triggerToast(filters.onlySaved ? 'Showing all paintings' : 'Showing saved artworks');
        }}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenMenu={() => setIsFilterOpen(true)}
        activeNav={activeNav}
        onSelectCategory={(navKey) => {
          if (navKey === 'custom') {
            setIsCustomArtOpen(true);
          } else if (navKey === 'bundles') {
            setIsBundlesOpen(true);
          } else {
            setActiveNav(navKey);
            setFilters((prev) => ({ ...prev, category: '', room: '', onlySaved: false }));
          }
        }}
        onGoHome={() => {
          setActiveNav('');
          setFilters({
            search: '',
            category: '',
            room: '',
            layout: '',
            maxPrice: 700000,
            medium: '',
            artist: '',
            style: '',
            size: '',
            colors: [],
            sort: '',
            onlySaved: false,
          });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <main role="main">
        {/* All Categories Visual Carousel */}
        <CategoryCarousel
          paintings={paintings}
          selectedCategory={filters.category}
          onSelectCategory={(catName) => {
            setFilters((prev) => ({
              ...prev,
              category: prev.category === catName ? '' : catName,
              room: '',
              onlySaved: false,
            }));
            setActiveNav('');
            document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Shop by Room Architectural Showcase */}
        <RoomShowcase
          paintings={paintings}
          onSelectRoom={(roomName) => {
            setFilters((prev) => ({
              ...prev,
              room: roomName,
              category: '',
              onlySaved: false,
            }));
            setActiveNav('');
            document.getElementById('catalog-section')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />

        {/* Breadcrumb Navigation */}
        <nav className="crumb" aria-label="Breadcrumb">
          <button
            onClick={() => {
              setActiveNav('');
              setFilters((prev) => ({ ...prev, category: '', room: '', onlySaved: false }));
            }}
          >
            Home
          </button>{' '}
          › <span>{activeTitle}</span>
        </nav>

        {/* Toolbar & Filter count */}
        <div className="tb" id="catalog-section">
          <div>
            <h1 style={{ fontSize: 'clamp(24px, 4vw, 36px)', margin: 0 }}>{activeTitle}</h1>
            <p className="mu" style={{ fontSize: 14, marginTop: 4 }}>
              Showing {filteredPaintings.length} of {paintings.length} original pieces
            </p>
          </div>

          <div style={{ display: 'flex', gap: 10 }}>
            {filters.onlySaved && (
              <button
                onClick={() => setFilters((prev) => ({ ...prev, onlySaved: false }))}
                style={{ padding: '8px 14px', fontSize: 13 }}
              >
                Show All
              </button>
            )}
            <button
              className="filter-btn"
              onClick={() => setIsFilterOpen(true)}
              id="btn-open-filters"
            >
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M4 6h16M7 12h10M10 18h4" />
              </svg>
              Filters &amp; Sort
            </button>
          </div>
        </div>

        {/* Paintings Catalog Grid */}
        <div id="g" role="region" aria-label="Artwork collection grid">
          {filteredPaintings.length > 0 ? (
            filteredPaintings.map((p) => (
              <PaintingCard
                key={p.id}
                painting={p}
                isSaved={wishlist.includes(p.id)}
                onToggleWish={handleToggleWish}
                onOpenDetail={(id) => setActiveDetailId(id)}
                onAddToCart={(id) => handleAddToCart(id)}
              />
            ))
          ) : (
            <div style={{ gridColumn: '1 / -1', padding: '48px 0', textAlign: 'center' }}>
              <p style={{ fontSize: 18, color: 'var(--mu)', marginBottom: 12 }}>
                No paintings found matching these exact filters.
              </p>
              <button
                className="pb"
                onClick={() =>
                  setFilters({
                    search: '',
                    category: '',
                    room: '',
                    layout: '',
                    maxPrice: 700000,
                    medium: '',
                    artist: '',
                    style: '',
                    size: '',
                    colors: [],
                    sort: '',
                    onlySaved: false,
                  })
                }
              >
                Clear All Filters
              </button>
            </div>
          )}
        </div>

        {/* Custom Canvas Banner */}
        <section className="cb" aria-labelledby="banner-custom-heading">
          <h2 id="banner-custom-heading">Create a Custom Canvas</h2>
          <p>Bespoke artwork handcrafted by master artists • Starting from ₹1,499</p>
          <button
            className="pb"
            onClick={() => setIsCustomArtOpen(true)}
            style={{ padding: '12px 28px', fontSize: 16 }}
            id="btn-explore-custom"
          >
            Explore Custom Art
          </button>
        </section>
      </main>

      <Footer
        onOpenBundles={() => setIsBundlesOpen(true)}
        onOpenInfo={(title, content) => setInfoModal({ title, content })}
        onOpenContact={() =>
          setInfoModal({
            title: 'Contact N & V Arte',
            content:
              'Have an inquiry about a painting, custom dimension, or corporate curation? Email our curators at contact@nv-arte.com or call our gallery concierge at +91 98200 12345 (Mon–Sat, 10am–7pm IST).',
          })
        }
      />

      {/* Product Detail Modal */}
      {activeDetailPainting && (
        <ProductDetailModal
          painting={activeDetailPainting}
          isSaved={wishlist.includes(activeDetailPainting.id)}
          onClose={() => setActiveDetailId(null)}
          onToggleWish={handleToggleWish}
          onAddToCart={handleAddToCart}
          onOpenWall3D={(id) => {
            setActiveDetailId(null);
            setWall3DConfig({ ids: [id], room: 'modern' });
          }}
          customReviews={customReviews[activeDetailPainting.id] || []}
          onAddReview={handleAddReview}
        />
      )}

      {/* 3D Wall Preview Studio Modal */}
      {wall3DConfig && (
        <WallPreview3DModal
          paintingIds={wall3DConfig.ids}
          paintings={paintings}
          initialRoom={wall3DConfig.room}
          onClose={() => setWall3DConfig(null)}
        />
      )}

      {/* Filters & Sorting Drawer */}
      <FiltersModal
        isOpen={isFilterOpen}
        onClose={() => setIsFilterOpen(false)}
        filters={filters}
        onChangeFilters={setFilters}
        onClearFilters={() => {
          setFilters({
            search: '',
            category: '',
            room: '',
            layout: '',
            maxPrice: 700000,
            medium: '',
            artist: '',
            style: '',
            size: '',
            colors: [],
            sort: '',
            onlySaved: false,
          });
          setIsFilterOpen(false);
        }}
        paintings={paintings}
      />

      {/* Live Search Drawer */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        searchQuery={filters.search}
        onSearchChange={(q) => setFilters((prev) => ({ ...prev, search: q }))}
        paintings={paintings}
        onSelectPainting={(id) => setActiveDetailId(id)}
        onSelectCategory={(cat) => setFilters((prev) => ({ ...prev, category: cat, search: '' }))}
      />

      {/* Cart Slide-over Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        paintings={paintings}
        onRemoveItem={handleRemoveCartItem}
        onProceedCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Customer Account & Address Modal */}
      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        account={account}
        onSaveAccount={handleSaveAccount}
      />

      {/* Verified Checkout & Payment Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        account={account}
        totalAmount={totalCartAmount}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOrderSuccess={() => {
          setCart([]);
          try {
            localStorage.setItem('nv_cart', JSON.stringify([]));
          } catch (e) {}
        }}
      />

      {/* Custom Art Commission Modal */}
      <CustomArtModal
        isOpen={isCustomArtOpen}
        onClose={() => setIsCustomArtOpen(false)}
      />

      {/* Curated Gallery Bundles Modal */}
      <BundlesModal
        isOpen={isBundlesOpen}
        onClose={() => setIsBundlesOpen(false)}
        paintings={paintings}
        onAddBundle={handleAddBundleToCart}
      />

      {/* Info / Policy / Contact Modal */}
      {infoModal && (
        <div className="modal-overlay" onClick={() => setInfoModal(null)} role="dialog" aria-modal="true">
          <div className="modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: 540 }}>
            <button className="modal-close" onClick={() => setInfoModal(null)} aria-label="Close">
              ✕
            </button>
            <h2>{infoModal.title}</h2>
            <p style={{ marginTop: 14, lineHeight: 1.6, color: '#333' }}>{infoModal.content}</p>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toastMessage && <div className="toast-msg">{toastMessage}</div>}
    </>
  );
}
