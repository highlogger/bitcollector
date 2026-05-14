"use client";

import Image from "next/image";
import { ArrowUpRight, ArrowDownRight, BadgeCheck } from "lucide-react";

const TICKER_DATA = [
  { name: "Umbreon VMAX Alt Art", price: "₺42.500", change: "+12%", isPositive: true, image: "https://images.pokemontcg.io/swsh7/215_hires.png", status: "SOLD" },
  { name: "Charizard Base Set", price: "₺89.000", change: "-3%", isPositive: false, image: "https://images.pokemontcg.io/base1/4_hires.png", status: "LISTED" },
  { name: "Pikachu Illustrator Promo", price: "₺1.200.000", change: "+5%", isPositive: true, image: "https://images.pokemontcg.io/basep/1_hires.png", status: "BID" },
  { name: "Evolving Skies Booster Box", price: "₺18.400", change: "+8%", isPositive: true, image: "https://images.unsplash.com/photo-1620062831885-2e5f5f4b5f8c?q=80&w=400&auto=format&fit=crop", status: "SOLD" },
  { name: "Mewtwo GX Secret Rare", price: "₺11.900", change: "-2%", isPositive: false, image: "https://images.pokemontcg.io/sm35/78_hires.png", status: "LISTED" },
  { name: "Lugia V Alt Art", price: "₺6.800", change: "+14%", isPositive: true, image: "https://images.pokemontcg.io/swsh12/186_hires.png", status: "SOLD" },
  { name: "Giratina V Alt Art", price: "₺10.500", change: "+4%", isPositive: true, image: "https://images.pokemontcg.io/swsh11/186_hires.png", status: "BID" },
  { name: "Crown Zenith ETB", price: "₺1.850", change: "-1%", isPositive: false, image: "https://images.unsplash.com/photo-1640578631165-4f38f7f90f23?q=80&w=400&auto=format&fit=crop", status: "LISTED" },
];

export function MarketTicker() {
  // Duplicate array for infinite scroll effect
  const multipliedData = [...TICKER_DATA, ...TICKER_DATA];

  return (
    <div className="w-full border-y border-[#EAEAEA] bg-white overflow-hidden py-3 relative premium-shadow z-20">
       
       {/* Gradient Fades for edges */}
       <div className="absolute top-0 left-0 w-24 h-full bg-gradient-to-r from-white to-transparent z-10"></div>
       <div className="absolute top-0 right-0 w-24 h-full bg-gradient-to-l from-white to-transparent z-10"></div>

       {/* Ticker Container */}
       <div className="flex w-fit animate-ticker hover:[animation-play-state:paused] gap-6 px-4">
          {multipliedData.map((item, index) => (
             <div 
               key={index} 
               className="flex items-center gap-3 bg-[#F5F5F7] border border-[#EAEAEA] rounded-full px-3 py-1.5 shrink-0 hover:bg-white hover:border-[#CCCCCC] transition-colors cursor-pointer group"
             >
                {/* Image Thumbnail */}
                <div className="relative w-8 h-8 rounded-full bg-white overflow-hidden border border-[#EAEAEA] shrink-0">
                   <Image 
                     src={item.image} 
                     alt={item.name} 
                     fill 
                     className="object-cover group-hover:scale-110 transition-transform" 
                     sizes="32px"
                   />
                </div>

                {/* Content */}
                <div className="flex items-center gap-3">
                   <span className="font-nunito font-bold text-[#111111] text-xs max-w-[140px] truncate">
                     {item.name}
                   </span>
                   
                   <div className="h-4 w-px bg-[#EAEAEA]"></div>

                   <span className="font-inter font-black text-[#111111] text-[13px]">
                     {item.price}
                   </span>

                   <div className={`flex items-center gap-0.5 text-[11px] font-bold ${item.isPositive ? 'text-[#FF6B00]' : 'text-[#666666]'}`}>
                     {item.isPositive ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                     {item.change}
                   </div>

                   {/* Optional Status Badge */}
                   {item.status === "SOLD" && (
                     <div className="flex items-center gap-1 bg-[#111111] text-white px-2 py-0.5 rounded-full text-[9px] font-bold tracking-wider ml-1">
                       <BadgeCheck className="w-2.5 h-2.5" /> SATILDI
                     </div>
                   )}
                </div>
             </div>
          ))}
       </div>
    </div>
  );
}
