import React from "react";
import { ShoppingCart, MessageSquare, AlertTriangle, Check, Trash2, Edit, Heart } from "lucide-react";
import { Product, User } from "../types";

interface ProductCardProps {
  product: Product;
  currentUser: User | null;
  onBuy: (product: Product) => void;
  onContact: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onEdit?: (product: Product) => void;
  onDelete?: (product: Product) => void;
  isFavorite?: boolean;
  onToggleFavorite?: (product: Product) => void;
}

export default function ProductCard({
  product,
  currentUser,
  onBuy,
  onContact,
  onAddToCart,
  onEdit,
  onDelete,
  isFavorite = false,
  onToggleFavorite
}: ProductCardProps) {
  const isOwner = currentUser && currentUser.id === product.merchantId;
  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 2;

  return (
    <div className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-sm hover:shadow-md transition-all flex flex-col group h-full">
      
      {/* Seller Header (Vinted style) */}
      <div className="p-3 flex items-center justify-between border-b border-gray-100 bg-gray-50/50">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-full bg-dark border border-brand/20 flex items-center justify-center overflow-hidden shrink-0">
            <span className="text-[10px] font-extrabold text-teal-300">
              {product.merchantName.substring(0, 1).toUpperCase()}
            </span>
          </div>
          <span className="text-xs font-bold text-gray-700 truncate max-w-[120px]">
            {product.merchantName}
          </span>
        </div>
        
        {/* Category Badge */}
        <span className="px-2 py-0.5 bg-dark text-teal-300 border border-brand/20 rounded text-[9px] font-bold uppercase tracking-wider shrink-0">
          {product.category}
        </span>
      </div>

      {/* Product Image */}
      <div className="relative aspect-square w-full bg-gray-50 overflow-hidden shrink-0">
        <img
          src={product.imageUrl}
          alt={product.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Heart Favorite Button */}
        {onToggleFavorite && (
          <button
            onClick={(e) => { e.stopPropagation(); onToggleFavorite(product); }}
            className="absolute top-2.5 right-2.5 z-10 p-1.5 rounded-full bg-white/90 hover:bg-white text-gray-400 hover:text-red-500 transition-all shadow-xs cursor-pointer active:scale-95"
            title={isFavorite ? "Retirer des favoris" : "Ajouter aux favoris"}
          >
            <Heart className={`w-4 h-4 transition-all ${isFavorite ? "fill-red-500 text-red-500 scale-110" : ""}`} />
          </button>
        )}

        {isOutOfStock && (
          <div className="absolute inset-0 bg-dark/80 backdrop-blur-xs flex items-center justify-center">
            <span className="px-3 py-1.5 bg-red-600 text-white font-extrabold text-[10px] uppercase tracking-wider rounded-lg shadow-md">
              Rupture de Stock
            </span>
          </div>
        )}
      </div>

      {/* Body Information */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          {/* Price & Stock info */}
          <div className="flex items-baseline justify-between mb-1.5">
            <span className="text-lg font-black text-dark">
              {product.price.toLocaleString("fr-FR")} FCFA
            </span>
            
            {/* Stock Levels */}
            {!isOutOfStock && (
              <span className={`inline-flex items-center gap-1 text-[10px] font-bold ${
                isLowStock ? "text-brand-dark bg-brand-light px-1.5 py-0.5 rounded" : "text-gray-400"
              }`}>
                {isLowStock ? (
                  <>
                    <AlertTriangle className="w-3 h-3 shrink-0" />
                    Plus que {product.stock} !
                  </>
                ) : (
                  `${product.stock} dispo`
                )}
              </span>
            )}
          </div>

          <h3 className="font-bold text-gray-800 text-sm leading-tight line-clamp-1 mb-1">
            {product.title}
          </h3>
          
          <p className="text-xs text-gray-500 line-clamp-2 leading-relaxed mb-4">
            {product.description}
          </p>
        </div>

        {/* Action Triggers */}
        <div className="pt-3 border-t border-gray-100 flex items-center gap-2">
          {isOwner ? (
            <div className="flex w-full gap-2">
              <button
                onClick={(e) => { e.stopPropagation(); onEdit && onEdit(product); }}
                className="flex-1 flex items-center justify-center gap-1 px-3 py-2 bg-dark hover:bg-dark-light text-teal-300 rounded-lg text-xs font-bold transition-all cursor-pointer border border-brand/25"
                title="Modifier l'article"
              >
                <Edit className="w-3.5 h-3.5" />
                Gérer
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); onDelete && onDelete(product); }}
                className="px-3 py-2 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-xs font-bold transition-all cursor-pointer"
                title="Supprimer l'article"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <div className="flex flex-col w-full gap-2">
              <div className="flex w-full gap-2">
                <button
                  disabled={isOutOfStock}
                  onClick={(e) => { e.stopPropagation(); onBuy(product); }}
                  className={`flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-extrabold transition-all cursor-pointer ${
                    isOutOfStock
                      ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                      : "bg-dark text-teal-300 border border-brand/30 hover:bg-dark-light hover:text-white shadow-xs"
                  }`}
                >
                  Détails
                </button>

                <button
                  disabled={isOutOfStock}
                  onClick={(e) => { e.stopPropagation(); onAddToCart(product); }}
                  className={`flex-1 flex items-center justify-center gap-1 px-2.5 py-2 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    isOutOfStock
                      ? "bg-gray-50 text-gray-300 cursor-not-allowed"
                      : "bg-brand text-white hover:bg-brand-hover font-extrabold"
                  }`}
                  title="Ajouter cet article au panier"
                >
                  <ShoppingCart className="w-3.5 h-3.5 shrink-0" />
                  + Panier
                </button>

                <button
                  onClick={(e) => { e.stopPropagation(); onContact(product); }}
                  className="px-3 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 border border-emerald-500/10 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center justify-center shrink-0"
                  title="Discuter sur WhatsApp"
                >
                  <MessageSquare className="w-4 h-4 text-emerald-600" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
