import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Head from './components/Head';
import Footer from './components/Footer';
import Home from './pages/Home';
import Qand from './pages/Qand';
import About from './pages/About';

export const SaidqandContext = createContext(null);
export const useSaidqand = () => useContext(SaidqandContext);

const INITIAL_PRODUCTS = [
  {
    id: 101,
    name: "Belgiya Qora Shokoladli Tryufel To'plami",
    price: 185000,
    oldPrice: 220000,
    category: "Shokoladlar",
    weight: "320 g (16 dona)",
    badge: "Xit mahsulot",
    rating: 4.9,
    reviewsCount: 148,
    image: "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=900&q=80",
    description: "72% li haqiqiy Belgiya kakao moyi, qovurilgan o'rmon yong'og'i pralinasi va mayin ganash asosida qo'lda tayyorlangan premium tryufellar to'plami."
  },
  {
    id: 102,
    name: "Pistali Qirollik Paxlavasi (Saidqand Maxsus)",
    price: 165000,
    oldPrice: 190000,
    category: "Sharq Shirinliklari",
    weight: "500 g",
    badge: "Premium",
    rating: 5.0,
    reviewsCount: 214,
    image: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=900&q=80",
    description: "40 qavat yupqa xamir, sarxil Eron pistasi, tog' asali va saryog' bilan an'anaviy retsept bo'yicha pishirilgan oltinrang sharqona paxlava."
  },
  {
    id: 103,
    name: "Fransuz Makaron Assorti (12 xil ta'm)",
    price: 140000,
    oldPrice: null,
    category: "Macaron va Zephyr",
    weight: "240 g (12 dona)",
    badge: "Yangi",
    rating: 4.8,
    reviewsCount: 96,
    image: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=900&q=80",
    description: "Bodom unidan tayyorlangan qarsildoq qobiq va malina, pista, sho'r karamel, mango hamda vanil kremi uyg'unligidagi klassik fransuz shirinligi."
  },
  {
    id: 104,
    name: "Qulupnayli Velvet Mousse Torti",
    price: 260000,
    oldPrice: 295000,
    category: "Tort va Pirojniylar",
    weight: "1.2 kg",
    badge: "Chegirma",
    rating: 4.9,
    reviewsCount: 173,
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80",
    description: "Yangi uzilgan qulupnay pyuresi, maskarpone pishloqli mayin muss va baxmal biskvit qatlamlaridan iborat bayramona mualliflik torti."
  },
  {
    id: 105,
    name: "Oltin Zarli Praline va Yong'oq Qutisi",
    price: 230000,
    oldPrice: 265000,
    category: "Sovg'a To'plamlari",
    weight: "450 g (24 dona)",
    badge: "Sovg'abop",
    rating: 5.0,
    reviewsCount: 189,
    image: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=900&q=80",
    description: "Yaqinlaringiz va hamkorlaringiz uchun maxsus baxmal qutiga joylangan sutli, oq va achchiq shokoladli konfetlar kolleksiyasi."
  },
  {
    id: 106,
    name: "Karamelli Ekler va Profitrol To'plami",
    price: 95000,
    oldPrice: null,
    category: "Tort va Pirojniylar",
    weight: "360 g (6 dona)",
    badge: "Mashhur",
    rating: 4.7,
    reviewsCount: 82,
    image: "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=900&q=80",
    description: "Madagaskar vanili qo'shilgan qaymoqli krem bilan to'ldirilgan va usti yaltiroq sho'r karamel glazuri bilan qoplangan fransuz eklerlari."
  },
  {
    id: 107,
    name: "Atirgul va Anorli Turk Lokumi",
    price: 88000,
    oldPrice: 105000,
    category: "Sharq Shirinliklari",
    weight: "400 g",
    badge: "Tabiiy",
    rating: 4.8,
    reviewsCount: 112,
    image: "https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=900&q=80",
    description: "Tabiiy anor sharbati, Damashq atirgul yaproqlari va qovurilgan Antep pistasi bilan boyitilgan mayin sharqona lokum."
  },
  {
    id: 108,
    name: "Shokoladli Lava Fondan Pirojniysi",
    price: 78000,
    oldPrice: null,
    category: "Tort va Pirojniylar",
    weight: "280 g (2 dona)",
    badge: "Issiq tavsiya",
    rating: 4.9,
    reviewsCount: 134,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=900&q=80",
    description: "Ichki qismi suyuq issiq shokolad bilan to'lib-toshgan, tashqi qismi esa mayin pishirilgan klassik shokoladli fondan."
  },
  {
    id: 109,
    name: "Bodomli Oq Shokolad va Malina Plitkasi",
    price: 68000,
    oldPrice: 80000,
    category: "Shokoladlar",
    weight: "180 g",
    badge: "Qo'l mehnati",
    rating: 4.8,
    reviewsCount: 67,
    image: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=80",
    description: "Quritilgan tabiiy malina bo'laklari, karamellashgan bodom va qaymoqli oq shokoladdan quyilgan mualliflik plitkasi."
  }
];

const PRESET_IMAGES = [
  {
    label: "Shokolad Tryufel",
    url: "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=900&q=80"
  },
  {
    label: "Pistali Paxlava",
    url: "https://images.unsplash.com/photo-1519676867240-f03562e64548?auto=format&fit=crop&w=900&q=80"
  },
  {
    label: "Fransuz Makaron",
    url: "https://images.unsplash.com/photo-1569864358642-9d1684040f43?auto=format&fit=crop&w=900&q=80"
  },
  {
    label: "Qulupnayli Tort",
    url: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80"
  },
  {
    label: "Sovg'a Qutisi",
    url: "https://images.unsplash.com/photo-1549007994-cb92caebd54b?auto=format&fit=crop&w=900&q=80"
  },
  {
    label: "Shokolad Plitka",
    url: "https://images.unsplash.com/photo-1511381939415-e44015466834?auto=format&fit=crop&w=900&q=80"
  }
];

const CATEGORIES = [
  "Shokoladlar",
  "Tort va Pirojniylar",
  "Sharq Shirinliklari",
  "Macaron va Zephyr",
  "Sovg'a To'plamlari"
];

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1548907040-4baa42d10919?auto=format&fit=crop&w=900&q=80";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
}

