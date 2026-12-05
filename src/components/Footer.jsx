import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSaidqand } from '../App';

const BOUTIQUE_BRANCHES = [
  {
    id: 'shayxontohur',
    name: "Shayxontohur Flagman Do'koni",
    badge: "Asosiy ustaxona",
    address: "Toshkent sh., Shayxontohur tumani, Navoiy ko'chasi, 24-uy",
    hours: "08:00 – 23:00 (Har kuni)",
    phone: "+998 71 200 55 77",
    landmark: "Chorsu va Xadra maydoni oralig'ida",
    features: ["Issiq shokolad bar", "Individual tort buyurtma", "VIP sovg'a qadoqlash"]
  },
  {
    id: 'amir-temur',
    name: "Amir Temur Xiyoboni Butiki",
    badge: "Degustatsiya zali",
    address: "Toshkent sh., Yunusobod tumani, Amir Temur shoh ko'chasi, 18",
    hours: "09:00 – 22:30 (Har kuni)",
    phone: "+998 71 200 55 88",
    landmark: "Amir Temur metrosi, 2-chiqish",
    features: ["Macaron & Qahva burchagi", "Tezkor olib ketish", "Sovg'a sertifikatlari"]
  },
  {
    id: 'tashkent-city',
    name: "Tashkent City Mall Pavilyoni",
    badge: "Yangi filial",
    address: "Toshkent sh., Olmazor tumani, Botir Zokirov ko'chasi, 7 (1-qavat)",
    hours: "10:00 – 22:00 (Har kuni)",
    phone: "+998 71 200 55 99",
    landmark: "Markaziy favvora ro'parasida",
    features: ["Eksklyuziv kolleksiyalar", "Bolalar shirinlik to'plami", "Bepul degustatsiya"]
  }
];

const QUALITY_PILLARS = [
  {
    icon: "🍫",
    title: "100% Belgiya Shokoladi",
    desc: "Faqat tabiiy kakao moyi va oliy navli Callebaut xomashyosi"
  },
  {
    icon: "🌿",
    title: "Halol va Tabiiy Tarkib",
    desc: "Sun'iy bo'yoqlar va konservantlarsiz, har tong yangi pishiriladi"
  },
  {
    icon: "🚚",
    title: "60 Daqiqada Yetkazish",
    desc: "Maxsus sovutkichli termo-qutilarda ehtiyotkorlik bilan eltib berish"
  },
  {
    icon: "🎁",
    title: "Qirollik Qadoqlash",
    desc: "Har bir buyurtma baxmal lenta va tabriknoma bilan bezatiladi"
  }
];

const FOOTER_CATEGORIES = [
  "Shokoladlar",
  "Tort va Pirojniylar",
  "Sharq Shirinliklari",
  "Macaron va Zephyr",
  "Sovg'a To'plamlari"
];

