import React, { useState } from "react";
import { 
  ShoppingBag, 
  MessageSquare, 
  User as UserIcon, 
  ShieldAlert, 
  PlusCircle, 
  LogIn, 
  LogOut,
  Sparkles,
  Menu,
  X,
  Heart,
  HelpCircle
} from "lucide-react";
import { User } from "../types";

interface HeaderProps {
  currentUser: User | null;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  onOpenAuth: () => void;
  onLogout: () => void;
  categories: string[];
  cartCount: number;
  onOpenCart: () => void;
}

export default function Header({
  currentUser,
  activeTab,
  setActiveTab,
  selectedCategory,
  setSelectedCategory,
  onOpenAuth,
  onLogout,
  categories,
  cartCount,
  onOpenCart
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-dark text-white border-b border-brand/20 shadow-lg">
      {/* Top Main Nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between py-3 md:py-0 md:h-16 gap-3 md:gap-4">
          
          {/* Logo & Mobile Action Bar Row */}
          <div className="flex items-center justify-between w-full md:w-auto gap-4">
            {/* Logo with teal icon & luxurious text */}
            <div 
              onClick={() => { setActiveTab("home"); setSelectedCategory("all"); setIsMobileMenuOpen(false); }}
              className="flex items-center gap-2 cursor-pointer group shrink-0"
            >
              <div className="p-1.5 sm:p-2 bg-gradient-to-tr from-brand to-brand-hover rounded-xl text-white border border-brand/30 transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_15px_rgba(7,99,98,0.4)]">
                <ShoppingBag className="w-5 h-5 sm:w-6 sm:h-6 text-brand-light" />
              </div>
              <span className="text-lg sm:text-2xl font-black tracking-widest bg-gradient-to-r from-teal-300 via-brand-light to-teal-100 bg-clip-text text-transparent font-sans">
                ASSI<span className="text-white font-medium">GAME</span>
              </span>
            </div>

            {/* Mobile/Tablet Controls */}
            <div className="flex md:hidden items-center gap-1.5 sm:gap-2">
              {/* Shopping Cart Button for Mobile */}
              <button
                onClick={onOpenCart}
                className="relative p-1.5 text-gray-300 hover:text-white hover:bg-dark-light rounded-full transition-all cursor-pointer"
                title="Mon Panier"
              >
                <ShoppingBag className="w-5 h-5 text-teal-400" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-red-500 text-[9px] font-black text-white ring-2 ring-dark animate-pulse">
                    {cartCount}
                  </span>
                )}
              </button>

              {currentUser && (
                <button
                  onClick={() => { setActiveTab("messages"); setIsMobileMenuOpen(false); }}
                  className={`relative p-1.5 rounded-full transition-all cursor-pointer ${
                    activeTab === "messages"
                      ? "text-teal-400 bg-brand/10"
                      : "text-gray-300 hover:text-white"
                  }`}
                  title="Messages"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span className="absolute top-1 right-1 block h-1.5 w-1.5 rounded-full bg-brand ring-2 ring-dark animate-pulse" />
                </button>
              )}

              {/* Hamburger Menu Toggle Button */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="p-1.5 text-gray-300 hover:text-white hover:bg-dark-light rounded-lg transition-colors cursor-pointer"
                aria-label="Menu principal"
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6 text-teal-400 animate-fade-in" />
                ) : (
                  <Menu className="w-6 h-6 animate-fade-in" />
                )}
              </button>
            </div>
          </div>

          {/* Desktop Navigation Links in place of search bar */}
          <nav className="hidden md:flex items-center gap-6">
            <button
              onClick={() => { setActiveTab("home"); setSelectedCategory("all"); }}
              className={`text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer pb-1 border-b-2 ${
                activeTab === "home"
                  ? "text-teal-300 border-teal-300"
                  : "text-gray-400 border-transparent hover:text-white hover:border-gray-500"
              }`}
            >
              Accueil
            </button>

            <button
              onClick={() => setActiveTab("favorites")}
              className={`text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer pb-1 border-b-2 ${
                activeTab === "favorites"
                  ? "text-teal-300 border-teal-300"
                  : "text-gray-400 border-transparent hover:text-white hover:border-gray-500"
              }`}
            >
              Favoris
            </button>

            <button
              onClick={() => setActiveTab("faq")}
              className={`text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer pb-1 border-b-2 ${
                activeTab === "faq"
                  ? "text-teal-300 border-teal-300"
                  : "text-gray-400 border-transparent hover:text-white hover:border-gray-500"
              }`}
            >
              FAQ & Aide
            </button>
            
            {currentUser && (
              <>
                <button
                  onClick={() => setActiveTab("messages")}
                  className={`text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer pb-1 border-b-2 relative ${
                    activeTab === "messages"
                      ? "text-teal-300 border-teal-300"
                      : "text-gray-400 border-transparent hover:text-white hover:border-gray-500"
                  }`}
                >
                  Messages
                </button>

                {currentUser.role === "merchant" && (
                  <button
                    onClick={() => setActiveTab("merchant")}
                    className={`text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer pb-1 border-b-2 ${
                      activeTab === "merchant"
                        ? "text-teal-300 border-teal-300"
                        : "text-gray-400 border-transparent hover:text-white hover:border-gray-500"
                    }`}
                  >
                    Espace Vendeur
                  </button>
                )}

                {currentUser.role === "admin" && (
                  <button
                    onClick={() => setActiveTab("admin")}
                    className={`text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer pb-1 border-b-2 ${
                      activeTab === "admin"
                        ? "text-teal-300 border-teal-300"
                        : "text-gray-400 border-transparent hover:text-white hover:border-gray-500"
                    }`}
                  >
                    Console Admin
                  </button>
                )}

                <button
                  onClick={() => setActiveTab("profile")}
                  className={`text-sm font-bold tracking-wide transition-all duration-200 cursor-pointer pb-1 border-b-2 ${
                    activeTab === "profile"
                      ? "text-teal-300 border-teal-300"
                      : "text-gray-400 border-transparent hover:text-white hover:border-gray-500"
                  }`}
                >
                  Mon Profil
                </button>
              </>
            )}
          </nav>

          {/* Desktop Navigation Controls */}
          <div className="hidden md:flex items-center gap-4">
            {/* Desktop Shopping Cart Icon */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-gray-300 hover:text-white hover:bg-dark-light rounded-full transition-all cursor-pointer border border-transparent hover:border-brand/20"
              title="Mon Panier"
            >
              <ShoppingBag className="w-5 h-5 text-teal-300" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4.5 w-4.5 items-center justify-center rounded-full bg-red-500 text-[9px] font-black text-white ring-2 ring-dark">
                  {cartCount}
                </span>
              )}
            </button>

            {currentUser && (
              <>
                {/* Profile Link */}
                <button
                  onClick={() => setActiveTab("profile")}
                  className={`flex items-center p-1 rounded-full border transition-colors cursor-pointer ${
                    activeTab === "profile"
                      ? "border-brand/50 bg-brand/20"
                      : "border-transparent hover:bg-dark-light"
                  }`}
                  title="Mon Profil"
                >
                  <img
                    src={currentUser.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100"}
                    alt={currentUser.email}
                    className="w-8 h-8 rounded-full object-cover ring-1 ring-brand/30"
                  />
                </button>

                {/* Logout button */}
                <button
                  onClick={onLogout}
                  className="p-2 text-gray-400 hover:text-red-400 rounded-full hover:bg-red-500/5 transition-colors cursor-pointer"
                  title="Se déconnecter"
                >
                  <LogOut className="w-5 h-5" />
                </button>
              </>
            )}

            {!currentUser && (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-2 px-4 py-2 bg-brand hover:bg-brand-hover text-white rounded-full text-sm font-extrabold shadow-md shadow-brand/10 transition-all cursor-pointer"
              >
                <LogIn className="w-4 h-4" />
                Se connecter
              </button>
            )}
          </div>

        </div>
      </div>

      {/* Mobile Dropdown Menu Panel */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-dark-light border-t border-brand/10 px-4 py-5 space-y-4 shadow-2xl animate-fade-in">
          {currentUser ? (
            <div className="space-y-4">
              {/* User Identity Banner */}
              <div className="flex items-center gap-3 p-3 bg-dark rounded-2xl border border-brand/10 shadow-md">
                <img
                  src={currentUser.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100"}
                  alt={currentUser.email}
                  className="w-11 h-11 rounded-full object-cover ring-2 ring-brand/30 shrink-0"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="font-extrabold text-sm text-white truncate leading-tight">
                    {currentUser.role === "merchant" ? currentUser.shopName : currentUser.email.split("@")[0]}
                  </h4>
                  <p className="text-[9px] text-teal-300 font-extrabold uppercase tracking-widest mt-0.5">
                    {currentUser.role === "admin" ? "Administrateur 🛡️" : currentUser.role === "merchant" ? "Commerçant Pro 🏪" : "Membre d'ASSIGAME 👤"}
                  </p>
                </div>
              </div>

              {/* Navigation Actions */}
              <div className="flex flex-col gap-1.5">
                <button
                  onClick={() => { setActiveTab("home"); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === "home"
                      ? "bg-brand text-white shadow-lg shadow-brand/10"
                      : "text-gray-300 hover:text-white hover:bg-dark/60"
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  Accueil
                </button>

                {/* Mobile Menu Favorites */}
                <button
                  onClick={() => { setActiveTab("favorites"); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === "favorites"
                      ? "bg-brand text-white shadow-lg shadow-brand/10"
                      : "text-gray-300 hover:text-white hover:bg-dark/60"
                  }`}
                >
                  <Heart className="w-4 h-4 text-red-400" />
                  Mes favoris
                </button>

                {/* Mobile Menu FAQ & Aide */}
                <button
                  onClick={() => { setActiveTab("faq"); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === "faq"
                      ? "bg-brand text-white shadow-lg shadow-brand/10"
                      : "text-gray-300 hover:text-white hover:bg-dark/60"
                  }`}
                >
                  <HelpCircle className="w-4 h-4 text-teal-400" />
                  FAQ & Aide
                </button>

                {/* Mobile Menu Cart view item */}
                <button
                  onClick={() => { onOpenCart(); setIsMobileMenuOpen(false); }}
                  className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider text-gray-300 hover:text-white hover:bg-dark/60 transition-all cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <ShoppingBag className="w-4 h-4 text-teal-400" />
                    Mon Panier d'achats
                  </span>
                  {cartCount > 0 && (
                    <span className="px-2 py-0.5 rounded-full bg-red-500 text-[10px] font-black text-white">
                      {cartCount}
                    </span>
                  )}
                </button>

                <button
                  onClick={() => { setActiveTab("messages"); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === "messages"
                      ? "bg-brand text-white shadow-lg shadow-brand/10"
                      : "text-gray-300 hover:text-white hover:bg-dark/60"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <MessageSquare className="w-4 h-4" />
                    Mes Échanges (Discussions)
                  </span>
                  <span className="h-2 w-2 rounded-full bg-teal-400 animate-pulse" />
                </button>

                {currentUser.role === "merchant" && (
                  <button
                    onClick={() => { setActiveTab("merchant"); setIsMobileMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                      activeTab === "merchant"
                        ? "bg-brand text-white shadow-lg shadow-brand/10"
                        : "text-gray-300 hover:text-white hover:bg-dark/60"
                    }`}
                  >
                    <PlusCircle className="w-4 h-4" />
                    Vendre un article (Dashboard)
                  </button>
                )}

                {currentUser.role === "admin" && (
                  <button
                    onClick={() => { setActiveTab("admin"); setIsMobileMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                      activeTab === "admin"
                        ? "bg-brand/20 text-teal-300 border border-brand/20"
                        : "text-gray-300 hover:text-teal-200 hover:bg-brand/5"
                    }`}
                  >
                    <ShieldAlert className="w-4 h-4 text-teal-400" />
                    Console Administrateur
                  </button>
                )}

                <button
                  onClick={() => { setActiveTab("profile"); setIsMobileMenuOpen(false); }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                    activeTab === "profile"
                      ? "bg-brand text-white shadow-lg shadow-brand/10"
                      : "text-gray-300 hover:text-white hover:bg-dark/60"
                  }`}
                >
                  <UserIcon className="w-4 h-4" />
                  Mon Profil & Mes Achats
                </button>
              </div>

              {/* Se Déconnecter Button */}
              <div className="pt-2 border-t border-brand/10">
                <button
                  onClick={() => { onLogout(); setIsMobileMenuOpen(false); }}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-red-950/20 hover:bg-red-900/30 text-red-400 rounded-xl text-xs font-black uppercase tracking-wider border border-red-500/10 transition-all cursor-pointer"
                >
                  <LogOut className="w-4 h-4" />
                  Se déconnecter de la session
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <button
                onClick={() => { setActiveTab("home"); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === "home"
                    ? "bg-brand text-white shadow-lg shadow-brand/10"
                    : "text-gray-300 hover:text-white hover:bg-dark/60"
                }`}
              >
                <Sparkles className="w-4 h-4" />
                Accueil
              </button>

              <button
                onClick={() => { setActiveTab("favorites"); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === "favorites"
                    ? "bg-brand text-white shadow-lg shadow-brand/10"
                    : "text-gray-300 hover:text-white hover:bg-dark/60"
                }`}
              >
                <Heart className="w-4 h-4 text-red-400" />
                Mes favoris
              </button>

              <button
                onClick={() => { setActiveTab("faq"); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider transition-all cursor-pointer ${
                  activeTab === "faq"
                    ? "bg-brand text-white shadow-lg shadow-brand/10"
                    : "text-gray-300 hover:text-white hover:bg-dark/60"
                }`}
              >
                <HelpCircle className="w-4 h-4 text-teal-400" />
                FAQ & Aide
              </button>

              <button
                onClick={() => { onOpenCart(); setIsMobileMenuOpen(false); }}
                className="w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-black uppercase tracking-wider text-gray-300 hover:text-white hover:bg-dark/60 transition-all cursor-pointer"
              >
                <span className="flex items-center gap-3">
                  <ShoppingBag className="w-4 h-4 text-teal-400" />
                  Mon Panier d'achats
                </span>
                {cartCount > 0 && (
                  <span className="px-2 py-0.5 rounded-full bg-red-500 text-[10px] font-black text-white">
                    {cartCount}
                  </span>
                )}
              </button>
              
              <div className="pt-2 border-t border-brand/10">
                <button
                  onClick={() => { onOpenAuth(); setIsMobileMenuOpen(false); }}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-brand text-white rounded-xl text-xs font-black uppercase tracking-wider shadow-md shadow-brand/10 transition-all cursor-pointer"
                >
                  <LogIn className="w-4 h-4" />
                  Se connecter / S'inscrire
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Sub-header with Category Pills */}
      <div className="bg-dark-light border-t border-brand/10 overflow-x-auto scrollbar-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex items-center gap-2 shrink-0">
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mr-2 shrink-0">Catégories:</span>
          <button
            onClick={() => { setSelectedCategory("all"); if (activeTab !== "home") setActiveTab("home"); }}
            className={`px-3.5 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === "all"
                ? "bg-brand text-white shadow-sm"
                : "bg-dark text-gray-300 border border-brand/15 hover:border-brand/40 hover:text-white"
            }`}
          >
            Tout afficher
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => { setSelectedCategory(cat); if (activeTab !== "home") setActiveTab("home"); }}
              className={`px-3.5 py-1 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-brand text-white shadow-sm"
                  : "bg-dark text-gray-300 border border-brand/15 hover:border-brand/40 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>
    </header>
  );
}
