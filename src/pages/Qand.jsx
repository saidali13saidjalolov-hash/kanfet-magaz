import React, { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useSaidqand } from '../App';
import QandCard from '../components/QandCard';

const CATEGORY_METADATA = {
  "Barchasi": {
    icon: "✨",
    subtitle: "Saidqand ustaxonasining barcha mualliflik shirinliklari jamlanmasi"
  },
  "Shokoladlar": {
    icon: "🍫",
    subtitle: "72% li haqiqiy Belgiya kakao moyi va qovurilgan yong'oqli trufellar"
  },
  "Tort va Pirojniylar": {
    icon: "🎂",
    subtitle: "Maskarpone kremi, sarxil rezavorlar va mayin biskvit uyg'unligi"
  },
  "Sharq Shirinliklari": {
    icon: "🍯",
    subtitle: "40 qavatli Eron pistali qirollik paxlavasi va atirgulli turk lokumi"
  },
  "Macaron va Zephyr": {
    icon: "🧁",
    subtitle: "Kaliforniya bodom unidan pishirilgan klassik fransuz desertlari"
  },
  "Sovg'a To'plamlari": {
    icon: "🎁",
    subtitle: "Tantanali marosimlar va yaqinlaringiz uchun baxmal qutili kolleksiyalar"
  }
};

const SORT_OPTIONS = [
  { value: 'featured', label: "Tavsiya etilganlar" },
  { value: 'price-asc', label: "Narx: Arzonidan qimmatiga" },
  { value: 'price-desc', label: "Narx: Qimmatidan arzoniga" },
  { value: 'rating-desc', label: "Eng yuqori reyting" },
  { value: 'discount-first', label: "Avval chegirmadagilar" }
];

const TASTING_COLLECTIONS = [
  {
    id: 'coffee-pair',
    badge: "☕ Qahva bilan ideal",
    title: "Espresso va Amerika qahvasi hamrohlari",
    description:
      "Achchiq 72% Belgiya shokoladi, sho'r karamelli ekler va bodomli plitkalar qahvaning tabiiy ta'mini yanada boyitadi.",
    filterCategory: "Shokoladlar"
  },
  {
    id: 'tea-ceremony',
    badge: "🫖 Choy dasturxoni uchun",
    title: "Ko'k choy va sharqona mehmondorchilik",
    description:
      "40 qavatli pistali paxlava hamda Damashq atirgulli lokumlar oilaviy choy ichish marosimlariga o'zgacha fayz bag'ishlaydi.",
    filterCategory: "Sharq Shirinliklari"
  },
  {
    id: 'vip-gift',
    badge: "🎀 Tantanali sovg'a",
    title: "Unutilmas taassurot qoldiruvchi to'plamlar",
    description:
      "Oltin zarli praline qutilari va mualliflik tortlari tug'ilgan kun, to'y va hamkorlik uchrashuvlari uchun eng munosib tanlov.",
    filterCategory: "Sovg'a To'plamlari"
  }
];

