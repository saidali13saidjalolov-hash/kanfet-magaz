import React, { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSaidqand } from '../App';
import QandCard from '../components/QandCard';

const HERO_SLIDES = [
  {
    id: 'slide-1',
    eyebrow: "✨ 2026 Kuz-Qish Qirollik Kolleksiyasi",
    titlePrefix: "Har bir bo‘lakda",
    titleHighlight: "san’at va mehr",
    titleSuffix: "mujassam",
    subtitle:
      "72% li haqiqiy Belgiya shokoladi, 40 qavatli Eron pistali paxlava va har tong yangi pishiriladigan mualliflik tortlari — Toshkent bo‘ylab 60 daqiqada eshigingizgacha.",
    image:
      "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=1100&q=85",
    badgeTitle: "Qo‘l mehnati",
    badgeSub: "100% tabiiy kakao moyi",
    accentStat: "4.9 ★",
    accentLabel: "1 400+ mamnun mijozlar"
  },
  {
    id: 'slide-2',
    eyebrow: "🍯 Sharqona An’ana va Zamonaviy Did",
    titlePrefix: "Oltinrang",
    titleHighlight: "pistali paxlava",
    titleSuffix: "va lokumlar",
    subtitle:
      "Yupqa yoyilgan 40 qavat xamir, sarxil Antep pistasi va sof tog‘ asalidan tayyorlangan sharqona shirinliklar oilaviy dasturxoningiz ko‘rkiga aylanadi.",
    image:
      "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=1100&q=85",
    badgeTitle: "Maxsus retsept",
    badgeSub: "40 qavat xamir texnologiyasi",
    accentStat: "60 daq",
    accentLabel: "Toshkent bo‘ylab tezkor yetkazish"
  },
  {
    id: 'slide-3',
    eyebrow: "🎁 Unutilmas Sovg‘a To‘plamlari",
    titlePrefix: "Yaqinlaringizga",
    titleHighlight: "shirin lahzalar",
    titleSuffix: "hadya eting",
    subtitle:
      "Baxmal qutilarga joylangan praline, fransuz makaronlari va oltin zarli trufellar — to‘y, tug‘ilgan kun va korporativ tadbirlar uchun mukammal tanlov.",
    image:
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=1100&q=85",
    badgeTitle: "VIP Qadoqlash",
    badgeSub: "Bepul tabriknoma va lenta",
    accentStat: "24/7",
    accentLabel: "Onlayn buyurtma qabul qilish"
  }
];

const CRAFT_INGREDIENTS = [
  {
    id: 'belgian-cocoa',
    icon: "🍫",
    title: "Belgiya 72% Kakao",
    origin: "Bryussel, Belgiya",
    metric: "100% sof kakao moyi",
    description:
      "Biz arzon o‘simlik yog‘laridan mutlaqo foydalanmaymiz. Har bir trufel va plitka haqiqiy Callebaut Belgiya shokoladini maxsus haroratda temperlash orqali quyiladi.",
    image:
      "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 'iran-pistachio',
    icon: "🌰",
    title: "Sarxil Yashil Pista",
    origin: "Damg‘on va Antep",
    metric: "Oliy navli mag‘iz",
    description:
      "Paxlava va pralinelarimiz uchun faqat quyoshda pishgan, yorqin zumrad rangli va tabiiy xushbo‘y hidga ega yuqori navli xandon pista mag‘izlari saralab olinadi.",
    image:
      "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 'almond-flour',
    icon: "🧁",
    title: "Kaliforniya Bodom Uni",
    origin: "Mayin tortish texnologiyasi",
    metric: "Glutensiz asos",
    description:
      "Fransuz makaronlarimizning tashqi qobig‘i qarsildoq, ichi esa mayin chiqishi uchun o‘ta mayda elangan 100% tabiiy bodom uni va yangi meva pyurelari ishlatiladi.",
    image:
      "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 'mascarpone-berry',
    icon: "🍓",
    title: "Yangi Maskarpone va Rezavorlar",
    origin: "Fermer xo‘jaliklaridan",
    metric: "Har tong yangi",
    description:
      "Tort va pirojniylarimizning kremi sun’iy kukunlardan emas, balki tabiiy qaymoqli maskarpone pishlog‘i, Madagaskar vanili va sarxil qulupnaylardan tayyorlanadi.",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80"
  }
];

const CUSTOMER_REVIEWS = [
  {
    id: 'rev-1',
    author: "Malika Karimova",
    role: "Doimiy mijoz • Mirzo Ulug‘bek tumani",
    avatar: "MK",
    rating: 5,
    orderedItem: "Pistali Qirollik Paxlavasi",
    text: "Saidqand paxlavasini bir marta tatib ko‘rganimizdan beri boshqa joydan shirinlik olmaydigan bo‘ldik. Xamiri og‘izda eriydi, pistasi juda ko‘p va asali me’yorida."
  },
  {
    id: 'rev-2',
    author: "Jasurbek Tursunov",
    role: "Tadbirkor • Shayxontohur",
    avatar: "JT",
    rating: 5,
    orderedItem: "Oltin Zarli Praline Qutisi",
    text: "Hamkorlarimizga bayram sovg‘asi sifatida 15 ta VIP quti buyurtma berdik. Qadoqlanishi ham, shokoladlarning ta’mi ham Yevropa standartlaridan qolishmaydi!"
  },
  {
    id: 'rev-3',
    author: "Nilufar Abdullayeva",
    role: "Dizayner • Yunusobod",
    avatar: "NA",
    rating: 5,
    orderedItem: "Qulupnayli Velvet Mousse Torti",
    text: "Qizimning tug‘ilgan kuniga buyurtma qildik. Tort naqadar mayin va yengil ekan, hatto shirinlikni kam yeydigan mehmonlarimiz ham ikki bo‘lakdan yeyishdi."
  }
];

