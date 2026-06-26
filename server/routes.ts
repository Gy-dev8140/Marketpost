import { Router } from "express";
import { readDb, writeDb } from "./db";

export const apiRouter = Router();

// Authentication API
apiRouter.post("/auth/login", (req, res) => {
  const { email, password } = req.body;
  const db = readDb();
  
  const user = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  
  if (!user) {
    return res.status(401).json({ error: "Utilisateur non trouvé avec cet email." });
  }

  if (user.role === "admin") {
    if (password !== "admin2026") {
      return res.status(401).json({ error: "Mot de passe administrateur incorrect." });
    }
  }

  res.json({
    success: true,
    user
  });
});

apiRouter.post("/auth/admin-login", (req, res) => {
  const { email, password } = req.body;
  const db = readDb();

  if (email.toLowerCase() !== "admin@assigame.com") {
    return res.status(401).json({ error: "Identifiant administrateur incorrect." });
  }

  if (password !== "admin2026") {
    return res.status(401).json({ error: "Mot de passe administrateur incorrect. Utilisez 'admin2026'." });
  }

  const adminUser = db.users.find((u) => u.id === "usr_admin");
  if (!adminUser) {
    return res.status(404).json({ error: "Compte administrateur introuvable." });
  }

  res.json({
    success: true,
    user: adminUser
  });
});

apiRouter.post("/auth/register", (req, res) => {
  const { email, role, shopName, bio } = req.body;
  const db = readDb();

  const existing = db.users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (existing) {
    return res.status(400).json({ error: "Cet email est déjà enregistré." });
  }

  const newUser = {
    id: `usr_${Math.random().toString(36).substring(2, 9)}`,
    email,
    role: role || "visitor",
    shopName: role === "merchant" ? (shopName || "Ma Boutique") : undefined,
    bio: bio || "",
    avatar: `https://images.unsplash.com/photo-${role === "merchant" ? "1534528741775-53994a69daeb" : "1535713875002-d1d0cf377fde"}?w=150`,
    createdAt: new Date().toISOString()
  };

  db.users.push(newUser);
  writeDb(db);

  res.status(201).json({
    success: true,
    user: newUser
  });
});

// Users Management (Admin)
apiRouter.get("/users", (req, res) => {
  const db = readDb();
  res.json(db.users);
});

apiRouter.put("/users/:id", (req, res) => {
  const { id } = req.params;
  const { shopName, bio, avatar } = req.body;
  const db = readDb();

  const userIdx = db.users.findIndex((u) => u.id === id);
  if (userIdx === -1) {
    return res.status(404).json({ error: "Utilisateur introuvable." });
  }

  db.users[userIdx] = {
    ...db.users[userIdx],
    shopName: shopName !== undefined ? shopName : db.users[userIdx].shopName,
    bio: bio !== undefined ? bio : db.users[userIdx].bio,
    avatar: avatar !== undefined ? avatar : db.users[userIdx].avatar,
  };

  writeDb(db);
  res.json({ success: true, user: db.users[userIdx] });
});

// Products API
apiRouter.get("/products", (req, res) => {
  const db = readDb();
  const { category, search, merchantId } = req.query;
  
  let result = [...db.products];

  if (merchantId) {
    result = result.filter(p => p.merchantId === merchantId);
  }

  if (category && category !== "all") {
    result = result.filter(p => p.category === category);
  }

  if (search) {
    const searchStr = (search as string).toLowerCase();
    result = result.filter(p => 
      p.title.toLowerCase().includes(searchStr) || 
      p.description.toLowerCase().includes(searchStr)
    );
  }

  result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  res.json(result);
});

apiRouter.post("/products", (req, res) => {
  const { merchantId, title, description, price, category, stock, imageUrl } = req.body;
  const db = readDb();

  const merchant = db.users.find(u => u.id === merchantId);
  if (!merchant || merchant.role !== "merchant") {
    return res.status(403).json({ error: "Seul un commerçant peut publier un produit." });
  }

  const newProduct = {
    id: `prod_${Math.random().toString(36).substring(2, 9)}`,
    merchantId,
    merchantName: merchant.shopName || merchant.email,
    title: title || "Produit sans titre",
    description: description || "",
    price: Number(price) || 0,
    category: category || "Autre",
    stock: Number(stock) === 0 ? 0 : (Number(stock) || 1),
    imageUrl: imageUrl || "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600",
    createdAt: new Date().toISOString()
  };

  db.products.push(newProduct);
  writeDb(db);

  res.status(201).json({ success: true, product: newProduct });
});

