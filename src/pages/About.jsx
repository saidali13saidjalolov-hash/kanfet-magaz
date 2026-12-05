import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useSaidqand } from '../App';

const BRAND_MILESTONES = [
  {
    year: "2016",
    title: "Shayxontohurdagi ilk oilaviy ustaxona",
    badge: "Boshlanish nuqtasi",
    description:
      "Saidqand brendi 2016-yilda Toshkentning qadimiy Shayxontohur tumanida kichik oilaviy qandolat ustaxonasi sifatida tashkil topdi. Ilk kunlardanoq asosiy maqsadimiz — sun'iy qo'shimchalarsiz, faqat tabiiy saryog', tog' asali va sarxil yong'oqlardan shirinlik tayyorlash bo'lgan.",
    metricLabel: "Ilk retseptlar",
    metricValue: "14 xil",
    image:
      "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=1000&q=80"
  },
  {
    year: "2019",
    title: "Belgiya shokolad laboratoriyasi ishga tushirildi",
    badge: "Yevropa texnologiyasi",
    description:
      "Bryussel shokolad maktabi mutaxassislari bilan hamkorlikda maxsus temperlash uskunalari o'rnatildi. Haqiqiy 72% li Callebaut kakao moyi asosida mualliflik trufellari va praline kolleksiyalari yaratildi.",
    metricLabel: "Shokolad turlari",
    metricValue: "35+ xil",
    image:
      "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=1000&q=80"
  },
  {
    year: "2022",
    title: "Fransuz patisserie va makaron liniyasi",
    badge: "Yangi yo'nalish",
    description:
      "Kaliforniya bodom uni va tabiiy rezavor pyurelaridan tayyorlanadigan 12 xil ta'mdagi fransuz makaronlari hamda maskarpone mussli tortlarimiz Toshkent shirinliksevarlari orasida eng sevimli tanlovga aylandi.",
    metricLabel: "Kunlik ishlab chiqarish",
    metricValue: "1 200+ dona",
    image:
      "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=1000&q=80"
  },
  {
    year: "2024",
    title: "Toshkent bo'ylab 3 ta premium butik",
    badge: "Kengayish",
    description:
      "Shayxontohur flagman do'konidan tashqari Amir Temur xiyoboni va Tashkent City Mall hududida degustatsiya burchaklariga ega zamonaviy Saidqand butiklari ochildi.",
    metricLabel: "Doimiy mijozlar",
    metricValue: "25 000+",
    image:
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=1000&q=80"
  },
  {
    year: "2026",
    title: "Raqamli buyurtma va 60 daqiqalik termo-yetkazish",
    badge: "Bugungi kun",
    description:
      "Bugun Saidqand — an'anaviy sharqona mehmondorchilik va zamonaviy raqamli qulaylik uyg'unligi. Har bir buyurtma sovutkichli termo-qutilarda 60 daqiqa ichida eshigingizgacha yetkaziladi.",
    metricLabel: "Mijozlar bahosi",
    metricValue: "4.95 ★",
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=1000&q=80"
  }
];

