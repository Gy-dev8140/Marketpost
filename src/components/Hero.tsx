import React from "react";
import { Sparkles, ArrowRight, TrendingUp, Shield, Users, Package } from "lucide-react";

interface HeroProps {
  onSellClick: () => void;
  isMerchant: boolean;
  onFaqClick?: () => void;
}

const STATS = [
  { icon: <Package className="w-4 h-4 text-teal-400" />, value: "200+", label: "Annonces actives" },
  { icon: <Users className="w-4 h-4 text-teal-400" />, value: "50+", label: "Vendeurs certifiés" },
  { icon: <Shield className="w-4 h-4 text-teal-400" />, value: "100%", label: "Sécurisé FCFA" },
];

export default function Hero({ onSellClick, isMerchant, onFaqClick }: HeroProps) {
  return (
    <div className="relative overflow-hidden bg-dark-light text-white rounded-3xl border border-brand/20 shadow-xl my-2">
      {/* Background ambient glows */}
      <div className="absolute top-0 right-0 -mt-16 -mr-16 w-96 h-96 rounded-full bg-brand/10 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-20 -ml-20 w-80 h-80 rounded-full bg-brand-dark/15 blur-2xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-teal-900/10 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-10 md:py-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          
          {/* Left: CTA card */}
          <div className="bg-dark/80 backdrop-blur-sm p-8 md:p-10 rounded-2xl shadow-2xl border border-brand/20 max-w-lg">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand/10 text-teal-300 border border-brand/20 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4">
              <Sparkles className="w-3.5 h-3.5 text-teal-300" />
              Le vide-grenier geek premium
            </div>
            
            <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4">
              Donnez une seconde vie à vos{" "}
              <span className="bg-gradient-to-r from-teal-300 to-teal-100 bg-clip-text text-transparent">
                trésors de gaming.
              </span>
            </h1>
            
            <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-6">
              Achetez, négociez et vendez vos articles de pop-culture et jeux rétro.
              Transactions entièrement en{" "}
              <span className="text-teal-300 font-bold">Francs CFA (FCFA)</span>.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={onSellClick}
                className="flex items-center justify-center gap-2 px-6 py-3 bg-brand hover:bg-brand-hover text-white rounded-xl font-extrabold shadow-lg shadow-brand/20 transition-all cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
              >
                {isMerchant ? "Gérer mes stocks" : "Commencer à vendre"}
                <ArrowRight className="w-4 h-4" />
              </button>
              
              {onFaqClick && (
                <button
                  onClick={onFaqClick}
                  className="flex items-center justify-center gap-2 px-5 py-3 border border-brand/30 hover:border-brand/60 text-gray-300 hover:text-white rounded-xl font-bold text-sm transition-all cursor-pointer"
                >
                  Comment ça marche ?
                </button>
              )}
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-2 mt-5 text-xs text-gray-500">
              <TrendingUp className="w-3.5 h-3.5 text-teal-400 shrink-0" />
              <span>Transactions instantanées · Paiement Mobile Money · Livraison rapide</span>
            </div>
          </div>

          {/* Right: Illustration + stats */}
          <div className="hidden md:flex flex-col gap-5">
            {/* Product showcase card */}
            <div className="relative h-60 lg:h-72">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-full h-full max-w-md bg-gradient-to-tr from-brand to-brand-dark rounded-3xl overflow-hidden shadow-2xl border border-brand/30 transform rotate-1 hover:rotate-0 transition-transform duration-500">
                  <img 
                    src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=1200" 
                    alt="Retro Gaming Equipment" 
                    className="w-full h-full object-cover opacity-70 mix-blend-multiply"
                  />
                  <div className="absolute bottom-5 left-5 right-5 bg-dark/95 border border-brand/20 p-4 rounded-xl shadow-xl">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-sm font-bold text-white">Console Game Boy Color</h4>
                        <p className="text-xs text-teal-400">Par Retro Gaming Club</p>
                      </div>
                      <span className="text-teal-300 font-black text-base">60 000 FCFA</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-3 gap-3">
              {STATS.map((stat) => (
                <div key={stat.label} className="bg-dark/60 border border-brand/15 rounded-2xl px-4 py-3 text-center">
                  <div className="flex justify-center mb-1">{stat.icon}</div>
                  <div className="text-lg font-black text-white">{stat.value}</div>
                  <div className="text-[10px] text-gray-400 font-medium leading-tight">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