apiRouter.put("/products/:id", (req, res) => {
  const { id } = req.params;
  const { title, description, price, category, stock, imageUrl } = req.body;
  const db = readDb();

  const productIdx = db.products.findIndex(p => p.id === id);
  if (productIdx === -1) {
    return res.status(404).json({ error: "Produit non trouvé." });
  }

  db.products[productIdx] = {
    ...db.products[productIdx],
    title: title !== undefined ? title : db.products[productIdx].title,
    description: description !== undefined ? description : db.products[productIdx].description,
    price: price !== undefined ? Number(price) : db.products[productIdx].price,
    category: category !== undefined ? category : db.products[productIdx].category,
    stock: stock !== undefined ? Number(stock) : db.products[productIdx].stock,
    imageUrl: imageUrl !== undefined ? imageUrl : db.products[productIdx].imageUrl,
  };

  writeDb(db);
  res.json({ success: true, product: db.products[productIdx] });
});

apiRouter.delete("/products/:id", (req, res) => {
  const { id } = req.params;
  const db = readDb();

  const productIdx = db.products.findIndex(p => p.id === id);
  if (productIdx === -1) {
    return res.status(404).json({ error: "Produit non trouvé." });
  }

  db.products.splice(productIdx, 1);
  writeDb(db);

  res.json({ success: true, message: "Produit supprimé avec succès." });
});

// Orders (Transactions) API
apiRouter.get("/orders", (req, res) => {
  const db = readDb();
  const { buyerId, merchantId } = req.query;

  let result = [...db.orders];

  if (buyerId) {
    result = result.filter(o => o.buyerId === buyerId);
  }
  if (merchantId) {
    result = result.filter(o => o.merchantId === merchantId);
  }

  result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  res.json(result);
});

apiRouter.post("/orders", (req, res) => {
  const { productId, buyerId, quantity, paymentMethod } = req.body;
  const db = readDb();

  const productIdx = db.products.findIndex(p => p.id === productId);
  if (productIdx === -1) {
    return res.status(404).json({ error: "Produit non trouvé." });
  }

  const product = db.products[productIdx];
  const orderQty = Number(quantity) || 1;

  if (product.stock < orderQty) {
    return res.status(400).json({ error: `Stock insuffisant. Seulement ${product.stock} articles disponibles.` });
  }

  const buyer = db.users.find(u => u.id === buyerId);
  if (!buyer) {
    return res.status(404).json({ error: "Acheteur introuvable." });
  }

  product.stock -= orderQty;

  const totalAmount = product.price * orderQty;

  const newOrder = {
    id: `ord_${Math.random().toString(36).substring(2, 9)}`,
    productId: product.id,
    productTitle: product.title,
    productPrice: product.price,
    productImageUrl: product.imageUrl,
    buyerId: buyer.id,
    buyerEmail: buyer.email,
    merchantId: product.merchantId,
    merchantName: product.merchantName,
    quantity: orderQty,
    totalAmount,
    status: "pending" as const,
    paymentMethod: paymentMethod || "Carte Bancaire",
    createdAt: new Date().toISOString()
  };

  db.orders.push(newOrder);

  const autoMsg = {
    id: `msg_${Math.random().toString(36).substring(2, 9)}`,
    senderId: product.merchantId,
    senderEmail: product.merchantName,
    senderRole: "merchant" as const,
    receiverId: buyer.id,
    receiverEmail: buyer.email,
    receiverRole: buyer.role as any,
    productId: product.id,
    productTitle: product.title,
    content: `Merci pour votre achat de "${product.title}" ! Votre commande numéro ${newOrder.id} a bien été enregistrée et est en cours de préparation.`,
    createdAt: new Date(Date.now() + 1000).toISOString()
  };
  db.messages.push(autoMsg);

  writeDb(db);

  res.status(201).json({ success: true, order: newOrder });
});

apiRouter.put("/orders/:id/status", (req, res) => {
  const { id } = req.params;
  const { status } = req.body;
  const db = readDb();

  const orderIdx = db.orders.findIndex(o => o.id === id);
  if (orderIdx === -1) {
    return res.status(404).json({ error: "Commande non trouvée." });
  }

  db.orders[orderIdx].status = status;
  writeDb(db);

  res.json({ success: true, order: db.orders[orderIdx] });
});

// Messaging API
apiRouter.get("/messages", (req, res) => {
  const { userId } = req.query;
  const db = readDb();

  if (!userId) {
    return res.json([]);
  }

  const userMessages = db.messages.filter(
    (m) => m.senderId === userId || m.receiverId === userId
  );

  res.json(userMessages);
});

apiRouter.post("/messages", (req, res) => {
  const { senderId, receiverId, content, productId, productTitle } = req.body;
  const db = readDb();

  const sender = db.users.find(u => u.id === senderId);
  const receiver = db.users.find(u => u.id === receiverId);

  if (!sender || !receiver) {
    return res.status(404).json({ error: "Expéditeur ou destinataire introuvable." });
  }

  const newMessage = {
    id: `msg_${Math.random().toString(36).substring(2, 9)}`,
    senderId,
    senderEmail: sender.email,
    senderRole: sender.role,
    receiverId,
    receiverEmail: receiver.email,
    receiverRole: receiver.role,
    productId,
    productTitle,
    content,
    createdAt: new Date().toISOString()
  };

  db.messages.push(newMessage);
  writeDb(db);

  res.status(201).json({ success: true, message: newMessage });
});