const PRODUCTION_STEPS = [
  {
    step: "01",
    title: "Sarxil xomashyo nazorati",
    duration: "Har kuni 06:00 da",
    summary:
      "Har tong ustaxonamizga keltirilgan qaymoq, maskarpone, Eron pistasi, tog' asali va Belgiya kakao moyi laboratoriya tekshiruvidan o'tkaziladi.",
    details: [
      "100% Halol sertifikatiga ega tabiiy mahsulotlar",
      "Margarin, palma yog'i va sun'iy bo'yoqlardan mutlaq voz kechilgan",
      "Har bir partiya uchun alohida sifat pasporti"
    ],
    image:
      "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=950&q=80"
  },
  {
    step: "02",
    title: "Aniq haroratda temperlash",
    duration: "31.5°C oltin standart",
    summary:
      "Shokolad qarsildoq sinishi va oynadek yaltirashi uchun u 45°C dan 27°C gacha sovitilib, so'ngra 31.5°C da qayta ishlanadi.",
    details: [
      "Marmar stol ustida qo'lda temperlash texnikasi",
      "Og'izda bir tekis eruvchi mayin ganash teksturasi",
      "Oltin zar va qovurilgan yong'oqlar bilan bezatish"
    ],
    image:
      "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=950&q=80"
  },
  {
    step: "03",
    title: "40 qavatli qo'l mehnati",
    duration: "Usta qandolatchilar mahorati",
    summary:
      "Qirollik paxlavamizning har bir xamir qavati o'qlov yordamida qog'ozdek yupqa yoyiladi va orasiga eritilgan sariyog' hamda maydalangan pista sepiladi.",
    details: [
      "Tosh pechda bir tekis oltinrang qizartirish",
      "Issiq holda sof tog' asali bilan to'yintirish",
      "Har bir bo'lakni qo'lda kesish va saralash"
    ],
    image:
      "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=950&q=80"
  },
  {
    step: "04",
    title: "Qirollik qadoqlash va yetkazish",
    duration: "60 daqiqa ichida",
    summary:
      "Tayyor bo'lgan shirinliklar maxsus havo o'tkazmaydigan baxmal qutilarga joylanadi va +4°C haroratli termo-sumkalarda kuryerlarimizga topshiriladi.",
    details: [
      "Bepul oltin lenta va shaxsiy tabriknoma",
      "Toshkent shahri bo'ylab tezkor kuryer xizmati",
      "Yetkazib berish paytida shakl va ta'm kafolati"
    ],
    image:
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=950&q=80"
  }
];

const MASTER_CHEFS = [
  {
    name: "Saidali Karimov",
    role: "Asoschi va Bosh Shokolatye",
    experience: "14 yillik tajriba",
    specialty: "Belgiya trufellari va mualliflik pralinelari",
    quote: "Haqiqiy shirinlik nafaqat tilni, balki inson kayfiyati va xotirasini ham boyitishi kerak.",
    initials: "SK"
  },
  {
    name: "Kamola Rustamova",
    role: "Shef-Patissier (Fransuz desertlari)",
    experience: "10 yillik tajriba",
    specialty: "Makaron, ekler va maskarpone muss tortlari",
    quote: "Har bir tort — bu me'morchilik va ta'm balansining nozik uyg'unligi.",
    initials: "KR"
  },
  {
    name: "Abduvahob Xolmatov",
    role: "Sharq Shirinliklari Ustasi",
    experience: "18 yillik tajriba",
    specialty: "40 qavatli Eron pistali paxlava va turk lokumi",
    quote: "Paxlavaning siri — sabr, yupqa xamir va eng sara yashil pistada.",
    initials: "AX"
  }
];

const CORE_VALUES = [
  {
    icon: "🌿",
    title: "100% Tabiiy Tarkib",
    text: "Sun'iy aromatizatorlar, margarin va konservantlardan mutlaqo foydalanmaymiz."
  },
  {
    icon: "🕌",
    title: "Halol Kafolati",
    text: "Barcha masalliqlar va ishlab chiqarish jarayoni Halol standartlariga to'liq javob beradi."
  },
  {
    icon: "🎨",
    title: "Mualliflik Estetikasi",
    text: "Har bir konfet va tort qo'l mehnati bilan zargarlik aniqligida bezatiladi."
  },
  {
    icon: "🤝",
    title: "Mijozga Mehr",
    text: "Har bir buyurtmaga individual yondashuv va bayramona kayfiyat ulashamiz."
  }
];