export default function App() {
  // 1. Mahsulotlar bazasi (localStorage bilan sinxron)
  const [products, setProducts] = useState(() => {
    try {
      const saved = localStorage.getItem('saidqand_products_v1');
      return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
    } catch {
      return INITIAL_PRODUCTS;
    }
  });

  // 2. Karzinka holati
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('saidqand_cart_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // 3. Sevimlilar holati
  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('saidqand_favs_v1');
      return saved ? JSON.parse(saved) : [101, 102];
    } catch {
      return [];
    }
  });

  // 4. Admin avtorizatsiyasi
  const [isAdmin, setIsAdmin] = useState(() => {
    return localStorage.getItem('saidqand_admin_auth') === 'true';
  });

  // 5. Modallar va Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isFavOpen, setIsFavOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  // Login form state (login: salom, parol: 0000)
  const [loginInput, setLoginInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loginShake, setLoginShake] = useState(false);

  // Admin Panel CRUD state
  const [adminSearch, setAdminSearch] = useState('');
  const [adminCategoryFilter, setAdminCategoryFilter] = useState('Barchasi');
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const [formState, setFormState] = useState({
    name: '',
    price: '',
    oldPrice: '',
    category: 'Shokoladlar',
    weight: '300 g',
    badge: 'Yangi',
    image: PRESET_IMAGES[0].url,
    description: ''
  });

  // Karzinka buyurtma rasmiylashtirish
  const [promoCode, setPromoCode] = useState('');
  const [discountApplied, setDiscountApplied] = useState(false);
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');

  // Bildirishnomalar (Toasts)
  const [toasts, setToasts] = useState([]);

  // LocalStorage saqlash
  useEffect(() => {
    localStorage.setItem('saidqand_products_v1', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('saidqand_cart_v1', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('saidqand_favs_v1', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('saidqand_admin_auth', isAdmin ? 'true' : 'false');
  }, [isAdmin]);

  // ESC tugmasi bilan ochiq modallarni yopish
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (isFormModalOpen) {
          setIsFormModalOpen(false);
        } else if (deleteConfirmId) {
          setDeleteConfirmId(null);
        } else if (isAdminPanelOpen) {
          setIsAdminPanelOpen(false);
        } else if (isLoginModalOpen) {
          setIsLoginModalOpen(false);
        } else if (isCartOpen) {
          setIsCartOpen(false);
        } else if (isFavOpen) {
          setIsFavOpen(false);
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isFormModalOpen, deleteConfirmId, isAdminPanelOpen, isLoginModalOpen, isCartOpen, isFavOpen]);

  const formatPrice = (num) => {
    const val = Number(num) || 0;
    return val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + " so'm";
  };

  const showToast = (message, type = 'success') => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  // Karzinka funksiyalari
  const addToCart = (product, qty = 1) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + qty } : item
        );
      }
      return [...prev, { ...product, qty }];
    });
    showToast(`"${product.name}" karzinkaga qo'shildi!`, 'success');
  };

  const updateCartQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
    showToast("Mahsulot karzinkadan olib tashlandi", "info");
  };

  const clearCart = () => {
    setCart([]);
    setDiscountApplied(false);
    setPromoCode('');
  };

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const cartTotal = useMemo(() => {
    return discountApplied ? Math.round(cartSubtotal * 0.9) : cartSubtotal;
  }, [cartSubtotal, discountApplied]);

  // Sevimlilar funksiyalari
  const toggleFavorite = (product) => {
    const exists = favorites.includes(product.id);
    if (exists) {
      setFavorites((prev) => prev.filter((id) => id !== product.id));
      showToast(`"${product.name}" sevimlilardan o'chirildi`, 'info');
    } else {
      setFavorites((prev) => [...prev, product.id]);
      showToast(`"${product.name}" sevimlilarga saqlandi!`, 'love');
    }
  };

  const isFavorite = (id) => favorites.includes(id);

  const favoriteProducts = useMemo(
    () => products.filter((p) => favorites.includes(p.id)),
    [products, favorites]
  );

  const favoritesCount = favoriteProducts.length;

  // Login tekshiruvi: login = salom, parol = 0000
  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (loginInput.trim().toLowerCase() === 'salom' && passwordInput.trim() === '0000') {
      setIsAdmin(true);
      setIsLoginModalOpen(false);
      setIsAdminPanelOpen(true);
      setLoginInput('');
      setPasswordInput('');
      setLoginError('');
      showToast("Xush kelibsiz! Saidqand Admin Paneli ochildi.", "success");
    } else {
      setLoginError("Login yoki parol noto'g'ri! (Login: salom | Parol: 0000)");
      setLoginShake(true);
      setTimeout(() => setLoginShake(false), 500);
    }
  };

  const logoutAdmin = () => {
    setIsAdmin(false);
    setIsAdminPanelOpen(false);
    showToast("Admin panelidan chiqildi", "info");
  };

  // Admin Panel CRUD funksiyalari
  const openAddProductModal = () => {
    setEditingProduct(null);
    setFormState({
      name: '',
      price: '',
      oldPrice: '',
      category: 'Shokoladlar',
      weight: '300 g',
      badge: 'Yangi',
      image: PRESET_IMAGES[0].url,
      description: ''
    });
    setIsFormModalOpen(true);
  };

  const openEditProductModal = (product) => {
    setEditingProduct(product);
    setFormState({
      name: product.name,
      price: String(product.price),
      oldPrice: product.oldPrice ? String(product.oldPrice) : '',
      category: product.category || 'Shokoladlar',
      weight: product.weight || '300 g',
      badge: product.badge || 'Premium',
      image: product.image,
      description: product.description
    });
    setIsFormModalOpen(true);
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.price || !formState.description.trim()) {
      showToast("Iltimos, rasm, nom, narx va opisaniyani to'ldiring!", "error");
      return;
    }

    const numericPrice = Math.max(1000, Number(formState.price));
    const numericOldPrice = formState.oldPrice ? Number(formState.oldPrice) : null;
    const validImage = formState.image.trim() || FALLBACK_IMAGE;

    if (editingProduct) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === editingProduct.id
            ? {
                ...item,
                name: formState.name.trim(),
                price: numericPrice,
                oldPrice: numericOldPrice,
                category: formState.category,
                weight: formState.weight.trim() || '300 g',
                badge: formState.badge.trim() || 'Premium',
                image: validImage,
                description: formState.description.trim()
              }
            : item
        )
      );
      setCart((prev) =>
        prev.map((item) =>
          item.id === editingProduct.id
            ? {
                ...item,
                name: formState.name.trim(),
                price: numericPrice,
                image: validImage
              }
            : item
        )
      );
      showToast(`"${formState.name}" muvaffaqiyatli tahrirlandi!`, "success");
    } else {
      const newProduct = {
        id: Date.now(),
        name: formState.name.trim(),
        price: numericPrice,
        oldPrice: numericOldPrice,
        category: formState.category,
        weight: formState.weight.trim() || '300 g',
        badge: formState.badge.trim() || 'Yangi',
        rating: 5.0,
        reviewsCount: 1,
        image: validImage,
        description: formState.description.trim()
      };
      setProducts((prev) => [newProduct, ...prev]);
      showToast(`"${newProduct.name}" saytga qo'shildi!`, "success");
    }

    setIsFormModalOpen(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (id) => {
    const target = products.find((p) => p.id === id);
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setCart((prev) => prev.filter((c) => c.id !== id));
    setFavorites((prev) => prev.filter((f) => f !== id));
    setDeleteConfirmId(null);
    if (target) {
      showToast(`"${target.name}" o'chirildi`, "info");
    }
  };

  const resetDefaultCatalog = () => {
    setProducts(INITIAL_PRODUCTS);
    showToast("Boshlang'ich katalog tiklandi", "success");
  };

  const filteredAdminProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCat =
        adminCategoryFilter === 'Barchasi' || p.category === adminCategoryFilter;
      const matchesSearch =
        p.name.toLowerCase().includes(adminSearch.toLowerCase()) ||
        p.description.toLowerCase().includes(adminSearch.toLowerCase());
      return matchesCat && matchesSearch;
    });
  }, [products, adminCategoryFilter, adminSearch]);

  const adminStats = useMemo(() => {
    const totalCount = products.length;
    const totalCatalogValue = products.reduce((sum, p) => sum + p.price, 0);
    const avgPrice = totalCount ? Math.round(totalCatalogValue / totalCount) : 0;
    return { totalCount, totalCatalogValue, avgPrice };
  }, [products]);

  // Promo kod
  const handleApplyPromo = () => {
    if (promoCode.trim().toUpperCase() === 'SAIDQAND10') {
      setDiscountApplied(true);
      showToast("SAIDQAND10 promokodi qo'llandi: 10% chegirma!", "success");
    } else {
      showToast("Promokod noto'g'ri. Sinab ko'ring: SAIDQAND10", "error");
    }
  };

  // Buyurtma yuborish
  const handleOrderSubmit = (e) => {
    e.preventDefault();
    if (!customerName.trim() || !customerPhone.trim()) {
      showToast("Ismingiz va telefon raqamingizni kiriting!", "error");
      return;
    }
    setCheckoutSuccess(true);
    clearCart();
    showToast("Buyurtmangiz qabul qilindi! Tez orada bog'lanamiz.", "success");
    setTimeout(() => {
      setCheckoutSuccess(false);
      setIsCartOpen(false);
      setCustomerName('');
      setCustomerPhone('');
      setCustomerAddress('');
    }, 2600);
  };

  const contextValue = {
    products,
    cart,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    cartCount,
    cartTotal,
    isCartOpen,
    setIsCartOpen,
    favorites,
    favoriteProducts,
    toggleFavorite,
    isFavorite,
    favoritesCount,
    isFavOpen,
    setIsFavOpen,
    isAdmin,
    logoutAdmin,
    isLoginModalOpen,
    setIsLoginModalOpen,
    isAdminPanelOpen,
    setIsAdminPanelOpen,
    searchQuery,
    setSearchQuery,
    showToast,
    formatPrice,
    FALLBACK_IMAGE
  };

  return (
    <SaidqandContext.Provider value={contextValue}>
      <ScrollToTop />

      {/* GLOBAL CSS & MOTION ANIMATIONS */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,600;0,700;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

        :root {
          --sq-bg: #fffaf5;
          --sq-surface: #ffffff;
          --sq-cream: #f8efe4;
          --sq-cocoa: #2b1810;
          --sq-cocoa-light: #4a2c1d;
          --sq-gold: #c98a3e;
          --sq-gold-light: #e7b873;
          --sq-berry: #b83358;
          --sq-pistachio: #3d7a5d;
          --sq-text: #24150e;
          --sq-muted: #7a6256;
          --sq-border: rgba(43, 24, 16, 0.1);
          --sq-shadow-sm: 0 6px 20px rgba(43, 24, 16, 0.06);
          --sq-shadow-md: 0 16px 40px rgba(43, 24, 16, 0.12);
          --sq-shadow-lg: 0 28px 70px rgba(43, 24, 16, 0.24);
          --sq-radius: 20px;
          --sq-font-display: 'Cormorant Garamond', Georgia, serif;
          --sq-font-body: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
        }

        * {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        html {
          scroll-behavior: smooth;
        }

        body {
          background-color: var(--sq-bg);
          color: var(--sq-text);
          font-family: var(--sq-font-body);
          line-height: 1.6;
          overflow-x: hidden;
          -webkit-font-smoothing: antialiased;
        }

        .sq-app-shell {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          position: relative;
        }

        .sq-main-content {
          flex: 1;
        }

        /* Keyframes */
        @keyframes sqFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes sqSlideUp {
          from {
            opacity: 0;
            transform: translateY(28px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes sqSlideRight {
          from {
            transform: translateX(100%);
            opacity: 0.5;
          }
          to {
            transform: translateX(0);
            opacity: 1;
          }
        }

        @keyframes sqShake {
          0%, 100% { transform: translateX(0); }
          20% { transform: translateX(-10px); }
          40% { transform: translateX(10px); }
          60% { transform: translateX(-6px); }
          80% { transform: translateX(6px); }
        }

        @keyframes sqToastPop {
          from {
            opacity: 0;
            transform: translateY(20px) scale(0.92);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes sqPulseGlow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(201, 138, 62, 0.35); }
          50% { box-shadow: 0 0 0 10px rgba(201, 138, 62, 0); }
        }

        /* Backdrop & Drawers */
        .sq-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(24, 13, 8, 0.62);
          backdrop-filter: blur(8px);
          z-index: 1100;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 20px;
          animation: sqFadeIn 0.25s ease forwards;
        }

        .sq-drawer-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(24, 13, 8, 0.55);
          backdrop-filter: blur(6px);
          z-index: 1150;
          display: flex;
          justify-content: flex-end;
          animation: sqFadeIn 0.25s ease forwards;
        }

        .sq-drawer {
          width: 100%;
          max-width: 460px;
          height: 100%;
          background: var(--sq-surface);
          display: flex;
          flex-direction: column;
          box-shadow: -18px 0 50px rgba(24, 13, 8, 0.22);
          animation: sqSlideRight 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .sq-drawer-header {
          padding: 22px 24px;
          background: linear-gradient(135deg, var(--sq-cocoa) 0%, #3e2216 100%);
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .sq-drawer-title {
          font-family: var(--sq-font-display);
          font-size: 26px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .sq-close-btn {
          width: 38px;
          height: 38px;
          border-radius: 50%;
          border: 1px solid rgba(255, 255, 255, 0.2);
          background: rgba(255, 255, 255, 0.08);
          color: #fff;
          font-size: 20px;
          cursor: pointer;
          display: grid;
          place-items: center;
          transition: all 0.25s ease;
        }

        .sq-close-btn:hover {
          background: var(--sq-gold);
          border-color: var(--sq-gold);
          transform: rotate(90deg);
        }

        .sq-drawer-body {
          flex: 1;
          overflow-y: auto;
          padding: 20px 24px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .sq-empty-state {
          margin: auto;
          text-align: center;
          padding: 40px 20px;
          color: var(--sq-muted);
        }

        .sq-empty-icon {
          font-size: 54px;
          margin-bottom: 12px;
          display: block;
        }

        .sq-drawer-item {
          display: flex;
          gap: 14px;
          padding: 14px;
          border-radius: 16px;
          background: var(--sq-bg);
          border: 1px solid var(--sq-border);
          align-items: center;
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .sq-drawer-item:hover {
          transform: translateY(-2px);
          box-shadow: var(--sq-shadow-sm);
        }

        .sq-drawer-item img {
          width: 74px;
          height: 74px;
          border-radius: 12px;
          object-fit: cover;
          flex-shrink: 0;
        }

        .sq-drawer-item-info {
          flex: 1;
          min-width: 0;
        }

        .sq-drawer-item-title {
          font-weight: 700;
          font-size: 14.5px;
          color: var(--sq-cocoa);
          margin-bottom: 4px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .sq-drawer-item-price {
          font-weight: 700;
          color: var(--sq-gold);
          font-size: 14px;
        }

        .sq-qty-controls {
          display: flex;
          align-items: center;
          gap: 10px;
          margin-top: 8px;
        }

        .sq-qty-btn {
          width: 28px;
          height: 28px;
          border-radius: 8px;
          border: 1px solid var(--sq-border);
          background: #fff;
          color: var(--sq-cocoa);
          font-weight: 700;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .sq-qty-btn:hover {
          background: var(--sq-cocoa);
          color: #fff;
        }

        .sq-drawer-footer {
          padding: 20px 24px;
          border-top: 1px solid var(--sq-border);
          background: var(--sq-cream);
        }

        .sq-promo-row {
          display: flex;
          gap: 8px;
          margin-bottom: 14px;
        }

        .sq-promo-row input {
          flex: 1;
          padding: 10px 14px;
          border-radius: 12px;
          border: 1px solid var(--sq-border);
          background: #fff;
          font-size: 13px;
          outline: none;
        }

        .sq-promo-row button {
          padding: 10px 16px;
          border-radius: 12px;
          border: none;
          background: var(--sq-cocoa);
          color: #fff;
          font-weight: 600;
          font-size: 13px;
          cursor: pointer;
          transition: 0.2s;
        }

        .sq-promo-row button:hover {
          background: var(--sq-gold);
        }

        .sq-total-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 14px;
          font-size: 16px;
          font-weight: 700;
          color: var(--sq-cocoa);
        }

        .sq-total-amount {
          font-size: 21px;
          color: var(--sq-berry);
          font-weight: 800;
        }

        .sq-checkout-fields {
          display: flex;
          flex-direction: column;
          gap: 8px;
          margin-bottom: 12px;
        }

        .sq-checkout-fields input {
          width: 100%;
          padding: 10px 14px;
          border-radius: 12px;
          border: 1px solid var(--sq-border);
          background: #fff;
          font-size: 13.5px;
          outline: none;
        }

        .sq-checkout-fields input:focus {
          border-color: var(--sq-gold);
        }

        .sq-primary-btn {
          width: 100%;
          padding: 14px 20px;
          border-radius: 14px;
          border: none;
          background: linear-gradient(135deg, var(--sq-gold) 0%, #b37328 100%);
          color: #fff;
          font-weight: 700;
          font-size: 15px;
          cursor: pointer;
          box-shadow: 0 10px 24px rgba(201, 138, 62, 0.35);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .sq-primary-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 14px 30px rgba(201, 138, 62, 0.48);
        }

        /* Login Modal */
        .sq-login-modal {
          width: 100%;
          max-width: 430px;
          background: var(--sq-surface);
          border-radius: 26px;
          overflow: hidden;
          box-shadow: var(--sq-shadow-lg);
          animation: sqSlideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .sq-login-modal.shake {
          animation: sqShake 0.45s ease;
        }

        .sq-login-banner {
          background: linear-gradient(135deg, #2b1810 0%, #562f1e 100%);
          padding: 32px 28px 26px;
          color: #fff;
          position: relative;
          text-align: center;
        }

        .sq-login-badge {
          display: inline-block;
          padding: 5px 14px;
          border-radius: 99px;
          background: rgba(201, 138, 62, 0.22);
          border: 1px solid rgba(231, 184, 115, 0.4);
          color: var(--sq-gold-light);
          font-size: 12px;
          font-weight: 700;
          letter-spacing: 0.8px;
          text-transform: uppercase;
          margin-bottom: 10px;
        }

        .sq-login-banner h2 {
          font-family: var(--sq-font-display);
          font-size: 32px;
          font-weight: 700;
          margin-bottom: 6px;
        }

        .sq-login-banner p {
          font-size: 13.5px;
          color: rgba(255, 255, 255, 0.78);
        }

        .sq-login-form {
          padding: 26px 28px 30px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .sq-field-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .sq-field-group label {
          font-size: 13px;
          font-weight: 700;
          color: var(--sq-cocoa);
        }

        .sq-input-wrap {
          position: relative;
          display: flex;
          align-items: center;
        }

        .sq-input {
          width: 100%;
          padding: 13px 16px;
          border-radius: 14px;
          border: 1.5px solid var(--sq-border);
          background: var(--sq-bg);
          font-family: var(--sq-font-body);
          font-size: 14.5px;
          color: var(--sq-text);
          outline: none;
          transition: all 0.25s ease;
        }

        .sq-input:focus {
          border-color: var(--sq-gold);
          background: #fff;
          box-shadow: 0 0 0 4px rgba(201, 138, 62, 0.14);
        }

        .sq-pass-toggle {
          position: absolute;
          right: 12px;
          background: none;
          border: none;
          color: var(--sq-muted);
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
        }

        .sq-error-box {
          padding: 10px 14px;
          border-radius: 12px;
          background: rgba(184, 51, 88, 0.1);
          border: 1px solid rgba(184, 51, 88, 0.3);
          color: var(--sq-berry);
          font-size: 13px;
          font-weight: 600;
        }

        .sq-hint-pill {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 14px;
          border-radius: 12px;
          background: var(--sq-cream);
          font-size: 12.5px;
          color: var(--sq-cocoa-light);
        }

        .sq-autofill-btn {
          background: var(--sq-cocoa);
          color: #fff;
          border: none;
          padding: 5px 10px;
          border-radius: 8px;
          font-size: 11.5px;
          font-weight: 600;
          cursor: pointer;
        }

        /* ADMIN PANEL MODAL */
        .sq-admin-modal {
          width: 100%;
          max-width: 1220px;
          max-height: 92vh;
          background: var(--sq-bg);
          border-radius: 28px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: var(--sq-shadow-lg);
          border: 1px solid rgba(231, 184, 115, 0.3);
          animation: sqSlideUp 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .sq-admin-topbar {
          background: linear-gradient(135deg, #23120b 0%, #442416 100%);
          color: #fff;
          padding: 20px 28px;
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          justify-content: space-between;
          gap: 16px;
        }

        .sq-admin-brand h2 {
          font-family: var(--sq-font-display);
          font-size: 29px;
          font-weight: 700;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .sq-admin-brand p {
          font-size: 13px;
          color: rgba(255, 255, 255, 0.72);
        }

        .sq-admin-actions {
          display: flex;
          align-items: center;
          gap: 10px;
          flex-wrap: wrap;
        }

        .sq-btn-add {
          padding: 11px 20px;
          border-radius: 13px;
          border: none;
          background: linear-gradient(135deg, var(--sq-gold) 0%, #b57326 100%);
          color: #fff;
          font-weight: 700;
          font-size: 14px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          animation: sqPulseGlow 2.4s infinite;
          transition: transform 0.2s ease;
        }

        .sq-btn-add:hover {
          transform: translateY(-2px);
        }

        .sq-btn-secondary {
          padding: 10px 16px;
          border-radius: 13px;
          border: 1px solid rgba(255, 255, 255, 0.22);
          background: rgba(255, 255, 255, 0.08);
          color: #fff;
          font-weight: 600;
          font-size: 13px;
          cursor: pointer;
          transition: 0.2s;
        }

        .sq-btn-secondary:hover {
          background: rgba(255, 255, 255, 0.18);
        }

        .sq-btn-danger {
          padding: 10px 16px;
          border-radius: 13px;
          border: 1px solid rgba(255, 107, 129, 0.4);
          background: rgba(184, 51, 88, 0.25);
          color: #ffd6df;
          font-weight: 600;
          font-size: 13px;
          cursor: pointer;
          transition: 0.2s;
        }

        .sq-btn-danger:hover {
          background: var(--sq-berry);
          color: #fff;
        }

        .sq-admin-body {
          padding: 24px 28px;
          overflow-y: auto;
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 22px;
        }

        .sq-stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
          gap: 16px;
        }

        .sq-stat-card {
          background: #fff;
          padding: 18px 20px;
          border-radius: 18px;
          border: 1px solid var(--sq-border);
          box-shadow: var(--sq-shadow-sm);
          display: flex;
          align-items: center;
          gap: 14px;
        }

        .sq-stat-icon {
          width: 48px;
          height: 48px;
          border-radius: 14px;
          background: var(--sq-cream);
          display: grid;
          place-items: center;
          font-size: 22px;
        }

        .sq-stat-label {
          font-size: 12.5px;
          color: var(--sq-muted);
          font-weight: 600;
        }

        .sq-stat-val {
          font-size: 20px;
          font-weight: 800;
          color: var(--sq-cocoa);
        }

        .sq-admin-toolbar {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          align-items: center;
          justify-content: space-between;
          background: #fff;
          padding: 14px 18px;
          border-radius: 18px;
          border: 1px solid var(--sq-border);
        }

        .sq-admin-search {
          flex: 1;
          min-width: 240px;
          padding: 10px 16px;
          border-radius: 12px;
          border: 1px solid var(--sq-border);
          background: var(--sq-bg);
          font-size: 14px;
          outline: none;
        }

        .sq-admin-cats {
          display: flex;
          gap: 8px;
          flex-wrap: wrap;
        }

        .sq-cat-chip {
          padding: 7px 14px;
          border-radius: 99px;
          border: 1px solid var(--sq-border);
          background: var(--sq-bg);
          font-size: 12.5px;
          font-weight: 600;
          color: var(--sq-cocoa);
          cursor: pointer;
          transition: 0.2s;
        }

        .sq-cat-chip.active,
        .sq-cat-chip:hover {
          background: var(--sq-cocoa);
          color: #fff;
          border-color: var(--sq-cocoa);
        }

        .sq-admin-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(310px, 1fr));
          gap: 18px;
        }

        .sq-admin-card {
          background: #fff;
          border-radius: 20px;
          border: 1px solid var(--sq-border);
          overflow: hidden;
          display: flex;
          flex-direction: column;
          box-shadow: var(--sq-shadow-sm);
          transition: transform 0.25s ease, box-shadow 0.25s ease;
        }

        .sq-admin-card:hover {
          transform: translateY(-4px);
          box-shadow: var(--sq-shadow-md);
        }

        .sq-admin-card-img {
          position: relative;
          height: 175px;
          overflow: hidden;
          background: var(--sq-cream);
        }

        .sq-admin-card-img img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .sq-admin-card-badge {
          position: absolute;
          top: 12px;
          left: 12px;
          padding: 4px 12px;
          border-radius: 99px;
          background: rgba(43, 24, 16, 0.85);
          color: var(--sq-gold-light);
          font-size: 11.5px;
          font-weight: 700;
        }

        .sq-admin-card-body {
          padding: 16px 18px;
          flex: 1;
          display: flex;
          flex-direction: column;
        }

        .sq-admin-card-cat {
          font-size: 11.5px;
          font-weight: 700;
          color: var(--sq-gold);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .sq-admin-card-title {
          font-size: 16.5px;
          font-weight: 700;
          color: var(--sq-cocoa);
          margin: 4px 0 6px;
        }

        .sq-admin-card-desc {
          font-size: 13px;
          color: var(--sq-muted);
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
          margin-bottom: 14px;
          flex: 1;
        }

        .sq-admin-card-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 12px;
          border-top: 1px solid var(--sq-border);
          gap: 8px;
        }

        .sq-admin-price {
          font-weight: 800;
          font-size: 15.5px;
          color: var(--sq-cocoa);
        }

        .sq-card-btns {
          display: flex;
          gap: 8px;
        }

        .sq-edit-btn {
          padding: 7px 13px;
          border-radius: 10px;
          border: 1px solid rgba(61, 122, 93, 0.3);
          background: rgba(61, 122, 93, 0.1);
          color: var(--sq-pistachio);
          font-weight: 700;
          font-size: 12.5px;
          cursor: pointer;
          transition: 0.2s;
        }

        .sq-edit-btn:hover {
          background: var(--sq-pistachio);
          color: #fff;
        }

        .sq-del-btn {
          padding: 7px 13px;
          border-radius: 10px;
          border: 1px solid rgba(184, 51, 88, 0.3);
          background: rgba(184, 51, 88, 0.1);
          color: var(--sq-berry);
          font-weight: 700;
          font-size: 12.5px;
          cursor: pointer;
          transition: 0.2s;
        }

        .sq-del-btn:hover {
          background: var(--sq-berry);
          color: #fff;
        }

        /* Add / Edit Product Sub-Modal */
        .sq-form-modal {
          width: 100%;
          max-width: 680px;
          max-height: 90vh;
          overflow-y: auto;
          background: #fff;
          border-radius: 26px;
          padding: 28px;
          box-shadow: var(--sq-shadow-lg);
          animation: sqSlideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .sq-form-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
          padding-bottom: 14px;
          border-bottom: 1px solid var(--sq-border);
        }

        .sq-form-header h3 {
          font-family: var(--sq-font-display);
          font-size: 28px;
          color: var(--sq-cocoa);
        }

        .sq-form-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 14px;
        }

        .sq-form-full {
          grid-column: 1 / -1;
        }

        .sq-textarea {
          width: 100%;
          min-height: 92px;
          padding: 12px 15px;
          border-radius: 14px;
          border: 1.5px solid var(--sq-border);
          background: var(--sq-bg);
          font-family: var(--sq-font-body);
          font-size: 14px;
          resize: vertical;
          outline: none;
        }

        .sq-textarea:focus {
          border-color: var(--sq-gold);
          background: #fff;
        }

        .sq-preview-box {
          display: flex;
          align-items: center;
          gap: 16px;
          padding: 12px;
          border-radius: 16px;
          background: var(--sq-bg);
          border: 1px dashed var(--sq-gold);
          margin-top: 6px;
        }

        .sq-preview-box img {
          width: 82px;
          height: 82px;
          border-radius: 12px;
          object-fit: cover;
        }

        .sq-preset-list {
          display: flex;
          flex-wrap: wrap;
          gap: 6px;
          margin-top: 6px;
        }

        .sq-preset-chip {
          padding: 5px 10px;
          border-radius: 8px;
          border: 1px solid var(--sq-border);
          background: #fff;
          font-size: 11.5px;
          font-weight: 600;
          color: var(--sq-cocoa);
          cursor: pointer;
          transition: 0.2s;
        }

        .sq-preset-chip:hover {
          background: var(--sq-gold);
          color: #fff;
          border-color: var(--sq-gold);
        }

        /* Toast Container */
        .sq-toast-stack {
          position: fixed;
          bottom: 24px;
          right: 24px;
          z-index: 1500;
          display: flex;
          flex-direction: column;
          gap: 10px;
          max-width: 360px;
          pointer-events: none;
        }

        .sq-toast {
          pointer-events: auto;
          padding: 14px 18px;
          border-radius: 16px;
          background: var(--sq-cocoa);
          color: #fff;
          font-size: 13.5px;
          font-weight: 600;
          box-shadow: 0 14px 35px rgba(24, 13, 8, 0.28);
          border-left: 4px solid var(--sq-gold);
          display: flex;
          align-items: center;
          gap: 10px;
          animation: sqToastPop 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .sq-toast.love {
          border-left-color: var(--sq-berry);
        }

        .sq-toast.error {
          background: #69192f;
          border-left-color: #ff7a9e;
        }

        @media (max-width: 680px) {
          .sq-form-grid {
            grid-template-columns: 1fr;
          }
          .sq-admin-topbar {
            padding: 16px 18px;
          }
          .sq-admin-body {
            padding: 16px 18px;
          }
        }
      `}</style>

      <div className="sq-app-shell">
        <Head />

        <main className="sq-main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/qand" element={<Qand />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />

        {/* KARZINKA (SHOPPING CART) DRAWER */}
        {isCartOpen && (
          <div className="sq-drawer-backdrop" onClick={() => setIsCartOpen(false)}>
            <div className="sq-drawer" onClick={(e) => e.stopPropagation()}>
              <div className="sq-drawer-header">
                <div className="sq-drawer-title">
                  <span>🛍️</span>
                  <span>Karzinka ({cartCount})</span>
                </div>
                <button
                  className="sq-close-btn"
                  onClick={() => setIsCartOpen(false)}
                  aria-label="Yopish"
                >
                  ×
                </button>
              </div>

              <div className="sq-drawer-body">
                {checkoutSuccess ? (
                  <div className="sq-empty-state">
                    <span className="sq-empty-icon">🎉</span>
                    <h3 style={{ color: 'var(--sq-cocoa)', marginBottom: 8 }}>
                      Buyurtmangiz muvaffaqiyatli qabul qilindi!
                    </h3>
                    <p>
                      Saidqand menejerlari tez orada siz bilan bog‘lanib, shirinliklarni yetkazib berishadi.
                    </p>
                  </div>
                ) : cart.length === 0 ? (
                  <div className="sq-empty-state">
                    <span className="sq-empty-icon">🍫</span>
                    <h3 style={{ color: 'var(--sq-cocoa)', marginBottom: 6 }}>
                      Karzinkangiz hozircha bo‘sh
                    </h3>
                    <p>
                      Katalogimizdagi eng sara shokolad, paxlava va tortlardan tanlab qo‘shing!
                    </p>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="sq-drawer-item">
                      <img
                        src={item.image}
                        alt={item.name}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                      />
                      <div className="sq-drawer-item-info">
                        <div className="sq-drawer-item-title">{item.name}</div>
                        <div className="sq-drawer-item-price">
                          {formatPrice(item.price * item.qty)}
                        </div>
                        <div className="sq-qty-controls">
                          <button
                            className="sq-qty-btn"
                            onClick={() => updateCartQty(item.id, -1)}
                          >
                            −
                          </button>
                          <span style={{ fontWeight: 700, fontSize: 14 }}>{item.qty}</span>
                          <button
                            className="sq-qty-btn"
                            onClick={() => updateCartQty(item.id, 1)}
                          >
                            +
                          </button>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            style={{
                              marginLeft: 'auto',
                              background: 'none',
                              border: 'none',
                              color: 'var(--sq-berry)',
                              fontSize: 12.5,
                              fontWeight: 700,
                              cursor: 'pointer'
                            }}
                          >
                            O‘chirish
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && !checkoutSuccess && (
                <div className="sq-drawer-footer">
                  <div className="sq-promo-row">
                    <input
                      type="text"
                      placeholder="Promokod: SAIDQAND10"
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value)}
                    />
                    <button type="button" onClick={handleApplyPromo}>
                      Qo‘llash
                    </button>
                  </div>

                  <div className="sq-total-row">
                    <span>Jami to‘lov:</span>
                    <span className="sq-total-amount">{formatPrice(cartTotal)}</span>
                  </div>

                  <form className="sq-checkout-fields" onSubmit={handleOrderSubmit}>
                    <input
                      type="text"
                      placeholder="Ismingiz *"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      required
                    />
                    <input
                      type="tel"
                      placeholder="Telefon raqamingiz (+998...) *"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      required
                    />
                    <input
                      type="text"
                      placeholder="Yetkazib berish manzili"
                      value={customerAddress}
                      onChange={(e) => setCustomerAddress(e.target.value)}
                    />
                    <button type="submit" className="sq-primary-btn">
                      Buyurtmani rasmiylashtirish
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        )}

        {/* SEVIMLILAR (FAVORITES) DRAWER */}
        {isFavOpen && (
          <div className="sq-drawer-backdrop" onClick={() => setIsFavOpen(false)}>
            <div className="sq-drawer" onClick={(e) => e.stopPropagation()}>
              <div className="sq-drawer-header">
                <div className="sq-drawer-title">
                  <span>❤️</span>
                  <span>Sevimlilar ({favoritesCount})</span>
                </div>
                <button
                  className="sq-close-btn"
                  onClick={() => setIsFavOpen(false)}
                  aria-label="Yopish"
                >
                  ×
                </button>
              </div>

              <div className="sq-drawer-body">
                {favoriteProducts.length === 0 ? (
                  <div className="sq-empty-state">
                    <span className="sq-empty-icon">💝</span>
                    <h3 style={{ color: 'var(--sq-cocoa)', marginBottom: 6 }}>
                      Sevimlilar ro‘yxati bo‘sh
                    </h3>
                    <p>
                      Yoqtirgan shirinliklaringizdagi yurakcha tugmasini bosib saqlab qo‘ying.
                    </p>
                  </div>
                ) : (
                  favoriteProducts.map((item) => (
                    <div key={item.id} className="sq-drawer-item">
                      <img
                        src={item.image}
                        alt={item.name}
                        onError={(e) => {
                          e.currentTarget.src = FALLBACK_IMAGE;
                        }}
                      />
                      <div className="sq-drawer-item-info">
                        <div className="sq-drawer-item-title">{item.name}</div>
                        <div className="sq-drawer-item-price">{formatPrice(item.price)}</div>
                        <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>
                          <button
                            onClick={() => addToCart(item, 1)}
                            style={{
                              padding: '6px 12px',
                              borderRadius: 9,
                              border: 'none',
                              background: 'var(--sq-cocoa)',
                              color: '#fff',
                              fontSize: 12,
                              fontWeight: 700,
                              cursor: 'pointer'
                            }}
                          >
                            + Karzinkaga
                          </button>
                          <button
                            onClick={() => toggleFavorite(item)}
                            style={{
                              padding: '6px 10px',
                              borderRadius: 9,
                              border: '1px solid var(--sq-border)',
                              background: '#fff',
                              color: 'var(--sq-berry)',
                              fontSize: 12,
                              fontWeight: 700,
                              cursor: 'pointer'
                            }}
                          >
                            O‘chirish
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* LOGIN MODAL (Login: salom, Parol: 0000) */}
        {isLoginModalOpen && (
          <div className="sq-backdrop" onClick={() => setIsLoginModalOpen(false)}>
            <div
              className={`sq-login-modal ${loginShake ? 'shake' : ''}`}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="sq-login-banner">
                <button
                  className="sq-close-btn"
                  onClick={() => setIsLoginModalOpen(false)}
                  style={{ position: 'absolute', top: 16, right: 16 }}
                  aria-label="Yopish"
                >
                  ×
                </button>
                <span className="sq-login-badge">Saidqand Boshqaruv</span>
                <h2>Admin Kirish</h2>
                <p>Do‘kon mahsulotlarini boshqarish uchun tizimga kiring</p>
              </div>

              <form className="sq-login-form" onSubmit={handleLoginSubmit}>
                <div className="sq-field-group">
                  <label>Login</label>
                  <input
                    type="text"
                    className="sq-input"
                    placeholder="Loginni kiriting..."
                    value={loginInput}
                    onChange={(e) => {
                      setLoginInput(e.target.value);
                      setLoginError('');
                    }}
                    autoFocus
                  />
                </div>

                <div className="sq-field-group">
                  <label>Parol</label>
                  <div className="sq-input-wrap">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      className="sq-input"
                      placeholder="Parolni kiriting..."
                      value={passwordInput}
                      onChange={(e) => {
                        setPasswordInput(e.target.value);
                        setLoginError('');
                      }}
                    />
                    <button
                      type="button"
                      className="sq-pass-toggle"
                      onClick={() => setShowPassword((prev) => !prev)}
                    >
                      {showPassword ? 'Yashirish' : 'Ko‘rish'}
                    </button>
                  </div>
                </div>

                {loginError && <div className="sq-error-box">{loginError}</div>}

                <div className="sq-hint-pill">
                  <span>
                    Login: <b>salom</b> | Parol: <b>0000</b>
                  </span>
                  <button
                    type="button"
                    className="sq-autofill-btn"
                    onClick={() => {
                      setLoginInput('salom');
                      setPasswordInput('0000');
                      setLoginError('');
                    }}
                  >
                    Tez to‘ldirish
                  </button>
                </div>

                <button type="submit" className="sq-primary-btn">
                  Kirish va Admin Panelni ochish
                </button>
              </form>
            </div>
          </div>
        )}

        {/* HAQIQIY CHIROYLI ADMIN PANEL */}
        {isAdmin && isAdminPanelOpen && (
          <div className="sq-backdrop" onClick={() => setIsAdminPanelOpen(false)}>
            <div className="sq-admin-modal" onClick={(e) => e.stopPropagation()}>
              <div className="sq-admin-topbar">
                <div className="sq-admin-brand">
                  <h2>👑 Saidqand Admin Panel</h2>
                  <p>Mahsulotlarni qo‘shish, tahrirlash va o‘chirish boshqaruv markazi</p>
                </div>

                <div className="sq-admin-actions">
                  <button className="sq-btn-add" onClick={openAddProductModal}>
                    <span>+</span>
                    <span>Yangi mahsulot qo‘shish</span>
                  </button>
                  <button className="sq-btn-secondary" onClick={resetDefaultCatalog}>
                    Katalogni tiklash
                  </button>
                  <button className="sq-btn-danger" onClick={logoutAdmin}>
                    Chiqish
                  </button>
                  <button
                    className="sq-close-btn"
                    onClick={() => setIsAdminPanelOpen(false)}
                    aria-label="Yopish"
                  >
                    ×
                  </button>
                </div>
              </div>

              <div className="sq-admin-body">
                {/* Statistika kartalari */}
                <div className="sq-stats-grid">
                  <div className="sq-stat-card">
                    <div className="sq-stat-icon">🍰</div>
                    <div>
                      <div className="sq-stat-label">Jami shirinliklar</div>
                      <div className="sq-stat-val">{adminStats.totalCount} ta</div>
                    </div>
                  </div>
                  <div className="sq-stat-card">
                    <div className="sq-stat-icon">💰</div>
                    <div>
                      <div className="sq-stat-label">O‘rtacha narx</div>
                      <div className="sq-stat-val">{formatPrice(adminStats.avgPrice)}</div>
                    </div>
                  </div>
                  <div className="sq-stat-card">
                    <div className="sq-stat-icon">🛍️</div>
                    <div>
                      <div className="sq-stat-label">Karzinkadagi tovarlar</div>
                      <div className="sq-stat-val">{cartCount} dona</div>
                    </div>
                  </div>
                  <div className="sq-stat-card">
                    <div className="sq-stat-icon">❤️</div>
                    <div>
                      <div className="sq-stat-label">Sevimlilarga qo‘shilgan</div>
                      <div className="sq-stat-val">{favoritesCount} ta</div>
                    </div>
                  </div>
                </div>

                {/* Qidiruv va Kategoriya filtri */}
                <div className="sq-admin-toolbar">
                  <input
                    type="text"
                    className="sq-admin-search"
                    placeholder="Mahsulot nomi yoki tavsifi bo‘yicha qidirish..."
                    value={adminSearch}
                    onChange={(e) => setAdminSearch(e.target.value)}
                  />
                  <div className="sq-admin-cats">
                    {['Barchasi', ...CATEGORIES].map((cat) => (
                      <button
                        key={cat}
                        className={`sq-cat-chip ${adminCategoryFilter === cat ? 'active' : ''}`}
                        onClick={() => setAdminCategoryFilter(cat)}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mahsulotlar ro'yxati */}
                <div className="sq-admin-grid">
                  {filteredAdminProducts.map((product) => (
                    <div key={product.id} className="sq-admin-card">
                      <div className="sq-admin-card-img">
                        <img
                          src={product.image}
                          alt={product.name}
                          onError={(e) => {
                            e.currentTarget.src = FALLBACK_IMAGE;
                          }}
                        />
                        {product.badge && (
                          <span className="sq-admin-card-badge">{product.badge}</span>
                        )}
                      </div>
                      <div className="sq-admin-card-body">
                        <span className="sq-admin-card-cat">{product.category}</span>
                        <h4 className="sq-admin-card-title">{product.name}</h4>
                        <p className="sq-admin-card-desc">{product.description}</p>
                        <div className="sq-admin-card-footer">
                          <span className="sq-admin-price">{formatPrice(product.price)}</span>
                          <div className="sq-card-btns">
                            <button
                              className="sq-edit-btn"
                              onClick={() => openEditProductModal(product)}
                            >
                              ✏️ Tahrirlash
                            </button>
                            <button
                              className="sq-del-btn"
                              onClick={() => setDeleteConfirmId(product.id)}
                            >
                              🗑️ O‘chirish
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* MAHSULOT QO'SHISH / TAHRIRLASH MODALI */}
        {isFormModalOpen && (
          <div className="sq-backdrop" style={{ zIndex: 1300 }} onClick={() => setIsFormModalOpen(false)}>
            <div className="sq-form-modal" onClick={(e) => e.stopPropagation()}>
              <div className="sq-form-header">
                <h3>
                  {editingProduct ? "Mahsulotni tahrirlash" : "Yangi shirinlik qo'shish"}
                </h3>
                <button
                  className="sq-close-btn"
                  style={{ background: 'var(--sq-cocoa)' }}
                  onClick={() => setIsFormModalOpen(false)}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="sq-form-grid">
                <div className="sq-field-group sq-form-full">
                  <label>Mahsulot nomi *</label>
                  <input
                    type="text"
                    className="sq-input"
                    placeholder="Masalan: Belgiya Shokoladli Trufel"
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    required
                  />
                </div>

                <div className="sq-field-group">
                  <label>Narxi (so‘mda) *</label>
                  <input
                    type="number"
                    className="sq-input"
                    placeholder="Masalan: 150000"
                    value={formState.price}
                    onChange={(e) => setFormState({ ...formState, price: e.target.value })}
                    required
                  />
                </div>

                <div className="sq-field-group">
                  <label>Eski narxi (ixtiyoriy)</label>
                  <input
                    type="number"
                    className="sq-input"
                    placeholder="Masalan: 185000"
                    value={formState.oldPrice}
                    onChange={(e) => setFormState({ ...formState, oldPrice: e.target.value })}
                  />
                </div>

                <div className="sq-field-group">
                  <label>Kategoriya</label>
                  <select
                    className="sq-input"
                    value={formState.category}
                    onChange={(e) => setFormState({ ...formState, category: e.target.value })}
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sq-field-group">
                  <label>Og‘irligi / Soni</label>
                  <input
                    type="text"
                    className="sq-input"
                    placeholder="Masalan: 400 g"
                    value={formState.weight}
                    onChange={(e) => setFormState({ ...formState, weight: e.target.value })}
                  />
                </div>

                <div className="sq-field-group sq-form-full">
                  <label>Mahsulot rasmi (URL manzili) *</label>
                  <input
                    type="url"
                    className="sq-input"
                    placeholder="https://..."
                    value={formState.image}
                    onChange={(e) => setFormState({ ...formState, image: e.target.value })}
                    required
                  />
                  <div className="sq-preset-list">
                    {PRESET_IMAGES.map((preset) => (
                      <button
                        key={preset.label}
                        type="button"
                        className="sq-preset-chip"
                        onClick={() => setFormState({ ...formState, image: preset.url })}
                      >
                        🖼️ {preset.label}
                      </button>
                    ))}
                  </div>
                  <div className="sq-preview-box">
                    <img
                      src={formState.image || FALLBACK_IMAGE}
                      alt="Oldindan ko'rish"
                      onError={(e) => {
                        e.currentTarget.src = FALLBACK_IMAGE;
                      }}
                    />
                    <div>
                      <strong style={{ color: 'var(--sq-cocoa)', fontSize: 14 }}>
                        Jonli rasm ko‘rinishi
                      </strong>
                      <p style={{ fontSize: 12.5, color: 'var(--sq-muted)' }}>
                        Yuqoridagi tayyor rasmlardan birini tanlashingiz yoki istalgan rasm havolasini joylashingiz mumkin.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="sq-field-group sq-form-full">
                  <label>Mahsulot opisaniyasi (tavsifi) *</label>
                  <textarea
                    className="sq-textarea"
                    placeholder="Mahsulot tarkibi, ta'mi va o'ziga xos xususiyatlari haqida yozing..."
                    value={formState.description}
                    onChange={(e) =>
                      setFormState({ ...formState, description: e.target.value })
                    }
                    required
                  />
                </div>

                <div className="sq-form-full" style={{ display: 'flex', gap: 12, marginTop: 6 }}>
                  <button type="submit" className="sq-primary-btn">
                    {editingProduct ? "O'zgarishlarni saqlash" : "Mahsulotni qo'shish"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* O'CHIRISHNI TASDIQLASH MODALI */}
        {deleteConfirmId && (
          <div className="sq-backdrop" style={{ zIndex: 1350 }} onClick={() => setDeleteConfirmId(null)}>
            <div
              className="sq-login-modal"
              style={{ maxWidth: 400, padding: 28, textAlign: 'center' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div style={{ fontSize: 44, marginBottom: 10 }}>⚠️</div>
              <h3 style={{ fontFamily: 'var(--sq-font-display)', fontSize: 26, marginBottom: 8 }}>
                Mahsulotni o‘chirasizmi?
              </h3>
              <p style={{ fontSize: 14, color: 'var(--sq-muted)', marginBottom: 22 }}>
                Ushbu shirinlik do‘kon katalogidan butunlay o‘chiriladi.
              </p>
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  onClick={() => setDeleteConfirmId(null)}
                  style={{
                    flex: 1,
                    padding: '12px',
                    borderRadius: 12,
                    border: '1px solid var(--sq-border)',
                    background: '#fff',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Bekor qilish
                </button>
                <button
                  onClick={() => handleDeleteProduct(deleteConfirmId)}
                  style={{
                    flex: 1,
                    padding: '12px',
                    borderRadius: 12,
                    border: 'none',
                    background: 'var(--sq-berry)',
                    color: '#fff',
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  Ha, o‘chirish
                </button>
              </div>
            </div>
          </div>
        )}

        {/* TOAST BILDIRISHNOMALAR */}
        <div className="sq-toast-stack">
          {toasts.map((t) => (
            <div key={t.id} className={`sq-toast ${t.type}`}>
              <span>
                {t.type === 'love' ? '❤️' : t.type === 'error' ? '⚠️' : '✨'}
              </span>
              <span>{t.message}</span>
            </div>
          ))}
        </div>
      </div>
    </SaidqandContext.Provider>
  );
}