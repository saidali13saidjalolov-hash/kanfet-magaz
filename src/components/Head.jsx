import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useSaidqand } from '../App';

const ANNOUNCEMENTS = [
  "✨ Toshkent shahri bo'ylab 250 000 so'mdan yuqori buyurtmalarga BEPUL yetkazib berish!",
  "🎁 Birinchi buyurtma uchun SAIDQAND10 promokodidan foydalaning va 10% chegirmaga ega bo'ling!",
  "🍫 Har kuni tongda Belgiya shokoladi va sarxil Eron pistasidan yangi tayyorlanadi",
  "👑 Bayram va to'ylar uchun maxsus sovg'a to'plamlariga oldindan buyurtma qabul qilamiz"
];

const QUICK_CATEGORIES = [
  { name: "Shokoladlar", icon: "🍫", tag: "72% Belgiya" },
  { name: "Tort va Pirojniylar", icon: "🎂", tag: "Yangi" },
  { name: "Sharq Shirinliklari", icon: "🍯", tag: "40 qavat" },
  { name: "Macaron va Zephyr", icon: " macarons", emoji: "🧁", tag: "12 xil ta'm" },
  { name: "Sovg'a To'plamlari", icon: "🎀", tag: "VIP quti" }
];

export default function Head() {
  const {
    products,
    addToCart,
    cartCount,
    cartTotal,
    setIsCartOpen,
    favoritesCount,
    setIsFavOpen,
    isAdmin,
    setIsLoginModalOpen,
    setIsAdminPanelOpen,
    searchQuery,
    setSearchQuery,
    showToast,
    formatPrice,
    FALLBACK_IMAGE
  } = useSaidqand();

  const navigate = useNavigate();
  const location = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [tickerIndex, setTickerIndex] = useState(0);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCatDropdownOpen, setIsCatDropdownOpen] = useState(false);
  const [cartBump, setCartBump] = useState(false);
  const [favBump, setFavBump] = useState(false);

  const searchContainerRef = useRef(null);
  const prevCartCount = useRef(cartCount);
  const prevFavCount = useRef(favoritesCount);

  // Scroll holatini kuzatish
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 28);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Yuqori e'lonlar karuseli
  useEffect(() => {
    const timer = setInterval(() => {
      setTickerIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  // Karzinka o'zgarganda badge animatsiyasi
  useEffect(() => {
    if (cartCount !== prevCartCount.current) {
      setCartBump(true);
      const t = setTimeout(() => setCartBump(false), 450);
      prevCartCount.current = cartCount;
      return () => clearTimeout(t);
    }
  }, [cartCount]);

  // Sevimlilar o'zgarganda badge animatsiyasi
  useEffect(() => {
    if (favoritesCount !== prevFavCount.current) {
      setFavBump(true);
      const t = setTimeout(() => setFavBump(false), 450);
      prevFavCount.current = favoritesCount;
      return () => clearTimeout(t);
    }
  }, [favoritesCount]);

  // Sahifa o'zgarganda mobil menyuni va qidiruv oynasini yopish
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsSearchFocused(false);
    setIsCatDropdownOpen(false);
  }, [location.pathname]);

  // Tashqariga bosilganda jonli qidiruv oynasini yopish
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Jonli qidiruv natijalari
  const liveSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return products.slice(0, 4);
    return products
      .filter(
        (item) =>
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [products, searchQuery]);

  const handleCopyPromo = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('SAIDQAND10').catch(() => {});
    }
    showToast("SAIDQAND10 promokodi nusxalandi! Karzinkada qo'llang.", "success");
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setIsSearchFocused(false);
    if (location.pathname !== '/qand') {
      navigate('/qand');
    }
  };

  const handleCategoryJump = (categoryName) => {
    setSearchQuery('');
    setIsCatDropdownOpen(false);
    navigate(`/qand?category=${encodeURIComponent(categoryName)}`);
  };

  const handleAdminButtonClick = () => {
    if (isAdmin) {
      setIsAdminPanelOpen(true);
    } else {
      setIsLoginModalOpen(true);
    }
  };

  return (
    <>
      <style>{`
        /* HEAD COMPONENT STYLES & MOTION ANIMATIONS */
        @keyframes sqHeadTickerSlide {
          0% {
            opacity: 0;
            transform: translateY(10px);
          }
          15% {
            opacity: 1;
            transform: translateY(0);
          }
          85% {
            opacity: 1;
            transform: translateY(0);
          }
          100% {
            opacity: 0;
            transform: translateY(-10px);
          }
        }

        @keyframes sqHeadBounce {
          0% { transform: scale(1); }
          35% { transform: scale(1.38) rotate(-8deg); }
          70% { transform: scale(0.92) rotate(4deg); }
          100% { transform: scale(1) rotate(0deg); }
        }

        @keyframes sqHeadShimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }

        @keyframes sqHeadDropdownReveal {
          from {
            opacity: 0;
            transform: translateY(12px) scale(0.98);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes sqHeadMobileSlide {
          from {
            opacity: 0;
            transform: translateX(-100%);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }

        .sq-head-wrapper {
          position: sticky;
          top: 0;
          z-index: 950;
          width: 100%;
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        /* Top Announcement Strip */
        .sq-head-topbar {
          background: linear-gradient(90deg, #23120b 0%, #3d2013 50%, #23120b 100%);
          color: #f8efe4;
          font-size: 12.5px;
          border-bottom: 1px solid rgba(231, 184, 115, 0.18);
          transition: all 0.35s ease;
          overflow: hidden;
        }

        .sq-head-wrapper.scrolled .sq-head-topbar {
          max-height: 0;
          opacity: 0;
          border-bottom-width: 0;
        }

        .sq-head-topbar-inner {
          max-width: 1340px;
          margin: 0 auto;
          padding: 8px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .sq-head-location {
          display: flex;
          align-items: center;
          gap: 14px;
          color: rgba(248, 239, 228, 0.8);
          font-weight: 500;
          white-space: nowrap;
        }

        .sq-head-ticker {
          flex: 1;
          text-align: center;
          font-weight: 600;
          color: #f4d39c;
          letter-spacing: 0.2px;
          animation: sqHeadTickerSlide 4.5s ease-in-out infinite;
        }

        .sq-head-promo-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 3px 11px;
          border-radius: 99px;
          background: rgba(201, 138, 62, 0.2);
          border: 1px dashed rgba(231, 184, 115, 0.6);
          color: #ffd996;
          font-size: 11.5px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.25s ease;
          white-space: nowrap;
        }

        .sq-head-promo-pill:hover {
          background: var(--sq-gold);
          color: #fff;
          transform: scale(1.03);
        }

        /* Main Glassmorphic Navbar */
        .sq-head-main {
          background: rgba(255, 250, 245, 0.88);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border-bottom: 1px solid rgba(43, 24, 16, 0.08);
          transition: all 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .sq-head-wrapper.scrolled .sq-head-main {
          background: rgba(255, 250, 245, 0.96);
          box-shadow: 0 12px 36px rgba(43, 24, 16, 0.09);
          border-bottom-color: rgba(201, 138, 62, 0.25);
        }

        .sq-head-container {
          max-width: 1340px;
          margin: 0 auto;
          padding: 14px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          transition: padding 0.3s ease;
        }

        .sq-head-wrapper.scrolled .sq-head-container {
          padding: 10px 24px;
        }

        /* Brand Logo */
        .sq-head-logo {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          group: logo;
          flex-shrink: 0;
        }

        .sq-head-logo-emblem {
          width: 46px;
          height: 46px;
          border-radius: 15px;
          background: linear-gradient(135deg, #2b1810 0%, #58311f 100%);
          display: grid;
          place-items: center;
          position: relative;
          box-shadow: 0 8px 20px rgba(43, 24, 16, 0.22);
          border: 1.5px solid rgba(231, 184, 115, 0.5);
          transition: transform 0.35s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .sq-head-logo:hover .sq-head-logo-emblem {
          transform: rotate(-6deg) scale(1.06);
        }

        .sq-head-logo-text {
          display: flex;
          flex-direction: column;
        }

        .sq-head-brand-name {
          font-family: var(--sq-font-display);
          font-size: 29px;
          font-weight: 700;
          line-height: 1;
          color: var(--sq-cocoa);
          letter-spacing: -0.3px;
        }

        .sq-head-brand-name span {
          background: linear-gradient(90deg, #c98a3e, #e4b169, #b57326);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          animation: sqHeadShimmer 4s linear infinite;
        }

        .sq-head-brand-sub {
          font-size: 10.5px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1.8px;
          color: var(--sq-muted);
          margin-top: 3px;
        }

        /* Center Navigation Links */
        .sq-head-nav {
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(248, 239, 228, 0.75);
          padding: 5px;
          border-radius: 16px;
          border: 1px solid rgba(43, 24, 16, 0.06);
        }

        .sq-head-link {
          position: relative;
          padding: 9px 18px;
          border-radius: 12px;
          text-decoration: none;
          font-size: 14px;
          font-weight: 700;
          color: var(--sq-cocoa-light);
          display: inline-flex;
          align-items: center;
          gap: 7px;
          transition: all 0.25s ease;
          white-space: nowrap;
        }

        .sq-head-link:hover {
          color: var(--sq-cocoa);
          background: rgba(255, 255, 255, 0.65);
        }

        .sq-head-link.active {
          background: var(--sq-cocoa);
          color: #fff;
          box-shadow: 0 6px 16px rgba(43, 24, 16, 0.18);
        }

        .sq-head-nav-count {
          padding: 2px 7px;
          border-radius: 99px;
          font-size: 11px;
          font-weight: 800;
          background: rgba(201, 138, 62, 0.22);
          color: var(--sq-gold);
        }

        .sq-head-link.active .sq-head-nav-count {
          background: var(--sq-gold);
          color: #fff;
        }

        /* Category Dropdown Trigger */
        .sq-head-cat-wrap {
          position: relative;
        }

        .sq-head-cat-menu {
          position: absolute;
          top: calc(100% + 12px);
          left: 0;
          width: 280px;
          background: #fff;
          border-radius: 20px;
          padding: 10px;
          box-shadow: 0 24px 60px rgba(43, 24, 16, 0.18);
          border: 1px solid rgba(43, 24, 16, 0.08);
          animation: sqHeadDropdownReveal 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          z-index: 1000;
        }

        .sq-head-cat-item {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 12px;
          border-radius: 13px;
          border: none;
          background: transparent;
          cursor: pointer;
          text-align: left;
          transition: all 0.2s ease;
          color: var(--sq-cocoa);
          font-family: var(--sq-font-body);
          font-weight: 600;
          font-size: 13.5px;
        }

        .sq-head-cat-item:hover {
          background: var(--sq-cream);
          transform: translateX(4px);
        }

        .sq-head-cat-tag {
          font-size: 10.5px;
          padding: 2px 8px;
          border-radius: 99px;
          background: rgba(201, 138, 62, 0.15);
          color: var(--sq-gold);
          font-weight: 700;
        }

        /* Live Search Bar */
        .sq-head-search {
          position: relative;
          flex: 1;
          max-width: 290px;
        }

        .sq-head-search-form {
          display: flex;
          align-items: center;
          background: #fff;
          border: 1.5px solid rgba(43, 24, 16, 0.1);
          border-radius: 14px;
          padding: 0 12px;
          height: 42px;
          transition: all 0.25s ease;
        }

        .sq-head-search-form:focus-within {
          border-color: var(--sq-gold);
          box-shadow: 0 0 0 4px rgba(201, 138, 62, 0.14);
        }

        .sq-head-search-input {
          flex: 1;
          border: none;
          background: transparent;
          outline: none;
          font-family: var(--sq-font-body);
          font-size: 13.5px;
          color: var(--sq-text);
          padding: 0 8px;
          min-width: 0;
        }

        .sq-head-search-clear {
          background: none;
          border: none;
          color: var(--sq-muted);
          cursor: pointer;
          font-size: 16px;
          padding: 2px 4px;
        }

        .sq-head-search-dropdown {
          position: absolute;
          top: calc(100% + 10px);
          right: 0;
          width: 370px;
          background: #fff;
          border-radius: 22px;
          padding: 14px;
          box-shadow: 0 24px 65px rgba(43, 24, 16, 0.22);
          border: 1px solid rgba(43, 24, 16, 0.08);
          animation: sqHeadDropdownReveal 0.25s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          z-index: 1020;
        }

        .sq-head-search-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 11.5px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          color: var(--sq-muted);
          padding: 0 6px 10px;
          border-bottom: 1px solid var(--sq-border);
          margin-bottom: 8px;
        }

        .sq-head-search-row {
          display: flex;
          align-items: center;
          gap: 11px;
          padding: 8px;
          border-radius: 14px;
          transition: background 0.2s ease;
        }

        .sq-head-search-row:hover {
          background: var(--sq-bg);
        }

        .sq-head-search-row img {
          width: 48px;
          height: 48px;
          border-radius: 11px;
          object-fit: cover;
          flex-shrink: 0;
        }

        .sq-head-search-meta {
          flex: 1;
          min-width: 0;
          cursor: pointer;
        }

        .sq-head-search-title {
          font-size: 13.5px;
          font-weight: 700;
          color: var(--sq-cocoa);
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .sq-head-search-price {
          font-size: 12.5px;
          font-weight: 700;
          color: var(--sq-gold);
        }

        .sq-head-search-quickadd {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          border: none;
          background: var(--sq-cream);
          color: var(--sq-cocoa);
          font-weight: 800;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.2s ease;
          flex-shrink: 0;
        }

        .sq-head-search-quickadd:hover {
          background: var(--sq-cocoa);
          color: #fff;
        }

        /* Action Buttons (Favorites, Cart, Admin/Login) */
        .sq-head-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-shrink: 0;
        }

        .sq-head-icon-btn {
          position: relative;
          height: 44px;
          padding: 0 14px;
          border-radius: 14px;
          border: 1.5px solid rgba(43, 24, 16, 0.1);
          background: #fff;
          color: var(--sq-cocoa);
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-family: var(--sq-font-body);
          font-size: 13.5px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .sq-head-icon-btn:hover {
          border-color: var(--sq-gold);
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(43, 24, 16, 0.08);
        }

        .sq-head-badge {
          min-width: 21px;
          height: 21px;
          padding: 0 6px;
          border-radius: 99px;
          font-size: 11px;
          font-weight: 800;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: #fff;
        }

        .sq-head-badge.fav {
          background: var(--sq-berry);
        }

        .sq-head-badge.cart {
          background: var(--sq-gold);
        }

        .sq-head-badge.bump {
          animation: sqHeadBounce 0.45s ease;
        }

        .sq-head-cart-price {
          font-size: 12.5px;
          font-weight: 800;
          color: var(--sq-cocoa);
          padding-left: 4px;
          border-left: 1px solid var(--sq-border);
        }

        .sq-head-admin-btn {
          height: 44px;
          padding: 0 16px;
          border-radius: 14px;
          border: none;
          background: linear-gradient(135deg, #2b1810 0%, #4d2a1b 100%);
          color: #fff;
          font-family: var(--sq-font-body);
          font-size: 13.5px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          cursor: pointer;
          box-shadow: 0 8px 20px rgba(43, 24, 16, 0.18);
          transition: all 0.25s ease;
        }

        .sq-head-admin-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 12px 26px rgba(43, 24, 16, 0.28);
        }

        .sq-head-admin-btn.is-logged {
          background: linear-gradient(135deg, #c98a3e 0%, #a9691f 100%);
          box-shadow: 0 8px 22px rgba(201, 138, 62, 0.35);
        }

        .sq-head-online-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #68f09c;
          box-shadow: 0 0 8px #68f09c;
        }

        /* Mobile Burger Button */
        .sq-head-burger {
          display: none;
          width: 44px;
          height: 44px;
          border-radius: 14px;
          border: 1.5px solid rgba(43, 24, 16, 0.12);
          background: #fff;
          color: var(--sq-cocoa);
          font-size: 20px;
          cursor: pointer;
          place-items: center;
        }

        /* Mobile Slide-Out Drawer */
        .sq-head-mobile-overlay {
          position: fixed;
          inset: 0;
          background: rgba(24, 13, 8, 0.6);
          backdrop-filter: blur(6px);
          z-index: 1200;
          display: flex;
        }

        .sq-head-mobile-drawer {
          width: 86%;
          max-width: 340px;
          height: 100%;
          background: var(--sq-bg);
          padding: 24px 20px;
          display: flex;
          flex-direction: column;
          gap: 20px;
          overflow-y: auto;
          box-shadow: 16px 0 45px rgba(24, 13, 8, 0.25);
          animation: sqHeadMobileSlide 0.32s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .sq-head-mobile-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 14px;
          border-bottom: 1px solid var(--sq-border);
        }

        .sq-head-mobile-links {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }

        .sq-head-mobile-link {
          padding: 13px 16px;
          border-radius: 14px;
          text-decoration: none;
          font-size: 15px;
          font-weight: 700;
          color: var(--sq-cocoa);
          background: #fff;
          border: 1px solid var(--sq-border);
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .sq-head-mobile-link.active {
          background: var(--sq-cocoa);
          color: #fff;
          border-color: var(--sq-cocoa);
        }

        @media (max-width: 1140px) {
          .sq-head-search {
            max-width: 210px;
          }
          .sq-head-cart-price {
            display: none;
          }
        }

        @media (max-width: 960px) {
          .sq-head-nav,
          .sq-head-search,
          .sq-head-location {
            display: none;
          }
          .sq-head-burger {
            display: grid;
          }
        }

        @media (max-width: 560px) {
          .sq-head-container {
            padding: 10px 14px;
            gap: 8px;
          }
          .sq-head-brand-name {
            font-size: 24px;
          }
          .sq-head-brand-sub {
            display: none;
          }
          .sq-head-icon-btn {
            padding: 0 10px;
            height: 40px;
          }
          .sq-head-admin-btn {
            padding: 0 12px;
            height: 40px;
            font-size: 12.5px;
          }
        }
      `}</style>

      <header className={`sq-head-wrapper ${isScrolled ? 'scrolled' : ''}`}>
        {/* 1. Yuqori aksiya va e'lonlar lentasi */}
        <div className="sq-head-topbar">
          <div className="sq-head-topbar-inner">
            <div className="sq-head-location">
              <span>📍 Toshkent, Shayxontohur</span>
              <span>•</span>
              <span>🕘 08:00 – 23:00</span>
            </div>

            <div key={tickerIndex} className="sq-head-ticker">
              {ANNOUNCEMENTS[tickerIndex]}
            </div>

            <button
              type="button"
              className="sq-head-promo-pill"
              onClick={handleCopyPromo}
              title="Promokodni nusxalash"
            >
              <span>🎟️ SAIDQAND10</span>
              <span>Nusxalash</span>
            </button>
          </div>
        </div>

        {/* 2. Asosiy navigatsiya paneli */}
        <div className="sq-head-main">
          <div className="sq-head-container">
            {/* Brend Logotipi */}
            <Link to="/" className="sq-head-logo">
              <div className="sq-head-logo-emblem" aria-hidden="true">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M12 2L14.8 8.2L21.5 9L16.5 13.6L17.8 20.2L12 17L6.2 20.2L7.5 13.6L2.5 9L9.2 8.2L12 2Z"
                    fill="#E7B873"
                    stroke="#FFF4E0"
                    strokeWidth="1.2"
                  />
                </svg>
              </div>
              <div className="sq-head-logo-text">
                <span className="sq-head-brand-name">
                  Said<span>qand</span>
                </span>
                <span className="sq-head-brand-sub">Artisan Qandolat Uyi</span>
              </div>
            </Link>

            {/* Markaziy Sahifalar Menyusi */}
            <nav className="sq-head-nav" aria-label="Asosiy navigatsiya">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `sq-head-link ${isActive ? 'active' : ''}`
                }
              >
                <span>Bosh sahifa</span>
              </NavLink>

              <div
                className="sq-head-cat-wrap"
                onMouseEnter={() => setIsCatDropdownOpen(true)}
                onMouseLeave={() => setIsCatDropdownOpen(false)}
              >
                <NavLink
                  to="/qand"
                  className={({ isActive }) =>
                    `sq-head-link ${isActive ? 'active' : ''}`
                  }
                >
                  <span>Shirinliklar</span>
                  <span className="sq-head-nav-count">{products.length}</span>
                </NavLink>

                {isCatDropdownOpen && (
                  <div className="sq-head-cat-menu">
                    {QUICK_CATEGORIES.map((cat) => (
                      <button
                        key={cat.name}
                        type="button"
                        className="sq-head-cat-item"
                        onClick={() => handleCategoryJump(cat.name)}
                      >
                        <span>
                          {cat.emoji || cat.icon} {cat.name}
                        </span>
                        <span className="sq-head-cat-tag">{cat.tag}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `sq-head-link ${isActive ? 'active' : ''}`
                }
              >
                <span>Biz haqimizda</span>
              </NavLink>
            </nav>

            {/* Jonli Qidiruv Paneli */}
            <div className="sq-head-search" ref={searchContainerRef}>
              <form className="sq-head-search-form" onSubmit={handleSearchSubmit}>
                <span style={{ fontSize: 15, opacity: 0.7 }}>🔍</span>
                <input
                  type="text"
                  className="sq-head-search-input"
                  placeholder="Shirinlik qidirish..."
                  value={searchQuery}
                  onFocus={() => setIsSearchFocused(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setIsSearchFocused(true);
                  }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    className="sq-head-search-clear"
                    onClick={() => setSearchQuery('')}
                    aria-label="Tozalash"
                  >
                    ×
                  </button>
                )}
              </form>

              {isSearchFocused && (
                <div className="sq-head-search-dropdown">
                  <div className="sq-head-search-header">
                    <span>
                      {searchQuery.trim()
                        ? `Natijalar (${liveSearchResults.length})`
                        : 'Tavsiya etilgan shirinliklar'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setIsSearchFocused(false);
                        navigate('/qand');
                      }}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--sq-gold)',
                        fontWeight: 700,
                        cursor: 'pointer',
                        fontSize: 11.5
                      }}
                    >
                      Barchasi →
                    </button>
                  </div>

                  {liveSearchResults.length === 0 ? (
                    <div
                      style={{
                        padding: '18px 10px',
                        textAlign: 'center',
                        fontSize: 13,
                        color: 'var(--sq-muted)'
                      }}
                    >
                      "{searchQuery}" bo‘yicha shirinlik topilmadi
                    </div>
                  ) : (
                    liveSearchResults.map((item) => (
                      <div key={item.id} className="sq-head-search-row">
                        <img
                          src={item.image}
                          alt={item.name}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                        />
                        <div
                          className="sq-head-search-meta"
                          onClick={() => {
                            setIsSearchFocused(false);
                            navigate('/qand');
                          }}
                        >
                          <div className="sq-head-search-title">{item.name}</div>
                          <div className="sq-head-search-price">
                            {formatPrice(item.price)}
                          </div>
                        </div>
                        <button
                          type="button"
                          className="sq-head-search-quickadd"
                          onClick={() => addToCart(item, 1)}
                          title="Karzinkaga qo'shish"
                        >
                          +
                        </button>
                      </div>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* O'ng tarafdagi harakat tugmalari: Sevimlilar, Karzinka, Admin/Login */}
            <div className="sq-head-actions">
              <button
                type="button"
                className="sq-head-icon-btn"
                onClick={() => setIsFavOpen(true)}
                aria-label="Sevimlilar"
                title="Sevimlilar ro'yxati"
              >
                <span>❤️</span>
                <span className={`sq-head-badge fav ${favBump ? 'bump' : ''}`}>
                  {favoritesCount}
                </span>
              </button>

              <button
                type="button"
                className="sq-head-icon-btn"
                onClick={() => setIsCartOpen(true)}
                aria-label="Karzinka"
                title="Karzinkani ochish"
              >
                <span>🛍️</span>
                <span className={`sq-head-badge cart ${cartBump ? 'bump' : ''}`}>
                  {cartCount}
                </span>
                {cartTotal > 0 && (
                  <span className="sq-head-cart-price">{formatPrice(cartTotal)}</span>
                )}
              </button>

              <button
                type="button"
                className={`sq-head-admin-btn ${isAdmin ? 'is-logged' : ''}`}
                onClick={handleAdminButtonClick}
              >
                {isAdmin ? (
                  <>
                    <span className="sq-head-online-dot" />
                    <span>👑 Admin Panel</span>
                  </>
                ) : (
                  <>
                    <span>🔐</span>
                    <span>Kirish</span>
                  </>
                )}
              </button>

              {/* Mobil menyu tugmasi */}
              <button
                type="button"
                className="sq-head-burger"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Menyuni ochish"
              >
                ☰
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* MOBIL NAVIGATSIYA DRAWER */}
      {isMobileMenuOpen && (
        <div
          className="sq-head-mobile-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="sq-head-mobile-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sq-head-mobile-top">
              <span className="sq-head-brand-name" style={{ fontSize: 25 }}>
                Said<span>qand</span>
              </span>
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(false)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: '50%',
                  border: '1px solid var(--sq-border)',
                  background: '#fff',
                  fontSize: 20,
                  cursor: 'pointer'
                }}
              >
                ×
              </button>
            </div>

            <form onSubmit={handleSearchSubmit}>
              <input
                type="text"
                className="sq-input"
                placeholder="Shirinliklarni qidirish..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </form>

            <div className="sq-head-mobile-links">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `sq-head-mobile-link ${isActive ? 'active' : ''}`
                }
              >
                <span>🏠 Bosh sahifa</span>
                <span>→</span>
              </NavLink>
              <NavLink
                to="/qand"
                className={({ isActive }) =>
                  `sq-head-mobile-link ${isActive ? 'active' : ''}`
                }
              >
                <span>🍫 Shirinliklar katalogi</span>
                <span>{products.length}</span>
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `sq-head-mobile-link ${isActive ? 'active' : ''}`
                }
              >
                <span>✨ Biz haqimizda</span>
                <span>→</span>
              </NavLink>
            </div>

            <div style={{ marginTop: 'auto', display: 'flex', flexDirection: 'column', gap: 10 }}>
              <button
                type="button"
                className="sq-primary-btn"
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  handleAdminButtonClick();
                }}
              >
                {isAdmin ? '👑 Admin Panelni ochish' : '🔐 Admin Kirish (salom / 0000)'}
              </button>
              <div
                style={{
                  fontSize: 12.5,
                  color: 'var(--sq-muted)',
                  textAlign: 'center',
                  paddingTop: 6
                }}
              >
                📍 Toshkent sh., Shayxontohur tumani • +998 71 200 55 77
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}