export default function Qand() {
  const {
    products,
    favorites,
    searchQuery,
    setSearchQuery,
    formatPrice,
    isAdmin,
    setIsAdminPanelOpen,
    setIsLoginModalOpen
  } = useSaidqand();

  const [searchParams, setSearchParams] = useSearchParams();

  // URL dan kategoriyani o'qish
  const urlCategory = searchParams.get('category') || 'Barchasi';

  const [selectedCategory, setSelectedCategory] = useState(urlCategory);
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' | 'list'
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Katalogdagi maksimal narxni aniqlash
  const catalogMaxPrice = useMemo(() => {
    if (!products.length) return 500000;
    const maxVal = Math.max(...products.map((p) => Number(p.price) || 0));
    return Math.ceil(maxVal / 10000) * 10000;
  }, [products]);

  const [maxPriceFilter, setMaxPriceFilter] = useState(catalogMaxPrice);

  // Yangi mahsulot qo'shilganda maksimal narx chegarasini yangilash
  useEffect(() => {
    setMaxPriceFilter((prev) => (prev < catalogMaxPrice ? catalogMaxPrice : prev));
  }, [catalogMaxPrice]);

  // URL o'zgarganda kategoriyani sinxronlash
  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat) {
      setSelectedCategory(paramCat);
    } else {
      setSelectedCategory('Barchasi');
    }
  }, [searchParams]);

  // Barcha mavjud kategoriyalar va har biridagi mahsulot soni
  const categoriesWithCounts = useMemo(() => {
    const counts = { Barchasi: products.length };
    products.forEach((item) => {
      counts[item.category] = (counts[item.category] || 0) + 1;
    });

    const orderedKeys = [
      'Barchasi',
      ...Object.keys(counts).filter((k) => k !== 'Barchasi')
    ];

    return orderedKeys.map((key) => ({
      name: key,
      count: counts[key] || 0,
      icon: CATEGORY_METADATA[key]?.icon || '🍬'
    }));
  }, [products]);

  const handleSelectCategory = (categoryName) => {
    setSelectedCategory(categoryName);
    if (categoryName === 'Barchasi') {
      searchParams.delete('category');
      setSearchParams(searchParams);
    } else {
      setSearchParams({ category: categoryName });
    }
    setMobileFilterOpen(false);
  };

  // Filtrlash va Saralash mantiqi
  const filteredAndSortedProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = products.filter((item) => {
      const matchesCategory =
        selectedCategory === 'Barchasi' || item.category === selectedCategory;

      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        (item.badge && item.badge.toLowerCase().includes(q));

      const matchesPrice = Number(item.price) <= Number(maxPriceFilter);

      const matchesDiscount =
        !onlyDiscount || (item.oldPrice && Number(item.oldPrice) > Number(item.price));

      const matchesFav = !onlyFavorites || favorites.includes(item.id);

      return (
        matchesCategory &&
        matchesSearch &&
        matchesPrice &&
        matchesDiscount &&
        matchesFav
      );
    });

    const sorted = [...filtered];
    switch (sortBy) {
      case 'price-asc':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        sorted.sort((a, b) => (b.rating || 5) - (a.rating || 5));
        break;
      case 'discount-first':
        sorted.sort((a, b) => {
          const discA = a.oldPrice ? a.oldPrice - a.price : 0;
          const discB = b.oldPrice ? b.oldPrice - b.price : 0;
          return discB - discA;
        });
        break;
      default:
        break;
    }

    return sorted;
  }, [
    products,
    selectedCategory,
    searchQuery,
    maxPriceFilter,
    onlyDiscount,
    onlyFavorites,
    favorites,
    sortBy
  ]);

  const activeFiltersCount = useMemo(() => {
    let count = 0;
    if (selectedCategory !== 'Barchasi') count++;
    if (searchQuery.trim()) count++;
    if (maxPriceFilter < catalogMaxPrice) count++;
    if (onlyDiscount) count++;
    if (onlyFavorites) count++;
    return count;
  }, [
    selectedCategory,
    searchQuery,
    maxPriceFilter,
    catalogMaxPrice,
    onlyDiscount,
    onlyFavorites
  ]);

  const resetAllFilters = () => {
    setSelectedCategory('Barchasi');
    setSearchQuery('');
    setMaxPriceFilter(catalogMaxPrice);
    setOnlyDiscount(false);
    setOnlyFavorites(false);
    setSortBy('featured');
    searchParams.delete('category');
    setSearchParams(searchParams);
  };

  const currentMeta =
    CATEGORY_METADATA[selectedCategory] || CATEGORY_METADATA['Barchasi'];

  return (
    <>
      <style>{`
        /* QAND CATALOG PAGE STYLES & MOTION ANIMATIONS */
        @keyframes sqQandHeaderIn {
          from {
            opacity: 0;
            transform: translateY(18px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes sqQandPanelSlide {
          from {
            opacity: 0;
            transform: translateY(12px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .sq-qand-page {
          width: 100%;
          min-height: 80vh;
        }

        .sq-qand-container {
          max-width: 1340px;
          margin: 0 auto;
          padding: 0 24px;
        }

        /* 1. Catalog Hero Header */
        .sq-qand-banner {
          background: linear-gradient(135deg, #2b1810 0%, #4b2818 55%, #24120a 100%);
          color: #fff;
          padding: 44px 0 48px;
          position: relative;
          overflow: hidden;
          border-bottom: 1px solid rgba(231, 184, 115, 0.28);
        }

        .sq-qand-banner-glow {
          position: absolute;
          top: -90px;
          right: -60px;
          width: 380px;
          height: 380px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(201, 138, 62, 0.24), transparent 70%);
          pointer-events: none;
        }

        .sq-qand-banner-inner {
          position: relative;
          z-index: 2;
          display: flex;
          flex-wrap: wrap;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
          animation: sqQandHeaderIn 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .sq-qand-breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 13px;
          color: rgba(255, 255, 255, 0.68);
          margin-bottom: 12px;
        }

        .sq-qand-breadcrumb a {
          color: var(--sq-gold-light);
          text-decoration: none;
          font-weight: 600;
        }

        .sq-qand-title {
          font-family: var(--sq-font-display);
          font-size: clamp(36px, 4.5vw, 54px);
          font-weight: 700;
          line-height: 1.08;
          margin-bottom: 10px;
        }

        .sq-qand-subtitle {
          font-size: 15px;
          color: rgba(255, 255, 255, 0.8);
          max-width: 620px;
        }

        .sq-qand-banner-stats {
          display: flex;
          align-items: center;
          gap: 14px;
          flex-wrap: wrap;
        }

        .sq-qand-stat-pill {
          padding: 12px 18px;
          border-radius: 18px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(231, 184, 115, 0.3);
          backdrop-filter: blur(8px);
        }

        .sq-qand-stat-pill strong {
          display: block;
          font-size: 20px;
          font-weight: 800;
          color: var(--sq-gold-light);
          line-height: 1.1;
        }

        .sq-qand-stat-pill span {
          font-size: 11.5px;
          color: rgba(255, 255, 255, 0.75);
        }

        /* 2. Main Catalog Layout (Sidebar + Grid) */
        .sq-qand-layout {
          display: grid;
          grid-template-columns: 290px 1fr;
          gap: 30px;
          padding: 36px 0 60px;
          align-items: start;
        }

        /* Sidebar Filter Card */
        .sq-qand-sidebar {
          position: sticky;
          top: 96px;
          background: #fff;
          border-radius: 24px;
          padding: 22px;
          border: 1px solid var(--sq-border);
          box-shadow: var(--sq-shadow-sm);
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .sq-qand-filter-title {
          font-family: var(--sq-font-display);
          font-size: 22px;
          font-weight: 700;
          color: var(--sq-cocoa);
          margin-bottom: 10px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .sq-qand-cat-list {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .sq-qand-cat-btn {
          width: 100%;
          padding: 10px 13px;
          border-radius: 13px;
          border: 1px solid transparent;
          background: transparent;
          color: var(--sq-cocoa);
          font-family: var(--sq-font-body);
          font-size: 13.5px;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: space-between;
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
        }

        .sq-qand-cat-btn:hover {
          background: var(--sq-bg);
          transform: translateX(3px);
        }

        .sq-qand-cat-btn.active {
          background: var(--sq-cocoa);
          color: #fff;
          box-shadow: 0 8px 18px rgba(43, 24, 16, 0.16);
        }

        .sq-qand-cat-badge {
          padding: 2px 8px;
          border-radius: 99px;
          font-size: 11px;
          font-weight: 800;
          background: var(--sq-cream);
          color: var(--sq-cocoa);
        }

        .sq-qand-cat-btn.active .sq-qand-cat-badge {
          background: var(--sq-gold);
          color: #fff;
        }

        /* Price Range Slider */
        .sq-qand-range-box {
          padding: 14px;
          border-radius: 16px;
          background: var(--sq-bg);
          border: 1px solid var(--sq-border);
        }

        .sq-qand-range-input {
          width: 100%;
          accent-color: var(--sq-gold);
          cursor: pointer;
          margin: 10px 0 6px;
        }

        .sq-qand-switch-row {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 11px 13px;
          border-radius: 14px;
          background: var(--sq-bg);
          border: 1px solid var(--sq-border);
          font-size: 13px;
          font-weight: 700;
          color: var(--sq-cocoa);
          cursor: pointer;
          transition: border-color 0.2s ease;
        }

        .sq-qand-switch-row:hover {
          border-color: var(--sq-gold);
        }

        /* Right Content Area Toolbar */
        .sq-qand-toolbar {
          background: #fff;
          padding: 14px 18px;
          border-radius: 20px;
          border: 1px solid var(--sq-border);
          box-shadow: var(--sq-shadow-sm);
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          margin-bottom: 20px;
        }

        .sq-qand-search-inline {
          flex: 1;
          min-width: 220px;
          display: flex;
          align-items: center;
          background: var(--sq-bg);
          border: 1.5px solid var(--sq-border);
          border-radius: 13px;
          padding: 0 12px;
          height: 42px;
        }

        .sq-qand-search-inline:focus-within {
          border-color: var(--sq-gold);
          background: #fff;
        }

        .sq-qand-search-inline input {
          flex: 1;
          border: none;
          background: transparent;
          outline: none;
          font-family: var(--sq-font-body);
          font-size: 13.5px;
          padding: 0 8px;
          color: var(--sq-text);
        }

        .sq-qand-controls-right {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .sq-qand-sort-select {
          height: 42px;
          padding: 0 14px;
          border-radius: 13px;
          border: 1.5px solid var(--sq-border);
          background: #fff;
          font-family: var(--sq-font-body);
          font-size: 13px;
          font-weight: 700;
          color: var(--sq-cocoa);
          outline: none;
          cursor: pointer;
        }

        .sq-qand-view-toggle {
          display: inline-flex;
          background: var(--sq-bg);
          padding: 4px;
          border-radius: 13px;
          border: 1px solid var(--sq-border);
        }

        .sq-qand-view-btn {
          width: 34px;
          height: 34px;
          border-radius: 10px;
          border: none;
          background: transparent;
          color: var(--sq-muted);
          font-weight: 800;
          cursor: pointer;
          transition: 0.2s;
        }

        .sq-qand-view-btn.active {
          background: var(--sq-cocoa);
          color: #fff;
        }

        /* Active Filter Chips */
        .sq-qand-active-chips {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 8px;
          margin-bottom: 18px;
          animation: sqQandPanelSlide 0.25s ease forwards;
        }

        .sq-qand-chip {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 6px 12px;
          border-radius: 99px;
          background: var(--sq-cream);
          border: 1px solid rgba(201, 138, 62, 0.35);
          color: var(--sq-cocoa);
          font-size: 12.5px;
          font-weight: 700;
        }

        .sq-qand-chip button {
          background: none;
          border: none;
          color: var(--sq-berry);
          font-weight: 800;
          cursor: pointer;
          font-size: 14px;
        }

        /* Products Grid & List */
        .sq-qand-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(295px, 1fr));
          gap: 24px;
        }

        .sq-qand-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        /* Empty Search State */
        .sq-qand-empty {
          background: #fff;
          border-radius: 26px;
          border: 1px solid var(--sq-border);
          padding: 56px 24px;
          text-align: center;
          box-shadow: var(--sq-shadow-sm);
        }

        /* Bottom Tasting Recommendations */
        .sq-qand-tasting-sec {
          padding: 54px 0 20px;
          border-top: 1px solid var(--sq-border);
        }

        .sq-qand-tasting-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 22px;
          margin-top: 24px;
        }

        .sq-qand-tasting-card {
          background: #fff;
          padding: 24px;
          border-radius: 24px;
          border: 1px solid var(--sq-border);
          box-shadow: var(--sq-shadow-sm);
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 14px;
          transition: transform 0.25s ease, border-color 0.25s ease;
        }

        .sq-qand-tasting-card:hover {
          transform: translateY(-4px);
          border-color: var(--sq-gold);
        }

        .sq-qand-mobile-filter-btn {
          display: none;
          padding: 10px 16px;
          border-radius: 13px;
          border: 1.5px solid var(--sq-cocoa);
          background: var(--sq-cocoa);
          color: #fff;
          font-weight: 700;
          font-size: 13px;
          cursor: pointer;
        }

        @media (max-width: 1024px) {
          .sq-qand-layout {
            grid-template-columns: 1fr;
          }
          .sq-qand-sidebar {
            position: static;
            display: none;
          }
          .sq-qand-sidebar.open-mobile {
            display: flex;
          }
          .sq-qand-mobile-filter-btn {
            display: inline-flex;
            align-items: center;
            gap: 6px;
          }
          .sq-qand-tasting-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>

      <div className="sq-qand-page">
        {/* 1. KATALOG SARLAVHA BANNERI */}
        <section className="sq-qand-banner">
          <div className="sq-qand-banner-glow" />
          <div className="sq-qand-container">
            <div className="sq-qand-banner-inner">
              <div>
                <nav className="sq-qand-breadcrumb" aria-label="Breadcrumb">
                  <Link to="/">Bosh sahifa</Link>
                  <span>/</span>
                  <span>Shirinliklar katalogi</span>
                  {selectedCategory !== 'Barchasi' && (
                    <>
                      <span>/</span>
                      <span style={{ color: '#fff' }}>{selectedCategory}</span>
                    </>
                  )}
                </nav>

                <h1 className="sq-qand-title">
                  {currentMeta.icon}{' '}
                  {selectedCategory === 'Barchasi'
                    ? "Barcha Shirinliklar"
                    : selectedCategory}
                </h1>
                <p className="sq-qand-subtitle">{currentMeta.subtitle}</p>
              </div>

              <div className="sq-qand-banner-stats">
                <div className="sq-qand-stat-pill">
                  <strong>{filteredAndSortedProducts.length} ta</strong>
                  <span>Ko‘rsatilayotgan shirinlik</span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    isAdmin ? setIsAdminPanelOpen(true) : setIsLoginModalOpen(true)
                  }
                  style={{
                    padding: '13px 18px',
                    borderRadius: 18,
                    border: '1px solid rgba(231, 184, 115, 0.45)',
                    background: 'rgba(201, 138, 62, 0.22)',
                    color: '#ffd996',
                    fontWeight: 700,
                    fontSize: 13,
                    cursor: 'pointer'
                  }}
                >
                  {isAdmin
                    ? '👑 Admin: Mahsulot qo‘shish'
                    : '🔐 Admin boshqaruv'}
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 2. ASOSIY KATALOG QISMI (CHAP FILTR + O'NG MAHSULOTLAR) */}
        <div className="sq-qand-container">
          <div className="sq-qand-layout">
            {/* Chap Sidebar Filtr */}
            <aside
              className={`sq-qand-sidebar ${
                mobileFilterOpen ? 'open-mobile' : ''
              }`}
            >
              <div>
                <div className="sq-qand-filter-title">
                  <span>Kategoriyalar</span>
                  {activeFiltersCount > 0 && (
                    <button
                      type="button"
                      onClick={resetAllFilters}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: 'var(--sq-berry)',
                        fontSize: 12,
                        fontWeight: 700,
                        cursor: 'pointer'
                      }}
                    >
                      Tozalash
                    </button>
                  )}
                </div>

                <div className="sq-qand-cat-list">
                  {categoriesWithCounts.map((cat) => (
                    <button
                      key={cat.name}
                      type="button"
                      className={`sq-qand-cat-btn ${
                        selectedCategory === cat.name ? 'active' : ''
                      }`}
                      onClick={() => handleSelectCategory(cat.name)}
                    >
                      <span>
                        {cat.icon} {cat.name}
                      </span>
                      <span className="sq-qand-cat-badge">{cat.count}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Narx chegarasi slayderi */}
              <div className="sq-qand-range-box">
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 13,
                    fontWeight: 700,
                    color: 'var(--sq-cocoa)'
                  }}
                >
                  <span>Maksimal narx:</span>
                  <span style={{ color: 'var(--sq-gold)' }}>
                    {formatPrice(maxPriceFilter)}
                  </span>
                </div>

                <input
                  type="range"
                  className="sq-qand-range-input"
                  min={50000}
                  max={catalogMaxPrice}
                  step={5000}
                  value={maxPriceFilter}
                  onChange={(e) => setMaxPriceFilter(Number(e.target.value))}
                />

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 11,
                    color: 'var(--sq-muted)'
                  }}
                >
                  <span>50 000 so‘m</span>
                  <span>{formatPrice(catalogMaxPrice)}</span>
                </div>
              </div>

              {/* Qo'shimcha tezkor filtrlar */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                <label className="sq-qand-switch-row">
                  <span>🏷️ Faqat chegirmadagilar</span>
                  <input
                    type="checkbox"
                    checked={onlyDiscount}
                    onChange={(e) => setOnlyDiscount(e.target.checked)}
                    style={{ width: 17, height: 17, accentColor: 'var(--sq-berry)' }}
                  />
                </label>

                <label className="sq-qand-switch-row">
                  <span>❤️ Sevimlilarim ({favorites.length})</span>
                  <input
                    type="checkbox"
                    checked={onlyFavorites}
                    onChange={(e) => setOnlyFavorites(e.target.checked)}
                    style={{ width: 17, height: 17, accentColor: 'var(--sq-berry)' }}
                  />
                </label>
              </div>
            </aside>

            {/* O'ng taraf: Toolbar va Shirinliklar ro'yxati */}
            <div>
              {/* Qidiruv, Saralash va Ko'rinish paneli */}
              <div className="sq-qand-toolbar">
                <button
                  type="button"
                  className="sq-qand-mobile-filter-btn"
                  onClick={() => setMobileFilterOpen((prev) => !prev)}
                >
                  <span>🎛️ Filtrlar</span>
                  {activeFiltersCount > 0 && <span>({activeFiltersCount})</span>}
                </button>

                <div className="sq-qand-search-inline">
                  <span>🔍</span>
                  <input
                    type="text"
                    placeholder="Shirinlik nomi, tarkibi yoki turi..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      style={{
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        fontSize: 16,
                        color: 'var(--sq-muted)'
                      }}
                    >
                      ×
                    </button>
                  )}
                </div>

                <div className="sq-qand-controls-right">
                  <select
                    className="sq-qand-sort-select"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Saralash"
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>

                  <div className="sq-qand-view-toggle" role="group" aria-label="Ko'rinish">
                    <button
                      type="button"
                      className={`sq-qand-view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                      onClick={() => setViewMode('grid')}
                      title="Karta ko'rinishi"
                    >
                      ⊞
                    </button>
                    <button
                      type="button"
                      className={`sq-qand-view-btn ${viewMode === 'list' ? 'active' : ''}`}
                      onClick={() => setViewMode('list')}
                      title="Ro'yxat ko'rinishi"
                    >
                      ☰
                    </button>
                  </div>
                </div>
              </div>

              {/* Faol filtrlar chiplari */}
              {activeFiltersCount > 0 && (
                <div className="sq-qand-active-chips">
                  <span style={{ fontSize: 12.5, color: 'var(--sq-muted)', fontWeight: 600 }}>
                    Faol filtrlar:
                  </span>

                  {selectedCategory !== 'Barchasi' && (
                    <span className="sq-qand-chip">
                      <span>Kategoriya: {selectedCategory}</span>
                      <button
                        type="button"
                        onClick={() => handleSelectCategory('Barchasi')}
                      >
                        ×
                      </button>
                    </span>
                  )}

                  {searchQuery.trim() && (
                    <span className="sq-qand-chip">
                      <span>Qidiruv: "{searchQuery}"</span>
                      <button type="button" onClick={() => setSearchQuery('')}>
                        ×
                      </button>
                    </span>
                  )}

                  {maxPriceFilter < catalogMaxPrice && (
                    <span className="sq-qand-chip">
                      <span>Narx: ≤ {formatPrice(maxPriceFilter)}</span>
                      <button
                        type="button"
                        onClick={() => setMaxPriceFilter(catalogMaxPrice)}
                      >
                        ×
                      </button>
                    </span>
                  )}

                  {onlyDiscount && (
                    <span className="sq-qand-chip">
                      <span>Chegirmadagilar</span>
                      <button type="button" onClick={() => setOnlyDiscount(false)}>
                        ×
                      </button>
                    </span>
                  )}

                  {onlyFavorites && (
                    <span className="sq-qand-chip">
                      <span>Sevimlilarim</span>
                      <button type="button" onClick={() => setOnlyFavorites(false)}>
                        ×
                      </button>
                    </span>
                  )}

                  <button
                    type="button"
                    onClick={resetAllFilters}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--sq-berry)',
                      fontSize: 12.5,
                      fontWeight: 700,
                      cursor: 'pointer',
                      textDecoration: 'underline'
                    }}
                  >
                    Barchasini tozalash
                  </button>
                </div>
              )}

              {/* Shirinliklar ro'yxati yoki bo'sh natija */}
              {filteredAndSortedProducts.length === 0 ? (
                <div className="sq-qand-empty">
                  <div style={{ fontSize: 54, marginBottom: 12 }}>🍰</div>
                  <h3
                    style={{
                      fontFamily: 'var(--sq-font-display)',
                      fontSize: 30,
                      color: 'var(--sq-cocoa)',
                      marginBottom: 8
                    }}
                  >
                    Tanlangan filtrlar bo‘yicha shirinlik topilmadi
                  </h3>
                  <p
                    style={{
                      fontSize: 14.5,
                      color: 'var(--sq-muted)',
                      maxWidth: 460,
                      margin: '0 auto 22px'
                    }}
                  >
                    Qidiruv so‘zini o‘zgartirib ko‘ring yoki barcha filtrlarni tozalab,
                    katalogdagi barcha shirinliklarni ko‘zdan kechiring.
                  </p>
                  <button
                    type="button"
                    className="sq-primary-btn"
                    style={{ maxWidth: 260 }}
                    onClick={resetAllFilters}
                  >
                    Barcha shirinliklarni ko‘rsatish
                  </button>
                </div>
              ) : (
                <div className={viewMode === 'grid' ? 'sq-qand-grid' : 'sq-qand-list'}>
                  {filteredAndSortedProducts.map((item, idx) => (
                    <QandCard
                      key={item.id}
                      product={item}
                      index={idx}
                      viewMode={viewMode}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* 3. DEGUSTATSIYA VA TANLOV BO'YICHA TAVSIYALAR */}
          <section className="sq-qand-tasting-sec">
            <span
              style={{
                fontSize: 12.5,
                fontWeight: 800,
                textTransform: 'uppercase',
                letterSpacing: 1.3,
                color: 'var(--sq-gold)'
              }}
            >
              Qandolatchi Tavsiyasi
            </span>
            <h2
              style={{
                fontFamily: 'var(--sq-font-display)',
                fontSize: 36,
                color: 'var(--sq-cocoa)',
                marginTop: 4
              }}
            >
              Har bir vaziyat uchun mukammal uyg‘unlik
            </h2>

            <div className="sq-qand-tasting-grid">
              {TASTING_COLLECTIONS.map((col) => (
                <div key={col.id} className="sq-qand-tasting-card">
                  <div>
                    <span
                      style={{
                        display: 'inline-block',
                        padding: '5px 12px',
                        borderRadius: 99,
                        background: 'var(--sq-cream)',
                        color: 'var(--sq-cocoa)',
                        fontSize: 12,
                        fontWeight: 700,
                        marginBottom: 12
                      }}
                    >
                      {col.badge}
                    </span>
                    <h3
                      style={{
                        fontFamily: 'var(--sq-font-display)',
                        fontSize: 25,
                        color: 'var(--sq-cocoa)',
                        lineHeight: 1.2,
                        marginBottom: 8
                      }}
                    >
                      {col.title}
                    </h3>
                    <p
                      style={{
                        fontSize: 13.8,
                        color: 'var(--sq-muted)',
                        lineHeight: 1.6
                      }}
                    >
                      {col.description}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      handleSelectCategory(col.filterCategory);
                      window.scrollTo({ top: 180, behavior: 'smooth' });
                    }}
                    style={{
                      alignSelf: 'flex-start',
                      padding: '10px 16px',
                      borderRadius: 12,
                      border: '1.5px solid var(--sq-cocoa)',
                      background: 'transparent',
                      color: 'var(--sq-cocoa)',
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: 'pointer'
                    }}
                  >
                    {col.filterCategory}ni ko‘rish →
                  </button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}