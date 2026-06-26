import React, { useState } from "react";
import { X, ShoppingCart, MessageSquare, ShieldCheck, Truck, RotateCcw, AlertTriangle } from "lucide-react";
import { Product, User } from "../types";

interface ProductDetailsModalProps {
  product: Product | null;
  isOpen: boolean;
  currentUser: User | null;
  onClose: () => void;
  onBuy: (product: Product, quantity: number, paymentMethod: string) => void;
  onContact: (product: Product) => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductDetailsModal({
  product,
  isOpen,
  currentUser,
  onClose,
  onBuy,
  onContact,
  onAddToCart
}: ProductDetailsModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [paymentMethod, setPaymentMethod] = useState("Carte Bancaire");
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [cartSuccess, setCartSuccess] = useState(false);

  if (!isOpen || !product) return null;

  const isOwner = currentUser && currentUser.id === product.merchantId;
  const isOutOfStock = product.stock <= 0;

  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    onBuy(product, quantity, paymentMethod);
    setOrderSuccess(true);
    setTimeout(() => {
      setOrderSuccess(false);
      onClose();
    }, 2500);
  };

  const handleAddToCartClick = () => {
    if (!product) return;
    onAddToCart(product, quantity);
    setCartSuccess(true);
    setTimeout(() => {
      setCartSuccess(false);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-3xl bg-dark rounded-3xl shadow-[0_0_50px_rgba(7,99,98,0.15)] overflow-hidden border border-brand/20 flex flex-col md:flex-row max-h-[90vh] text-white">
        
        {/* Absolute Close */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-dark-light hover:bg-dark text-teal-300 hover:text-white shadow-sm transition-all cursor-pointer border border-brand/20"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Side: Product Image */}
        <div className="w-full md:w-1/2 bg-dark-light flex items-center justify-center p-6 min-h-[300px] max-h-[40vh] md:max-h-[90vh] border-r border-brand/10">
          <img
            src={product.imageUrl}
            alt={product.title}
            referrerPolicy="no-referrer"
            className="w-full h-full max-h-[350px] object-contain rounded-2xl transform hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Right Side: Product Details & Buying system */}
        <div className="w-full md:w-1/2 p-6 overflow-y-auto flex flex-col justify-between bg-gradient-to-b from-dark to-dark-light animate-fade-in">
          <div className="space-y-4">
            
            {/* Merchant / Category Tag */}
            <div className="flex items-center justify-between">
              <span className="px-2.5 py-1 bg-brand/20 text-teal-300 border border-brand/20 rounded-md text-xs font-bold uppercase tracking-wider">
                {product.category}
              </span>
              <div className="flex items-center gap-1.5 text-xs text-gray-400">
                <span className="w-1.5 h-1.5 rounded-full bg-brand" />
                <span>Publié par {product.merchantName}</span>
              </div>
            </div>

            {/* Title & Price */}
            <div>
              <h2 className="text-xl md:text-2xl font-black text-white leading-tight mb-2 tracking-wide">
                {product.title}
              </h2>
              <p className="text-2xl font-black text-teal-300">
                {product.price.toLocaleString("fr-FR")} FCFA
              </p>
            </div>

            {/* Description */}
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-teal-300/80 uppercase tracking-wider">Description de l'article</h4>
              <p className="text-xs text-gray-300 leading-relaxed bg-dark-light p-3 rounded-xl border border-brand/5">
                {product.description || "Aucune description fournie pour cet article."}
              </p>
            </div>

            {/* Stock Level Warning */}
            <div className="flex items-center justify-between p-3.5 bg-brand/5 border border-brand/20 rounded-xl">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-teal-400 shrink-0" />
                <div className="text-[11px]">
                  <p className="font-bold text-teal-300">Paiement Sûr ASSIGAME</p>
                  <p className="text-gray-400">Libellé en Francs CFA et sécurisé.</p>
                </div>
              </div>
              <span className="text-xs font-black text-teal-300 bg-dark-light px-2 py-1 rounded border border-brand/20">
                {product.stock} dispo
              </span>
            </div>

            {/* Delivery indicators */}
            <div className="grid grid-cols-2 gap-3 text-[11px] text-gray-400">
              <div className="flex items-center gap-2">
                <Truck className="w-4 h-4 text-teal-400" />
                <span>Expédition rapide</span>
              </div>
              <div className="flex items-center gap-2">
                <RotateCcw className="w-4 h-4 text-teal-400" />
                <span>Négociation possible</span>
              </div>
            </div>

          </div>

          {/* Buying form or owner notification */}
          <div className="mt-6 pt-4 border-t border-brand/10">
            {orderSuccess ? (
              <div className="p-4 bg-brand text-white rounded-xl text-center space-y-1 animate-fade-in font-extrabold">
                <p className="text-base">🎉 Achat Réussi !</p>
                <p className="text-xs text-teal-100">La transaction a été validée en FCFA.</p>
              </div>
            ) : isOwner ? (
              <div className="p-4 bg-brand/10 border border-brand/20 text-teal-300 rounded-xl text-center text-xs space-y-1">
                <p className="font-bold">Vous êtes le propriétaire de cet article</p>
                <p className="text-gray-400">Vous pouvez modifier les stocks depuis votre tableau de bord.</p>
              </div>
            ) : isOutOfStock ? (
              <div className="p-4 bg-red-950/20 border border-red-500/20 text-red-200 rounded-xl text-center text-xs space-y-1">
                <p className="font-bold">Rupture de Stock</p>
                <p className="text-gray-400">Cet article n'est plus disponible actuellement.</p>
              </div>
            ) : (
              <form onSubmit={handlePurchase} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  {/* Quantity selector */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Quantité</label>
                    <select
                      value={quantity}
                      onChange={(e) => setQuantity(Number(e.target.value))}
                      className="w-full px-3 py-2 bg-dark-light border border-brand/20 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand"
                    >
                      {Array.from({ length: Math.min(product.stock, 5) }).map((_, i) => (
                        <option key={i + 1} value={i + 1}>{i + 1}</option>
                      ))}
                    </select>
                  </div>

                  {/* Payment option */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Paiement</label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full px-3 py-2 bg-dark-light border border-brand/20 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-brand"
                    >
                      <option value="Mobile Money">📱 Mobile Money (Wave/Orange)</option>
                      <option value="Carte Bancaire">💳 Carte Bancaire</option>
                      <option value="PayPal">🅿️ PayPal</option>
                    </select>
                  </div>
                </div>

                {/* Total pricing calculation */}
                <div className="flex items-center justify-between text-xs bg-dark-light p-3 rounded-xl border border-brand/10">
                  <span className="font-medium text-gray-400">Total à régler :</span>
                  <span className="text-base font-black text-teal-300">
                    {(product.price * quantity).toLocaleString("fr-FR")} FCFA
                  </span>
                </div>

                {cartSuccess && (
                  <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl text-center text-[11px] font-bold animate-pulse">
                    🚀 {quantity} article{quantity > 1 ? "s" : ""} ajouté{quantity > 1 ? "s" : ""} au panier !
                  </div>
                )}

                {/* Confirm Buy, Add to Cart & Chat Buttons */}
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-dark-light hover:bg-dark text-teal-300 border border-brand/30 rounded-xl text-xs font-extrabold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    Confirmer l'achat direct
                  </button>

                  <button
                    type="button"
                    onClick={handleAddToCartClick}
                    className="flex-1 py-2.5 bg-brand hover:bg-brand-hover text-white rounded-xl text-xs font-extrabold shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Ajouter au Panier
                  </button>

                  <button
                    type="button"
                    onClick={() => onContact(product)}
                    className="px-4 py-2.5 bg-emerald-950/40 hover:bg-emerald-900/40 text-emerald-400 rounded-xl text-xs font-bold transition-all cursor-pointer border border-emerald-500/20 flex items-center justify-center"
                    title="Discuter sur WhatsApp"
                  >
                    <MessageSquare className="w-4 h-4 text-emerald-400" />
                  </button>
                </div>
              </form>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