const HOME_FAQS = [
  {
    q: "Buyurtmalar qancha vaqt ichida yetkazib beriladi?",
    a: "Toshkent shahri bo‘ylab tayyor katalogdagi shirinliklar 45–60 daqiqa ichida maxsus sovutkichli termo-sumkalarda yetkazib beriladi. Individual dizayndagi tortlar 24 soat oldin buyurtma qilinadi."
  },
  {
    q: "Barcha shirinliklar halol va tabiiy masalliqlardan tayyorlanadimi?",
    a: "Ha, 100%! Saidqand ustaxonasida barcha mahsulotlar Halol standartlariga qat’iy rioya qilgan holda, sun’iy konservantlar, margarin va kimyoviy bo‘yoqlarsiz tayyorlanadi."
  },
  {
    q: "Sovg‘a uchun tabriknoma va maxsus qadoq qo‘shish mumkinmi?",
    a: "Albatta. Har bir buyurtmaga bepul oltin lenta va sizning tabrik matningiz yozilgan mualliflik otkritkasi qo‘shib beriladi."
  },
  {
    q: "SAIDQAND10 promokodi qanday ishlaydi?",
    a: "Yoqtirgan shirinliklaringizni karzinkaga qo‘shing, karzinka oynasidagi promokod maydoniga SAIDQAND10 so‘zini kiriting va umumiy summadan darhol 10% chegirmaga ega bo‘ling."
  }
];

