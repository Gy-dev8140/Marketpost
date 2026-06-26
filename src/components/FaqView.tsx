import React, { useState } from "react";
import {
  HelpCircle,
  ChevronDown,
  ChevronUp,
  MessageSquare,
  ShieldCheck,
  Truck,
  CreditCard,
  Package,
  Users,
  Phone
} from "lucide-react";

interface FaqItem {
  question: string;
  answer: string;
  icon: React.ReactNode;
}

const FAQ_SECTIONS: { title: string; icon: React.ReactNode; color: string; items: FaqItem[] }[] = [
  {
    title: "Achats & Paiements",
    icon: <CreditCard className="w-5 h-5" />,
    color: "teal",
    items: [
      {
        question: "Comment payer mes achats sur ASSIGAME ?",
        answer: "ASSIGAME accepte plusieurs moyens de paiement adaptés au marché africain : Mobile Money (MTN, Moov, Orange), paiement à la livraison, et virement bancaire. Tous les prix sont affichés en Francs CFA (FCFA).",
        icon: <CreditCard className="w-4 h-4" />,
      },
      {
        question: "Mes informations de paiement sont-elles sécurisées ?",
        answer: "Oui, toutes les transactions sont chiffrées et sécurisées. Nous ne stockons jamais vos données bancaires directement sur nos serveurs. Toutes les opérations financières passent par des passerelles de paiement certifiées.",
        icon: <ShieldCheck className="w-4 h-4" />,
      },
      {
        question: "Puis-je annuler une commande après paiement ?",
        answer: "Vous pouvez demander l'annulation d'une commande tant que le vendeur ne l'a pas encore expédiée. Rendez-vous dans Mon Profil > Mes Achats et cliquez sur 'Demander l'annulation'. Le remboursement est traité sous 3-5 jours ouvrables.",
        icon: <Package className="w-4 h-4" />,
      },
    ],
  },
  {
    title: "Livraison & Expédition",
    icon: <Truck className="w-5 h-5" />,
    color: "blue",
    items: [
      {
        question: "Quels sont les délais de livraison ?",
        answer: "Les délais varient selon le vendeur et votre localisation. En général : Abidjan et périphérie 24-48h, autres villes 2-5 jours ouvrables. Chaque annonce précise les zones de livraison acceptées par le vendeur.",
        icon: <Truck className="w-4 h-4" />,
      },
      {
        question: "Puis-je récupérer mon colis en main propre ?",
        answer: "Oui ! De nombreux vendeurs proposent la remise en main propre. Utilisez le bouton 'Contacter sur WhatsApp' sur la fiche produit pour convenir d'un lieu et d'un horaire de rencontre directement avec le vendeur.",
        icon: <MessageSquare className="w-4 h-4" />,
      },
      {
        question: "Comment suivre ma commande ?",
        answer: "Après validation de votre commande, rendez-vous dans Mon Profil > Mes Achats. Vous verrez le statut en temps réel : En attente, Expédié, Livré ou Annulé. Le vendeur peut aussi vous envoyer un numéro de suivi via la messagerie.",
        icon: <Package className="w-4 h-4" />,
      },
    ],
  },
  {
    title: "Vendre sur ASSIGAME",
    icon: <Users className="w-5 h-5" />,
    color: "purple",
    items: [
      {
        question: "Comment devenir vendeur sur ASSIGAME ?",
        answer: "Lors de votre inscription, choisissez le rôle 'Commerçant Pro'. Vous devrez renseigner votre nom de boutique et une courte description. Une fois votre compte validé, accédez à l'Espace Vendeur pour publier vos annonces.",
        icon: <Users className="w-4 h-4" />,
      },
      {
        question: "Quels articles puis-je vendre ?",
        answer: "ASSIGAME est spécialisé dans la culture geek et gaming : jeux vidéo, consoles, accessoires, figurines, goodies, vêtements geek et jeux de société. Tout article doit être légal, conforme et correctement décrit.",
        icon: <Package className="w-4 h-4" />,
      },
      {
        question: "Quelles sont les commissions prélevées ?",
        answer: "ASSIGAME prélève une commission de 5% sur chaque vente réalisée via la plateforme. Cette commission couvre l'hébergement, la sécurité et les services de support. Il n'y a pas de frais d'abonnement mensuel.",
        icon: <CreditCard className="w-4 h-4" />,
      },
    ],
  },
  {
    title: "Sécurité & Litiges",
    icon: <ShieldCheck className="w-5 h-5" />,
    color: "green",
    items: [
      {
        question: "Comment signaler un vendeur problématique ?",
        answer: "Depuis la fiche produit ou votre historique de commandes, cliquez sur 'Signaler ce vendeur'. Notre équipe modération examine chaque signalement sous 24h. En cas d'urgence, contactez-nous directement via WhatsApp.",
        icon: <ShieldCheck className="w-4 h-4" />,
      },
      {
        question: "Que faire si l'article reçu ne correspond pas à l'annonce ?",
        answer: "Vous disposez de 48h après réception pour ouvrir un litige. Allez dans Mon Profil > Mes Achats > Ouvrir un litige. Joignez des photos. Notre équipe arbitre sous 72h et peut forcer un remboursement si le vendeur est en tort.",
        icon: <Package className="w-4 h-4" />,
      },
    ],
  },
];

