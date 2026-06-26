import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { 
  X, 
  ShoppingCart, 
  Trash2, 
  Plus, 
  Minus, 
  ShieldCheck, 
  Sparkles, 
  CreditCard,
  MessageCircle,
  AlertCircle
} from "lucide-react";
import { CartItem, User } from "../types";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, newQty: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onCheckout: (paymentMethod: string) => Promise<boolean>;
  currentUser: User | null;
  onOpenAuth: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCheckout,
  currentUser,
  onOpenAuth
}: CartDrawerProps) {
  const [paymentMethod, setPaymentMethod] = useState("Mobile Money");
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [success, setSuccess] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  
  const handleCheckoutSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;
    
    if (!currentUser) {
      onOpenAuth();
      return;
    }
    
    setIsCheckingOut(true);
    try {
      const ok = await onCheckout(paymentMethod);
      if (ok) {
        setSuccess(true);
        setTimeout(() => {
          setSuccess(false);
          onClose();
        }, 3000);
      }
    } catch (err) {
      console.error("Error during checkout", err);
    } finally {
      setIsCheckingOut(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-dark/80 backdrop-blur-xs cursor-pointer"
          />

          {/* Sliding drawer panel */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 bottom-0 z-50 w-full sm:max-w-md md:max-w-lg bg-white shadow-2xl flex flex-col h-screen text-neutral-900 border-l border-brand/15"
          >
            {/* Header */}
            <div className="p-4 sm:p-5 border-b border-gray-100 bg-dark text-white flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-brand text-white rounded-lg">
                  <ShoppingCart className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-sm sm:text-base text-teal-300">Votre Panier</h3>
                  <p className="text-[10px] text-gray-300 uppercase tracking-widest font-semibold">
                    {cartItems.length} article{cartItems.length > 1 ? "s" : ""} sélectionné{cartItems.length > 1 ? "s" : ""}
                  </p>
                </div>
              </div>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-dark-light transition-colors cursor-pointer"
                title="Fermer le panier"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Body content */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-gray-50/50">
              {success ? (
                <div className="py-16 text-center space-y-4 animate-fade-in">
                  <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-md">
                    <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="space-y-1 px-4">
                    <h4 className="font-black text-lg text-gray-900">🎉 Commande validée !</h4>
                    <p className="text-xs text-gray-500">
                      Vos articles ont été achetés avec succès en FCFA. Les commerçants préparent votre envoi.
                    </p>
                    <p className="text-[11px] text-brand-dark font-bold pt-2">
                      Suivez l'état de livraison dans l'onglet "Mon Profil" !
                    </p>
                  </div>
                </div>
              ) : cartItems.length === 0 ? (
                <div className="py-20 text-center text-gray-400 space-y-4">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto text-gray-300">
                    <ShoppingCart className="w-8 h-8" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-gray-700 text-sm">Votre panier est vide</p>
                    <p className="text-xs text-gray-400 max-w-xs mx-auto">
                      Explorez notre catalogue de jeux vidéo, consoles et goodies pour y ajouter des pépites !
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="px-4 py-2 bg-brand hover:bg-brand-hover text-white rounded-xl text-xs font-extrabold transition-all cursor-pointer"
                  >
                    Retour aux achats
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {cartItems.map((item) => (
                    <div
                      key={item.id}
                      className="p-3 bg-white rounded-2xl border border-gray-150 shadow-xs flex gap-3 items-center"
                    >
                      <img
                        src={item.product.imageUrl}
                        alt={item.product.title}
                        className="w-16 h-16 rounded-xl object-cover bg-gray-50 border shrink-0"
                      />

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex justify-between items-start gap-1">
                          <h4 className="font-bold text-xs text-gray-900 truncate" title={item.product.title}>
                            {item.product.title}
                          </h4>
                          <button
                            onClick={() => onRemoveItem(item.product.id)}
                            className="text-gray-400 hover:text-red-500 p-0.5 rounded transition-colors cursor-pointer shrink-0"
                            title="Retirer l'article"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        
                        <p className="text-[10px] text-gray-400 truncate">Vendeur : {item.product.merchantName}</p>

                        <div className="flex items-center justify-between pt-1">
                          {/* Unit / Total Price */}
                          <div className="text-xs">
                            <span className="font-extrabold text-dark">
                              {(item.product.price * item.quantity).toLocaleString("fr-FR")} FCFA
                            </span>
                            {item.quantity > 1 && (
                              <span className="text-[9px] text-gray-400 block font-medium">
                                {item.product.price.toLocaleString("fr-FR")} FCFA / u
                              </span>
                            )}
                          </div>

                          {/* Quantity Controls */}
                          <div className="flex items-center bg-gray-100 rounded-lg p-0.5 border border-gray-200">
                            <button
                              disabled={item.quantity <= 1}
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity - 1)}
                              className="p-1 text-gray-500 hover:text-dark disabled:opacity-30 disabled:hover:text-gray-500 cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2 text-xs font-bold text-dark min-w-[20px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              disabled={item.quantity >= item.product.stock}
                              onClick={() => onUpdateQuantity(item.product.id, item.quantity + 1)}
                              className="p-1 text-gray-500 hover:text-dark disabled:opacity-30 disabled:hover:text-gray-500 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Empty entire cart helper */}
                  <div className="text-right">
                    <button
                      onClick={onClearCart}
                      className="text-[10px] text-gray-400 hover:text-red-500 font-bold underline transition-colors cursor-pointer"
                    >
                      Vider entièrement le panier
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Checkout Drawer Footer */}
            {!success && cartItems.length > 0 && (
              <div className="p-4 sm:p-5 border-t border-gray-150 bg-white shrink-0 space-y-4">
                {/* Total amount summaries */}
                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-gray-500 font-medium">
                    <span>Sous-total articles :</span>
                    <span>{subtotal.toLocaleString("fr-FR")} FCFA</span>
                  </div>
                  <div className="flex justify-between text-xs text-gray-500 font-medium pb-2 border-b border-gray-100">
                    <span>Frais de livraison :</span>
                    <span className="text-emerald-600 font-bold">Gratuit</span>
                  </div>
                  <div className="flex justify-between items-baseline pt-1">
                    <span className="text-sm font-bold text-gray-900">Montant total :</span>
                    <span className="text-xl font-black text-brand">
                      {subtotal.toLocaleString("fr-FR")} FCFA
                    </span>
                  </div>
                </div>

                {/* Checkout interactive form */}
                <form onSubmit={handleCheckoutSubmit} className="space-y-3">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">
                      Mode de règlement en FCFA
                    </label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-900 focus:outline-none focus:ring-1 focus:ring-brand"
                    >
                      <option value="Mobile Money">📱 Mobile Money (Wave / Orange)</option>
                      <option value="Carte Bancaire">💳 Carte de crédit / Débit</option>
                      <option value="PayPal">🅿️ Portefeuille PayPal</option>
                    </select>
                  </div>

                  {/* Buyer protection badge */}
                  <div className="flex items-start gap-2 p-2.5 bg-brand/5 border border-brand/10 rounded-xl">
                    <ShieldCheck className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                    <p className="text-[10px] text-gray-500 leading-normal">
                      Paiement sécurisé et garanti. Le montant sera bloqué jusqu'à confirmation de livraison de l'article de gaming.
                    </p>
                  </div>

                  {/* Submit pay */}
                  <button
                    type="submit"
                    disabled={isCheckingOut}
                    className="w-full py-3 bg-brand hover:bg-brand-hover text-white rounded-xl text-xs font-extrabold transition-all shadow-md flex items-center justify-center gap-1.5 cursor-pointer disabled:opacity-50"
                  >
                    {isCheckingOut ? (
                      <>
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin shrink-0" />
                        Traitement de la commande...
                      </>
                    ) : !currentUser ? (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        Se connecter pour commander
                      </>
                    ) : (
                      <>
                        <CreditCard className="w-4 h-4" />
                        Confirmer et payer {subtotal.toLocaleString("fr-FR")} FCFA
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
