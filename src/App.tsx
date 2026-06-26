import React, { useState, useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import ProductCard from "./components/ProductCard";
import AuthModal from "./components/AuthModal";
import ProductDetailsModal from "./components/ProductDetailsModal";
import MerchantDashboardView from "./components/MerchantDashboardView";
import AdminPanel from "./components/AdminPanel";
import ProfileView from "./components/ProfileView";
import MessagingView from "./components/MessagingView";
import FavoritesView from "./components/FavoritesView";
import FaqView from "./components/FaqView";
import { Product, User, CartItem } from "./types";
import CartDrawer from "./components/CartDrawer";
import { 
  Sparkles, 
  Compass, 
  AlertCircle, 
  CheckCircle,
  Search,
  X,
  Gamepad2,
  ShoppingBag,
  TrendingUp
} from "lucide-react";

const CATEGORIES = [
  "Jeux Vidéo",
  "Consoles & Accessoires",
  "Vêtements Geek",
  "Figurines & Goodies",
  "Jeux de Société"
];

export default function App() {
  // Authentication & active tab
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState<string>("home"); // 'home' | 'merchant' | 'admin' | 'profile' | 'messages'
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  // Shopping Cart state with standard localStorage persistence
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem("assigame_cart");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Synchronize cart with localStorage
  useEffect(() => {
    localStorage.setItem("assigame_cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // Search & Filters state
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  // Products catalogs state
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Messaging contacts helper
  const [initialContactProduct, setInitialContactProduct] = useState<{
    merchantId: string;
    merchantName: string;
    productId: string;
    productTitle: string;
  } | null>(null);

  // Quick switch role banner message
  const [quickSwitchMsg, setQuickSwitchMsg] = useState("");

  // Favorites state with localStorage persistence
  const [favorites, setFavorites] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem("assigame_favorites");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("assigame_favorites", JSON.stringify(favorites));
  }, [favorites]);

  const handleToggleFavorite = (product: Product) => {
    setFavorites(prev => {
      const exists = prev.find(p => p.id === product.id);
      if (exists) {
        return prev.filter(p => p.id !== product.id);
      }
      return [...prev, product];
    });
  };

  // Fetch product list
  const fetchProducts = async () => {
    setLoading(true);
    try {
      const catParam = selectedCategory !== "all" ? `&category=${encodeURIComponent(selectedCategory)}` : "";
      const searchParam = searchQuery ? `&search=${encodeURIComponent(searchQuery)}` : "";
      const res = await fetch(`/api/products?${catParam}${searchParam}`);
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Error loading products", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [selectedCategory, searchQuery]);

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    if (user.role === "merchant") {
      setActiveTab("merchant");
    } else if (user.role === "admin") {
      setActiveTab("admin");
    } else {
      setActiveTab("home");
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab("home");
    setInitialContactProduct(null);
  };

  const handleBuyTrigger = async (product: Product, quantity: number, paymentMethod: string) => {
    if (!currentUser) {
      setIsAuthOpen(true);
      return;
    }

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          buyerId: currentUser.id,
          quantity,
          paymentMethod
        })
      });

      if (res.ok) {
        fetchProducts(); // Refresh stock in real time
      } else {
        const errorData = await res.json();
        alert(errorData.error || "Une erreur est survenue lors de l'achat.");
      }
    } catch (err) {
      console.error("Error creating order", err);
    }
  };

  const handleAddToCart = (product: Product, quantity: number = 1) => {
    setCartItems(prev => {
      const exists = prev.find(item => item.product.id === product.id);
      if (exists) {
        const newQty = Math.min(exists.quantity + quantity, product.stock);
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: newQty } : item);
      }
      return [...prev, { id: product.id, product, quantity: Math.min(quantity, product.stock) }];
    });
  };

  const handleUpdateCartQuantity = (productId: string, newQty: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.product.id === productId) {
        return { ...item, quantity: Math.min(Math.max(1, newQty), item.product.stock) };
      }
      return item;
    }));
  };

  const handleRemoveCartItem = (productId: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== productId));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleCheckoutCart = async (paymentMethod: string): Promise<boolean> => {
    if (!currentUser) {
      setIsAuthOpen(true);
      return false;
    }

    try {
      // Create real orders sequentially for all items in the cart
      for (const item of cartItems) {
        await fetch("/api/orders", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            productId: item.product.id,
            buyerId: currentUser.id,
            quantity: item.quantity,
            paymentMethod
          })
        });
      }
      // Refresh real-time stocks in catalog, empty the cart
      fetchProducts();
      setCartItems([]);
      return true;
    } catch (err) {
      console.error("Error during checkout", err);
      return false;
    }
  };

  const handleContactTrigger = (product: Product) => {
    // Generate direct WhatsApp link for user request with encoded product information
    const customMessage = `Bonjour ASSIGAME, je suis très intéressé par l'article "${product.title}" (${product.price.toLocaleString("fr-FR")} FCFA) publié sur votre plateforme. Est-il disponible ?`;
    const encodedMessage = encodeURIComponent(customMessage);
    const whatsappUrl = `https://wa.me/22897458140?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  };

  // Mock Switcher helper to easily let testers log in without entering new credentials
  const handleQuickLogin = async (role: "visitor" | "merchant" | "admin") => {
    let email = "buyer_lucas@gmail.com"; // default visitor
    if (role === "merchant") {
      email = "retro_shop@assigame.com";
    } else if (role === "admin") {
      email = "admin@assigame.com";
    }

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email })
      });
      const data = await response.json();
      if (response.ok && data.success) {
        setCurrentUser(data.user);
        setActiveTab(role === "merchant" ? "merchant" : role === "admin" ? "admin" : "home");
        setQuickSwitchMsg(`Connecté en tant que ${role === "admin" ? "Administrateur" : role === "merchant" ? "Commerçant Pro" : "Acheteur (Lucas)"} !`);
        setTimeout(() => setQuickSwitchMsg(""), 3000);
      }
    } catch (err) {
      console.error("Quick Switch failed", err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans selection:bg-brand-light selection:text-brand-dark">
      
      {/* Header component */}
      <Header
        currentUser={currentUser}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        onOpenAuth={() => setIsAuthOpen(true)}
        onLogout={handleLogout}
        categories={CATEGORIES}
        cartCount={cartItems.reduce((acc, item) => acc + item.quantity, 0)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Quick feedback message */}
      {quickSwitchMsg && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
          <div className="p-3 bg-brand/10 border border-brand/20 text-brand rounded-xl text-xs font-extrabold shadow-sm animate-bounce flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-brand shrink-0" />
            {quickSwitchMsg}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* TAB 1: Home View */}
        {activeTab === "home" && (
          <div className="space-y-8 animate-fade-in">
            {/* Hero */}
            <Hero 
              onSellClick={() => {
                if (!currentUser) {
                  setIsAuthOpen(true);
                } else if (currentUser.role === "merchant") {
                  setActiveTab("merchant");
                } else {
                  alert("Pour vendre un article, veuillez modifier votre profil pour devenir commerçant.");
                  setActiveTab("profile");
                }
              }}
              isMerchant={currentUser?.role === "merchant"}
              onFaqClick={() => setActiveTab("faq")}
            />

            {/* Inline Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Search className="h-4 w-4 text-brand/70" />
              </div>
              <input
                type="text"
                placeholder="Rechercher jeux, consoles, figurines, goodies..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-10 pr-10 py-3 border border-gray-200 rounded-2xl bg-white text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand text-sm shadow-sm transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category title + result count */}
            <div className="flex items-center justify-between pb-2 border-b border-gray-200">
              <div className="space-y-0.5">
                <h2 className="text-lg font-black text-gray-900 tracking-wide flex items-center gap-2">
                  <Compass className="w-5 h-5 text-brand" />
                  {searchQuery
                    ? `Résultats pour "${searchQuery}"`
                    : selectedCategory === "all"
                    ? "Annonces Récentes"
                    : selectedCategory}
                </h2>
                <p className="text-xs text-gray-400">Dénichez des pièces uniques auprès de vendeurs passionnés en Francs CFA.</p>
              </div>
              <span className="text-xs font-bold text-teal-300 bg-dark-light border border-brand/15 px-2.5 py-1 rounded-md">
                {products.length} résultat{products.length !== 1 ? "s" : ""}
              </span>
            </div>

            {/* Loading / Empty / Products Grid */}
            {loading ? (
              <div className="py-24 text-center">
                <span className="inline-block w-8 h-8 border-4 border-brand border-t-transparent rounded-full animate-spin" />
                <p className="text-sm text-gray-500 mt-3 font-semibold">Mise à jour du catalogue...</p>
              </div>
            ) : products.length === 0 ? (
              <div className="py-20 text-center bg-white rounded-3xl border border-gray-150 p-6 space-y-3">
                <AlertCircle className="w-12 h-12 text-gray-300 mx-auto" />
                <h4 className="font-extrabold text-gray-700 text-sm">Aucun produit ne correspond à vos critères</h4>
                <p className="text-xs text-gray-400 max-w-md mx-auto">
                  Essayez de modifier votre recherche ou de sélectionner une autre catégorie.
                </p>
                <button
                  onClick={() => { setSelectedCategory("all"); setSearchQuery(""); }}
                  className="px-4 py-2 bg-brand hover:bg-brand-hover text-white rounded-lg text-xs font-bold cursor-pointer transition-colors"
                >
                  Réinitialiser les filtres
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {products.map((product) => (
                  <div 
                    key={product.id}
                    className="cursor-pointer"
                    onClick={() => setSelectedProduct(product)}
                  >
                    <ProductCard
                      product={product}
                      currentUser={currentUser}
                      onBuy={(p) => setSelectedProduct(p)}
                      onContact={handleContactTrigger}
                      onAddToCart={handleAddToCart}
                      isFavorite={favorites.some(f => f.id === product.id)}
                      onToggleFavorite={handleToggleFavorite}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: Merchant Dashboard */}
        {activeTab === "merchant" && currentUser && (
          <MerchantDashboardView
            currentUser={currentUser}
            onRefreshProducts={fetchProducts}
            categories={CATEGORIES}
          />
        )}

        {/* TAB 3: Admin Panel */}
        {activeTab === "admin" && currentUser?.role === "admin" && (
          <AdminPanel />
        )}

        {/* TAB 4: User Profile */}
        {activeTab === "profile" && currentUser && (
          <ProfileView
            currentUser={currentUser}
            onUpdateUser={(updated) => setCurrentUser(updated)}
          />
        )}

        {/* TAB 5: Messaging */}
        {activeTab === "messages" && currentUser && (
          <MessagingView
            currentUser={currentUser}
            initialProductContact={initialContactProduct}
          />
        )}

        {/* TAB 6: Favorites */}
        {activeTab === "favorites" && (
          <FavoritesView
            favorites={favorites}
            currentUser={currentUser}
            onRemoveFavorite={handleToggleFavorite}
            onBuy={(p) => setSelectedProduct(p)}
            onContact={handleContactTrigger}
            onAddToCart={handleAddToCart}
            onGoHome={() => setActiveTab("home")}
          />
        )}

        {/* TAB 7: FAQ & Aide */}
        {activeTab === "faq" && (
          <FaqView onContact={() => setIsAuthOpen(true)} />
        )}

      </main>

      {/* Rich Footer */}
      <footer className="bg-dark border-t border-brand/20 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

            {/* Brand column */}
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-gradient-to-tr from-brand to-brand-hover rounded-xl">
                  <ShoppingBag className="w-5 h-5 text-brand-light" />
                </div>
                <span className="text-xl font-black tracking-widest bg-gradient-to-r from-teal-300 to-teal-100 bg-clip-text text-transparent">
                  ASSI<span className="text-white font-medium">GAME</span>
                </span>
              </div>
              <p className="text-sm text-gray-400 leading-relaxed max-w-sm">
                Le vide-grenier du jeu vidéo et de la culture geek en Afrique de l'Ouest. Achetez et vendez en <span className="text-teal-400 font-bold">Francs CFA (FCFA)</span> en toute simplicité.
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-500">
                <TrendingUp className="w-3.5 h-3.5 text-teal-400" />
                <span>Transactions instantanées et sécurisées</span>
              </div>
            </div>

            {/* Navigation column */}
            <div className="space-y-4">
              <h4 className="text-xs font-black uppercase tracking-widest text-teal-300">Navigation</h4>
              <ul className="space-y-2">
                {[
                  { label: "Accueil", tab: "home" },
                  { label: "Mes Favoris", tab: "favorites" },
                  { label: "FAQ & Aide", tab: "faq" },
                  { label: "Mon Profil", tab: "profile" },
                ].map(link => (
                  <li key={link.tab}>
                    <button
                      onClick={() => setActiveTab(link.tab)}
                      className="text-sm text-gray-400 hover:text-teal-300 transition-colors cursor-pointer text-left"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact column */}
            <div className="space-y-4">
              <h4 className="text-xs font-black uppercase tracking-widest text-teal-300">Contact</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <a
                    href="https://wa.me/22897458140"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-teal-300 transition-colors flex items-center gap-2"
                  >
                    <svg className="w-3.5 h-3.5 text-emerald-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                    WhatsApp Support
                  </a>
                </li>
                <li className="text-gray-500 text-xs">Lun–Ven · 8h–18h (GMT+0)</li>
              </ul>
            </div>

          </div>

          {/* Bottom bar */}
          <div className="mt-10 pt-6 border-t border-brand/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-gray-600">
            <span>© 2026 ASSIGAME · Tous droits réservés</span>
            <span className="text-gray-700">Inspiré de Vinted · Stock temps réel · Paiements en FCFA</span>
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onLoginSuccess={handleLoginSuccess}
      />

      {/* Product Details Modal */}
      <ProductDetailsModal
        product={selectedProduct}
        isOpen={selectedProduct !== null}
        currentUser={currentUser}
        onClose={() => setSelectedProduct(null)}
        onBuy={handleBuyTrigger}
        onContact={handleContactTrigger}
        onAddToCart={handleAddToCart}
      />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
        onCheckout={handleCheckoutCart}
        currentUser={currentUser}
        onOpenAuth={() => {
          setIsCartOpen(false);
          setIsAuthOpen(true);
        }}
      />

    </div>
  );
}
