import React, { useState, useEffect } from "react";
import { 
  TrendingUp, 
  Package, 
  DollarSign, 
  AlertCircle, 
  Plus, 
  Trash2, 
  Edit2, 
  Check, 
  X, 
  RefreshCw, 
  Box, 
  Truck, 
  Layers,
  ImageIcon,
  Upload,
  Link
} from "lucide-react";
import { Product, User, Order } from "../types";

interface MerchantDashboardViewProps {
  currentUser: User;
  onRefreshProducts: () => void;
  categories: string[];
}

export default function MerchantDashboardView({
  currentUser,
  onRefreshProducts,
  categories
}: MerchantDashboardViewProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Form State for listing new product
  const [isAdding, setIsAdding] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState(categories[0] || "Jeux Vidéo");
  const [stock, setStock] = useState("1");
  const [imageUrl, setImageUrl] = useState("");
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
        setImageUrl(e.target.result as string);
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

  // Edit State
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [editStock, setEditStock] = useState("");
  const [editPrice, setEditPrice] = useState("");

  const fetchData = async () => {
    setLoading(true);
    try {
      // Get products of this merchant
      const pRes = await fetch(`/api/products?merchantId=${currentUser.id}`);
      const pData = await pRes.json();
      setProducts(pData);

      // Get orders of this merchant
      const oRes = await fetch(`/api/orders?merchantId=${currentUser.id}`);
      const oData = await oRes.json();
      setOrders(oData);
    } catch (err) {
      console.error("Error fetching merchant data", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, [currentUser.id]);

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price || !stock) return;

    // Use placeholder game/geek image if empty
    const img = imageUrl.trim() || "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600";

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          merchantId: currentUser.id,
          title,
          description,
          price: Number(price),
          category,
          stock: Number(stock),
          imageUrl: img
        })
      });

      if (res.ok) {
        setIsAdding(false);
        // Clear form
        setTitle("");
        setDescription("");
        setPrice("");
        setStock("1");
        setImageUrl("");
        
        fetchData();
        onRefreshProducts();
      }
    } catch (err) {
      console.error("Error listing new product", err);
    }
  };

  const handleUpdateStockPrice = async (product: Product) => {
    try {
      const res = await fetch(`/api/products/${product.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          stock: Number(editStock),
          price: Number(editPrice)
        })
      });

      if (res.ok) {
        setEditingProduct(null);
        fetchData();
        onRefreshProducts();
      }
    } catch (err) {
      console.error("Error updating product stock/price", err);
    }
  };

  const handleDeleteProduct = async (productId: string) => {
    if (!confirm("Voulez-vous vraiment supprimer cette annonce ?")) return;

    try {
      const res = await fetch(`/api/products/${productId}`, {
        method: "DELETE"
      });

      if (res.ok) {
        fetchData();
        onRefreshProducts();
      }
    } catch (err) {
      console.error("Error deleting product", err);
    }
  };

  const handleOrderStatusUpdate = async (orderId: string, status: "pending" | "shipped" | "completed" | "cancelled") => {
    try {
      const res = await fetch(`/api/orders/${orderId}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status })
      });

      if (res.ok) {
        fetchData();
      }
    } catch (err) {
      console.error("Error updating order status", err);
    }
  };

  // Calculations for stats dashboard
  const activeListingsCount = products.length;
  const totalRevenue = orders
    .filter(o => o.status === "shipped" || o.status === "completed")
    .reduce((acc, o) => acc + o.totalAmount, 0);

  const pendingOrdersCount = orders.filter(o => o.status === "pending").length;
  const lowStockProducts = products.filter(p => p.stock <= 2 && p.stock > 0);

  return (
    <div className="space-y-6 max-w-7xl mx-auto px-4 md:px-6 py-6 animate-fade-in">
      
      {/* Header card with brand premium design */}
      <div className="bg-gradient-to-r from-dark to-dark-light border border-brand/20 rounded-3xl p-6 md:p-8 text-white shadow-xl flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand/10 text-teal-300 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border border-brand/20">
            <Layers className="w-3.5 h-3.5 text-teal-300" />
            Espace Professionnel Vendeur
          </div>
          <h2 className="text-2xl md:text-3xl font-black text-teal-300 tracking-wider">
            {currentUser.shopName || "Ma Boutique Geek"}
          </h2>
          <p className="text-gray-300 text-xs md:text-sm mt-1 max-w-xl">
            {currentUser.bio || "Gérez vos annonces rétro-gaming, suivez vos livraisons et visualisez vos revenus."}
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => setIsAdding(true)}
            className="px-5 py-2.5 bg-brand hover:bg-brand-hover text-white rounded-xl text-xs font-extrabold shadow-lg shadow-brand/20 transition-all cursor-pointer flex items-center gap-2"
          >
            <Plus className="w-4 h-4" />
            Mettre en vente
          </button>
          
          <button
            onClick={fetchData}
            className="p-2.5 bg-dark-light hover:bg-dark border border-brand/20 rounded-xl text-teal-300 transition-all cursor-pointer"
            title="Rafraîchir les données"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Mini-Bento metrics counters */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Metric block 1 */}
        <div className="bg-white p-4 rounded-2xl border border-gray-150 shadow-xs flex items-center gap-3">
          <div className="p-3 bg-dark-light text-brand rounded-xl border border-brand/10">
            <DollarSign className="w-5 h-5 text-brand" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">Chiffre d'Affaires</p>
            <p className="text-base font-black text-dark">{totalRevenue.toLocaleString("fr-FR")} FCFA</p>
            <p className="text-[9px] text-brand-dark font-extrabold">Commandes expédiées</p>
          </div>
        </div>

        {/* Metric block 2 */}
        <div className="bg-white p-4 rounded-2xl border border-gray-150 shadow-xs flex items-center gap-3">
          <div className="p-3 bg-dark-light text-brand rounded-xl border border-brand/10">
            <Package className="w-5 h-5 text-brand" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">Annonces Actives</p>
            <p className="text-base font-black text-dark">{activeListingsCount}</p>
            <p className="text-[9px] text-gray-500">Objets visibles au catalogue</p>
          </div>
        </div>

        {/* Metric block 3 */}
        <div className="bg-white p-4 rounded-2xl border border-gray-150 shadow-xs flex items-center gap-3">
          <div className="p-3 bg-dark-light text-brand rounded-xl border border-brand/10">
            <AlertCircle className="w-5 h-5 text-brand" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">Stocks Faibles</p>
            <p className="text-base font-black text-brand-dark">{lowStockProducts.length}</p>
            <p className="text-[9px] text-brand font-extrabold">Moins de 2 ex.</p>
          </div>
        </div>

        {/* Metric block 4 */}
        <div className="bg-white p-4 rounded-2xl border border-gray-150 shadow-xs flex items-center gap-3">
          <div className="p-3 bg-dark-light text-brand rounded-xl border border-brand/10">
            <TrendingUp className="w-5 h-5 text-brand" />
          </div>
          <div>
            <p className="text-[10px] text-gray-400 font-extrabold uppercase tracking-wider">Commandes Neuves</p>
            <p className="text-base font-black text-dark">{pendingOrdersCount}</p>
            <p className="text-[9px] text-blue-600 font-extrabold">À expédier en priorité</p>
          </div>
        </div>

      </div>

      {/* Main Two-column panel layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Left Column: List of items currently in stock */}
        <div className="lg:col-span-2 bg-white rounded-3xl border border-gray-150 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-extrabold text-sm text-dark flex items-center gap-1.5">
              <Box className="w-4.5 h-4.5 text-brand" />
              Mes Annonces et Stocks
            </h3>
            <span className="text-xs font-bold text-brand bg-dark-light px-2.5 py-1 rounded-md border border-brand/10">
              {products.length} articles
            </span>
          </div>

          <div className="p-4">
            {loading ? (
              <div className="py-12 text-center">
                <span className="inline-block w-6 h-6 border-2 border-brand border-t-transparent rounded-full animate-spin" />
                <p className="text-xs text-gray-400 mt-2">Chargement de vos stocks...</p>
              </div>
            ) : products.length === 0 ? (
              <div className="py-16 text-center text-gray-400 space-y-3">
                <Package className="w-12 h-12 mx-auto text-gray-300" />
                <p className="text-xs font-bold text-gray-700">Aucun article publié pour le moment</p>
                <button
                  onClick={() => setIsAdding(true)}
                  className="mt-3 text-xs font-bold text-brand-dark hover:underline"
                >
                  Publier ma première annonce d'article !
                </button>
              </div>
            ) : (
              <div className="divide-y divide-gray-100">
                {products.map((p) => (
                  <div key={p.id} className="py-3.5 flex items-center gap-4">
                    <img 
                      src={p.imageUrl} 
                      alt={p.title} 
                      className="w-14 h-14 rounded-xl object-cover border shrink-0 bg-gray-50"
                    />
                    
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-xs text-gray-800 truncate">{p.title}</h4>
                        <span className="text-[10px] text-brand bg-dark-light border border-brand/10 px-1.5 py-0.5 rounded uppercase font-bold shrink-0">
                          {p.category}
                        </span>
                      </div>

                      {editingProduct?.id === p.id ? (
                        <div className="mt-2 flex items-center gap-3 bg-gray-50 p-2 rounded-lg border border-gray-150 max-w-sm">
                          <div className="w-20">
                            <label className="text-[8px] uppercase font-bold text-gray-400">Prix</label>
                            <input 
                              type="number"
                              value={editPrice}
                              onChange={(e) => setEditPrice(e.target.value)}
                              className="w-full px-2 py-1 bg-white border border-gray-300 rounded text-xs focus:ring-1 focus:ring-brand"
                            />
                          </div>
                          <div className="w-16">
                            <label className="text-[8px] uppercase font-bold text-gray-400">Stock</label>
                            <input 
                              type="number"
                              value={editStock}
                              onChange={(e) => setEditStock(e.target.value)}
                              className="w-full px-2 py-1 bg-white border border-gray-300 rounded text-xs focus:ring-1 focus:ring-brand"
                            />
                          </div>
                          <div className="flex gap-1 pt-4">
                            <button
                              onClick={() => handleUpdateStockPrice(p)}
                              className="p-1 bg-dark-light hover:bg-dark text-teal-300 border border-brand/20 rounded cursor-pointer"
                              title="Valider"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => setEditingProduct(null)}
                              className="p-1 bg-red-50 hover:bg-red-100 text-red-600 rounded cursor-pointer"
                              title="Annuler"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-4 mt-1">
                          <p className="text-sm font-black text-gray-900">{p.price.toLocaleString("fr-FR")} FCFA</p>
                          <span className={`text-[10px] font-bold ${
                            p.stock === 0 ? "text-red-600 bg-red-50 px-1.5 py-0.5 rounded" : p.stock <= 2 ? "text-brand-dark bg-brand-light px-1.5 py-0.5 rounded" : "text-gray-400"
                          }`}>
                            {p.stock === 0 ? "Rupture" : p.stock <= 2 ? `Stock faible (${p.stock})` : `${p.stock} disponibles`}
                          </span>
                        </div>
                      )}
                    </div>

                    {editingProduct?.id !== p.id && (
                      <div className="flex gap-1">
                        <button
                          onClick={() => {
                            setEditingProduct(p);
                            setEditPrice(String(p.price));
                            setEditStock(String(p.stock));
                          }}
                          className="p-1.5 hover:bg-gray-100 rounded text-gray-500 hover:text-brand transition-colors cursor-pointer"
                          title="Modifier les stocks"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteProduct(p.id)}
                          className="p-1.5 hover:bg-red-50 rounded text-gray-400 hover:text-red-500 transition-colors cursor-pointer"
                          title="Supprimer l'annonce"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Active orders received */}
        <div className="bg-white rounded-3xl border border-gray-150 shadow-xs overflow-hidden">
          <div className="p-4 border-b border-gray-100">
            <h3 className="font-extrabold text-sm text-dark flex items-center gap-1.5">
              <Truck className="w-4.5 h-4.5 text-brand" />
              Commandes reçues
            </h3>
          </div>

          <div className="p-4">
            {loading ? (
              <div className="py-12 text-center">
                <span className="inline-block w-4 h-4 border-2 border-brand border-t-transparent rounded-full animate-spin" />
              </div>
            ) : orders.length === 0 ? (
              <div className="py-12 text-center text-gray-400">
                <p className="text-xs font-semibold">Aucune commande en attente.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="p-3 bg-gray-50 border border-gray-150 rounded-2xl space-y-2">
                    <div className="flex justify-between items-start gap-2">
                      <div className="min-w-0">
                        <p className="text-xs font-black text-gray-900 truncate">{order.productTitle}</p>
                        <p className="text-[10px] text-gray-400">Qté : {order.quantity}</p>
                        <p className="text-[10px] text-gray-400">Client : {order.buyerEmail}</p>
                        <p className="text-[10px] text-gray-400">Date : {new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                      <span className="text-xs font-extrabold text-brand bg-dark-light border border-brand/10 px-2 py-0.5 rounded">
                        {order.totalAmount.toLocaleString("fr-FR")} FCFA
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-1 border-t border-gray-100">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        order.status === "pending" 
                          ? "bg-brand-light text-brand-dark" 
                          : order.status === "shipped" 
                            ? "bg-blue-100 text-blue-800" 
                            : order.status === "completed" 
                              ? "bg-emerald-100 text-emerald-800" 
                              : "bg-gray-150 text-gray-500"
                      }`}>
                        {order.status === "pending" ? "À traiter" : order.status === "shipped" ? "En route" : order.status === "completed" ? "Livrée" : "Annulée"}
                      </span>

                      {order.status === "pending" && (
                        <button
                          onClick={() => handleOrderStatusUpdate(order.id, "shipped")}
                          className="flex items-center gap-1 px-2.5 py-1 bg-dark-light text-teal-300 border border-brand/20 hover:bg-dark rounded text-[10px] font-bold uppercase transition-all cursor-pointer"
                        >
                          <Truck className="w-3 h-3" />
                          Expédier
                        </button>
                      )}

                      {order.status === "shipped" && (
                        <button
                          onClick={() => handleOrderStatusUpdate(order.id, "completed")}
                          className="flex items-center gap-1 px-2.5 py-1 bg-blue-600 hover:bg-blue-700 text-white rounded text-[10px] font-bold uppercase transition-all cursor-pointer"
                        >
                          <Check className="w-3 h-3" />
                          Confirmer
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Pop-up: Add/Publish Product Form Modal */}
      {isAdding && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark/80 backdrop-blur-md animate-fade-in">
          <div className="relative w-full max-w-xl bg-dark rounded-2xl shadow-2xl overflow-hidden border border-brand/20 flex flex-col max-h-[90vh] text-white">
            
            <div className="p-6 bg-gradient-to-r from-dark to-dark-light text-white flex justify-between items-center border-b border-brand/20">
              <div>
                <h3 className="font-extrabold text-lg text-teal-300">
                  Publier une annonce d'article
                </h3>
                <p className="text-xs text-gray-300">Remplissez les détails pour vendre votre objet rétro en Francs CFA.</p>
              </div>
              <button 
                onClick={() => setIsAdding(false)}
                className="p-1 rounded-full bg-white/5 text-teal-300 hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateProduct} className="p-6 overflow-y-auto space-y-4">
              {/* Product title */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-teal-300/80 uppercase tracking-wider block">Titre de l'annonce</label>
                <input
                  type="text"
                  required
                  placeholder="ex: Nintendo 64 en boîte d'origine"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-dark-light border border-brand/20 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand"
                />
              </div>

              {/* Description */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-teal-300/80 uppercase tracking-wider block">Description détaillée</label>
                <textarea
                  required
                  placeholder="Décrivez l'état de l'objet, ce qui est inclus, l'état de fonctionnement..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 bg-dark-light border border-brand/20 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand resize-none"
                />
              </div>

              {/* Grid: Category, Price, Stock */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-teal-300/80 uppercase tracking-wider block">Catégorie</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-dark-light border border-brand/20 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand"
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-teal-300/80 uppercase tracking-wider block">Prix (FCFA)</label>
                  <input
                    type="number"
                    required
                    min="100"
                    placeholder="ex: 25000"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="w-full px-3 py-2 bg-dark-light border border-brand/20 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-teal-300/80 uppercase tracking-wider block">Quantité / Stock</label>
                  <input
                    type="number"
                    required
                    min="1"
                    placeholder="1"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className="w-full px-3 py-2 bg-dark-light border border-brand/20 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand"
                  />
                </div>
              </div>

              {/* Product Image Option Selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-teal-300/80 uppercase tracking-wider block">Image de l'article</label>
                <div className="flex gap-2 p-1 bg-dark-light border border-brand/10 rounded-xl">
                  <button
                    type="button"
                    onClick={() => setImageSource("upload")}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      imageSource === "upload"
                        ? "bg-brand text-white shadow-xs"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <Upload className="w-3.5 h-3.5" />
                    Importer l'image
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageSource("url")}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      imageSource === "url"
                        ? "bg-brand text-white shadow-xs"
                        : "text-gray-400 hover:text-white"
                    }`}
                  >
                    <Link className="w-3.5 h-3.5" />
                    Lien Web (URL)
                  </button>
                </div>

                {imageSource === "upload" ? (
                  <div className="space-y-2">
                    {imageUrl && imageUrl.startsWith("data:") ? (
                      <div className="relative p-2 bg-dark-light border border-brand/10 rounded-2xl flex items-center gap-3">
                        <img
                          src={imageUrl}
                          alt="Aperçu de l'article"
                          className="w-16 h-16 rounded-xl object-cover border border-brand/20"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-gray-200 truncate">Fichier importé avec succès</p>
                          <p className="text-[10px] text-emerald-400 font-bold">✓ Prêt pour la publication</p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setImageUrl("")}
                          className="px-3 py-1.5 bg-red-950/40 hover:bg-red-900/40 text-red-400 rounded-lg text-[10px] font-bold border border-red-500/20 transition-all cursor-pointer"
                        >
                          Supprimer
                        </button>
                      </div>
                    ) : (
                      <label
                        onDragEnter={handleDrag}
                        onDragOver={handleDrag}
                        onDragLeave={handleDrag}
                        onDrop={handleDrop}
                        className={`flex flex-col items-center justify-center p-6 border-2 border-dashed rounded-2xl cursor-pointer transition-all ${
                          dragActive
                            ? "border-brand bg-brand/5"
                            : "border-brand/20 bg-dark-light/50 hover:bg-dark-light"
                        }`}
                      >
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                        <Upload className="w-8 h-8 text-brand/50 mb-2" />
                        <span className="text-xs font-bold text-gray-200 text-center">
                          Glissez-déposez l'image ici
                        </span>
                        <span className="text-[10px] text-gray-500 text-center mt-1">
                          ou cliquez pour parcourir vos fichiers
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
                      placeholder="https://images.unsplash.com/..."
                      value={imageUrl}
                      onChange={(e) => setImageUrl(e.target.value)}
                      className="w-full pl-9 pr-4 py-2 bg-dark-light border border-brand/20 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-brand"
                    />
                  </div>
                )}
                <p className="text-[10px] text-gray-400">
                  💡 Astuce : Laissez vide ou sans fichier pour utiliser une image de démonstration par défaut.
                </p>
              </div>

              {/* Form Buttons */}
              <div className="pt-4 border-t border-brand/10 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAdding(false)}
                  className="px-4 py-2 text-xs text-gray-400 hover:text-white transition-all cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-brand hover:bg-brand-hover text-white rounded-xl text-xs font-extrabold shadow-md shadow-brand/20 cursor-pointer"
                >
                  Publier l'annonce
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}
