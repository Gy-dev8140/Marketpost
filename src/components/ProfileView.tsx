import React, { useState, useEffect } from "react";
import { 
  User as UserIcon, 
  ShoppingBag, 
  DollarSign, 
  Calendar, 
  MapPin, 
  Save, 
  Clock, 
  CheckCircle, 
  Truck, 
  Mail,
  Store,
  Upload,
  Link,
  ImageIcon
} from "lucide-react";
import { User, Order } from "../types";

interface ProfileViewProps {
  currentUser: User;
  onUpdateUser: (updated: User) => void;
}

export default function ProfileView({ currentUser, onUpdateUser }: ProfileViewProps) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form edit states
  const [shopName, setShopName] = useState(currentUser.shopName || "");
  const [bio, setBio] = useState(currentUser.bio || "");
  const [avatar, setAvatar] = useState(currentUser.avatar || "");
  const [successMsg, setSuccessMsg] = useState("");
  const [imageSource, setImageSource] = useState<"upload" | "url">("upload");
  const [dragActive, setDragActive] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      readFile(file);
    }
  };

  const readFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Veuillez sélectionner un fichier image valide (JPG, PNG, WEBP, etc.).");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      if (e.target?.result) {
        setAvatar(e.target.result as string);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      readFile(e.dataTransfer.files[0]);
    }
  };

  const fetchPurchaseHistory = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/orders?buyerId=${currentUser.id}`);
      const data = await res.json();
      setOrders(data);
    } catch (err) {
      console.error("Error fetching purchase history", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPurchaseHistory();
  }, [currentUser.id]);

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSuccessMsg("");
    
    try {
      const res = await fetch(`/api/users/${currentUser.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          shopName: currentUser.role === "merchant" ? shopName : undefined,
          bio,
          avatar
        })
      });

      const data = await res.json();
      if (res.ok && data.success) {
        onUpdateUser(data.user);
        setSuccessMsg("Votre profil a été mis à jour avec succès !");
        setTimeout(() => setSuccessMsg(""), 3000);
      }
    } catch (err) {
      console.error("Error updating profile", err);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in text-neutral-900">
      
      {/* Left Column: Edit User parameters */}
      <div className="space-y-6">
        <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs space-y-6">
          <div className="text-center pb-4 border-b border-gray-100">
            <div className="relative inline-block">
              <img
                src={currentUser.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150"}
                alt={currentUser.email}
                className="w-24 h-24 rounded-full object-cover ring-4 ring-brand/20 mx-auto"
              />
              <span className={`absolute bottom-1 right-1 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase text-teal-300 bg-dark-light border border-brand/15 ${
                currentUser.role === "admin" 
                  ? "text-red-400 border-red-500/20" 
                  : ""
              }`}>
                {currentUser.role === "admin" ? "Admin" : currentUser.role === "merchant" ? "Pro" : "Membre"}
              </span>
            </div>

            <h3 className="font-extrabold text-dark text-base mt-3 truncate">{currentUser.email}</h3>
            <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Inscrit le {new Date(currentUser.createdAt).toLocaleDateString()}</p>
          </div>

          {successMsg && (
            <div className="p-3 bg-brand/10 border border-brand/25 text-brand rounded-xl text-xs font-semibold animate-pulse">
              {successMsg}
            </div>
          )}

          <form onSubmit={handleProfileSave} className="space-y-4">
            {/* If merchant: edit shop name */}
            {currentUser.role === "merchant" && (
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Nom de la boutique</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <Store className="w-4 h-4 text-brand/60" />
                  </span>
                  <input
                    type="text"
                    required
                    value={shopName}
                    onChange={(e) => setShopName(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>
              </div>
            )}

            {/* Edit biography */}
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Ma Biographie</label>
              <textarea
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={3}
                placeholder="Racontez-nous en un peu plus sur votre passion de gamer..."
                className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-brand resize-none"
              />
            </div>

            {/* Edit Avatar photo option selector */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-gray-400 uppercase tracking-wider block">Photo de Profil</label>
              
              <div className="flex gap-2 p-1 bg-gray-50 border border-gray-200 rounded-xl">
                <button
                  type="button"
                  onClick={() => setImageSource("upload")}
                  className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    imageSource === "upload"
                      ? "bg-brand text-white shadow-xs font-extrabold"
                      : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  <Upload className="w-3.5 h-3.5" />
                  Importer
                </button>
                <button
                  type="button"
                  onClick={() => setImageSource("url")}
                  className={`flex-1 py-1.5 rounded-lg text-[11px] font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                    imageSource === "url"
                      ? "bg-brand text-white shadow-xs font-extrabold"
                      : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  <Link className="w-3.5 h-3.5" />
                  Lien Web
                </button>
              </div>

              {imageSource === "upload" ? (
                <div className="space-y-2">
                  {avatar && avatar.startsWith("data:") ? (
                    <div className="relative p-2 bg-gray-50 border border-gray-200 rounded-2xl flex items-center gap-3">
                      <img
                        src={avatar}
                        alt="Aperçu avatar"
                        className="w-12 h-12 rounded-full object-cover border border-brand/20"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-[11px] font-bold text-gray-700 truncate">Avatar importé</p>
                        <p className="text-[9px] text-emerald-600 font-bold">✓ Prêt à enregistrer</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setAvatar("")}
                        className="px-2.5 py-1 bg-red-50 hover:bg-red-100 text-red-600 rounded-lg text-[10px] font-bold border border-red-200 transition-all cursor-pointer"
                      >
                        Enlever
                      </button>
                    </div>
                  ) : (
                    <label
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      className={`flex flex-col items-center justify-center p-4 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${
                        dragActive
                          ? "border-brand bg-brand/5"
                          : "border-gray-200 bg-gray-50 hover:bg-gray-100/70"
                      }`}
                    >
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      <Upload className="w-6 h-6 text-gray-400 mb-1.5" />
                      <span className="text-[11px] font-bold text-gray-700 text-center">
                        Glissez l'image ici
                      </span>
                      <span className="text-[9px] text-gray-400 text-center">
                        ou cliquez pour parcourir
                      </span>
                    </label>
                  )}
                </div>
              ) : (
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400">
                    <ImageIcon className="w-4 h-4" />
                  </span>
                  <input
                    type="url"
                    value={avatar}
                    onChange={(e) => setAvatar(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>
              )}
            </div>

            {/* Submit save */}
            <button
              type="submit"
              className="w-full py-2.5 bg-brand hover:bg-brand-hover text-white rounded-xl text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-brand/10"
            >
              <Save className="w-4 h-4" />
              Sauvegarder les modifications
            </button>
          </form>
        </div>
      </div>

      {/* Right Column: Purchased Orders & Payments History */}
      <div className="lg:col-span-2 space-y-6">
        <div className="bg-white rounded-2xl border border-gray-150 p-6 shadow-xs">
          <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6">
            <div>
              <h3 className="font-extrabold text-gray-900 text-base">Historique de mes Achats</h3>
              <p className="text-xs text-gray-400">Suivez l'état de livraison de vos commandes passées sur ASSIGAME.</p>
            </div>
            <span className="text-xs font-bold text-teal-300 bg-dark-light border border-brand/15 px-2.5 py-1 rounded-md">
              {orders.length} transactions
            </span>
          </div>

          {loading ? (
            <div className="py-12 text-center text-gray-400">
              <span className="inline-block w-6 h-6 border-2 border-brand border-t-transparent rounded-full animate-spin" />
            </div>
          ) : orders.length === 0 ? (
            <div className="py-8 text-center text-gray-400 text-sm space-y-2">
              <p>Vous n'avez pas encore effectué d'achats sur la plateforme.</p>
              <p className="text-xs text-gray-400">Parcourez les produits disponibles sur la page d'accueil !</p>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div 
                  key={order.id} 
                  className="p-4 bg-gray-50 rounded-xl border border-gray-150 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div className="flex gap-3 items-center min-w-0">
                    <img
                      src={order.productImageUrl}
                      alt={order.productTitle}
                      className="w-14 h-14 rounded-lg object-cover bg-gray-100 shrink-0 border border-gray-200"
                    />
                    <div className="min-w-0">
                      <h4 className="font-bold text-gray-900 text-sm truncate max-w-[200px] sm:max-w-[300px]">
                        {order.productTitle}
                      </h4>
                      <p className="text-xs text-gray-400">Vendeur : {order.merchantName}</p>
                      
                      <div className="flex items-center gap-2 mt-1.5">
                        <span className="text-xs text-dark font-extrabold">
                          {order.totalAmount.toLocaleString("fr-FR")} FCFA
                        </span>
                        <span className="text-[10px] text-gray-500 bg-white border px-1.5 py-0.5 rounded">
                          {order.paymentMethod}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Order delivery progress */}
                  <div className="flex flex-col items-start sm:items-end gap-1.5 shrink-0 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-0 border-gray-200">
                    <div className="flex items-center gap-1.5 text-xs">
                      {order.status === "pending" && (
                        <>
                          <Clock className="w-4 h-4 text-brand shrink-0" />
                          <span className="text-brand-dark font-semibold bg-brand-light px-2 py-0.5 rounded">
                            Préparation
                          </span>
                        </>
                      )}
                      {order.status === "shipped" && (
                        <>
                          <Truck className="w-4 h-4 text-blue-500 shrink-0 animate-bounce" />
                          <span className="text-blue-800 font-semibold bg-blue-50 px-2 py-0.5 rounded">
                            Expédié / En route
                          </span>
                        </>
                      )}
                      {order.status === "completed" && (
                        <>
                          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                          <span className="text-emerald-800 font-semibold bg-emerald-50 px-2 py-0.5 rounded">
                            Commande livrée
                          </span>
                        </>
                      )}
                    </div>
                    <span className="text-[10px] text-gray-400 font-bold">
                      REF: {order.id.substring(0, 8)} | {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      </div>

    </div>
  );
}
