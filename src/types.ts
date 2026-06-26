export interface User {
  id: string;
  email: string;
  role: 'visitor' | 'merchant' | 'admin';
  shopName?: string;
  avatar?: string;
  bio?: string;
  createdAt: string;
}

export interface Product {
  id: string;
  merchantId: string;
  merchantName: string;
  title: string;
  description: string;
  price: number;
  category: string;
  stock: number;
  imageUrl: string;
  createdAt: string;
}

export interface Order {
  id: string;
  productId: string;
  productTitle: string;
  productPrice: number;
  productImageUrl: string;
  buyerId: string;
  buyerEmail: string;
  merchantId: string;
  merchantName: string;
  quantity: number;
  totalAmount: number;
  status: 'pending' | 'shipped' | 'completed' | 'cancelled';
  paymentMethod: string;
  createdAt: string;
}

export interface Message {
  id: string;
  senderId: string;
  senderEmail: string;
  senderRole: 'visitor' | 'merchant' | 'admin';
  receiverId: string;
  receiverEmail: string;
  receiverRole: 'visitor' | 'merchant' | 'admin';
  productId?: string;
  productTitle?: string;
  content: string;
  createdAt: string;
}

export interface ChatThread {
  otherUser: {
    id: string;
    email: string;
    role: string;
    shopName?: string;
  };
  lastMessage: Message;
  messages: Message[];
}

export interface CartItem {
  id: string; // Unique ID for cart item
  product: Product;
  quantity: number;
}

