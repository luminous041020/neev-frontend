'use client';

export default function Footer({ onOpenBundles, onOpenInfo, onOpenContact }) {
  return (
    <footer role="contentinfo">
      <p style={{ fontSize: 18, fontWeight: 500, marginBottom: 8 }}>
        Original paintings and handcrafted canvas prints for every wall in India.
      </p>
      <p className="mu" style={{ fontSize: 14 }}>
        Each piece is crafted with museum-grade archival canvas, fade-resistant pigment inks, and solid wood stretcher bars.
      </p>

      <div className="fl2">
        <button onClick={() => onOpenInfo('About Us', 'N & V Arte brings together emerging and established Indian and international artists, offering original paintings and bespoke canvas prints crafted for fine interiors.')}>
          About Us
        </button>
        <button onClick={onOpenContact}>
          Contact Us
        </button>
        <button onClick={() => onOpenInfo('Returns & Refunds', 'We offer a 7-day hassle-free return window across India. If your artwork arrives damaged or does not suit your space, we provide free insured return pickup and a full refund.')}>
          Returns &amp; Refunds
        </button>
        <button onClick={() => onOpenInfo('Shipping Policy', 'All artworks are shipped free of charge across India in custom reinforced, shock-absorbing wooden packaging with full transit insurance.')}>
          Shipping Policy
        </button>
        <button onClick={() => onOpenInfo('Terms & Conditions', 'All paintings sold on N & V Arte are guaranteed authentic with signed certificates of authenticity from the respective artists.')}>
          T&amp;C
        </button>
        <button onClick={() => onOpenInfo('Privacy Policy', 'Your personal information, address, and mobile number are kept strictly confidential and never shared with third-party marketers.')}>
          Privacy Policy
        </button>
        <button onClick={() => onOpenInfo('Art Blog & Advice', 'Explore our art placement guides, color psychology articles, and tips on curating a gallery wall.')}>
          Art Guides &amp; Blog
        </button>
        <button onClick={onOpenBundles}>
          Bundle &amp; Save
        </button>
      </div>

      <div className="wm" aria-hidden="true">
        N &amp; V Arte
      </div>

      <div className="rw" style={{ fontSize: 13, color: 'var(--mu)', borderTop: '1px solid var(--ln)', paddingTop: 16 }}>
        <span>© 2026 N &amp; V Arte. All rights reserved.</span>
        <span>Crafted for Art Connoisseurs • Free All-India Delivery</span>
      </div>
    </footer>
  );
}