export default function Home() {
  const {
    products,
    addToCart,
    setIsCartOpen,
    showToast,
    formatPrice,
    FALLBACK_IMAGE
  } = useSaidqand();

  const navigate = useNavigate();

  // 1. Hero Slayder holati
  const [activeSlide, setActiveSlide] = useState(0);
  const [isHeroPaused, setIsHeroPaused] = useState(false);

  // 2. Kategoriya filtri holati
  const [selectedCategory, setSelectedCategory] = useState('Barchasi');

  // 3. Interaktiv "Qirollik Sovg'a Qutisi" konstruktori (3 ta shirinlik tanlash)
  const [boxSlots, setBoxSlots] = useState([]);

  // 4. Masalliqlar va mahorat tablari
  const [activeCraftId, setActiveCraftId] = useState(CRAFT_INGREDIENTS[0].id);

  // 5. Aksiya taymeri (soat, daqiqa, soniya)
  const [secondsLeft, setSecondsLeft] = useState(5 * 3600 + 42 * 60 + 18);

  // 6. FAQ akkordeon holati
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Hero slayder avtomatik almashinuvi
  useEffect(() => {
    if (isHeroPaused) return;
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5500);
    return () => clearInterval(interval);
  }, [isHeroPaused]);

  // Aksiya taymeri
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 5 * 3600));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Boshlang'ich sovg'a qutisiga 2 ta shirinlikni avtomatik taklif qilish
  useEffect(() => {
    if (products.length >= 2 && boxSlots.length === 0) {
      setBoxSlots([products[0].id, products[1].id]);
    }
  }, [products]);

  const timeFormatted = useMemo(() => {
    const hrs = Math.floor(secondsLeft / 3600);
    const mins = Math.floor((secondsLeft % 3600) / 60);
    const secs = secondsLeft % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return { hrs: pad(hrs), mins: pad(mins), secs: pad(secs) };
  }, [secondsLeft]);

  // Dinamik kategoriyalar ro'yxati
  const categoriesList = useMemo(() => {
    const unique = Array.from(new Set(products.map((p) => p.category)));
    return ['Barchasi', ...unique];
  }, [products]);

  // Tanlangan kategoriya bo'yicha mahsulotlar
  const showcasedProducts = useMemo(() => {
    if (selectedCategory === 'Barchasi') {
      return products.slice(0, 6);
    }
    return products.filter((p) => p.category === selectedCategory);
  }, [products, selectedCategory]);

  // Sovg'a qutisi tanlangan mahsulotlari va narx hisobi
  const selectedBoxProducts = useMemo(() => {
    return boxSlots
      .map((id) => products.find((p) => p.id === id))
      .filter(Boolean);
  }, [boxSlots, products]);

  const boxRawTotal = useMemo(
    () => selectedBoxProducts.reduce((sum, item) => sum + item.price, 0),
    [selectedBoxProducts]
  );

  const boxBundleDiscount = selectedBoxProducts.length === 3 ? Math.round(boxRawTotal * 0.12) : 0;
  const boxFinalTotal = boxRawTotal - boxBundleDiscount;

  const toggleBoxSlot = (productId) => {
    setBoxSlots((prev) => {
      if (prev.includes(productId)) {
        return prev.filter((id) => id !== productId);
      }
      if (prev.length >= 3) {
        showToast("Sovg'a qutisiga maksimal 3 xil shirinlik sig'adi!", "info");
        return [...prev.slice(1), productId];
      }
      return [...prev, productId];
    });
  };

  const handleAddGiftBoxToCart = () => {
    if (selectedBoxProducts.length < 3) {
      showToast("Iltimos, sovg'a qutisi to'lishi uchun 3 ta shirinlik tanlang!", "error");
      return;
    }
    selectedBoxProducts.forEach((item) => {
      addToCart(item, 1);
    });
    showToast("🎁 Qirollik Sovg'a Qutisi (3 ta shirinlik) karzinkaga qo'shildi!", "success");
    setIsCartOpen(true);
  };

  const handleCopyPromoCode = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('SAIDQAND10').catch(() => {});
    }
    showToast("SAIDQAND10 promokodi nusxalandi! Karzinkada 10% chegirma oling.", "success");
  };

  const currentHero = HERO_SLIDES[activeSlide];
  const activeCraft =
    CRAFT_INGREDIENTS.find((c) => c.id === activeCraftId) || CRAFT_INGREDIENTS[0];

  return (
    <>
      <style>{`
        /* HOME PAGE STYLES & MOTION ANIMATIONS */
        @keyframes sqHomeHeroReveal {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes sqHomeImageZoom {
          from {
            opacity: 0.4;
            transform: scale(1.07);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes sqHomeFloatBadge {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-9px); }
        }

        @keyframes sqHomeOrbDrift {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(18px, -14px) scale(1.06); }
        }

        .sq-home-page {
          width: 100%;
          overflow-x: hidden;
        }

        .sq-home-container {
          max-width: 1340px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* 1. HERO SECTION */
        .sq-home-hero {
          position: relative;
          padding: 36px 0 64px;
          background: radial-gradient(circle at 85% 20%, rgba(201, 138, 62, 0.16) 0%, transparent 50%),
                      radial-gradient(circle at 10% 80%, rgba(184, 51, 88, 0.08) 0%, transparent 45%),
                      linear-gradient(180deg, #fffaf5 0%, #f9efe3 100%);
          border-bottom: 1px solid rgba(43, 24, 16, 0.08);
          overflow: hidden;
        }

        .sq-home-hero-orb {
          position: absolute;
          width: 340px;
          height: 340px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(231, 184, 115, 0.28), transparent 70%);
          top: -80px;
          right: 8%;
          pointer-events: none;
          animation: sqHomeOrbDrift 9s ease-in-out infinite;
        }

        .sq-home-hero-grid {
          display: grid;
          grid-template-columns: 1.12fr 0.95fr;
          gap: 44px;
          align-items: center;
          position: relative;
          z-index: 2;
        }

        .sq-home-hero-copy {
          animation: sqHomeHeroReveal 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .sq-home-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 7px 16px;
          border-radius: 99px;
          background: rgba(201, 138, 62, 0.14);
          border: 1px solid rgba(201, 138, 62, 0.35);
          color: #9e631c;
          font-size: 13px;
          font-weight: 800;
          margin-bottom: 18px;
        }

        .sq-home-hero-title {
          font-family: var(--sq-font-display);
          font-size: clamp(42px, 5.2vw, 68px);
          font-weight: 700;
          line-height: 1.05;
          color: var(--sq-cocoa);
          margin-bottom: 18px;
          letter-spacing: -0.6px;
        }

        .sq-home-hero-title span {
          color: var(--sq-gold);
          font-style: italic;
        }

        .sq-home-hero-sub {
          font-size: 16px;
          color: var(--sq-muted);
          line-height: 1.7;
          max-width: 560px;
          margin-bottom: 28px;
        }

        .sq-home-hero-ctas {
          display: flex;
          flex-wrap: wrap;
          gap: 14px;
          margin-bottom: 34px;
        }

        .sq-home-btn-gold {
          padding: 15px 28px;
          border-radius: 16px;
          border: none;
          background: linear-gradient(135deg, #2b1810 0%, #522d1c 100%);
          color: #fff;
          text-decoration: none;
          font-size: 15px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 14px 30px rgba(43, 24, 16, 0.24);
          transition: all 0.28s cubic-bezier(0.16, 1, 0.3, 1);
          cursor: pointer;
        }

        .sq-home-btn-gold:hover {
          background: linear-gradient(135deg, #c98a3e 0%, #a8681f 100%);
          transform: translateY(-3px);
          box-shadow: 0 18px 36px rgba(201, 138, 62, 0.38);
        }

        .sq-home-btn-outline {
          padding: 15px 26px;
          border-radius: 16px;
          border: 1.5px solid rgba(43, 24, 16, 0.18);
          background: rgba(255, 255, 255, 0.85);
          color: var(--sq-cocoa);
          text-decoration: none;
          font-size: 15px;
          font-weight: 700;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: all 0.25s ease;
          cursor: pointer;
        }

        .sq-home-btn-outline:hover {
          border-color: var(--sq-gold);
          background: #fff;
          transform: translateY(-2px);
        }

        /* Hero Metrics & Slide Dots */
        .sq-home-hero-metrics {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 28px;
          padding-top: 22px;
          border-top: 1px solid rgba(43, 24, 16, 0.1);
        }

        .sq-home-metric strong {
          display: block;
          font-family: var(--sq-font-display);
          font-size: 28px;
          font-weight: 700;
          color: var(--sq-cocoa);
          line-height: 1.1;
        }

        .sq-home-metric span {
          font-size: 12.5px;
          color: var(--sq-muted);
          font-weight: 600;
        }

        .sq-home-slide-dots {
          margin-left: auto;
          display: flex;
          gap: 8px;
        }

        .sq-home-dot {
          width: 12px;
          height: 12px;
          border-radius: 99px;
          border: none;
          background: rgba(43, 24, 16, 0.2);
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .sq-home-dot.active {
          width: 34px;
          background: var(--sq-gold);
        }

        /* Hero Visual Card */
        .sq-home-hero-visual {
          position: relative;
        }

        .sq-home-hero-frame {
          position: relative;
          height: 490px;
          border-radius: 32px;
          overflow: hidden;
          box-shadow: 0 30px 70px rgba(43, 24, 16, 0.22);
          border: 6px solid #fff;
          background: var(--sq-cream);
        }

        .sq-home-hero-frame img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          animation: sqHomeImageZoom 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .sq-home-float-card {
          position: absolute;
          bottom: 22px;
          left: -18px;
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(12px);
          padding: 14px 18px;
          border-radius: 20px;
          box-shadow: 0 18px 40px rgba(43, 24, 16, 0.18);
          border: 1px solid rgba(201, 138, 62, 0.35);
          display: flex;
          align-items: center;
          gap: 12px;
          animation: sqHomeFloatBadge 4.2s ease-in-out infinite;
          z-index: 4;
        }

        .sq-home-float-top {
          position: absolute;
          top: 22px;
          right: -14px;
          background: linear-gradient(135deg, #2b1810, #4e2a1a);
          color: #fff;
          padding: 13px 18px;
          border-radius: 20px;
          box-shadow: 0 16px 36px rgba(43, 24, 16, 0.26);
          border: 1px solid rgba(231, 184, 115, 0.45);
          text-align: center;
          animation: sqHomeFloatBadge 5s ease-in-out infinite;
          z-index: 4;
        }

        /* 2. FEATURED CATALOG SECTION */
        .sq-home-section {
          padding: 68px 0;
        }

        .sq-home-sec-head {
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 28px;
        }

        .sq-home-sec-kicker {
          font-size: 12.5px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 1.4px;
          color: var(--sq-gold);
          display: block;
          margin-bottom: 6px;
        }

        .sq-home-sec-title {
          font-family: var(--sq-font-display);
          font-size: clamp(32px, 3.6vw, 44px);
          font-weight: 700;
          line-height: 1.12;
          color: var(--sq-cocoa);
        }

        .sq-home-cat-pills {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin-bottom: 32px;
        }

        .sq-home-cat-pill {
          padding: 10px 18px;
          border-radius: 99px;
          border: 1.5px solid rgba(43, 24, 16, 0.12);
          background: #fff;
          color: var(--sq-cocoa);
          font-family: var(--sq-font-body);
          font-size: 13.5px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .sq-home-cat-pill:hover {
          border-color: var(--sq-gold);
          transform: translateY(-2px);
        }

        .sq-home-cat-pill.active {
          background: var(--sq-cocoa);
          border-color: var(--sq-cocoa);
          color: #fff;
          box-shadow: 0 8px 20px rgba(43, 24, 16, 0.18);
        }

        .sq-home-products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
          gap: 26px;
        }

        /* 3. CUSTOM GIFT BOX CONFIGURATOR */
        .sq-home-builder-wrap {
          background: linear-gradient(135deg, #2b1810 0%, #442416 100%);
          border-radius: 32px;
          padding: 40px;
          color: #fff;
          box-shadow: 0 28px 65px rgba(43, 24, 16, 0.25);
          border: 1px solid rgba(231, 184, 115, 0.32);
        }

        .sq-home-builder-grid {
          display: grid;
          grid-template-columns: 1.15fr 0.85fr;
          gap: 32px;
          align-items: start;
          margin-top: 26px;
        }

        .sq-home-builder-choices {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
          gap: 14px;
        }

        .sq-home-choice-item {
          padding: 12px;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.06);
          border: 1.5px solid rgba(255, 255, 255, 0.1);
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 11px;
          text-align: left;
          color: #fff;
          transition: all 0.25s ease;
        }

        .sq-home-choice-item:hover {
          background: rgba(255, 255, 255, 0.12);
          transform: translateY(-2px);
        }

        .sq-home-choice-item.selected {
          background: rgba(201, 138, 62, 0.24);
          border-color: var(--sq-gold-light);
          box-shadow: 0 10px 24px rgba(0, 0, 0, 0.25);
        }

        .sq-home-choice-item img {
          width: 52px;
          height: 52px;
          border-radius: 12px;
          object-fit: cover;
          flex-shrink: 0;
        }

        .sq-home-box-summary {
          background: rgba(18, 9, 5, 0.48);
          border: 1px solid rgba(231, 184, 115, 0.35);
          border-radius: 24px;
          padding: 24px;
        }

        .sq-home-slot-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
          margin: 16px 0;
        }

        .sq-home-slot-row {
          padding: 10px 14px;
          border-radius: 14px;
          background: rgba(255, 255, 255, 0.07);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 10px;
          font-size: 13.5px;
        }

        .sq-home-slot-empty {
          padding: 12px 14px;
          border-radius: 14px;
          border: 1px dashed rgba(255, 255, 255, 0.25);
          color: rgba(255, 255, 255, 0.55);
          font-size: 13px;
          text-align: center;
        }

        /* 4. ARTISAN INGREDIENTS SPLIT */
        .sq-home-craft-grid {
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 32px;
          align-items: center;
          background: #fff;
          padding: 32px;
          border-radius: 30px;
          border: 1px solid var(--sq-border);
          box-shadow: var(--sq-shadow-md);
        }

        .sq-home-craft-tabs {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .sq-home-craft-tab {
          padding: 16px 20px;
          border-radius: 18px;
          border: 1.5px solid var(--sq-border);
          background: var(--sq-bg);
          text-align: left;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 14px;
          transition: all 0.25s ease;
        }

        .sq-home-craft-tab:hover {
          border-color: var(--sq-gold);
        }

        .sq-home-craft-tab.active {
          background: var(--sq-cocoa);
          border-color: var(--sq-cocoa);
          color: #fff;
          transform: translateX(6px);
          box-shadow: 0 12px 26px rgba(43, 24, 16, 0.18);
        }

        .sq-home-craft-display {
          background: var(--sq-cream);
          border-radius: 24px;
          overflow: hidden;
          border: 1px solid rgba(201, 138, 62, 0.28);
        }

        .sq-home-craft-display img {
          width: 100%;
          height: 260px;
          object-fit: cover;
        }

        /* 5. FLASH PROMO COUNTDOWN BANNER */
        .sq-home-promo-banner {
          background: linear-gradient(120deg, #f8e5cc 0%, #f1d2a7 100%);
          border: 1.5px solid rgba(201, 138, 62, 0.45);
          border-radius: 28px;
          padding: 34px 38px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 24px;
        }

        .sq-home-timer-boxes {
          display: flex;
          gap: 10px;
        }

        .sq-home-time-unit {
          min-width: 66px;
          padding: 10px 12px;
          border-radius: 16px;
          background: var(--sq-cocoa);
          color: #fff;
          text-align: center;
          box-shadow: 0 10px 22px rgba(43, 24, 16, 0.2);
        }

        .sq-home-time-unit strong {
          display: block;
          font-size: 24px;
          font-weight: 800;
          color: var(--sq-gold-light);
          line-height: 1.1;
        }

        .sq-home-time-unit span {
          font-size: 11px;
          text-transform: uppercase;
          opacity: 0.8;
        }

        /* 6. REVIEWS & FAQ */
        .sq-home-reviews-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
        }

        .sq-home-review-card {
          background: #fff;
          padding: 26px;
          border-radius: 24px;
          border: 1px solid var(--sq-border);
          box-shadow: var(--sq-shadow-sm);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 16px;
          transition: transform 0.25s ease;
        }

        .sq-home-review-card:hover {
          transform: translateY(-5px);
        }

        .sq-home-faq-list {
          max-width: 880px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }

        .sq-home-faq-item {
          background: #fff;
          border-radius: 18px;
          border: 1px solid var(--sq-border);
          overflow: hidden;
        }

        .sq-home-faq-q {
          width: 100%;
          padding: 18px 22px;
          background: none;
          border: none;
          text-align: left;
          font-family: var(--sq-font-body);
          font-size: 15.5px;
          font-weight: 700;
          color: var(--sq-cocoa);
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
          cursor: pointer;
        }

        .sq-home-faq-a {
          padding: 0 22px 18px;
          font-size: 14px;
          color: var(--sq-muted);
          line-height: 1.65;
        }

        @media (max-width: 1024px) {
          .sq-home-hero-grid,
          .sq-home-builder-grid,
          .sq-home-craft-grid {
            grid-template-columns: 1fr;
          }
          .sq-home-reviews-grid {
            grid-template-columns: 1fr;
          }
          .sq-home-hero-frame {
            height: 380px;
          }
          .sq-home-float-card {
            left: 14px;
          }
          .sq-home-float-top {
            right: 14px;
          }
        }

        @media (max-width: 640px) {
          .sq-home-builder-wrap {
            padding: 24px 18px;
          }
          .sq-home-promo-banner {
            padding: 24px 20px;
          }
        }
      `}</style>

      <div className="sq-home-page">
        {/* 1. HERO SHOWCASE SECTION */}
        <section
          className="sq-home-hero"
          onMouseEnter={() => setIsHeroPaused(true)}
          onMouseLeave={() => setIsHeroPaused(false)}
        >
          <div className="sq-home-hero-orb" />

          <div className="sq-home-container">
            <div className="sq-home-hero-grid">
              {/* Chap taraf: Matn va asosiy harakatlar */}
              <div key={currentHero.id} className="sq-home-hero-copy">
                <span className="sq-home-eyebrow">{currentHero.eyebrow}</span>

                <h1 className="sq-home-hero-title">
                  {currentHero.titlePrefix}{' '}
                  <span>{currentHero.titleHighlight}</span>{' '}
                  {currentHero.titleSuffix}
                </h1>

                <p className="sq-home-hero-sub">{currentHero.subtitle}</p>

                <div className="sq-home-hero-ctas">
                  <Link to="/qand" className="sq-home-btn-gold">
                    <span>🍫</span>
                    <span>Shirinliklarni ko‘rish</span>
                  </Link>

                  <Link to="/about" className="sq-home-btn-outline">
                    <span>✨</span>
                    <span>Bizning ustaxona</span>
                  </Link>
                </div>

                <div className="sq-home-hero-metrics">
                  <div className="sq-home-metric">
                    <strong>{products.length} xil</strong>
                    <span>Mualliflik retseptlar</span>
                  </div>
                  <div className="sq-home-metric">
                    <strong>100%</strong>
                    <span>Halol va tabiiy tarkib</span>
                  </div>
                  <div className="sq-home-metric">
                    <strong>60 daq</strong>
                    <span>Toshkent bo‘ylab yetkazish</span>
                  </div>

                  <div className="sq-home-slide-dots" aria-label="Slayd tanlash">
                    {HERO_SLIDES.map((s, idx) => (
                      <button
                        key={s.id}
                        type="button"
                        className={`sq-home-dot ${activeSlide === idx ? 'active' : ''}`}
                        onClick={() => setActiveSlide(idx)}
                        aria-label={`Slayd ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* O'ng taraf: Rasm va suzuvchi kartalar */}
              <div className="sq-home-hero-visual">
                <div className="sq-home-float-top">
                  <div
                    style={{
                      fontSize: 22,
                      fontWeight: 800,
                      color: 'var(--sq-gold-light)',
                      lineHeight: 1.1
                    }}
                  >
                    {currentHero.accentStat}
                  </div>
                  <div style={{ fontSize: 11.5, opacity: 0.85 }}>
                    {currentHero.accentLabel}
                  </div>
                </div>

                <div className="sq-home-hero-frame">
                  <img
                    key={currentHero.image}
                    src={currentHero.image}
                    alt={currentHero.titleHighlight}
                    onError={(e) => {
                      e.currentTarget.src = FALLBACK_IMAGE;
                    }}
                  />
                </div>

                <div className="sq-home-float-card">
                  <div
                    style={{
                      width: 44,
                      height: 44,
                      borderRadius: 14,
                      background: 'var(--sq-cream)',
                      display: 'grid',
                      placeItems: 'center',
                      fontSize: 22
                    }}
                  >
                    👑
                  </div>
                  <div>
                    <strong
                      style={{
                        display: 'block',
                        fontSize: 14.5,
                        color: 'var(--sq-cocoa)'
                      }}
                    >
                      {currentHero.badgeTitle}
                    </strong>
                    <span style={{ fontSize: 12, color: 'var(--sq-muted)' }}>
                      {currentHero.badgeSub}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. MASHHUR SHIRINLIKLAR VA KATEGORIYA FILTRI */}
        <section className="sq-home-section">
          <div className="sq-home-container">
            <div className="sq-home-sec-head">
              <div>
                <span className="sq-home-sec-kicker">Saidqand Kolleksiyasi</span>
                <h2 className="sq-home-sec-title">Eng ko‘p sevilgan shirinliklar</h2>
              </div>

              <button
                type="button"
                className="sq-home-btn-outline"
                onClick={() => navigate('/qand')}
              >
                <span>To‘liq katalogga o‘tish ({products.length})</span>
                <span>→</span>
              </button>
            </div>

            {/* Kategoriya filtri */}
            <div className="sq-home-cat-pills">
              {categoriesList.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`sq-home-cat-pill ${
                    selectedCategory === cat ? 'active' : ''
                  }`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Shirinliklar kartalari */}
            {showcasedProducts.length === 0 ? (
              <div
                style={{
                  padding: 48,
                  textAlign: 'center',
                  background: '#fff',
                  borderRadius: 24,
                  border: '1px solid var(--sq-border)'
                }}
              >
                <p style={{ color: 'var(--sq-muted)', marginBottom: 14 }}>
                  Ushbu kategoriyada hozircha mahsulot mavjud emas.
                </p>
                <button
                  type="button"
                  className="sq-home-btn-gold"
                  onClick={() => setSelectedCategory('Barchasi')}
                >
                  Barcha shirinliklarni ko‘rsatish
                </button>
              </div>
            ) : (
              <div className="sq-home-products-grid">
                {showcasedProducts.map((item, idx) => (
                  <QandCard key={item.id} product={item} index={idx} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* 3. INTERAKTIV "O'Z SOVG'A QUTINGIZNI YIG'ING" KONSTRUKTORI */}
        <section className="sq-home-section" style={{ paddingTop: 12 }}>
          <div className="sq-home-container">
            <div className="sq-home-builder-wrap">
              <div style={{ maxWidth: 680 }}>
                <span
                  className="sq-home-sec-kicker"
                  style={{ color: 'var(--sq-gold-light)' }}
                >
                  🎁 Shaxsiy Sovg‘a Konstruktori
                </span>
                <h2
                  className="sq-home-sec-title"
                  style={{ color: '#fff', marginBottom: 8 }}
                >
                  O‘zingizning Qirollik Sovg‘a Qutingizni yig‘ing
                </h2>
                <p style={{ color: 'rgba(255,255,255,0.78)', fontSize: 14.5 }}>
                  Katalogdan istalgan <strong>3 ta shirinlikni</strong> tanlang — biz ularni
                  maxsus baxmal qutiga joylaymiz va <strong>12% to‘plam chegirmasi</strong>{' '}
                  taqdim etamiz!
                </p>
              </div>

              <div className="sq-home-builder-grid">
                {/* Chap: Tanlash uchun mahsulotlar */}
                <div className="sq-home-builder-choices">
                  {products.slice(0, 6).map((item) => {
                    const isPicked = boxSlots.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`sq-home-choice-item ${isPicked ? 'selected' : ''}`}
                        onClick={() => toggleBoxSlot(item.id)}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                        />
                        <div style={{ minWidth: 0 }}>
                          <div
                            style={{
                              fontSize: 13,
                              fontWeight: 700,
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis'
                            }}
                          >
                            {item.name}
                          </div>
                          <div
                            style={{
                              fontSize: 12,
                              color: 'var(--sq-gold-light)',
                              fontWeight: 700,
                              marginTop: 2
                            }}
                          >
                            {formatPrice(item.price)}
                          </div>
                          <div style={{ fontSize: 11, opacity: 0.75, marginTop: 2 }}>
                            {isPicked ? '✓ Qutiga tanlangan' : '+ Qutiga qo‘shish'}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* O'ng: Quti tarkibi va hisob-kitob */}
                <div className="sq-home-box-summary">
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center'
                    }}
                  >
                    <strong style={{ fontSize: 17 }}>
                      Sizning Qutingiz ({selectedBoxProducts.length}/3)
                    </strong>
                    <span
                      style={{
                        fontSize: 11.5,
                        padding: '4px 10px',
                        borderRadius: 99,
                        background: 'rgba(201, 138, 62, 0.25)',
                        color: 'var(--sq-gold-light)',
                        fontWeight: 700
                      }}
                    >
                      Baxmal quti bepul
                    </span>
                  </div>

                  <div className="sq-home-slot-list">
                    {[0, 1, 2].map((slotIdx) => {
                      const item = selectedBoxProducts[slotIdx];
                      if (!item) {
                        return (
                          <div key={slotIdx} className="sq-home-slot-empty">
                            {slotIdx + 1}-bo‘lim: Chap tarafdan shirinlik tanlang
                          </div>
                        );
                      }
                      return (
                        <div key={item.id} className="sq-home-slot-row">
                          <span
                            style={{
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              fontWeight: 600
                            }}
                          >
                            {slotIdx + 1}. {item.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => toggleBoxSlot(item.id)}
                            style={{
                              background: 'none',
                              border: 'none',
                              color: '#ff94ae',
                              fontWeight: 700,
                              cursor: 'pointer',
                              fontSize: 12
                            }}
                          >
                            Olib tashlash
                          </button>
                        </div>
                      );
                    })}
                  </div>

                  <div
                    style={{
                      borderTop: '1px solid rgba(255,255,255,0.12)',
                      paddingTop: 14,
                      marginBottom: 16,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 6,
                      fontSize: 13.5
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <span style={{ opacity: 0.75 }}>Asl qiymati:</span>
                      <span>{formatPrice(boxRawTotal)}</span>
                    </div>
                    {boxBundleDiscount > 0 && (
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          color: '#7ef2a6',
                          fontWeight: 700
                        }}
                      >
                        <span>To‘plam chegirmasi (12%):</span>
                        <span>−{formatPrice(boxBundleDiscount)}</span>
                      </div>
                    )}
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: 18,
                        fontWeight: 800,
                        marginTop: 4
                      }}
                    >
                      <span>Jami to‘lov:</span>
                      <span style={{ color: 'var(--sq-gold-light)' }}>
                        {formatPrice(boxFinalTotal)}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="sq-primary-btn"
                    onClick={handleAddGiftBoxToCart}
                  >
                    🛍️ Tayyor sovg‘a qutisini karzinkaga qo‘shish
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. MASALLIQLAR VA QANDOLATCHILIK MAHORATI */}
        <section className="sq-home-section">
          <div className="sq-home-container">
            <div className="sq-home-sec-head">
              <div>
                <span className="sq-home-sec-kicker">Sifat Falsafasi</span>
                <h2 className="sq-home-sec-title">
                  Nega Saidqand ta’mi unutilmas?
                </h2>
              </div>
            </div>

            <div className="sq-home-craft-grid">
              <div className="sq-home-craft-tabs">
                {CRAFT_INGREDIENTS.map((ing) => (
                  <button
                    key={ing.id}
                    type="button"
                    className={`sq-home-craft-tab ${
                      activeCraftId === ing.id ? 'active' : ''
                    }`}
                    onClick={() => setActiveCraftId(ing.id)}
                  >
                    <span style={{ fontSize: 28 }}>{ing.icon}</span>
                    <div>
                      <strong style={{ display: 'block', fontSize: 16 }}>
                        {ing.title}
                      </strong>
                      <span style={{ fontSize: 12.5, opacity: 0.78 }}>
                        {ing.origin} • {ing.metric}
                      </span>
                    </div>
                  </button>
                ))}
              </div>

              <div key={activeCraft.id} className="sq-home-craft-display">
                <img
                  src={activeCraft.image}
                  alt={activeCraft.title}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />
                <div style={{ padding: 24 }}>
                  <span className="sq-home-sec-kicker">{activeCraft.origin}</span>
                  <h3
                    style={{
                      fontFamily: 'var(--sq-font-display)',
                      fontSize: 28,
                      color: 'var(--sq-cocoa)',
                      marginBottom: 8
                    }}
                  >
                    {activeCraft.title}
                  </h3>
                  <p
                    style={{
                      fontSize: 14.5,
                      color: 'var(--sq-muted)',
                      lineHeight: 1.7
                    }}
                  >
                    {activeCraft.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. KUNLIK AKSIYA VA TAYMER BANNERI */}
        <section className="sq-home-section" style={{ paddingTop: 0 }}>
          <div className="sq-home-container">
            <div className="sq-home-promo-banner">
              <div style={{ maxWidth: 560 }}>
                <span className="sq-home-sec-kicker" style={{ color: 'var(--sq-berry)' }}>
                  ⚡ Bugungi Maxsus Taklif
                </span>
                <h2
                  style={{
                    fontFamily: 'var(--sq-font-display)',
                    fontSize: 34,
                    color: 'var(--sq-cocoa)',
                    lineHeight: 1.15,
                    marginBottom: 8
                  }}
                >
                  Barcha shirinliklarga 10% chegirma promokodi!
                </h2>
                <p style={{ fontSize: 14.5, color: 'var(--sq-cocoa-light)' }}>
                  Promokodni nusxalang va karzinkada buyurtma berishda qo‘llang.
                </p>
              </div>

              <div className="sq-home-timer-boxes" aria-label="Aksiya tugash vaqti">
                <div className="sq-home-time-unit">
                  <strong>{timeFormatted.hrs}</strong>
                  <span>Soat</span>
                </div>
                <div className="sq-home-time-unit">
                  <strong>{timeFormatted.mins}</strong>
                  <span>Daqiqa</span>
                </div>
                <div className="sq-home-time-unit">
                  <strong>{timeFormatted.secs}</strong>
                  <span>Soniya</span>
                </div>
              </div>

              <button
                type="button"
                className="sq-home-btn-gold"
                onClick={handleCopyPromoCode}
              >
                <span>🎟️ SAIDQAND10</span>
                <span>Nusxalash</span>
              </button>
            </div>
          </div>
        </section>

        {/* 6. MIJOZLAR FIKRLARI */}
        <section className="sq-home-section">
          <div className="sq-home-container">
            <div className="sq-home-sec-head">
              <div>
                <span className="sq-home-sec-kicker">Mijozlar Ishonchi</span>
                <h2 className="sq-home-sec-title">
                  Shirinliksevarlar biz haqimizda
                </h2>
              </div>
            </div>

            <div className="sq-home-reviews-grid">
              {CUSTOMER_REVIEWS.map((rev) => (
                <div key={rev.id} className="sq-home-review-card">
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: 12
                      }}
                    >
                      <span style={{ color: '#e59819', fontSize: 16 }}>
                        {'★'.repeat(rev.rating)}
                      </span>
                      <span
                        style={{
                          fontSize: 11.5,
                          padding: '4px 10px',
                          borderRadius: 99,
                          background: 'var(--sq-cream)',
                          color: 'var(--sq-cocoa)',
                          fontWeight: 700
                        }}
                      >
                        ✓ {rev.orderedItem}
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: 14.2,
                        color: 'var(--sq-text)',
                        lineHeight: 1.65
                      }}
                    >
                      “{rev.text}”
                    </p>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <div
                      style={{
                        width: 42,
                        height: 42,
                        borderRadius: '50%',
                        background: 'var(--sq-cocoa)',
                        color: 'var(--sq-gold-light)',
                        display: 'grid',
                        placeItems: 'center',
                        fontWeight: 800,
                        fontSize: 14
                      }}
                    >
                      {rev.avatar}
                    </div>
                    <div>
                      <strong
                        style={{
                          display: 'block',
                          fontSize: 14,
                          color: 'var(--sq-cocoa)'
                        }}
                      >
                        {rev.author}
                      </strong>
                      <span style={{ fontSize: 12, color: 'var(--sq-muted)' }}>
                        {rev.role}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. FAQ AKKORDEON */}
        <section className="sq-home-section" style={{ paddingTop: 10 }}>
          <div className="sq-home-container">
            <div style={{ textAlign: 'center', marginBottom: 30 }}>
              <span className="sq-home-sec-kicker">Ko‘p beriladigan savollar</span>
              <h2 className="sq-home-sec-title">Yetkazib berish va sifat haqida</h2>
            </div>

            <div className="sq-home-faq-list">
              {HOME_FAQS.map((faq, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div key={faq.q} className="sq-home-faq-item">
                    <button
                      type="button"
                      className="sq-home-faq-q"
                      onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                    >
                      <span>{faq.q}</span>
                      <span
                        style={{
                          fontSize: 20,
                          color: 'var(--sq-gold)',
                          transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)',
                          transition: 'transform 0.25s ease'
                        }}
                      >
                        +
                      </span>
                    </button>
                    {isOpen && <div className="sq-home-faq-a">{faq.a}</div>}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}