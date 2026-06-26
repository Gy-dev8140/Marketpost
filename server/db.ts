import fs from "fs";
import path from "path";
import { User, Product, Order, Message } from "../src/types";

// Define db file paths using process.cwd() for robust environment compatibility
const DATA_DIR = path.join(process.cwd(), "data");
const DB_FILE = path.join(DATA_DIR, "db.json");

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Initial seed data
export const initialData = {
  users: [
    {
      id: "usr_admin",
      email: "admin@assigame.com",
      role: "admin" as const,
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150",
      bio: "Administrateur principal d'ASSIGAME. Modérateur et gestionnaire des flux financiers.",
      createdAt: new Date().toISOString()
    },
    {
      id: "usr_retro",
      email: "retro_shop@assigame.com",
      role: "merchant" as const,
      shopName: "Retro Gaming Club",
      avatar: "https://images.unsplash.com/photo-1566492031773-4f4e44671857?w=150",
      bio: "Spécialiste de la Game Boy, Super Nintendo et du retrogaming des années 90-2000.",
      createdAt: new Date().toISOString()
    },
    {
      id: "usr_geek",
      email: "geek_store@assigame.com",
      role: "merchant" as const,
      shopName: "Geek & Co",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150",
      bio: "Figurines officielles, goodies, mangas et t-shirts pour passionnés de pop culture.",
      createdAt: new Date().toISOString()
    },
    {
      id: "usr_lucas",
      email: "buyer_lucas@gmail.com",
      role: "visitor" as const,
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150",
      bio: "Passionné de RPG japonais et de jeux de cartes stratégiques.",
      createdAt: new Date().toISOString()
    },
    {
      id: "usr_emma",
      email: "buyer_emma@gmail.com",
      role: "visitor" as const,
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150",
      bio: "Chasseuse de trésors vintage et gameuse casual sur Switch.",
      createdAt: new Date().toISOString()
    }
  ],
  products: [
    {
      id: "prod_1",
      merchantId: "usr_retro",
      merchantName: "Retro Gaming Club",
      title: "Zelda: Tears of the Kingdom (Switch)",
      description: "Jeu en excellent état. Boîte d'origine complète en français. Un chef d'œuvre que je revends après l'avoir terminé à 100% !",
      price: 30000,
      category: "Jeux Vidéo",
      stock: 3,
      imageUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600",
      createdAt: new Date(Date.now() - 48 * 3600 * 1000).toISOString()
    },
    {
      id: "prod_2",
      merchantId: "usr_retro",
      merchantName: "Retro Gaming Club",
      title: "Console Game Boy Color (Lime Green)",
      description: "Console d'origine en parfait état de marche. Écran sans rayures profondes, haut-parleur puissant, cache pile d'origine présent.",
      price: 60000,
      category: "Consoles & Accessoires",
      stock: 1,
      imageUrl: "https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?w=600",
      createdAt: new Date(Date.now() - 72 * 3600 * 1000).toISOString()
    },
    {
      id: "prod_3",
      merchantId: "usr_geek",
      merchantName: "Geek & Co",
      title: "Sweat-shirt Vintage PlayStation logo 1994",
      description: "Sweat à capuche officiel de couleur gris chiné avec logo PS1 brodé sur le torse. Taille M, matière très douce et épaisse.",
      price: 20000,
      category: "Vêtements Geek",
      stock: 8,
      imageUrl: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600",
      createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString()
    },
    {
      id: "prod_4",
      merchantId: "usr_geek",
      merchantName: "Geek & Co",
      title: "Figurine Nendoroid Link - Breath of the Wild",
      description: "Figurine articulée de marque Good Smile Company. Neuve, boîte scellée avec tous les accessoires (arc, flèche archéonique, tablette Sheikah).",
      price: 35000,
      category: "Figurines & Goodies",
      stock: 5,
      imageUrl: "https://images.unsplash.com/photo-1608889174633-832235ed94d6?w=600",
      createdAt: new Date(Date.now() - 12 * 3600 * 1000).toISOString()
    },
    {
      id: "prod_5",
      merchantId: "usr_geek",
      merchantName: "Geek & Co",
      title: "L'Île Interdite - Jeu de société coopératif",
      description: "Excellent jeu coopératif pour toute la famille. Matériel de très bonne qualité, boîte métal d'origine. Complet et en parfait état.",
      price: 12000,
      category: "Jeux de Société",
      stock: 12,
      imageUrl: "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=600",
      createdAt: new Date(Date.now() - 96 * 3600 * 1000).toISOString()
    }
  ],
  orders: [
    {
      id: "ord_1",
      productId: "prod_1",
      productTitle: "Zelda: Tears of the Kingdom (Switch)",
      productPrice: 30000,
      productImageUrl: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?w=600",
      buyerId: "usr_lucas",
      buyerEmail: "buyer_lucas@gmail.com",
      merchantId: "usr_retro",
      merchantName: "Retro Gaming Club",
      quantity: 1,
      totalAmount: 30000,
      status: "completed" as const,
      paymentMethod: "Carte Bancaire",
      createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString()
    },
    {
      id: "ord_2",
      productId: "prod_3",
      productTitle: "Sweat-shirt Vintage PlayStation logo 1994",
      productPrice: 20000,
      productImageUrl: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=600",
      buyerId: "usr_emma",
      buyerEmail: "buyer_emma@gmail.com",
      merchantId: "usr_geek",
      merchantName: "Geek & Co",
      quantity: 2,
      totalAmount: 40000,
      status: "shipped" as const,
      paymentMethod: "PayPal",
      createdAt: new Date(Date.now() - 6 * 3600 * 1000).toISOString()
    }
  ],
  messages: [
    {
      id: "msg_1",
      senderId: "usr_lucas",
      senderEmail: "buyer_lucas@gmail.com",
      senderRole: "visitor" as const,
      receiverId: "usr_retro",
      receiverEmail: "retro_shop@assigame.com",
      receiverRole: "merchant" as const,
      productId: "prod_1",
      productTitle: "Zelda: Tears of the Kingdom (Switch)",
      content: "Bonjour, le jeu est-il toujours disponible ? Je peux l'acheter dès aujourd'hui.",
      createdAt: new Date(Date.now() - 25 * 3600 * 1000).toISOString()
    },
    {
      id: "msg_2",
      senderId: "usr_retro",
      senderEmail: "retro_shop@assigame.com",
      senderRole: "merchant" as const,
      receiverId: "usr_lucas",
      receiverEmail: "buyer_lucas@gmail.com",
      receiverRole: "visitor" as const,
      productId: "prod_1",
      productTitle: "Zelda: Tears of the Kingdom (Switch)",
      content: "Bonjour Lucas ! Oui, le jeu est toujours en stock. Je peux vous l'expédier dès demain matin.",
      createdAt: new Date(Date.now() - 24.8 * 3600 * 1000).toISOString()
    },
    {
      id: "msg_3",
      senderId: "usr_lucas",
      senderEmail: "buyer_lucas@gmail.com",
      senderRole: "visitor" as const,
      receiverId: "usr_retro",
      receiverEmail: "retro_shop@assigame.com",
      receiverRole: "merchant" as const,
      productId: "prod_1",
      productTitle: "Zelda: Tears of the Kingdom (Switch)",
      content: "Super ! Je viens de valider la commande. Merci beaucoup !",
      createdAt: new Date(Date.now() - 24 * 3600 * 1000).toISOString()
    }
  ]
};

export interface DbSchema {
  users: User[];
  products: Product[];
  orders: Order[];
  messages: Message[];
}

export function readDb(): DbSchema {
  try {
    if (!fs.existsSync(DB_FILE)) {
      fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), "utf-8");
      return initialData;
    }
    const raw = fs.readFileSync(DB_FILE, "utf-8");
    const parsed = JSON.parse(raw);
    
    // Check if the database has old Euros-based pricing or missing fields, and re-seed
    const testProd = parsed.products?.find((p: any) => p.id === "prod_1");
    if (testProd && testProd.price < 500) {
      fs.writeFileSync(DB_FILE, JSON.stringify(initialData, null, 2), "utf-8");
      return initialData;
    }
    return parsed;
  } catch (err) {
    console.error("Error reading database file, returning default seed", err);
    return initialData;
  }
}

export function writeDb(data: DbSchema) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Error writing database file", err);
  }
}
