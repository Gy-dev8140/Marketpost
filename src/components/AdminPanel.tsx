import React, { useState, useEffect } from "react";
import { 
  Users, 
  CreditCard, 
  TrendingUp, 
  Activity, 
  Trash2, 
  CheckCircle, 
  UserPlus, 
  AlertTriangle, 
  UserCheck, 
  RefreshCw 
} from "lucide-react";
import { User, Order } from "../types";

export default function AdminPanel() {
  const [users, setUsers] = useState<User[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [feedbackMsg, setFeedbackMsg] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      const uRes = await fetch("/api/users");
      const uData = await uRes.json();
      setUsers(uData);

      const oRes = await fetch("/api/orders");
      const oData = await oRes.json();
      setOrders(oData);
    } catch (err) {
      console.error("Error fetching admin data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const triggerFeedback = (msg: string) => {
    setFeedbackMsg(msg);
    setTimeout(() => setFeedbackMsg(""), 3000);
  };

  // Quick stats calculations
  const totalUsers = users.length;
  const merchantsCount = users.filter(u => u.role === "merchant").length;
  const visitorsCount = users.filter(u => u.role === "visitor").length;
  const totalVolume = orders.reduce((sum, o) => sum + o.totalAmount, 0);
  const completedTransactions = orders.filter(o => o.status === "completed").length;

  return (
    <div className="space-y-8 animate-fade-in text-neutral-900">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-dark to-dark-light border border-brand/20 rounded-3xl p-6 md:p-8 text-white shadow-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand/10 text-teal-300 rounded-full text-xs font-bold uppercase tracking-wider mb-2 border border-brand/20">
            🛡️ Console Administrateur
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-teal-300 tracking-wider">
            Supervision Générale d'ASSIGAME
          </h2>
          <p className="text-gray-300 text-xs mt-1 max-w-xl">
            Modérez les comptes d'utilisateurs de la plateforme, examinez les transactions financières en Francs CFA et surveillez l'activité globale en temps réel.
          </p>
        </div>

        <button
          onClick={fetchData}
          className="px-4 py-2 bg-dark-light hover:bg-dark border border-brand/20 rounded-xl text-teal-300 font-extrabold text-xs tracking-wider transition-all flex items-center gap-2 cursor-pointer shrink-0"
        >
          <RefreshCw className="w-4 h-4" />
          Actualiser
        </button>
      </div>

      {feedbackMsg && (
        <div className="p-3 bg-brand/10 border border-brand/30 text-teal-300 rounded-xl text-xs font-bold animate-pulse">
          {feedbackMsg}
        </div>
      )}

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric 1 */}
        <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs flex items-center gap-4">
          <div className="p-3 bg-dark-light text-brand rounded-xl border border-brand/10">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Total Membres</p>
            <p className="text-lg font-black text-dark">{totalUsers}</p>
            <p className="text-[9px] text-gray-500 font-medium">
              {merchantsCount} Commerçants / {visitorsCount} Visiteurs
            </p>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs flex items-center gap-4">
          <div className="p-3 bg-dark-light text-brand rounded-xl border border-brand/10">
            <CreditCard className="w-6 h-6 text-brand" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Volume d'échanges</p>
            <p className="text-base font-black text-dark">{totalVolume.toLocaleString("fr-FR")} FCFA</p>
            <p className="text-[9px] text-brand-dark font-extrabold">Flux globaux transactés</p>
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs flex items-center gap-4">
          <div className="p-3 bg-dark-light text-brand rounded-xl border border-brand/10">
            <CheckCircle className="w-6 h-6 text-brand" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Livrées & Validées</p>
            <p className="text-lg font-black text-dark">{completedTransactions}</p>
            <p className="text-[9px] text-brand-dark font-extrabold">Fonds reversés</p>
          </div>
        </div>

        {/* Metric 4 */}
        <div className="bg-white p-5 rounded-2xl border border-gray-150 shadow-xs flex items-center gap-4">
          <div className="p-3 bg-dark-light text-brand rounded-xl border border-brand/10">
            <Activity className="w-6 h-6 text-brand" />
          </div>
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">Activité Serveur</p>
            <p className="text-base font-black text-brand-dark">En Ligne</p>
            <p className="text-[9px] text-gray-400 font-medium">Zéro latence détectée</p>
          </div>
        </div>

      </div>

      {/* Main double column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Users Moderation Panel */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-xs">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between">
              <div>
                <h3 className="font-extrabold text-gray-900 text-base">Utilisateurs Enregistrés</h3>
                <p className="text-xs text-gray-400">Modifiez ou contrôlez l'état des membres inscrits sur ASSIGAME.</p>
              </div>
              <span className="text-xs font-bold text-brand bg-dark-light border border-brand/15 px-2.5 py-1 rounded-md">
                {users.length} membres
              </span>
            </div>

            {loading ? (
              <div className="py-12 text-center text-gray-400">
                <span className="inline-block w-6 h-6 border-2 border-brand border-t-transparent rounded-full animate-spin" />
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-b border-gray-100 text-xs font-bold text-gray-400 uppercase tracking-wider">
                      <th className="p-4">Utilisateur</th>
                      <th className="p-4">Profil / Rôle</th>
                      <th className="p-4">Boutique / Bio</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                    {users.map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50 transition-colors">
                        {/* User email & photo */}
                        <td className="p-4 flex items-center gap-3">
                          <img
                            src={user.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100"}
                            alt={user.email}
                            className="w-8 h-8 rounded-full object-cover border border-gray-200"
                          />
                          <div className="min-w-0">
                            <p className="font-bold text-gray-800 truncate max-w-[150px]">{user.email}</p>
                            <p className="text-[10px] text-gray-400 uppercase font-semibold">ID: {user.id}</p>
                          </div>
                        </td>

                        {/* User Role Badge */}
                        <td className="p-4">
                          <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                            user.role === "admin"
                              ? "bg-brand/15 text-teal-300 border border-brand/10"
                              : user.role === "merchant"
                                ? "bg-dark-light text-brand border border-brand/15"
                                : "bg-blue-100 text-blue-800"
                          }`}>
                            {user.role === "admin" ? "Admin" : user.role === "merchant" ? "Commerçant" : "Acheteur"}
                          </span>
                        </td>

                        {/* Bio/Shop info */}
                        <td className="p-4">
                          {user.role === "merchant" ? (
                            <p className="font-bold text-xs text-gray-800 truncate max-w-[150px]">
                              🏪 {user.shopName || "Ma Boutique"}
                            </p>
                          ) : (
                            <p className="text-xs text-gray-400 italic truncate max-w-[150px]">
                              {user.bio || "Pas de bio renseignée."}
                            </p>
                          )}
                        </td>

                        {/* Direct Action buttons */}
                        <td className="p-4 text-right">
                          <div className="inline-flex gap-1">
                            <button
                              onClick={() => triggerFeedback(`Certification activée pour ${user.email}`)}
                              className="p-1 text-gray-400 hover:text-brand rounded transition-colors cursor-pointer"
                              title="Valider l'utilisateur"
                            >
                              <UserCheck className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Platform Transactions audit */}
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-xs">
            <div className="p-5 border-b border-gray-100">
              <h3 className="font-extrabold text-gray-900 text-base">Historique des Flux</h3>
              <p className="text-xs text-gray-400">Suivi et audit financier en temps réel.</p>
            </div>

            {loading ? (
              <div className="p-6 text-center text-gray-400">
                <span className="inline-block w-4 h-4 border-2 border-brand border-t-transparent rounded-full animate-spin" />
              </div>
            ) : orders.length === 0 ? (
              <div className="p-6 text-center text-gray-400 text-xs">
                Aucune transaction enregistrée.
              </div>
            ) : (
              <div className="divide-y divide-gray-100 max-h-[500px] overflow-y-auto">
                {orders.map((order) => (
                  <div key={order.id} className="p-4 space-y-2 hover:bg-gray-50 transition-colors">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <p className="text-xs font-black text-gray-900 line-clamp-1">{order.productTitle}</p>
                        <p className="text-[10px] text-gray-400">De : {order.merchantName}</p>
                        <p className="text-[10px] text-gray-400">À : {order.buyerEmail}</p>
                      </div>
                      <span className="text-xs font-black text-dark shrink-0">
                        {order.totalAmount.toLocaleString("fr-FR")} FCFA
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-1.5 pt-1.5 border-t border-gray-100">
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                        {order.paymentMethod}
                      </span>

                      <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase tracking-wider ${
                        order.status === "pending"
                          ? "bg-brand-light text-brand-dark"
                          : order.status === "shipped"
                            ? "bg-blue-100 text-blue-800"
                            : order.status === "completed"
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-gray-200 text-gray-600"
                      }`}>
                        {order.status === "pending" ? "En attente" : order.status === "shipped" ? "Expédié" : order.status === "completed" ? "Livré" : "Annulé"}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