function FaqAccordionItem({ item, isOpen, onToggle }: { key?: React.Key; item: FaqItem; isOpen: boolean; onToggle: () => void }) {
  return (
    <div className={`border rounded-xl overflow-hidden transition-all duration-300 ${isOpen ? "border-brand/40 shadow-sm shadow-brand/10" : "border-gray-200 hover:border-gray-300"}`}>
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-5 py-4 bg-white hover:bg-gray-50/80 text-left transition-colors cursor-pointer"
      >
        <span className="font-bold text-sm text-gray-800 flex items-center gap-2.5 pr-4">
          <span className="text-brand shrink-0">{item.icon}</span>
          {item.question}
        </span>
        {isOpen ? (
          <ChevronUp className="w-4 h-4 text-brand shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
        )}
      </button>
      {isOpen && (
        <div className="px-5 pb-5 pt-1 bg-brand/2 border-t border-brand/10">
          <p className="text-sm text-gray-600 leading-relaxed">{item.answer}</p>
        </div>
      )}
    </div>
  );
}

export default function FaqView({ onContact }: { onContact: () => void }) {
  const [openItems, setOpenItems] = useState<Record<string, boolean>>({});

  const toggleItem = (key: string) => {
    setOpenItems(prev => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="space-y-10 animate-fade-in">
      {/* Page Hero */}
      <div className="relative overflow-hidden bg-gradient-to-br from-dark-light via-dark to-dark text-white rounded-3xl border border-brand/20 shadow-xl px-6 sm:px-10 py-12">
        <div className="absolute top-0 right-0 w-72 h-72 bg-brand/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-teal-500/5 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-brand/10 border border-brand/20 rounded-full text-teal-300 text-[11px] font-bold uppercase tracking-widest mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            Centre d'aide
          </div>
          <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-3">
            Questions Fréquentes
          </h1>
          <p className="text-gray-300 text-sm leading-relaxed">
            Trouvez rapidement les réponses à vos questions sur les achats, ventes, livraisons et la sécurité sur ASSIGAME.
          </p>
        </div>
      </div>

      {/* FAQ Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {FAQ_SECTIONS.map((section) => (
          <div key={section.title} className="space-y-3">
            {/* Section Title */}
            <div className="flex items-center gap-2.5 pb-2 border-b border-gray-200">
              <div className="p-1.5 bg-brand/10 text-brand rounded-lg">
                {section.icon}
              </div>
              <h2 className="text-base font-black text-gray-800">{section.title}</h2>
            </div>

            {/* Accordion items */}
            <div className="space-y-2">
              {section.items.map((item, idx) => {
                const itemKey = `${section.title}-${idx}`;
                return (
                  <FaqAccordionItem
                    key={itemKey}
                    item={item}
                    isOpen={!!openItems[itemKey]}
                    onToggle={() => toggleItem(itemKey)}
                  />
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Contact Support Card */}
      <div className="bg-gradient-to-br from-dark-light to-dark rounded-3xl border border-brand/20 p-8 flex flex-col sm:flex-row items-center gap-6 text-white shadow-lg">
        <div className="p-4 bg-brand/10 border border-brand/20 rounded-2xl shrink-0">
          <Phone className="w-8 h-8 text-teal-400" />
        </div>
        <div className="text-center sm:text-left flex-1">
          <h3 className="text-lg font-black text-white mb-1">Vous n'avez pas trouvé votre réponse ?</h3>
          <p className="text-sm text-gray-400">
            Notre équipe support est disponible du lundi au vendredi de 8h à 18h (GMT+0) pour vous aider.
          </p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <button
            onClick={onContact}
            className="flex items-center gap-2 px-5 py-2.5 bg-brand hover:bg-brand-hover text-white rounded-xl text-sm font-extrabold shadow-md shadow-brand/20 transition-all cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            Nous contacter
          </button>
          <a
            href="https://wa.me/22897458140"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-5 py-2.5 bg-emerald-500 hover:bg-emerald-600 text-white rounded-xl text-sm font-extrabold shadow-md shadow-emerald-500/20 transition-all cursor-pointer"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
            </svg>
            WhatsApp
          </a>
        </div>
      </div>
    </div>
  );
}
