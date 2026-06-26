import React, { useState } from "react";
import { X, Mail, Shield, ShoppingBag, Lock, User as UserIcon, Store, ShieldCheck } from "lucide-react";
import { User } from "../types";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLoginSuccess: (user: User) => void;
}

export default function AuthModal({ isOpen, onClose, onLoginSuccess }: AuthModalProps) {
  const [activeRoleTab, setActiveRoleTab] = useState<"visitor" | "merchant" | "admin">("visitor");
  const [isRegister, setIsRegister] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState(""); // used for admin
  
  // Merchant register fields
  const [shopName, setShopName] = useState("");
  const [bio, setBio] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (activeRoleTab === "admin") {
        // Dedicated admin login
        const response = await fetch("/api/auth/admin-login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password }),
        });
        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Identifiants administrateur incorrects.");
        }
        onLoginSuccess(data.user);
        onClose();
      } else {
        // Client or Merchant login / register
        const url = isRegister ? "/api/auth/register" : "/api/auth/login";
        const body = isRegister 
          ? { email, role: activeRoleTab, shopName, bio } 
          : { email };

        const response = await fetch(url, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        });

        const data = await response.json();
        if (!response.ok) {
          throw new Error(data.error || "Une erreur est survenue.");
        }

        onLoginSuccess(data.user);
        onClose();
      }
    } catch (err: any) {
      setError(err.message || "Impossible de s'authentifier.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/80 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md bg-dark rounded-2xl shadow-[0_0_40px_rgba(7,99,98,0.15)] overflow-hidden border border-brand/20 text-white">
        
        {/* Header background design: Teal/Dark bar */}
        <div className="bg-gradient-to-r from-dark to-dark-light p-6 text-center relative border-b border-brand/20">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-1 rounded-full bg-white/5 text-teal-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="inline-flex p-3 bg-dark border border-brand/30 rounded-2xl mb-2">
            <ShoppingBag className="w-8 h-8 text-teal-400" />
          </div>
          
          <h2 className="text-2xl font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-brand-light to-teal-100">
            ASSIGAME
          </h2>
          <p className="text-gray-300 text-xs mt-1">
            Le vide-grenier du jeu vidéo et de la culture geek
          </p>
        </div>

        {/* Custom tabs based on role */}
        <div className="grid grid-cols-3 bg-dark border-b border-brand/10 text-xs text-center font-bold">
          <button
            type="button"
            onClick={() => { setActiveRoleTab("visitor"); setIsRegister(false); setError(""); }}
            className={`py-3 transition-all flex flex-col items-center gap-1 cursor-pointer ${
              activeRoleTab === "visitor"
                ? "text-teal-300 border-b-2 border-brand bg-dark-light/50"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            <UserIcon className="w-4 h-4" />
            Acheteur
          </button>
          <button
            type="button"
            onClick={() => { setActiveRoleTab("merchant"); setIsRegister(false); setError(""); }}
            className={`py-3 transition-all flex flex-col items-center gap-1 cursor-pointer ${
              activeRoleTab === "merchant"
                ? "text-teal-300 border-b-2 border-brand bg-dark-light/50"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            <Store className="w-4 h-4" />
            Commerçant
          </button>
          <button
            type="button"
            onClick={() => { setActiveRoleTab("admin"); setIsRegister(false); setError(""); }}
            className={`py-3 transition-all flex flex-col items-center gap-1 cursor-pointer ${
              activeRoleTab === "admin"
                ? "text-teal-300 border-b-2 border-brand bg-dark-light/50"
                : "text-gray-400 hover:text-gray-200"
            }`}
          >
            <Shield className="w-4 h-4" />
            Admin
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {error && (
            <div className="p-3 bg-red-950/80 border border-red-500/40 text-red-200 rounded-xl text-xs font-medium">
              ⚠️ {error}
            </div>
          )}

          {activeRoleTab === "admin" ? (
            /* SECURE DEDICATED ADMIN FORM */
            <div className="space-y-4 animate-fade-in">
              <div className="p-3 bg-brand/10 border border-brand/20 text-brand-light rounded-xl text-[11px] leading-relaxed flex gap-2">
                <ShieldCheck className="w-5 h-5 text-teal-400 shrink-0" />
                <div>
                  <span className="font-extrabold block text-teal-300">Accès Administrateur Sécurisé</span>
                  Cette section est exclusivement réservée à l'administrateur d'ASSIGAME. Un identifiant et mot de passe unique sont requis.
                </div>
              </div>

              {/* Admin Email Input */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-teal-300/80 uppercase tracking-wider block">Identifiant Unique</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="admin@assigame.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-dark-light border border-brand/20 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand"
                  />
                </div>
              </div>

              {/* Admin Password Input */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-teal-300/80 uppercase tracking-wider block">Mot de passe de Sécurité</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Lock className="w-4 h-4" />
                  </span>
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-dark-light border border-brand/20 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand"
                  />
                </div>
                <p className="text-[10px] text-gray-400 mt-1">
                  💡 Indice démo : l'email est <span className="text-teal-300 font-bold">admin@assigame.com</span> et le mot de passe est <span className="text-teal-300 font-bold">admin2026</span>
                </p>
              </div>
            </div>
          ) : (
            /* CLIENT & MERCHANT FORM */
            <div className="space-y-4 animate-fade-in">
              {/* Email field */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-teal-300/80 uppercase tracking-wider block">Adresse Email</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    required
                    placeholder="nom@exemple.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-dark-light border border-brand/20 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand"
                  />
                </div>
                {!isRegister && (
                  <p className="text-[10px] text-gray-400">
                    💡 Entrez un email de démo ou inscrivez-vous en un clic !
                  </p>
                )}
              </div>

              {/* Register options */}
              {isRegister && (
                <div className="space-y-4 pt-2 border-t border-brand/10 animate-fade-in">
                  {activeRoleTab === "merchant" && (
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-teal-300/80 uppercase tracking-wider block">Nom de votre Boutique Pro</label>
                      <input
                        type="text"
                        required
                        placeholder="ex: Retro Gaming Club, Geek Store..."
                        value={shopName}
                        onChange={(e) => setShopName(e.target.value)}
                        className="w-full px-3 py-2 bg-dark-light border border-brand/20 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand"
                      />
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-teal-300/80 uppercase tracking-wider block">Présentation / Biographie</label>
                    <textarea
                      placeholder={
                        activeRoleTab === "merchant"
                          ? "Présentez les articles que vous vendez aux collectionneurs..."
                          : "Vos préférences de jeu, ce que vous recherchez sur ASSIGAME..."
                      }
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      rows={2}
                      className="w-full px-3 py-2 bg-dark-light border border-brand/20 rounded-xl text-sm text-white focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand resize-none"
                    />
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Actions */}
          <div className="space-y-3 pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 bg-brand hover:bg-brand-hover text-white font-extrabold rounded-xl text-sm tracking-wide shadow-md shadow-brand/10 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : activeRoleTab === "admin" ? (
                <>
                  <Shield className="w-4 h-4" />
                  Connexion Admin
                </>
              ) : isRegister ? (
                <>
                  <UserIcon className="w-4 h-4" />
                  S'inscrire comme {activeRoleTab === "merchant" ? "Vendeur" : "Acheteur"}
                </>
              ) : (
                <>
                  <Lock className="w-4 h-4" />
                  Se connecter
                </>
              )}
            </button>

            {/* Switch Mode Button for Clients/Merchants only */}
            {activeRoleTab !== "admin" && (
              <div className="text-center">
                <button
                  type="button"
                  onClick={() => setIsRegister(!isRegister)}
                  className="text-xs font-semibold text-teal-300 hover:text-white transition-all cursor-pointer bg-transparent border-none"
                >
                  {isRegister ? "Déjà membre ? Connectez-vous ici" : "Nouveau ? Rejoignez la communauté d'ASSIGAME !"}
                </button>
              </div>
            )}
          </div>
        </form>
      </div>
    </div>
  );
}
