import React, { useState, useRef, useMemo } from 'react';
import { useSaidqand } from '../App';

const CRAFT_HIGHLIGHTS_BY_CATEGORY = {
  "Shokoladlar": {
    pairing: "Espresso, Amerika qahvasi yoki ko'k choy",
    storage: "+14°C dan +18°C gacha salqin va quruq joyda",
    shelfLife: "45 kun (tabiiy kakao moyi asosida)",
    ingredients: "72% Belgiya kakao massasi, kakao moyi, qovurilgan o'rmon yong'og'i, tabiiy vanil"
  },
  "Sharq Shirinliklari": {
    pairing: "Ko'k choy, za'faronli choy yoki turk qahvasi",
    storage: "+15°C dan +20°C gacha yopiq qutida",
    shelfLife: "21 kun (tog' asali va saryog' bilan)",
    ingredients: "Oliy navli un, sarxil Eron pistasi, tog' asali, eritilgan sariyog', za'faron"
  },
  "Macaron va Zephyr": {
    pairing: "Kapuchino, yalpizli choy yoki mevali limonad",
    storage: "+2°C dan +6°C gacha sovutkichda",
    shelfLife: "7 kun (har tong yangi tayyorlanadi)",
    ingredients: "Kaliforniya bodom uni, tuxum oqi, tabiiy meva pyuresi, maskarpone kremi"
  },
  "Tort va Pirojniylar": {
    pairing: "Assam qora choyi, latte yoki issiq kakao",
    storage: "+2°C dan +5°C gacha sovutkichda",
    shelfLife: "72 soat (konservantlarsiz yangi krem)",
    ingredients: "Yangi qaymoq, maskarpone pishlog'i, sarxil rezavorlar, Belgiya shokoladi"
  },
  "Sovg'a To'plamlari": {
    pairing: "Bayram dasturxoni va tantanali qahva tanaffusi",
    storage: "+14°C dan +18°C gacha quyosh nuridan uzoqda",
    shelfLife: "30 kun (maxsus muhrlangan baxmal quti)",
    ingredients: "Assorti praline, trufel, karamellashgan yong'oqlar va oltin zarli shokoladlar"
  }
};

const DEFAULT_CRAFT_INFO = {
  pairing: "Yangi damlangan choy yoki xushbo'y qahva",
  storage: "+12°C dan +18°C gacha salqin joyda",
  shelfLife: "14 kun",
  ingredients: "Tabiiy sariyog', oliy navli kakao, sarxil yong'oqlar va tabiiy vanil"
};