export default function Footer() {
  const {
    products,
    cartCount,
    setIsCartOpen,
    favoritesCount,
    setIsFavOpen,
    isAdmin,
    setIsLoginModalOpen,
    setIsAdminPanelOpen,
    showToast
  } = useSaidqand();

  const navigate = useNavigate();

  const [selectedBranchId, setSelectedBranchId] = useState(BOUTIQUE_BRANCHES[0].id);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribedSuccess, setSubscribedSuccess] = useState(false);

  // Korporativ / Maxsus buyurtma formasi
  const [callbackName, setCallbackName] = useState('');
  const [callbackPhone, setCallbackPhone] = useState('');
  const [callbackEvent, setCallbackEvent] = useState("To'y va marosim uchun");
  const [callbackSent, setCallbackSent] = useState(false);

  // Scroll-to-top tugmasi holati
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showBackTop, setShowBackTop] = useState(false);

  const activeBranch =
    BOUTIQUE_BRANCHES.find((b) => b.id === selectedBranchId) || BOUTIQUE_BRANCHES[0];

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.round((scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
      setShowBackTop(scrollTop > 360);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleCopyAddress = (text) => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    showToast("Filial manzili buferga nusxalandi!", "success");
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    const email = newsletterEmail.trim();
    if (!email || !email.includes('@')) {
      showToast("Iltimos, to'g'ri elektron pochta manzilini kiriting!", "error");
      return;
    }
    setSubscribedSuccess(true);
    setNewsletterEmail('');
    showToast("Tabriklaymiz! Siz Saidqand VIP klubiga obuna bo'ldingiz.", "success");
    setTimeout(() => setSubscribedSuccess(false), 5000);
  };

  const handleCallbackSubmit = (e) => {
    e.preventDefault();
    if (!callbackName.trim() || !callbackPhone.trim()) {
      showToast("Ismingiz va telefon raqamingizni kiriting!", "error");
      return;
    }
    setCallbackSent(true);
    showToast("So'rovingiz qabul qilindi! Bosh qandolatchimiz 10 daqiqada bog'lanadi.", "success");
    setTimeout(() => {
      setCallbackSent(false);
      setCallbackName('');
      setCallbackPhone('');
    }, 4500);
  };

  const handleCategoryNavigate = (cat) => {
    navigate(`/qand?category=${encodeURIComponent(cat)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToTopSmooth = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <>
      <style>{`
        /* FOOTER COMPONENT STYLES & MOTION ANIMATIONS */
        @keyframes sqFootFloatSlow {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-10px) rotate(3deg);
          }
        }

        @keyframes sqFootGoldPulse {
          0%, 100% {
            box-shadow: 0 0 0 0 rgba(201, 138, 62, 0.35);
          }
          50% {
            box-shadow: 0 0 0 12px rgba(201, 138, 62, 0);
          }
        }

        @keyframes sqFootFadeSwitch {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .sq-foot-wrapper {
          position: relative;
          margin-top: 72px;
          background: linear-gradient(180deg, #25130b 0%, #190c07 100%);
          color: #f6ebe0;
          overflow: hidden;
        }

        /* Dekorativ yorug'lik doiralari */
        .sq-foot-glow-left {
          position: absolute;
          top: -120px;
          left: -120px;
          width: 420px;
          height: 420px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(201, 138, 62, 0.16) 0%, transparent 70%);
          pointer-events: none;
        }

        .sq-foot-glow-right {
          position: absolute;
          bottom: -140px;
          right: -100px;
          width: 460px;
          height: 460px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(184, 51, 88, 0.14) 0%, transparent 70%);
          pointer-events: none;
        }

        /* 1. Sifat kafolatlari tasmasi */
        .sq-foot-pillars-bar {
          background: rgba(255, 255, 255, 0.03);
          border-top: 1px solid rgba(231, 184, 115, 0.22);
          border-bottom: 1px solid rgba(231, 184, 115, 0.14);
        }

        .sq-foot-container {
          max-width: 1340px;
          margin: 0 auto;
          padding: 0 24px;
          position: relative;
          z-index: 2;
        }

        .sq-foot-pillars-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          padding: 32px 0;
        }

        .sq-foot-pillar-card {
          display: flex;
          align-items: flex-start;
          gap: 14px;
          padding: 16px;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
          transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .sq-foot-pillar-card:hover {
          transform: translateY(-4px);
          background: rgba(201, 138, 62, 0.09);
          border-color: rgba(231, 184, 115, 0.35);
        }

        .sq-foot-pillar-icon {
          width: 46px;
          height: 46px;
          border-radius: 14px;
          background: linear-gradient(135deg, rgba(201, 138, 62, 0.28), rgba(201, 138, 62, 0.08));
          border: 1px solid rgba(231, 184, 115, 0.35);
          display: grid;
          place-items: center;
          font-size: 22px;
          flex-shrink: 0;
        }

        .sq-foot-pillar-title {
          font-size: 14.5px;
          font-weight: 700;
          color: #fff;
          margin-bottom: 3px;
        }

        .sq-foot-pillar-desc {
          font-size: 12.5px;
          color: rgba(246, 235, 224, 0.68);
          line-height: 1.45;
        }

        /* 2. Korporativ va Maxsus Buyurtmalar CTA Banneri */
        .sq-foot-vip-banner {
          margin-top: 44px;
          padding: 34px 36px;
          border-radius: 28px;
          background: linear-gradient(135deg, #3a1f13 0%, #522b19 55%, #2e170e 100%);
          border: 1px solid rgba(231, 184, 115, 0.35);
          box-shadow: 0 24px 60px rgba(0, 0, 0, 0.35);
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 32px;
          align-items: center;
        }

        .sq-foot-vip-tag {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 5px 14px;
          border-radius: 99px;
          background: rgba(201, 138, 62, 0.22);
          color: #f4cb89;
          font-size: 11.5px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.9px;
          margin-bottom: 12px;
        }

        .sq-foot-vip-title {
          font-family: var(--sq-font-display);
          font-size: 36px;
          font-weight: 700;
          line-height: 1.15;
          color: #fff;
          margin-bottom: 10px;
        }

        .sq-foot-vip-text {
          font-size: 14.5px;
          color: rgba(246, 235, 224, 0.8);
          max-width: 500px;
        }

        .sq-foot-vip-form {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
          background: rgba(18, 9, 5, 0.42);
          padding: 20px;
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.08);
        }

        .sq-foot-vip-input,
        .sq-foot-vip-select {
          width: 100%;
          padding: 12px 14px;
          border-radius: 12px;
          border: 1px solid rgba(231, 184, 115, 0.25);
          background: rgba(255, 255, 255, 0.07);
          color: #fff;
          font-family: var(--sq-font-body);
          font-size: 13.5px;
          outline: none;
          transition: all 0.25s ease;
        }

        .sq-foot-vip-input::placeholder {
          color: rgba(246, 235, 224, 0.55);
        }

        .sq-foot-vip-input:focus,
        .sq-foot-vip-select:focus {
          border-color: var(--sq-gold-light);
          background: rgba(255, 255, 255, 0.12);
        }

        .sq-foot-vip-select option {
          background: #2b1810;
          color: #fff;
        }

        .sq-foot-vip-submit {
          grid-column: 1 / -1;
          padding: 13px 20px;
          border-radius: 13px;
          border: none;
          background: linear-gradient(135deg, #d69646 0%, #b47224 100%);
          color: #fff;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
          transition: all 0.25s ease;
          box-shadow: 0 10px 24px rgba(201, 138, 62, 0.3);
        }

        .sq-foot-vip-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 30px rgba(201, 138, 62, 0.45);
        }

        /* 3. Asosiy 4 ustunli Footer Grid */
        .sq-foot-main-grid {
          display: grid;
          grid-template-columns: 1.35fr 0.85fr 0.95fr 1.35fr;
          gap: 36px;
          padding: 54px 0 44px;
          border-bottom: 1px solid rgba(255, 255, 255, 0.09);
        }

        .sq-foot-logo-row {
          display: flex;
          align-items: center;
          gap: 12px;
          text-decoration: none;
          margin-bottom: 16px;
        }

        .sq-foot-logo-box {
          width: 46px;
          height: 46px;
          border-radius: 14px;
          background: linear-gradient(135deg, #c98a3e, #8d5619);
          display: grid;
          place-items: center;
          font-size: 22px;
          box-shadow: 0 8px 22px rgba(201, 138, 62, 0.3);
          animation: sqFootFloatSlow 5s ease-in-out infinite;
        }

        .sq-foot-logo-title {
          font-family: var(--sq-font-display);
          font-size: 32px;
          font-weight: 700;
          color: #fff;
          line-height: 1;
        }

        .sq-foot-logo-title span {
          color: var(--sq-gold-light);
        }

        .sq-foot-about-text {
          font-size: 13.8px;
          color: rgba(246, 235, 224, 0.74);
          line-height: 1.7;
          margin-bottom: 20px;
        }

        /* Newsletter Box */
        .sq-foot-news-box {
          background: rgba(255, 255, 255, 0.04);
          padding: 16px;
          border-radius: 18px;
          border: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 20px;
        }

        .sq-foot-news-label {
          font-size: 12.5px;
          font-weight: 700;
          color: #f4cb89;
          margin-bottom: 8px;
          display: block;
        }

        .sq-foot-news-form {
          display: flex;
          gap: 8px;
        }

        .sq-foot-news-form input {
          flex: 1;
          min-width: 0;
          padding: 10px 13px;
          border-radius: 11px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(0, 0, 0, 0.25);
          color: #fff;
          font-size: 13px;
          outline: none;
        }

        .sq-foot-news-form input:focus {
          border-color: var(--sq-gold-light);
        }

        .sq-foot-news-form button {
          padding: 10px 15px;
          border-radius: 11px;
          border: none;
          background: var(--sq-gold);
          color: #fff;
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
          transition: 0.2s;
          white-space: nowrap;
        }

        .sq-foot-news-form button:hover {
          background: #df9e4d;
        }

        /* Social Links */
        .sq-foot-socials {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .sq-foot-social-btn {
          padding: 8px 13px;
          border-radius: 12px;
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #f6ebe0;
          text-decoration: none;
          font-size: 12.5px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 6px;
          transition: all 0.25s ease;
        }

        .sq-foot-social-btn:hover {
          background: var(--sq-gold);
          border-color: var(--sq-gold);
          color: #fff;
          transform: translateY(-3px);
        }

        /* Columns */
        .sq-foot-col-title {
          font-family: var(--sq-font-display);
          font-size: 24px;
          font-weight: 700;
          color: #fff;
          margin-bottom: 18px;
          position: relative;
          padding-bottom: 8px;
        }

        .sq-foot-col-title::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 36px;
          height: 2px;
          background: var(--sq-gold);
          border-radius: 2px;
        }

        .sq-foot-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 11px;
        }

        .sq-foot-link-item {
          color: rgba(246, 235, 224, 0.76);
          text-decoration: none;
          font-size: 14px;
          font-weight: 500;
          background: none;
          border: none;
          padding: 0;
          text-align: left;
          cursor: pointer;
          font-family: var(--sq-font-body);
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.2s ease;
        }

        .sq-foot-link-item:hover {
          color: var(--sq-gold-light);
          transform: translateX(5px);
        }

        /* Interactive Branch Selector */
        .sq-foot-branch-tabs {
          display: flex;
          gap: 6px;
          margin-bottom: 14px;
          flex-wrap: wrap;
        }

        .sq-foot-branch-tab {
          padding: 6px 12px;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.14);
          background: rgba(255, 255, 255, 0.04);
          color: rgba(246, 235, 224, 0.8);
          font-size: 12px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .sq-foot-branch-tab.active,
        .sq-foot-branch-tab:hover {
          background: var(--sq-gold);
          border-color: var(--sq-gold);
          color: #fff;
        }

        .sq-foot-branch-card {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(231, 184, 115, 0.22);
          border-radius: 18px;
          padding: 18px;
          animation: sqFootFadeSwitch 0.3s ease forwards;
        }

        .sq-foot-branch-top {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 8px;
        }

        .sq-foot-branch-name {
          font-weight: 700;
          font-size: 15px;
          color: #fff;
        }

        .sq-foot-open-pill {
          display: inline-flex;
          align-items: center;
          gap: 5px;
          padding: 3px 9px;
          border-radius: 99px;
          background: rgba(61, 122, 93, 0.32);
          border: 1px solid rgba(104, 240, 156, 0.4);
          color: #8bf7b4;
          font-size: 11px;
          font-weight: 700;
        }

        .sq-foot-branch-detail {
          font-size: 13px;
          color: rgba(246, 235, 224, 0.8);
          margin-bottom: 6px;
          display: flex;
          align-items: flex-start;
          gap: 7px;
        }

        .sq-foot-branch-tags {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 10px;
          margin-bottom: 12px;
        }

        .sq-foot-branch-tag {
          font-size: 11px;
          padding: 3px 9px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.07);
          color: #f4cb89;
        }

        .sq-foot-copy-addr {
          width: 100%;
          padding: 9px 12px;
          border-radius: 11px;
          border: 1px dashed rgba(231, 184, 115, 0.45);
          background: rgba(201, 138, 62, 0.12);
          color: #ffd996;
          font-size: 12.5px;
          font-weight: 700;
          cursor: pointer;
          transition: 0.2s;
        }

        .sq-foot-copy-addr:hover {
          background: var(--sq-gold);
          color: #fff;
        }

        /* 4. Bottom Copyright Bar */
        .sq-foot-bottom {
          padding: 22px 0 28px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          font-size: 13px;
          color: rgba(246, 235, 224, 0.62);
        }

        .sq-foot-payments {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-wrap: wrap;
        }

        .sq-foot-pay-badge {
          padding: 5px 11px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.07);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #f6ebe0;
          font-size: 11.5px;
          font-weight: 700;
          letter-spacing: 0.4px;
        }

        /* Floating Scroll-to-Top Button */
        .sq-foot-scrolltop {
          position: fixed;
          bottom: 26px;
          left: 26px;
          z-index: 900;
          width: 50px;
          height: 50px;
          border-radius: 50%;
          border: 2px solid var(--sq-gold);
          background: var(--sq-cocoa);
          color: #fff;
          font-size: 19px;
          font-weight: 800;
          cursor: pointer;
          display: grid;
          place-items: center;
          box-shadow: 0 12px 30px rgba(24, 13, 8, 0.32);
          animation: sqFootGoldPulse 2.6s infinite;
          transition: transform 0.25s ease, background 0.25s ease;
        }

        .sq-foot-scrolltop:hover {
          background: var(--sq-gold);
          transform: translateY(-4px);
        }

        @media (max-width: 1140px) {
          .sq-foot-pillars-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .sq-foot-main-grid {
            grid-template-columns: 1fr 1fr;
          }
          .sq-foot-vip-banner {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .sq-foot-pillars-grid,
          .sq-foot-main-grid,
          .sq-foot-vip-form {
            grid-template-columns: 1fr;
          }
          .sq-foot-vip-banner {
            padding: 24px 20px;
          }
          .sq-foot-vip-title {
            font-size: 28px;
          }
        }
      `}</style>

      <footer className="sq-foot-wrapper">
        <div className="sq-foot-glow-left" />
        <div className="sq-foot-glow-right" />

        {/* 1. Sifat kafolatlari tasmasi */}
        <div className="sq-foot-pillars-bar">
          <div className="sq-foot-container">
            <div className="sq-foot-pillars-grid">
              {QUALITY_PILLARS.map((pillar) => (
                <div key={pillar.title} className="sq-foot-pillar-card">
                  <div className="sq-foot-pillar-icon">{pillar.icon}</div>
                  <div>
                    <div className="sq-foot-pillar-title">{pillar.title}</div>
                    <div className="sq-foot-pillar-desc">{pillar.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="sq-foot-container">
          {/* 2. Korporativ va To'y Buyurtmalari CTA */}
          <div className="sq-foot-vip-banner">
            <div>
              <span className="sq-foot-vip-tag">👑 Maxsus buyurtmalar xizmati</span>
              <h2 className="sq-foot-vip-title">
                To‘y, banket yoki korporativ sovg‘a to‘plami kerakmi?
              </h2>
              <p className="sq-foot-vip-text">
                Saidqand bosh qandolatchilari sizning tadbiringiz uslubiga mos individual dizayndagi
                tortlar, brendlangan shokolad qutilari va sharq shirinliklarini tayyorlab beradi.
              </p>
            </div>

            {callbackSent ? (
              <div
                style={{
                  padding: 24,
                  borderRadius: 20,
                  background: 'rgba(61, 122, 93, 0.25)',
                  border: '1px solid rgba(104, 240, 156, 0.4)',
                  textAlign: 'center'
                }}
              >
                <div style={{ fontSize: 38, marginBottom: 6 }}>✨</div>
                <strong style={{ fontSize: 17, color: '#fff', display: 'block', marginBottom: 4 }}>
                  Arizangiz muvaffaqiyatli yuborildi!
                </strong>
                <span style={{ fontSize: 13.5, color: 'rgba(255,255,255,0.8)' }}>
                  Mutaxassisimiz 10 daqiqa ichida siz bilan bog‘lanadi.
                </span>
              </div>
            ) : (
              <form className="sq-foot-vip-form" onSubmit={handleCallbackSubmit}>
                <input
                  type="text"
                  className="sq-foot-vip-input"
                  placeholder="Ismingiz *"
                  value={callbackName}
                  onChange={(e) => setCallbackName(e.target.value)}
                  required
                />
                <input
                  type="tel"
                  className="sq-foot-vip-input"
                  placeholder="+998 (__) ___-__-__ *"
                  value={callbackPhone}
                  onChange={(e) => setCallbackPhone(e.target.value)}
                  required
                />
                <select
                  className="sq-foot-vip-select"
                  style={{ gridColumn: '1 / -1' }}
                  value={callbackEvent}
                  onChange={(e) => setCallbackEvent(e.target.value)}
                >
                  <option value="To'y va marosim uchun">Tadbir: To‘y va marosim uchun</option>
                  <option value="Tug'ilgan kun torti">Tadbir: Tug‘ilgan kun mualliflik torti</option>
                  <option value="Korporativ sovg'a qutilari">Tadbir: Korporativ sovg‘a qutilari</option>
                  <option value="Ulgurji hamkorlik">Tadbir: Kafe va restoranlar bilan hamkorlik</option>
                </select>
                <button type="submit" className="sq-foot-vip-submit">
                  📞 Bepul konsultatsiya olish
                </button>
              </form>
            )}
          </div>

          {/* 3. Asosiy 4 ustunli Footer */}
          <div className="sq-foot-main-grid">
            {/* 1-ustun: Brend va Newsletter */}
            <div>
              <Link to="/" className="sq-foot-logo-row" onClick={scrollToTopSmooth}>
                <div className="sq-foot-logo-box">🍬</div>
                <span className="sq-foot-logo-title">
                  Said<span>qand</span>
                </span>
              </Link>
              <p className="sq-foot-about-text">
                2016-yildan buyon Toshkentda mualliflik shokoladlari, 40 qavatli Eron pistali
                paxlavalari va fransuz desertlarini yaratib kelayotgan oliy qandolatchilik uyi.
              </p>

              <div className="sq-foot-news-box">
                <span className="sq-foot-news-label">
                  {subscribedSuccess
                    ? "✅ Obuna tasdiqlandi! Chegirmalar pochtangizga yuboriladi."
                    : "💌 Yangi retseptlar va 15% yopiq aksiyalarga obuna bo'ling:"}
                </span>
                <form className="sq-foot-news-form" onSubmit={handleNewsletterSubmit}>
                  <input
                    type="email"
                    placeholder="Email manzilingiz..."
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                  />
                  <button type="submit">Obuna</button>
                </form>
              </div>

              <div className="sq-foot-socials">
                <a
                  href="https://t.me"
                  target="_blank"
                  rel="noreferrer"
                  className="sq-foot-social-btn"
                >
                  ✈️ Telegram
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="sq-foot-social-btn"
                >
                  📸 Instagram
                </a>
                <a href="tel:+998712005577" className="sq-foot-social-btn">
                  📞 +998 71 200 55 77
                </a>
              </div>
            </div>

            {/* 2-ustun: Sahifalar va Xizmatlar */}
            <div>
              <h3 className="sq-foot-col-title">Sahifalar</h3>
              <ul className="sq-foot-list">
                <li>
                  <Link to="/" className="sq-foot-link-item" onClick={scrollToTopSmooth}>
                    <span>→</span>
                    <span>Bosh sahifa</span>
                  </Link>
                </li>
                <li>
                  <Link to="/qand" className="sq-foot-link-item" onClick={scrollToTopSmooth}>
                    <span>→</span>
                    <span>Shirinliklar katalogi ({products.length})</span>
                  </Link>
                </li>
                <li>
                  <Link to="/about" className="sq-foot-link-item" onClick={scrollToTopSmooth}>
                    <span>→</span>
                    <span>Biz haqimizda & Ustaxona</span>
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    className="sq-foot-link-item"
                    onClick={() => setIsFavOpen(true)}
                  >
                    <span>❤️</span>
                    <span>Sevimlilar ({favoritesCount})</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="sq-foot-link-item"
                    onClick={() => setIsCartOpen(true)}
                  >
                    <span>🛍️</span>
                    <span>Karzinka ({cartCount})</span>
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    className="sq-foot-link-item"
                    onClick={() =>
                      isAdmin ? setIsAdminPanelOpen(true) : setIsLoginModalOpen(true)
                    }
                  >
                    <span>👑</span>
                    <span>{isAdmin ? "Admin Panelni ochish" : "Admin kirish"}</span>
                  </button>
                </li>
              </ul>
            </div>

            {/* 3-ustun: Shirinlik turlari */}
            <div>
              <h3 className="sq-foot-col-title">Kategoriyalar</h3>
              <ul className="sq-foot-list">
                {FOOTER_CATEGORIES.map((category) => (
                  <li key={category}>
                    <button
                      type="button"
                      className="sq-foot-link-item"
                      onClick={() => handleCategoryNavigate(category)}
                    >
                      <span>•</span>
                      <span>{category}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* 4-ustun: Interaktiv Filiallar */}
            <div>
              <h3 className="sq-foot-col-title">Filiallarimiz</h3>
              <div className="sq-foot-branch-tabs">
                {BOUTIQUE_BRANCHES.map((b, idx) => (
                  <button
                    key={b.id}
                    type="button"
                    className={`sq-foot-branch-tab ${
                      selectedBranchId === b.id ? 'active' : ''
                    }`}
                    onClick={() => setSelectedBranchId(b.id)}
                  >
                    {idx + 1}-filial
                  </button>
                ))}
              </div>

              <div key={activeBranch.id} className="sq-foot-branch-card">
                <div className="sq-foot-branch-top">
                  <span className="sq-foot-branch-name">{activeBranch.name}</span>
                  <span className="sq-foot-open-pill">● Ochiq</span>
                </div>

                <div className="sq-foot-branch-detail">
                  <span>📍</span>
                  <span>{activeBranch.address}</span>
                </div>
                <div className="sq-foot-branch-detail">
                  <span>🕘</span>
                  <span>{activeBranch.hours}</span>
                </div>
                <div className="sq-foot-branch-detail">
                  <span>☎️</span>
                  <span>{activeBranch.phone}</span>
                </div>

                <div className="sq-foot-branch-tags">
                  {activeBranch.features.map((feat) => (
                    <span key={feat} className="sq-foot-branch-tag">
                      ✓ {feat}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  className="sq-foot-copy-addr"
                  onClick={() => handleCopyAddress(activeBranch.address)}
                >
                  📋 Manzilni nusxalash
                </button>
              </div>
            </div>
          </div>

          {/* 4. Pastki mualliflik va to'lov tizimlari qatori */}
          <div className="sq-foot-bottom">
            <div>
              © {currentYear} <strong>Saidqand Qandolat Uyi</strong>. Barcha huquqlar himoyalangan.
            </div>

            <div className="sq-foot-payments">
              <span style={{ fontSize: 12, marginRight: 4 }}>To‘lov usullari:</span>
              <span className="sq-foot-pay-badge">UZCARD</span>
              <span className="sq-foot-pay-badge">HUMO</span>
              <span className="sq-foot-pay-badge">PAYME</span>
              <span className="sq-foot-pay-badge">CLICK</span>
              <span className="sq-foot-pay-badge">VISA / MC</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Sahifa tepasiga qaytaruvchi floating tugma */}
      {showBackTop && (
        <button
          type="button"
          className="sq-foot-scrolltop"
          onClick={scrollToTopSmooth}
          title={`Tepaga qaytish (${scrollProgress}%)`}
          aria-label="Tepaga qaytish"
        >
          ↑
        </button>
      )}
    </>
  );
}