export default function About() {
  const {
    products,
    showToast,
    FALLBACK_IMAGE,
    isAdmin,
    setIsAdminPanelOpen,
    setIsLoginModalOpen
  } = useSaidqand();

  // 1. Interaktiv tarix xronologiyasi
  const [activeYearIdx, setActiveYearIdx] = useState(0);

  // 2. Ishlab chiqarish bosqichlari
  const [activeStepIdx, setActiveStepIdx] = useState(0);

  // 3. Degustatsiya va ekskursiyaga yozilish formasi
  const [visitName, setVisitName] = useState('');
  const [visitPhone, setVisitPhone] = useState('');
  const [visitBranch, setVisitBranch] = useState("Shayxontohur Flagman Do'koni");
  const [visitGuests, setVisitGuests] = useState('2 kishi');
  const [visitNote, setVisitNote] = useState('');
  const [visitSubmitted, setVisitSubmitted] = useState(false);

  const currentMilestone = BRAND_MILESTONES[activeYearIdx];
  const currentStep = PRODUCTION_STEPS[activeStepIdx];

  const handleBookingSubmit = (e) => {
    e.preventDefault();
    if (!visitName.trim() || !visitPhone.trim()) {
      showToast("Ismingiz va telefon raqamingizni kiriting!", "error");
      return;
    }
    setVisitSubmitted(true);
    showToast(
      `Rahmat, ${visitName}! Degustatsiya uchun so'rovingiz qabul qilindi.`,
      "success"
    );
    setTimeout(() => {
      setVisitSubmitted(false);
      setVisitName('');
      setVisitPhone('');
      setVisitNote('');
    }, 4800);
  };

  return (
    <>
      <style>{`
        /* ABOUT PAGE STYLES & MOTION ANIMATIONS */
        @keyframes sqAboutFadeUp {
          from {
            opacity: 0;
            transform: translateY(22px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes sqAboutScaleIn {
          from {
            opacity: 0.5;
            transform: scale(1.05);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        .sq-about-page {
          width: 100%;
          overflow-x: hidden;
        }

        .sq-about-container {
          max-width: 1340px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* 1. Hero Story Section */
        .sq-about-hero {
          position: relative;
          padding: 54px 0 68px;
          background: linear-gradient(135deg, #27140c 0%, #492617 55%, #1f1009 100%);
          color: #fff;
          overflow: hidden;
        }

        .sq-about-hero-orb {
          position: absolute;
          top: -110px;
          right: -80px;
          width: 440px;
          height: 440px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(201, 138, 62, 0.22), transparent 70%);
          pointer-events: none;
        }

        .sq-about-hero-grid {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1.1fr 0.9fr;
          gap: 44px;
          align-items: center;
          animation: sqAboutFadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .sq-about-kicker {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 6px 15px;
          border-radius: 99px;
          background: rgba(201, 138, 62, 0.2);
          border: 1px solid rgba(231, 184, 115, 0.4);
          color: var(--sq-gold-light);
          font-size: 12.5px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.9px;
          margin-bottom: 16px;
        }

        .sq-about-title {
          font-family: var(--sq-font-display);
          font-size: clamp(38px, 4.8vw, 62px);
          font-weight: 700;
          line-height: 1.07;
          margin-bottom: 18px;
        }

        .sq-about-title span {
          color: var(--sq-gold-light);
          font-style: italic;
        }

        .sq-about-lead {
          font-size: 16px;
          color: rgba(255, 255, 255, 0.82);
          line-height: 1.72;
          margin-bottom: 28px;
          max-width: 580px;
        }

        .sq-about-stats-row {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 16px;
          padding-top: 24px;
          border-top: 1px solid rgba(255, 255, 255, 0.14);
        }

        .sq-about-stat-box strong {
          display: block;
          font-family: var(--sq-font-display);
          font-size: 34px;
          font-weight: 700;
          color: var(--sq-gold-light);
          line-height: 1.05;
        }

        .sq-about-stat-box span {
          font-size: 12.5px;
          color: rgba(255, 255, 255, 0.72);
        }

        .sq-about-hero-collage {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 16px;
        }

        .sq-about-collage-img {
          width: 100%;
          height: 230px;
          object-fit: cover;
          border-radius: 24px;
          border: 3px solid rgba(255, 255, 255, 0.18);
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.35);
          transition: transform 0.35s ease;
        }

        .sq-about-collage-img:hover {
          transform: translateY(-5px) scale(1.02);
        }

        .sq-about-collage-img.tall {
          grid-column: 1 / -1;
          height: 220px;
        }

        /* 2. Core Values Strip */
        .sq-about-section {
          padding: 68px 0;
        }

        .sq-about-values-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
        }

        .sq-about-value-card {
          background: #fff;
          padding: 26px 22px;
          border-radius: 24px;
          border: 1px solid var(--sq-border);
          box-shadow: var(--sq-shadow-sm);
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .sq-about-value-card:hover {
          transform: translateY(-5px);
          border-color: var(--sq-gold);
        }

        .sq-about-value-icon {
          width: 52px;
          height: 52px;
          border-radius: 16px;
          background: var(--sq-cream);
          display: grid;
          place-items: center;
          font-size: 25px;
          margin-bottom: 14px;
        }

        /* 3. Interactive History Timeline */
        .sq-about-timeline-box {
          background: #fff;
          border-radius: 30px;
          padding: 36px;
          border: 1px solid var(--sq-border);
          box-shadow: var(--sq-shadow-md);
        }

        .sq-about-years-bar {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          margin: 22px 0 28px;
          padding-bottom: 18px;
          border-bottom: 1px solid var(--sq-border);
        }

        .sq-about-year-btn {
          padding: 11px 22px;
          border-radius: 14px;
          border: 1.5px solid var(--sq-border);
          background: var(--sq-bg);
          color: var(--sq-cocoa);
          font-family: var(--sq-font-display);
          font-size: 22px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .sq-about-year-btn:hover {
          border-color: var(--sq-gold);
        }

        .sq-about-year-btn.active {
          background: var(--sq-cocoa);
          border-color: var(--sq-cocoa);
          color: var(--sq-gold-light);
          box-shadow: 0 10px 24px rgba(43, 24, 16, 0.2);
          transform: translateY(-2px);
        }

        .sq-about-milestone-grid {
          display: grid;
          grid-template-columns: 1.05fr 0.95fr;
          gap: 32px;
          align-items: center;
          animation: sqAboutFadeUp 0.4s ease forwards;
        }

        .sq-about-milestone-img {
          width: 100%;
          height: 320px;
          object-fit: cover;
          border-radius: 22px;
          animation: sqAboutScaleIn 0.6s ease forwards;
        }

        /* 4. 4-Step Craft Process */
        .sq-about-steps-nav {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 14px;
          margin: 26px 0;
        }

        .sq-about-step-pill {
          padding: 16px 18px;
          border-radius: 18px;
          border: 1.5px solid var(--sq-border);
          background: #fff;
          text-align: left;
          cursor: pointer;
          transition: all 0.25s ease;
        }

        .sq-about-step-pill:hover {
          border-color: var(--sq-gold);
          transform: translateY(-2px);
        }

        .sq-about-step-pill.active {
          background: linear-gradient(135deg, #2b1810, #4d2a1b);
          border-color: #2b1810;
          color: #fff;
          box-shadow: 0 14px 28px rgba(43, 24, 16, 0.2);
        }

        .sq-about-step-panel {
          background: var(--sq-cream);
          border: 1px solid rgba(201, 138, 62, 0.3);
          border-radius: 28px;
          padding: 30px;
          display: grid;
          grid-template-columns: 0.95fr 1.05fr;
          gap: 30px;
          align-items: center;
        }

        .sq-about-step-panel img {
          width: 100%;
          height: 310px;
          object-fit: cover;
          border-radius: 20px;
        }

        /* 5. Master Chefs Team */
        .sq-about-chefs-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 24px;
          margin-top: 28px;
        }

        .sq-about-chef-card {
          background: #fff;
          border-radius: 24px;
          padding: 28px 24px;
          border: 1px solid var(--sq-border);
          box-shadow: var(--sq-shadow-sm);
          display: flex;
          flex-direction: column;
          gap: 14px;
          transition: transform 0.25s ease;
        }

        .sq-about-chef-card:hover {
          transform: translateY(-5px);
        }

        .sq-about-chef-avatar {
          width: 62px;
          height: 62px;
          border-radius: 20px;
          background: linear-gradient(135deg, #2b1810, #5a3220);
          color: var(--sq-gold-light);
          font-family: var(--sq-font-display);
          font-size: 26px;
          font-weight: 700;
          display: grid;
          place-items: center;
          border: 2px solid rgba(201, 138, 62, 0.5);
        }

        /* 6. Tasting & Workshop Booking Section */
        .sq-about-visit-wrap {
          background: linear-gradient(135deg, #2b1810 0%, #442416 100%);
          border-radius: 32px;
          padding: 40px;
          color: #fff;
          display: grid;
          grid-template-columns: 1fr 1.05fr;
          gap: 36px;
          align-items: center;
          box-shadow: 0 28px 65px rgba(43, 24, 16, 0.24);
        }

        .sq-about-visit-form {
          background: rgba(255, 255, 255, 0.06);
          border: 1px solid rgba(231, 184, 115, 0.3);
          border-radius: 24px;
          padding: 24px;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px;
        }

        .sq-about-visit-input,
        .sq-about-visit-select,
        .sq-about-visit-textarea {
          width: 100%;
          padding: 12px 14px;
          border-radius: 13px;
          border: 1px solid rgba(231, 184, 115, 0.28);
          background: rgba(18, 9, 5, 0.45);
          color: #fff;
          font-family: var(--sq-font-body);
          font-size: 13.5px;
          outline: none;
        }

        .sq-about-visit-input::placeholder,
        .sq-about-visit-textarea::placeholder {
          color: rgba(255, 255, 255, 0.55);
        }

        .sq-about-visit-input:focus,
        .sq-about-visit-select:focus,
        .sq-about-visit-textarea:focus {
          border-color: var(--sq-gold-light);
        }

        .sq-about-visit-select option {
          background: #2b1810;
          color: #fff;
        }

        @media (max-width: 1024px) {
          .sq-about-hero-grid,
          .sq-about-milestone-grid,
          .sq-about-step-panel,
          .sq-about-visit-wrap {
            grid-template-columns: 1fr;
          }
          .sq-about-values-grid,
          .sq-about-steps-nav {
            grid-template-columns: repeat(2, 1fr);
          }
          .sq-about-chefs-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .sq-about-values-grid,
          .sq-about-steps-nav,
          .sq-about-visit-form,
          .sq-about-stats-row {
            grid-template-columns: 1fr;
          }
          .sq-about-timeline-box,
          .sq-about-visit-wrap {
            padding: 24px 18px;
          }
        }
      `}</style>

      <div className="sq-about-page">
        {/* 1. HERO STORY BANNER */}
        <section className="sq-about-hero">
          <div className="sq-about-hero-orb" />
          <div className="sq-about-container">
            <div className="sq-about-hero-grid">
              <div>
                <span className="sq-about-kicker">✨ Saidqand Qandolat Uyi</span>
                <h1 className="sq-about-title">
                  An’anaviy sharqona mehr va <span>Belgiya shokolad</span> san’ati
                </h1>
                <p className="sq-about-lead">
                  2016-yildan buyon biz har bir shirinlikni oddiy desert emas, balki
                  yaqinlaringiz bilan bo‘lishiladigan unutilmas bayram lahzasi sifatida
                  yaratamiz. Saidqand ustaxonasida retseptlar avloddan-avlodga o‘tuvchi
                  mahorat va zamonaviy Yevropa texnologiyalari bilan uyg‘unlashadi.
                </p>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 30 }}>
                  <Link
                    to="/qand"
                    style={{
                      padding: '14px 26px',
                      borderRadius: 15,
                      background: 'linear-gradient(135deg, #d69646 0%, #b47224 100%)',
                      color: '#fff',
                      textDecoration: 'none',
                      fontWeight: 700,
                      fontSize: 14.5
                    }}
                  >
                    🍫 Katalogni ko‘rish ({products.length})
                  </Link>

                  <button
                    type="button"
                    onClick={() =>
                      isAdmin ? setIsAdminPanelOpen(true) : setIsLoginModalOpen(true)
                    }
                    style={{
                      padding: '14px 22px',
                      borderRadius: 15,
                      border: '1px solid rgba(231, 184, 115, 0.45)',
                      background: 'rgba(255, 255, 255, 0.08)',
                      color: '#fff',
                      fontWeight: 700,
                      fontSize: 14,
                      cursor: 'pointer'
                    }}
                  >
                    {isAdmin ? '👑 Admin Panelni ochish' : '🔐 Admin kirish'}
                  </button>
                </div>

                <div className="sq-about-stats-row">
                  <div className="sq-about-stat-box">
                    <strong>10+ yil</strong>
                    <span>Qandolatchilik tajribasi</span>
                  </div>
                  <div className="sq-about-stat-box">
                    <strong>100%</strong>
                    <span>Halol va tabiiy xomashyo</span>
                  </div>
                  <div className="sq-about-stat-box">
                    <strong>3 ta butik</strong>
                    <span>Toshkent shahri bo‘ylab</span>
                  </div>
                </div>
              </div>

              {/* O'ng taraf: Ustaxona fotokollaji */}
              <div className="sq-about-hero-collage">
                <img
                  className="sq-about-collage-img"
                  src="https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=800&q=80"
                  alt="Belgiya shokoladi"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />
                <img
                  className="sq-about-collage-img"
                  src="https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=800&q=80"
                  alt="Pistali paxlava"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />
                <img
                  className="sq-about-collage-img tall"
                  src="https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=1000&q=80"
                  alt="Fransuz makaronlari"
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 2. ASOSIY QADRIYATLARIMIZ */}
        <section className="sq-about-section">
          <div className="sq-about-container">
            <div className="sq-about-values-grid">
              {CORE_VALUES.map((val) => (
                <div key={val.title} className="sq-about-value-card">
                  <div className="sq-about-value-icon">{val.icon}</div>
                  <h3
                    style={{
                      fontFamily: 'var(--sq-font-display)',
                      fontSize: 24,
                      color: 'var(--sq-cocoa)',
                      marginBottom: 8
                    }}
                  >
                    {val.title}
                  </h3>
                  <p style={{ fontSize: 13.8, color: 'var(--sq-muted)', lineHeight: 1.6 }}>
                    {val.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 3. INTERAKTIV RIVOJLANISH XRONOLOGIYASI (2016 - 2026) */}
        <section className="sq-about-section" style={{ paddingTop: 10 }}>
          <div className="sq-about-container">
            <div className="sq-about-timeline-box">
              <span
                style={{
                  fontSize: 12.5,
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  letterSpacing: 1.3,
                  color: 'var(--sq-gold)'
                }}
              >
                Brend Tarixi
              </span>
              <h2
                style={{
                  fontFamily: 'var(--sq-font-display)',
                  fontSize: 38,
                  color: 'var(--sq-cocoa)',
                  marginTop: 4
                }}
              >
                Saidqand rivojlanish yo‘li (2016–2026)
              </h2>

              <div className="sq-about-years-bar">
                {BRAND_MILESTONES.map((item, idx) => (
                  <button
                    key={item.year}
                    type="button"
                    className={`sq-about-year-btn ${activeYearIdx === idx ? 'active' : ''}`}
                    onClick={() => setActiveYearIdx(idx)}
                  >
                    {item.year}
                  </button>
                ))}
              </div>

              <div key={currentMilestone.year} className="sq-about-milestone-grid">
                <div>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '5px 13px',
                      borderRadius: 99,
                      background: 'var(--sq-cream)',
                      color: 'var(--sq-gold)',
                      fontSize: 12,
                      fontWeight: 800,
                      marginBottom: 12
                    }}
                  >
                    {currentMilestone.year} • {currentMilestone.badge}
                  </span>

                  <h3
                    style={{
                      fontFamily: 'var(--sq-font-display)',
                      fontSize: 32,
                      color: 'var(--sq-cocoa)',
                      lineHeight: 1.15,
                      marginBottom: 12
                    }}
                  >
                    {currentMilestone.title}
                  </h3>

                  <p
                    style={{
                      fontSize: 15,
                      color: 'var(--sq-muted)',
                      lineHeight: 1.72,
                      marginBottom: 20
                    }}
                  >
                    {currentMilestone.description}
                  </p>

                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 14,
                      padding: '14px 20px',
                      borderRadius: 18,
                      background: 'var(--sq-bg)',
                      border: '1px solid var(--sq-border)'
                    }}
                  >
                    <strong
                      style={{
                        fontFamily: 'var(--sq-font-display)',
                        fontSize: 30,
                        color: 'var(--sq-berry)'
                      }}
                    >
                      {currentMilestone.metricValue}
                    </strong>
                    <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--sq-cocoa)' }}>
                      {currentMilestone.metricLabel}
                    </span>
                  </div>
                </div>

                <img
                  className="sq-about-milestone-img"
                  src={currentMilestone.image}
                  alt={currentMilestone.title}
                  onError={(e) => {
                    e.currentTarget.src = FALLBACK_IMAGE;
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. 4 BOSQICHLI ISHLAB CHIQARISH JARAYONI */}
        <section className="sq-about-section">
          <div className="sq-about-container">
            <span
              style={{
                fontSize: 12.5,
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: 1.3,
                color: 'var(--sq-gold)'
              }}
            >
              Ustaxona Ichidan
            </span>
            <h2
              style={{
                fontFamily: 'var(--sq-font-display)',
                fontSize: 38,
                color: 'var(--sq-cocoa)',
                marginTop: 4
              }}
            >
              Mukammal ta’mning 4 bosqichi
            </h2>

            <div className="sq-about-steps-nav">
              {PRODUCTION_STEPS.map((st, idx) => (
                <button
                  key={st.step}
                  type="button"
                  className={`sq-about-step-pill ${activeStepIdx === idx ? 'active' : ''}`}
                  onClick={() => setActiveStepIdx(idx)}
                >
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 800,
                      color: activeStepIdx === idx ? 'var(--sq-gold-light)' : 'var(--sq-gold)',
                      marginBottom: 4
                    }}
                  >
                    BOSQICH {st.step}
                  </div>
                  <div style={{ fontSize: 14.5, fontWeight: 700 }}>{st.title}</div>
                </button>
              ))}
            </div>

            <div key={currentStep.step} className="sq-about-step-panel">
              <img
                src={currentStep.image}
                alt={currentStep.title}
                onError={(e) => {
                  e.currentTarget.src = FALLBACK_IMAGE;
                }}
              />

              <div>
                <span
                  style={{
                    display: 'inline-block',
                    padding: '5px 12px',
                    borderRadius: 99,
                    background: '#fff',
                    color: 'var(--sq-cocoa)',
                    fontSize: 12,
                    fontWeight: 800,
                    marginBottom: 10
                  }}
                >
                  ⏱️ {currentStep.duration}
                </span>

                <h3
                  style={{
                    fontFamily: 'var(--sq-font-display)',
                    fontSize: 32,
                    color: 'var(--sq-cocoa)',
                    marginBottom: 10
                  }}
                >
                  {currentStep.step}. {currentStep.title}
                </h3>

                <p
                  style={{
                    fontSize: 14.8,
                    color: 'var(--sq-cocoa-light)',
                    lineHeight: 1.68,
                    marginBottom: 16
                  }}
                >
                  {currentStep.summary}
                </p>

                <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 9 }}>
                  {currentStep.details.map((detail) => (
                    <li
                      key={detail}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        fontSize: 13.8,
                        fontWeight: 600,
                        color: 'var(--sq-cocoa)'
                      }}
                    >
                      <span
                        style={{
                          width: 22,
                          height: 22,
                          borderRadius: '50%',
                          background: 'var(--sq-pistachio)',
                          color: '#fff',
                          display: 'grid',
                          placeItems: 'center',
                          fontSize: 12,
                          flexShrink: 0
                        }}
                      >
                        ✓
                      </span>
                      <span>{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BOSH QANDOLATCHILAR JAMOASI */}
        <section className="sq-about-section" style={{ paddingTop: 10 }}>
          <div className="sq-about-container">
            <span
              style={{
                fontSize: 12.5,
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: 1.3,
                color: 'var(--sq-gold)'
              }}
            >
              Mahorat Egalari
            </span>
            <h2
              style={{
                fontFamily: 'var(--sq-font-display)',
                fontSize: 38,
                color: 'var(--sq-cocoa)',
                marginTop: 4
              }}
            >
              Saidqand bosh qandolatchilari
            </h2>

            <div className="sq-about-chefs-grid">
              {MASTER_CHEFS.map((chef) => (
                <div key={chef.name} className="sq-about-chef-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div className="sq-about-chef-avatar">{chef.initials}</div>
                    <div>
                      <h3
                        style={{
                          fontFamily: 'var(--sq-font-display)',
                          fontSize: 24,
                          color: 'var(--sq-cocoa)',
                          lineHeight: 1.15
                        }}
                      >
                        {chef.name}
                      </h3>
                      <span style={{ fontSize: 12.5, fontWeight: 700, color: 'var(--sq-gold)' }}>
                        {chef.role}
                      </span>
                    </div>
                  </div>

                  <div
                    style={{
                      display: 'inline-block',
                      alignSelf: 'flex-start',
                      padding: '4px 11px',
                      borderRadius: 99,
                      background: 'var(--sq-cream)',
                      fontSize: 12,
                      fontWeight: 700,
                      color: 'var(--sq-cocoa)'
                    }}
                  >
                    🏅 {chef.experience} • {chef.specialty}
                  </div>

                  <p
                    style={{
                      fontSize: 13.8,
                      color: 'var(--sq-muted)',
                      fontStyle: 'italic',
                      lineHeight: 1.65
                    }}
                  >
                    “{chef.quote}”
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. DEGUSTATSIYA VA BUTIKKA TASHRIF UCHUN YOZILISH */}
        <section className="sq-about-section" style={{ paddingTop: 12 }}>
          <div className="sq-about-container">
            <div className="sq-about-visit-wrap">
              <div>
                <span className="sq-about-kicker">☕ Bepul Degustatsiya</span>
                <h2
                  style={{
                    fontFamily: 'var(--sq-font-display)',
                    fontSize: 38,
                    lineHeight: 1.12,
                    marginBottom: 12
                  }}
                >
                  Saidqand butiklariga tashrif buyuring va yangi ta’mlarni kashf eting
                </h2>
                <p
                  style={{
                    fontSize: 14.8,
                    color: 'rgba(255,255,255,0.8)',
                    lineHeight: 1.7,
                    marginBottom: 20
                  }}
                >
                  To‘y tortini tanlayapsizmi yoki korporativ sovg‘a to‘plamini
                  rejalashtiryapsizmi? Sizni xushbo‘y qahva ustida bepul degustatsiyaga
                  taklif qilamiz.
                </p>

                <div
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                    fontSize: 13.8,
                    color: 'rgba(255,255,255,0.88)'
                  }}
                >
                  <div>📍 Shayxontohur tumani, Navoiy ko‘chasi, 24-uy</div>
                  <div>🕘 Har kuni soat 08:00 dan 23:00 gacha</div>
                  <div>📞 Yagona aloqa markazi: +998 71 200 55 77</div>
                </div>
              </div>

              {visitSubmitted ? (
                <div
                  style={{
                    padding: 32,
                    borderRadius: 24,
                    background: 'rgba(61, 122, 93, 0.28)',
                    border: '1px solid rgba(104, 240, 156, 0.45)',
                    textAlign: 'center'
                  }}
                >
                  <div style={{ fontSize: 44, marginBottom: 8 }}>🎉</div>
                  <h3 style={{ fontSize: 22, marginBottom: 6 }}>
                    Degustatsiya vaqti band qilindi!
                  </h3>
                  <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.85)' }}>
                    Menejerimiz tez orada qo‘ng‘iroq qilib, sizga qulay soatni tasdiqlaydi.
                  </p>
                </div>
              ) : (
                <form className="sq-about-visit-form" onSubmit={handleBookingSubmit}>
                  <input
                    type="text"
                    className="sq-about-visit-input"
                    placeholder="Ismingiz *"
                    value={visitName}
                    onChange={(e) => setVisitName(e.target.value)}
                    required
                  />
                  <input
                    type="tel"
                    className="sq-about-visit-input"
                    placeholder="Telefon (+998...) *"
                    value={visitPhone}
                    onChange={(e) => setVisitPhone(e.target.value)}
                    required
                  />
                  <select
                    className="sq-about-visit-select"
                    value={visitBranch}
                    onChange={(e) => setVisitBranch(e.target.value)}
                  >
                    <option value="Shayxontohur Flagman Do'koni">
                      Filial: Shayxontohur Flagman
                    </option>
                    <option value="Amir Temur Xiyoboni Butiki">
                      Filial: Amir Temur Butiki
                    </option>
                    <option value="Tashkent City Mall Pavilyoni">
                      Filial: Tashkent City Mall
                    </option>
                  </select>
                  <select
                    className="sq-about-visit-select"
                    value={visitGuests}
                    onChange={(e) => setVisitGuests(e.target.value)}
                  >
                    <option value="1 kishi">Mehmonlar: 1 kishi</option>
                    <option value="2 kishi">Mehmonlar: 2 kishi</option>
                    <option value="3-5 kishi">Mehmonlar: 3–5 kishi</option>
                    <option value="Korporativ jamoa">Korporativ jamoa</option>
                  </select>
                  <textarea
                    className="sq-about-visit-textarea"
                    style={{ gridColumn: '1 / -1', minHeight: 78, resize: 'vertical' }}
                    placeholder="Qaysi shirinlik yoki tortlarni tatib ko'rmoqchisiz? (ixtiyoriy)"
                    value={visitNote}
                    onChange={(e) => setVisitNote(e.target.value)}
                  />
                  <button
                    type="submit"
                    className="sq-primary-btn"
                    style={{ gridColumn: '1 / -1' }}
                  >
                    ✨ Degustatsiyaga yozilish
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </div>
    </>
  );
}