export default function QandCard({ product, index = 0, viewMode = 'grid' }) {
  const {
    cart,
    addToCart,
    updateCartQty,
    toggleFavorite,
    isFavorite,
    formatPrice,
    showToast,
    FALLBACK_IMAGE,
    isAdmin,
    setIsAdminPanelOpen
  } = useSaidqand();

  const cardRef = useRef(null);

  // 3D Tilt & Spotlight holati
  const [tiltStyle, setTiltStyle] = useState({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    glowX: 50,
    glowY: 50,
    isHovered: false
  });

  // Interaktiv tugma va modal holatlari
  const [heartBurst, setHeartBurst] = useState(false);
  const [addPulse, setAddPulse] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [modalQty, setModalQty] = useState(1);
  const [giftWrap, setGiftWrap] = useState(false);
  const [activeTab, setActiveTab] = useState('tarkib');

  if (!product) return null;

  const liked = isFavorite(product.id);
  const cartItem = useMemo(
    () => cart.find((item) => item.id === product.id),
    [cart, product.id]
  );
  const inCartQty = cartItem ? cartItem.qty : 0;

  // Chegirma foizini avtomatik hisoblash
  const discountPercent = useMemo(() => {
    if (!product.oldPrice || product.oldPrice <= product.price) return null;
    const diff = product.oldPrice - product.price;
    return Math.round((diff / product.oldPrice) * 100);
  }, [product.oldPrice, product.price]);

  const craftInfo =
    CRAFT_HIGHLIGHTS_BY_CATEGORY[product.category] || DEFAULT_CRAFT_INFO;

  // Kursor bo'yicha 3D og'ish va yorug'lik nuqtasi
  const handleMouseMove = (e) => {
    if (!cardRef.current || viewMode === 'list') return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -4.5;
    const rotateY = ((x - centerX) / centerX) * 4.5;
    const glowX = Math.round((x / rect.width) * 100);
    const glowY = Math.round((y / rect.height) * 100);

    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`,
      glowX,
      glowY,
      isHovered: true
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
      glowX: 50,
      glowY: 50,
      isHovered: false
    });
  };

  const handleHeartClick = (e) => {
    e.stopPropagation();
    toggleFavorite(product);
    if (!liked) {
      setHeartBurst(true);
      setTimeout(() => setHeartBurst(false), 600);
    }
  };

  const handleQuickAdd = (e) => {
    e.stopPropagation();
    addToCart(product, 1);
    setAddPulse(true);
    setTimeout(() => setAddPulse(false), 450);
  };

  const handleModalAddToCart = () => {
    addToCart(product, modalQty);
    if (giftWrap) {
      showToast("🎁 Maxsus oltin lenta va tabriknoma bepul qo'shildi!", "success");
    }
    setIsQuickViewOpen(false);
    setModalQty(1);
  };

  const handleShareProduct = () => {
    const shareText = `${product.name} — ${formatPrice(product.price)} | Saidqand Qandolat Uyi`;
    if (navigator.clipboard) {
      navigator.clipboard.writeText(shareText).catch(() => {});
    }
    showToast("Mahsulot ma'lumoti nusxalandi!", "info");
  };

  const staggerDelay = `${Math.min(index * 65, 520)}ms`;

  return (
    <>
      <style>{`
        /* QANDCARD COMPONENT STYLES & MOTION ANIMATIONS */
        @keyframes sqCardEntrance {
          from {
            opacity: 0;
            transform: translateY(24px) scale(0.96);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes sqCardHeartPop {
          0% { transform: scale(1); }
          30% { transform: scale(1.45); }
          60% { transform: scale(0.88); }
          100% { transform: scale(1); }
        }

        @keyframes sqCardRingBurst {
          0% {
            opacity: 0.9;
            transform: scale(0.6);
          }
          100% {
            opacity: 0;
            transform: scale(2.1);
          }
        }

        @keyframes sqCardBtnShine {
          0% { left: -75%; }
          100% { left: 125%; }
        }

        @keyframes sqCardModalIn {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .sq-qcard {
          position: relative;
          background: var(--sq-surface);
          border-radius: 24px;
          border: 1px solid rgba(43, 24, 16, 0.09);
          box-shadow: 0 10px 28px rgba(43, 24, 16, 0.06);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: transform 0.22s cubic-bezier(0.16, 1, 0.3, 1),
                      box-shadow 0.3s ease,
                      border-color 0.3s ease;
          animation: sqCardEntrance 0.55s cubic-bezier(0.16, 1, 0.3, 1) backwards;
          will-change: transform;
        }

        .sq-qcard:hover {
          box-shadow: 0 22px 48px rgba(43, 24, 16, 0.14);
          border-color: rgba(201, 138, 62, 0.42);
        }

        /* List View Layout */
        .sq-qcard.list-mode {
          flex-direction: row;
          align-items: stretch;
        }

        .sq-qcard-spotlight {
          position: absolute;
          inset: 0;
          pointer-events: none;
          z-index: 3;
          transition: opacity 0.3s ease;
        }

        /* Image Frame */
        .sq-qcard-media {
          position: relative;
          height: 235px;
          overflow: hidden;
          background: var(--sq-cream);
          cursor: pointer;
          flex-shrink: 0;
        }

        .sq-qcard.list-mode .sq-qcard-media {
          width: 280px;
          height: auto;
          min-height: 220px;
        }

        .sq-qcard-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.65s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .sq-qcard:hover .sq-qcard-img {
          transform: scale(1.08);
        }

        .sq-qcard-gradient-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            180deg,
            rgba(24, 13, 8, 0.16) 0%,
            rgba(24, 13, 8, 0) 45%,
            rgba(24, 13, 8, 0.45) 100%
          );
          opacity: 0.75;
          transition: opacity 0.3s ease;
        }

        .sq-qcard:hover .sq-qcard-gradient-overlay {
          opacity: 0.95;
        }

        /* Top Badges */
        .sq-qcard-badges {
          position: absolute;
          top: 14px;
          left: 14px;
          z-index: 4;
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          max-width: calc(100% - 70px);
        }

        .sq-qcard-badge {
          padding: 5px 12px;
          border-radius: 99px;
          background: rgba(35, 18, 11, 0.86);
          backdrop-filter: blur(8px);
          color: #f6d399;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.4px;
          text-transform: uppercase;
          border: 1px solid rgba(231, 184, 115, 0.35);
        }

        .sq-qcard-discount-pill {
          padding: 5px 10px;
          border-radius: 99px;
          background: var(--sq-berry);
          color: #fff;
          font-size: 11px;
          font-weight: 800;
          box-shadow: 0 4px 12px rgba(184, 51, 88, 0.4);
        }

        /* Wishlist Heart Button */
        .sq-qcard-fav-btn {
          position: absolute;
          top: 14px;
          right: 14px;
          z-index: 4;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.5);
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(8px);
          display: grid;
          place-items: center;
          font-size: 18px;
          cursor: pointer;
          box-shadow: 0 6px 18px rgba(24, 13, 8, 0.16);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .sq-qcard-fav-btn:hover {
          transform: scale(1.12);
          background: #fff;
        }

        .sq-qcard-fav-btn.active {
          background: #fff0f4;
          border-color: rgba(184, 51, 88, 0.35);
        }

        .sq-qcard-fav-btn.burst {
          animation: sqCardHeartPop 0.55s ease;
        }

        .sq-qcard-fav-ring {
          position: absolute;
          inset: -2px;
          border-radius: 50%;
          border: 2px solid var(--sq-berry);
          animation: sqCardRingBurst 0.55s ease-out forwards;
          pointer-events: none;
        }

        /* Hover Quick View Pill on Image */
        .sq-qcard-quickview-bar {
          position: absolute;
          bottom: 12px;
          left: 14px;
          right: 14px;
          z-index: 4;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          opacity: 0;
          transform: translateY(10px);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .sq-qcard:hover .sq-qcard-quickview-bar {
          opacity: 1;
          transform: translateY(0);
        }

        .sq-qcard-qv-btn {
          flex: 1;
          padding: 8px 12px;
          border-radius: 12px;
          border: 1px solid rgba(255, 255, 255, 0.35);
          background: rgba(35, 18, 11, 0.82);
          backdrop-filter: blur(10px);
          color: #fff;
          font-size: 12px;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
          transition: background 0.2s ease;
        }

        .sq-qcard-qv-btn:hover {
          background: var(--sq-gold);
          border-color: var(--sq-gold);
        }

        .sq-qcard-weight-chip {
          padding: 7px 11px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.9);
          color: var(--sq-cocoa);
          font-size: 11.5px;
          font-weight: 800;
          white-space: nowrap;
        }

        /* Card Content Body */
        .sq-qcard-body {
          padding: 18px 20px 20px;
          flex: 1;
          display: flex;
          flex-direction: column;
          position: relative;
          z-index: 2;
        }

        .sq-qcard-meta-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 6px;
        }

        .sq-qcard-cat {
          font-size: 11.5px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.7px;
          color: var(--sq-gold);
        }

        .sq-qcard-rating {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          font-weight: 700;
          color: var(--sq-cocoa);
          background: var(--sq-cream);
          padding: 3px 9px;
          border-radius: 99px;
        }

        .sq-qcard-title {
          font-family: var(--sq-font-display);
          font-size: 23px;
          font-weight: 700;
          line-height: 1.2;
          color: var(--sq-cocoa);
          margin-bottom: 8px;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .sq-qcard-title:hover {
          color: var(--sq-gold);
        }

        .sq-qcard-desc {
          font-size: 13.3px;
          color: var(--sq-muted);
          line-height: 1.55;
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          margin-bottom: 16px;
          flex: 1;
        }

        .sq-qcard.list-mode .sq-qcard-desc {
          -webkit-line-clamp: 3;
        }

        /* Price & Action Footer */
        .sq-qcard-footer {
          padding-top: 14px;
          border-top: 1px solid rgba(43, 24, 16, 0.08);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }

        .sq-qcard-price-block {
          display: flex;
          flex-direction: column;
        }

        .sq-qcard-old-price {
          font-size: 12px;
          color: var(--sq-muted);
          text-decoration: line-through;
          line-height: 1.1;
        }

        .sq-qcard-price {
          font-size: 17.5px;
          font-weight: 800;
          color: var(--sq-cocoa);
          letter-spacing: -0.2px;
        }

        .sq-qcard-add-btn {
          position: relative;
          overflow: hidden;
          padding: 11px 16px;
          border-radius: 14px;
          border: none;
          background: linear-gradient(135deg, #2b1810 0%, #4d2a1b 100%);
          color: #fff;
          font-family: var(--sq-font-body);
          font-size: 13px;
          font-weight: 700;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 7px;
          box-shadow: 0 8px 18px rgba(43, 24, 16, 0.18);
          transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
          white-space: nowrap;
        }

        .sq-qcard-add-btn::after {
          content: '';
          position: absolute;
          top: 0;
          left: -75%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.25),
            transparent
          );
          transform: skewX(-20deg);
        }

        .sq-qcard-add-btn:hover {
          background: linear-gradient(135deg, #c98a3e 0%, #ab6b21 100%);
          transform: translateY(-2px);
          box-shadow: 0 12px 24px rgba(201, 138, 62, 0.35);
        }

        .sq-qcard-add-btn:hover::after {
          animation: sqCardBtnShine 0.65s ease;
        }

        .sq-qcard-add-btn.pulsing {
          transform: scale(0.94);
        }

        /* Active Stepper when item is in Cart */
        .sq-qcard-stepper {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: var(--sq-cream);
          padding: 5px;
          border-radius: 14px;
          border: 1.5px solid rgba(201, 138, 62, 0.45);
        }

        .sq-qcard-step-btn {
          width: 32px;
          height: 32px;
          border-radius: 10px;
          border: none;
          background: var(--sq-cocoa);
          color: #fff;
          font-size: 16px;
          font-weight: 800;
          cursor: pointer;
          display: grid;
          place-items: center;
          transition: background 0.2s ease;
        }

        .sq-qcard-step-btn:hover {
          background: var(--sq-gold);
        }

        .sq-qcard-step-val {
          min-width: 24px;
          text-align: center;
          font-size: 14px;
          font-weight: 800;
          color: var(--sq-cocoa);
        }

        /* QUICK VIEW MODAL STYLES */
        .sq-qv-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(24, 13, 8, 0.68);
          backdrop-filter: blur(8px);
          z-index: 1250;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
        }

        .sq-qv-modal {
          width: 100%;
          max-width: 920px;
          max-height: 90vh;
          overflow-y: auto;
          background: var(--sq-surface);
          border-radius: 28px;
          box-shadow: 0 32px 80px rgba(24, 13, 8, 0.32);
          display: grid;
          grid-template-columns: 1fr 1.15fr;
          position: relative;
          animation: sqCardModalIn 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .sq-qv-close {
          position: absolute;
          top: 16px;
          right: 16px;
          z-index: 10;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          border: 1px solid var(--sq-border);
          background: rgba(255, 255, 255, 0.92);
          color: var(--sq-cocoa);
          font-size: 22px;
          cursor: pointer;
          display: grid;
          place-items: center;
          transition: all 0.25s ease;
        }

        .sq-qv-close:hover {
          background: var(--sq-cocoa);
          color: #fff;
          transform: rotate(90deg);
        }

        .sq-qv-left {
          position: relative;
          background: var(--sq-cream);
          min-height: 360px;
          overflow: hidden;
        }

        .sq-qv-left img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .sq-qv-right {
          padding: 30px 32px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }

        .sq-qv-title {
          font-family: var(--sq-font-display);
          font-size: 32px;
          font-weight: 700;
          line-height: 1.15;
          color: var(--sq-cocoa);
        }

        .sq-qv-tabs {
          display: flex;
          gap: 8px;
          border-bottom: 1px solid var(--sq-border);
          padding-bottom: 10px;
        }

        .sq-qv-tab {
          padding: 7px 14px;
          border-radius: 10px;
          border: none;
          background: var(--sq-bg);
          color: var(--sq-muted);
          font-size: 12.5px;
          font-weight: 700;
          cursor: pointer;
          transition: 0.2s;
        }

        .sq-qv-tab.active {
          background: var(--sq-cocoa);
          color: #fff;
        }

        .sq-qv-tab-box {
          padding: 14px 16px;
          border-radius: 16px;
          background: var(--sq-bg);
          border: 1px solid var(--sq-border);
          font-size: 13.5px;
          color: var(--sq-text);
          line-height: 1.6;
        }

        .sq-qv-gift-toggle {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 11px 14px;
          border-radius: 14px;
          border: 1.5px dashed rgba(201, 138, 62, 0.55);
          background: rgba(201, 138, 62, 0.08);
          cursor: pointer;
          font-size: 13px;
          font-weight: 700;
          color: var(--sq-cocoa);
        }

        .sq-qv-bottom-bar {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-top: 6px;
        }

        @media (max-width: 780px) {
          .sq-qcard.list-mode {
            flex-direction: column;
          }
          .sq-qcard.list-mode .sq-qcard-media {
            width: 100%;
            height: 220px;
          }
          .sq-qv-modal {
            grid-template-columns: 1fr;
          }
          .sq-qv-left {
            min-height: 240px;
            max-height: 280px;
          }
          .sq-qv-right {
            padding: 22px 20px;
          }
        }
      `}</style>

      <article
        ref={cardRef}
        className={`sq-qcard ${viewMode === 'list' ? 'list-mode' : ''}`}
        style={{
          animationDelay: staggerDelay,
          transform: tiltStyle.transform
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* 3D Spotlight Golden Sheen */}
        <div
          className="sq-qcard-spotlight"
          style={{
            opacity: tiltStyle.isHovered ? 1 : 0,
            background: `radial-gradient(circle at ${tiltStyle.glowX}% ${tiltStyle.glowY}%, rgba(231, 184, 115, 0.18), transparent 60%)`
          }}
        />

        {/* Rasm va ustki belgilar */}
        <div className="sq-qcard-media" onClick={() => setIsQuickViewOpen(true)}>
          <img
            src={product.image}
            alt={product.name}
            className="sq-qcard-img"
            loading="lazy"
            onError={(e) => {
              e.currentTarget.src = FALLBACK_IMAGE;
            }}
          />
          <div className="sq-qcard-gradient-overlay" />

          {/* Badge & Chegirma foizi */}
          <div className="sq-qcard-badges">
            {product.badge && <span className="sq-qcard-badge">{product.badge}</span>}
            {discountPercent && (
              <span className="sq-qcard-discount-pill">−{discountPercent}%</span>
            )}
          </div>

          {/* Sevimlilar (Wishlist) tugmasi */}
          <button
            type="button"
            className={`sq-qcard-fav-btn ${liked ? 'active' : ''} ${
              heartBurst ? 'burst' : ''
            }`}
            onClick={handleHeartClick}
            aria-label={liked ? "Sevimlilardan o'chirish" : "Sevimlilarga qo'shish"}
            title={liked ? "Sevimlilarda saqlangan" : "Sevimlilarga qo'shish"}
          >
            {heartBurst && <span className="sq-qcard-fav-ring" />}
            <span>{liked ? '❤️' : '🤍'}</span>
          </button>

          {/* Hoverda chiqadigan Tezkor ko'rish va og'irlik paneli */}
          <div className="sq-qcard-quickview-bar">
            <button
              type="button"
              className="sq-qcard-qv-btn"
              onClick={(e) => {
                e.stopPropagation();
                setIsQuickViewOpen(true);
              }}
            >
              <span>👁️</span>
              <span>Tezkor ko‘rish</span>
            </button>
            {product.weight && (
              <span className="sq-qcard-weight-chip">{product.weight}</span>
            )}
          </div>
        </div>

        {/* Matn va narx qismi */}
        <div className="sq-qcard-body">
          <div className="sq-qcard-meta-top">
            <span className="sq-qcard-cat">{product.category}</span>
            <span className="sq-qcard-rating">
              <span>⭐</span>
              <span>{product.rating || '5.0'}</span>
              <span style={{ color: 'var(--sq-muted)', fontWeight: 500 }}>
                ({product.reviewsCount || 24})
              </span>
            </span>
          </div>

          <h3
            className="sq-qcard-title"
            onClick={() => setIsQuickViewOpen(true)}
            title={product.name}
          >
            {product.name}
          </h3>

          <p className="sq-qcard-desc">{product.description}</p>

          <div className="sq-qcard-footer">
            <div className="sq-qcard-price-block">
              {product.oldPrice && (
                <span className="sq-qcard-old-price">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
              <span className="sq-qcard-price">{formatPrice(product.price)}</span>
            </div>

            {inCartQty > 0 ? (
              <div className="sq-qcard-stepper" onClick={(e) => e.stopPropagation()}>
                <button
                  type="button"
                  className="sq-qcard-step-btn"
                  onClick={() => updateCartQty(product.id, -1)}
                  aria-label="Kamaytirish"
                >
                  −
                </button>
                <span className="sq-qcard-step-val">{inCartQty}</span>
                <button
                  type="button"
                  className="sq-qcard-step-btn"
                  onClick={() => updateCartQty(product.id, 1)}
                  aria-label="Oshirish"
                >
                  +
                </button>
              </div>
            ) : (
              <button
                type="button"
                className={`sq-qcard-add-btn ${addPulse ? 'pulsing' : ''}`}
                onClick={handleQuickAdd}
              >
                <span>🛍️</span>
                <span>Karzinkaga</span>
              </button>
            )}
          </div>
        </div>
      </article>

      {/* TEZKOR KO'RISH (QUICK VIEW) MODALI */}
      {isQuickViewOpen && (
        <div
          className="sq-qv-backdrop"
          onClick={() => setIsQuickViewOpen(false)}
        >
          <div className="sq-qv-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="sq-qv-close"
              onClick={() => setIsQuickViewOpen(false)}
              aria-label="Yopish"
            >
              ×
            </button>

            <div className="sq-qv-left">
              <img
                src={product.image}
                alt={product.name}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
              />
              {product.badge && (
                <span
                  className="sq-qcard-badge"
                  style={{ position: 'absolute', top: 18, left: 18 }}
                >
                  {product.badge}
                </span>
              )}
            </div>

            <div className="sq-qv-right">
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <span className="sq-qcard-cat">{product.category}</span>
                {product.weight && (
                  <span className="sq-qcard-rating">📦 {product.weight}</span>
                )}
                <span className="sq-qcard-rating">
                  ⭐ {product.rating || '5.0'} ({product.reviewsCount || 24} fikr)
                </span>
              </div>

              <h2 className="sq-qv-title">{product.name}</h2>

              <div style={{ display: 'flex', alignItems: 'baseline', gap: 12 }}>
                <span
                  style={{
                    fontSize: 24,
                    fontWeight: 800,
                    color: 'var(--sq-berry)'
                  }}
                >
                  {formatPrice(product.price)}
                </span>
                {product.oldPrice && (
                  <span
                    style={{
                      fontSize: 15,
                      color: 'var(--sq-muted)',
                      textDecoration: 'line-through'
                    }}
                  >
                    {formatPrice(product.oldPrice)}
                  </span>
                )}
              </div>

              <p style={{ fontSize: 14, color: 'var(--sq-muted)', lineHeight: 1.65 }}>
                {product.description}
              </p>

              {/* Tarkib / Saqlash / Tavsiya tablari */}
              <div className="sq-qv-tabs">
                <button
                  type="button"
                  className={`sq-qv-tab ${activeTab === 'tarkib' ? 'active' : ''}`}
                  onClick={() => setActiveTab('tarkib')}
                >
                  🌿 Tarkibi
                </button>
                <button
                  type="button"
                  className={`sq-qv-tab ${activeTab === 'uygunlik' ? 'active' : ''}`}
                  onClick={() => setActiveTab('uygunlik')}
                >
                  ☕ Nima bilan mazali
                </button>
                <button
                  type="button"
                  className={`sq-qv-tab ${activeTab === 'saqlash' ? 'active' : ''}`}
                  onClick={() => setActiveTab('saqlash')}
                >
                  ❄️ Saqlash sharoiti
                </button>
              </div>

              <div className="sq-qv-tab-box">
                {activeTab === 'tarkib' && (
                  <div>
                    <strong>Asosiy masalliqlar:</strong> {craftInfo.ingredients}
                  </div>
                )}
                {activeTab === 'uygunlik' && (
                  <div>
                    <strong>Qandolatchi tavsiyasi:</strong> {craftInfo.pairing} bilan birga
                    iste’mol qilinsa, ta’mi yanada yorqin ochiladi.
                  </div>
                )}
                {activeTab === 'saqlash' && (
                  <div>
                    <strong>Saqlash harorati:</strong> {craftInfo.storage}.{' '}
                    <strong>Yaroqlilik muddati:</strong> {craftInfo.shelfLife}.
                  </div>
                )}
              </div>

              {/* Sovg'a qadoqlash tanlovi */}
              <label className="sq-qv-gift-toggle">
                <span>🎁 Oltin lenta va tabriknoma bilan bepul qadoqlash</span>
                <input
                  type="checkbox"
                  checked={giftWrap}
                  onChange={(e) => setGiftWrap(e.target.checked)}
                  style={{ width: 18, height: 18, accentColor: 'var(--sq-gold)' }}
                />
              </label>

              {/* Miqdor va Karzinkaga qo'shish */}
              <div className="sq-qv-bottom-bar">
                <div className="sq-qcard-stepper">
                  <button
                    type="button"
                    className="sq-qcard-step-btn"
                    onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                  >
                    −
                  </button>
                  <span className="sq-qcard-step-val">{modalQty}</span>
                  <button
                    type="button"
                    className="sq-qcard-step-btn"
                    onClick={() => setModalQty((q) => Math.min(25, q + 1))}
                  >
                    +
                  </button>
                </div>

                <button
                  type="button"
                  className="sq-primary-btn"
                  style={{ flex: 1 }}
                  onClick={handleModalAddToCart}
                >
                  🛍️ Qo‘shish — {formatPrice(product.price * modalQty)}
                </button>

                <button
                  type="button"
                  onClick={handleHeartClick}
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 14,
                    border: '1.5px solid var(--sq-border)',
                    background: liked ? '#fff0f4' : '#fff',
                    fontSize: 20,
                    cursor: 'pointer'
                  }}
                  title="Sevimlilar"
                >
                  {liked ? '❤️' : '🤍'}
                </button>
              </div>

              {/* Qo'shimcha harakatlar */}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  paddingTop: 6,
                  fontSize: 12.5,
                  color: 'var(--sq-muted)'
                }}
              >
                <button
                  type="button"
                  onClick={handleShareProduct}
                  style={{
                    background: 'none',
                    border: 'none',
                    color: 'var(--sq-cocoa)',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  🔗 Havolani nusxalash
                </button>

                {isAdmin && (
                  <button
                    type="button"
                    onClick={() => {
                      setIsQuickViewOpen(false);
                      setIsAdminPanelOpen(true);
                    }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--sq-gold)',
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    👑 Admin panelda tahrirlash →
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}