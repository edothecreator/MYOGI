"use client";

import { useState } from "react";
import Link from "next/link";

const menuCategories = [
  {
    id: "sushi",
    label: "Sushis & Rolls",
    items: [
      { name: "Volcano Crunch Roll", desc: "Saumon dynamite, patate douce croustillante", price: "75 MDH" },
      { name: "Ikura Roll", desc: "Tempura anguille, saumon flambé, goma wakamé", price: "85 MDH" },
      { name: "Tornado Roll", desc: "Tempura crevette, saumon épicé, sauce douce", price: "85 MDH" },
      { name: "Sushi Pizza Seafood", desc: "Saumon, coquille Saint-Jacques, crabe", price: "75 MDH" },
    ],
  },
  {
    id: "soupe",
    label: "Soupe & Ramen",
    items: [
      { name: "Beef Ramen", desc: "Boeuf mariné, bouillon, œuf mollet, nori", price: "95 MDH" },
      { name: "Tom Yam Khung", desc: "Crevettes, citronnelle, galanga", price: "75 MDH" },
      { name: "Seafood Soup", desc: "Crevette, poulpe, calmars, gingembre", price: "80 MDH" },
      { name: "Miso Soup", desc: "Tofu, algue, shiitake", price: "45 MDH" },
    ],
  },
  {
    id: "wok",
    label: "Wok & Pad Thai",
    items: [
      { name: "Seafood Pad Thai", desc: "Fruits de mer, germe de soja, œuf", price: "110 MDH" },
      { name: "Special Noodles", desc: "Calamar, crevette, poulet, légumes", price: "110 MDH" },
      { name: "Thai Curry Seafood", desc: "Fruits de mer, lait de coco, riz jasmin", price: "110 MDH" },
      { name: "Beef Fried Rice", desc: "Boeuf mariné, légumes croquants, œuf", price: "95 MDH" },
    ],
  },
  {
    id: "poke",
    label: "Poké Bowls",
    items: [
      { name: "Teriyaki Salmon", desc: "Saumon mi cuit, wakamé, sauce ponzu", price: "95 MDH" },
      { name: "Beef Poké", desc: "Boeuf mariné, mangue, oignons frits", price: "95 MDH" },
      { name: "Tuna Tataki", desc: "Thon mi cuit, sauce miso doux", price: "85 MDH" },
      { name: "Tempura Shrimp", desc: "Crevette panée, sauce kamikaze", price: "90 MDH" },
    ],
  },
];

export default function MenuTabs() {
  const [activeTab, setActiveTab] = useState("sushi");
  const activeCategory = menuCategories.find((c) => c.id === activeTab);

  return (
    <section className="py-24 px-6 bg-void">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center font-display text-3xl md:text-4xl text-cream mb-12">Explorez Notre Carte</h2>
        <div className="flex justify-center gap-2 mb-12 overflow-x-auto tabs-scroll pb-2">
          {menuCategories.map((cat) => (
            <button key={cat.id} onClick={() => setActiveTab(cat.id)} className={`px-5 py-2.5 rounded-full text-sm whitespace-nowrap transition-all duration-300 ${activeTab === cat.id ? "bg-ember text-cream" : "bg-deep-ink text-muted hover:text-cream border border-line/50"}`}>
              {cat.label}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeCategory?.items.map((item) => (
            <div key={item.name} className="flex justify-between items-start p-5 bg-deep-ink rounded-lg border border-line/30">
              <div className="flex-1">
                <h4 className="font-display text-base text-cream">{item.name}</h4>
                <p className="text-muted text-sm mt-1">{item.desc}</p>
              </div>
              <span className="font-accent text-lg text-gold-leaf ml-4 whitespace-nowrap">{item.price}</span>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link href="/menu" className="inline-flex px-8 py-3.5 bg-ember text-cream font-medium rounded hover:bg-ember/90 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ember/20">
            Voir la Carte Complète
          </Link>
        </div>
      </div>
    </section>
  );
}
