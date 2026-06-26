import React, { useState, useEffect, useRef } from "react";
import { 
  Send, 
  MessageSquare, 
  User as UserIcon, 
  ShoppingBag, 
  Clock, 
  Sparkles,
  ArrowLeft
} from "lucide-react";
import { User, Message, ChatThread } from "../types";

interface MessagingViewProps {
  currentUser: User;
  onSendMessageTrigger?: (msg: Message) => void;
  // Optional pre-selected product info to initiate negotiation
  initialProductContact?: {
    merchantId: string;
    merchantName: string;
    productId: string;
    productTitle: string;
  } | null;
}

export default function MessagingView({
  currentUser,
  onSendMessageTrigger,
  initialProductContact
}: MessagingViewProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [threads, setThreads] = useState<ChatThread[]>([]);
  const [selectedThreadIdx, setSelectedThreadIdx] = useState<number>(-1);
  const [typedMessage, setTypedMessage] = useState("");
  const [loading, setLoading] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Fetch all messages involving the current user
  const fetchMessages = async () => {
    try {
      const res = await fetch(`/api/messages?userId=${currentUser.id}`);
      const data: Message[] = await res.json();
      setMessages(data);

      // Group messages by conversational thread
      const groupedThreads: { [key: string]: Message[] } = {};
      
      data.forEach((msg) => {
        const otherUserId = msg.senderId === currentUser.id ? msg.receiverId : msg.senderId;
        const otherUserEmail = msg.senderId === currentUser.id ? msg.receiverEmail : msg.senderEmail;
        const otherUserRole = msg.senderId === currentUser.id ? msg.receiverRole : msg.senderRole;

        if (!groupedThreads[otherUserId]) {
          groupedThreads[otherUserId] = [];
        }
        groupedThreads[otherUserId].push(msg);
      });

      // Map to ChatThread object list
      const formattedThreads: ChatThread[] = Object.keys(groupedThreads).map((otherId) => {
        const threadMsgs = groupedThreads[otherId];
        // Sort individual thread messages chronologically
        threadMsgs.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());

        const lastMsg = threadMsgs[threadMsgs.length - 1];
        
        return {
          otherUser: {
            id: otherId,
            email: lastMsg.senderId === currentUser.id ? lastMsg.receiverEmail : lastMsg.senderEmail,
            role: lastMsg.senderId === currentUser.id ? lastMsg.receiverRole : lastMsg.senderRole,
          },
          lastMessage: lastMsg,
          messages: threadMsgs
        };
      });

      // Sort threads by latest activity first
      formattedThreads.sort((a, b) => new Date(b.lastMessage.createdAt).getTime() - new Date(a.lastMessage.createdAt).getTime());

      setThreads(formattedThreads);

      // If we had a previously selected thread, preserve it by matching user ID
      if (selectedThreadIdx !== -1 && formattedThreads.length > 0) {
        const prevId = threads[selectedThreadIdx]?.otherUser.id;
        if (prevId) {
          const matchIdx = formattedThreads.findIndex(t => t.otherUser.id === prevId);
          if (matchIdx !== -1) {
            setSelectedThreadIdx(matchIdx);
          }
        }
      } else if (formattedThreads.length > 0 && selectedThreadIdx === -1) {
        // Default to first thread
        setSelectedThreadIdx(0);
      }
    } catch (err) {
      console.error("Error fetching messages", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 4000); // Poll for new messages
    return () => clearInterval(interval);
  }, [currentUser.id]);

  // Handle auto product contact creation
  useEffect(() => {
    if (initialProductContact) {
      // Check if thread already exists with this merchant
      const existingIdx = threads.findIndex(t => t.otherUser.id === initialProductContact.merchantId);
      if (existingIdx !== -1) {
        setSelectedThreadIdx(existingIdx);
      } else {
        // Pre-fill a welcome message referencing the game product
        setTypedMessage(`Bonjour, je suis intéressé(e) par votre article "${initialProductContact.productTitle}". Est-il toujours disponible ?`);
      }
    }
  }, [initialProductContact, threads.length]);

  // Scroll to bottom on thread change or new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [selectedThreadIdx, messages.length]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!typedMessage.trim()) return;

    let targetReceiverId = "";
    let targetReceiverEmail = "";
    let targetReceiverRole: any = "visitor";

    if (selectedThreadIdx !== -1 && threads[selectedThreadIdx]) {
      const activeThread = threads[selectedThreadIdx];
      targetReceiverId = activeThread.otherUser.id;
      targetReceiverEmail = activeThread.otherUser.email;
      targetReceiverRole = activeThread.otherUser.role;
    } else if (initialProductContact) {
      targetReceiverId = initialProductContact.merchantId;
      targetReceiverEmail = initialProductContact.merchantName;
      targetReceiverRole = "merchant";
    } else {
      return;
    }

    try {
      const payload = {
        senderId: currentUser.id,
        receiverId: targetReceiverId,
        content: typedMessage.trim(),
        productId: initialProductContact?.productId,
        productTitle: initialProductContact?.productTitle
      };

      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setTypedMessage("");
        fetchMessages();
      }
    } catch (err) {
      console.error("Error sending message", err);
    }
  };

  const activeThread = selectedThreadIdx !== -1 ? threads[selectedThreadIdx] : null;

  return (
    <div className="bg-white rounded-3xl border border-gray-150 overflow-hidden shadow-sm h-[600px] flex text-neutral-900">
      
      {/* Sidebar - Threads List */}
      <div className={`w-full md:w-80 border-r border-gray-150 flex flex-col shrink-0 ${
        activeThread ? "hidden md:flex" : "flex"
      }`}>
        <div className="p-4 border-b border-gray-100 bg-gray-50/70">
          <h3 className="font-extrabold text-gray-900 text-sm flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-brand" />
            Mes Échanges
          </h3>
          <p className="text-[10px] text-gray-400">Négociez et discutez avec la communauté.</p>
        </div>

        {loading && threads.length === 0 ? (
          <div className="p-8 text-center text-gray-400">
            <span className="inline-block w-4 h-4 border-2 border-brand border-t-transparent rounded-full animate-spin" />
          </div>
        ) : threads.length === 0 ? (
          <div className="p-6 text-center text-gray-400 text-xs flex-1 flex flex-col justify-center items-center gap-2">
            <MessageSquare className="w-8 h-8 text-gray-300" />
            <p>Aucune discussion en cours.</p>
            <p className="text-[10px] text-gray-400 leading-relaxed max-w-[150px]">
              Cliquez sur l'icône de message sur une annonce pour initier un dialogue !
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100 overflow-y-auto flex-1">
            {threads.map((t, idx) => {
              const isSelected = selectedThreadIdx === idx;
              return (
                <div
                  key={t.otherUser.id}
                  onClick={() => setSelectedThreadIdx(idx)}
                  className={`p-4 cursor-pointer transition-colors flex items-start gap-3 ${
                    isSelected ? "bg-brand/5 border-l-4 border-brand" : "hover:bg-gray-50"
                  }`}
                >
                  <div className="w-10 h-10 rounded-full bg-dark border border-brand/20 flex items-center justify-center font-bold text-teal-300 shrink-0">
                    {t.otherUser.email.substring(0, 1).toUpperCase()}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-bold text-xs text-gray-800 truncate">
                        {t.otherUser.email.split("@")[0]}
                      </h4>
                      <span className="text-[8px] text-gray-400 shrink-0">
                        {new Date(t.lastMessage.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    
                    <span className="text-[8px] font-bold text-gray-400 uppercase tracking-wide">
                      {t.otherUser.role === "merchant" ? "Vendeur" : "Membre"}
                    </span>
                    
                    <p className="text-xs text-gray-500 truncate mt-0.5">
                      {t.lastMessage.senderId === currentUser.id ? "Vous : " : ""}
                      {t.lastMessage.content}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Main Messages Panel */}
      <div className={`flex-1 flex flex-col ${
        !activeThread ? "hidden md:flex bg-gray-50/50 justify-center items-center" : "flex"
      }`}>
        {activeThread ? (
          <>
            {/* Active Thread Header */}
            <div className="p-4 border-b border-gray-150 bg-white flex items-center gap-3">
              <button 
                onClick={() => setSelectedThreadIdx(-1)}
                className="p-1 text-gray-500 hover:text-brand rounded-lg md:hidden cursor-pointer"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>

              <div className="w-8 h-8 rounded-full bg-dark text-teal-300 border border-brand/10 flex items-center justify-center font-bold text-xs shrink-0">
                {activeThread.otherUser.email.substring(0, 1).toUpperCase()}
              </div>
              
              <div>
                <h4 className="font-extrabold text-sm text-gray-900 leading-tight">
                  {activeThread.otherUser.email}
                </h4>
                <p className="text-[10px] text-gray-400 uppercase font-semibold">
                  {activeThread.otherUser.role === "merchant" ? "Commerçant Pro" : "Acheteur"}
                </p>
              </div>
            </div>

            {/* Messages Scroll Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-neutral-50/50">
              {activeThread.messages.map((msg) => {
                const isMe = msg.senderId === currentUser.id;
                return (
                  <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[70%] p-3.5 rounded-2xl text-xs space-y-1 shadow-xs border ${
                      isMe 
                        ? "bg-dark text-white rounded-tr-none border-brand/25" 
                        : "bg-white text-gray-800 rounded-tl-none border-gray-150"
                    }`}>
                      {/* Optional metadata attached */}
                      {msg.productTitle && (
                        <div className={`px-2 py-1 rounded text-[10px] font-bold mb-1.5 border flex items-center gap-1.5 ${
                          isMe ? "bg-brand/10 border-brand/20 text-teal-300" : "bg-gray-50 border-gray-100 text-gray-600"
                        }`}>
                          <ShoppingBag className="w-3 h-3 shrink-0 text-brand" />
                          <span className="truncate">Article : {msg.productTitle}</span>
                        </div>
                      )}
                      
                      <p className="leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                      
                      <div className={`text-[8px] text-right mt-1 ${isMe ? "text-teal-300" : "text-gray-400"}`}>
                        {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Composer Form */}
            <form onSubmit={handleSendMessage} className="p-4 border-t border-gray-150 bg-white flex gap-2">
              <input
                type="text"
                placeholder="Rédigez votre message ici..."
                value={typedMessage}
                onChange={(e) => setTypedMessage(e.target.value)}
                className="flex-1 px-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-brand focus:border-brand"
              />
              <button
                type="submit"
                className="p-2.5 bg-brand text-white hover:bg-brand-hover rounded-full border border-brand/20 transition-all shrink-0 cursor-pointer flex items-center justify-center"
                title="Envoyer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="text-center p-8 text-gray-400 text-xs space-y-2 font-medium">
            <MessageSquare className="w-12 h-12 text-gray-200 mx-auto" />
            <h4 className="font-bold text-gray-600 text-sm">Aucune discussion active</h4>
            <p className="max-w-xs text-gray-400 leading-relaxed mx-auto">
              Sélectionnez un fil de discussion dans la colonne de gauche ou contactez un vendeur depuis une annonce.
            </p>
          </div>
        )}
      </div>

    </div>
  );
}
