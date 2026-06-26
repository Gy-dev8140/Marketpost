import React from "react";
import { Heart, ShoppingBag, Trash2, Sparkles, ArrowLeft } from "lucide-react";
import { Product, User } from "../types";
import ProductCard from "./ProductCard";

interface FavoritesViewProps {
  favorites: Product[];
  currentUser: User | null;
  onRemoveFavorite: (product: Product) => void;
  onBuy: (product: Product) => void;
  onContact: (product: Product) => void;
  onAddToCart: (product: Product, qty?: number) => void;
  onGoHome: () => void;
}

export default function FavoritesView({
  favorites,
  currentUser,
  onRemoveFavorite,
  onBuy,
  onContact,
  onAddToCart,
  onGoHome
}: FavoritesViewProps) {
  return (
    <div className="space-y-8 animate-fade-in">
      {/* Page Header */}
      <div className="relative overflow-hidden bg-gradient-to-br from-dark-light to-dark text-white rounded-3xl border border-brand/20 shadow-lg px-6 sm:px-10 py-10">
        {/* Ambient glows */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-brand/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="relative z-10 flex items-center gap-4">
          <div className="p-3 bg-red-500/10 border border-red-400/20 rounded-2xl">
            <Heart className="w-7 h-7 text-red-400 fill-red-400" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Mes Favoris
            </h1>
            <p className="text-sm text-gray-400 mt-0.5">
              {favorites.length === 0
                ? "Aucun article sauvegardé pour le moment."
                : `${favorites.length} article${favorites.length > 1 ? "s" : ""} sauvegardé${favorites.length > 1 ? "s" : ""}`}
            </p>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {favorites.length === 0 ? (
        <div className="py-24 flex flex-col items-center justify-center text-center gap-5">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gray-100 flex items-center justify-center">
              <Heart className="w-12 h-12 text-gray-300" />
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-brand/10 border border-brand/20 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-teal-400" />
            </div>
          </div>
          <div className="space-y-2">
            <h3 className="text-lg font-black text-gray-700">Votre liste de favoris est vide</h3>
            <p className="text-sm text-gray-400 max-w-sm">
              Parcourez le catalogue et cliquez sur le ❤️ pour sauvegarder les articles qui vous intéressent.
            </p>
          </div>
          <button
            onClick={onGoHome}
            className="flex items-center gap-2 px-6 py-3 bg-brand hover:bg-brand-hover text-white rounded-xl font-extrabold shadow-md shadow-brand/20 transition-all cursor-pointer text-sm"
          >
            <ArrowLeft className="w-4 h-4" />
            Explorer le catalogue
          </button>
        </div>
      ) : (
        <>
          {/* Favorites count & clear all */}
          <div className="flex items-center justify-between pb-2 border-b border-gray-200">
            <div>
              <h2 className="text-base font-black text-gray-800 flex items-center gap-2">
                <Heart className="w-4 h-4 text-red-400 fill-red-400" />
                Articles sauvegardés
              </h2>
              <p className="text-xs text-gray-400">Retrouvez facilement les articles qui vous ont plu</p>
            </div>
            <button
              onClick={() => favorites.forEach(f => onRemoveFavorite(f))}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-red-500 hover:text-white hover:bg-red-500 border border-red-200 hover:border-red-500 rounded-lg transition-all cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Tout retirer
            </button>
          </div>

          {/* Favorites Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {favorites.map((product) => (
              <div
                key={product.id}
                className="cursor-pointer"
                onClick={() => onBuy(product)}
              >
                <ProductCard
                  product={product}
                  currentUser={currentUser}
                  onBuy={onBuy}
                  onContact={onContact}
                  onAddToCart={onAddToCart}
                  isFavorite={true}
                  onToggleFavorite={onRemoveFavorite}
                />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
