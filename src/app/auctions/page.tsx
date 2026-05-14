"use client";

import { AuctionCard } from "@/components/cards/AuctionCard";
import { ChevronDown, Filter, Check } from "lucide-react";
import { useState, useMemo } from "react";
import clsx from "clsx";

const AUCTION_DATA = [
  { id: "1", image: "https://images.pokemontcg.io/swsh7/215_hires.png", title: "Umbreon VMAX (Alternate Art Secret) - Evolving Skies", grade: "BGS 9.5", currentBid: "$850.00", currentBidVal: 850, timeLeft: "00:14:59", hoursLeft: 0.25, bidCount: 24, isSealed: false, isVintage: false },
  { id: "2", image: "https://images.pokemontcg.io/base1/4_hires.png", title: "Charizard Holographic - Base Set (1st Edition)", grade: "PSA 9", currentBid: "$45,200", currentBidVal: 45200, timeLeft: "02:45:12", hoursLeft: 2.75, bidCount: 112, isSealed: false, isVintage: true },
  { id: "3", image: "https://images.unsplash.com/photo-1640578631165-4f38f7f90f23?q=80&w=400&auto=format&fit=crop", title: "Crown Zenith Elite Trainer Box (Sealed)", grade: "Factory Sealed", currentBid: "$45.00", currentBidVal: 45, timeLeft: "05:12:00", hoursLeft: 5.2, bidCount: 8, isSealed: true, isVintage: false },
  { id: "4", image: "https://images.pokemontcg.io/swsh12/186_hires.png", title: "Lugia V (Alternate Full Art) - Silver Tempest", grade: "PSA 10", currentBid: "$180.00", currentBidVal: 180, timeLeft: "12:00:00", hoursLeft: 12, bidCount: 4, isSealed: false, isVintage: false },
  { id: "5", image: "https://images.pokemontcg.io/swsh11/186_hires.png", title: "Giratina V (Alternate Full Art) - Lost Origin", grade: "CGC 10", currentBid: "$290.00", currentBidVal: 290, timeLeft: "14:30:22", hoursLeft: 14.5, bidCount: 15, isSealed: false, isVintage: false },
  { id: "6", image: "https://images.pokemontcg.io/sm35/78_hires.png", title: "Mewtwo GX (Secret Rare) - Shining Legends", grade: "PSA 10", currentBid: "$120.00", currentBidVal: 120, timeLeft: "18:05:00", hoursLeft: 18.1, bidCount: 1, isSealed: false, isVintage: false },
  { id: "7", image: "https://images.pokemontcg.io/sm4/114_hires.png", title: "Gyarados GX (Secret Rare) - Crimson Invasion", grade: "PSA 9", currentBid: "$85.00", currentBidVal: 85, timeLeft: "19:22:10", hoursLeft: 19.4, bidCount: 6, isSealed: false, isVintage: false },
  { id: "8", image: "https://images.pokemontcg.io/cel25/25_hires.png", title: "Mew (Gold Secret Rare) - Celebrations", grade: "BGS 10", currentBid: "$150.00", currentBidVal: 150, timeLeft: "1d 02h", hoursLeft: 26, bidCount: 12, isSealed: false, isVintage: false },
  { id: "9", image: "https://images.unsplash.com/photo-1620062831885-2e5f5f4b5f8c?q=80&w=400&auto=format&fit=crop", title: "Evolving Skies Booster Box (Sealed)", grade: "Factory Sealed", currentBid: "$610.00", currentBidVal: 610, timeLeft: "2d 14h", hoursLeft: 62, bidCount: 30, isSealed: true, isVintage: false }
];

export default function AuctionsPage() {
  const [activeTab, setActiveTab] = useState("Tüm Açık Artırmalar");
  const [sortOption, setSortOption] = useState("Yakında Bitenler");
  const [isSortOpen, setIsSortOpen] = useState(false);

  const TABS = ["Tüm Açık Artırmalar", "Bitiyor (Son 24 Saat)", "Sadece PSA/BGS", "Sealed Ürünler", "Vintage Kartlar", "Modern Kartlar"];
  const SORT_OPTIONS = ["Yakında Bitenler", "En Çok Teklif Alanlar", "Fiyat (Düşük > Yüksek)", "Fiyat (Yüksek > Düşük)"];

  const filteredAndSortedData = useMemo(() => {
    let result = [...AUCTION_DATA];

    // Filtering
    switch (activeTab) {
      case "Bitiyor (Son 24 Saat)":
        result = result.filter(item => item.hoursLeft <= 24);
        break;
      case "Sadece PSA/BGS":
        result = result.filter(item => item.grade.includes("PSA") || item.grade.includes("BGS"));
        break;
      case "Sealed Ürünler":
        result = result.filter(item => item.isSealed);
        break;
      case "Vintage Kartlar":
        result = result.filter(item => item.isVintage);
        break;
      case "Modern Kartlar":
        result = result.filter(item => !item.isVintage && !item.isSealed);
        break;
      default:
        break;
    }

    // Sorting
    switch (sortOption) {
      case "Yakında Bitenler":
        result.sort((a, b) => a.hoursLeft - b.hoursLeft);
        break;
      case "En Çok Teklif Alanlar":
        result.sort((a, b) => b.bidCount - a.bidCount);
        break;
      case "Fiyat (Düşük > Yüksek)":
        result.sort((a, b) => a.currentBidVal - b.currentBidVal);
        break;
      case "Fiyat (Yüksek > Düşük)":
        result.sort((a, b) => b.currentBidVal - a.currentBidVal);
        break;
      default:
        break;
    }

    return result;
  }, [activeTab, sortOption]);

  return (
    <div className="flex flex-col gap-10 w-full bg-white mt-8 min-h-[85vh]">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-[#EAEAEA]">
         <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-full bg-[#F5F5F7] flex items-center justify-center premium-shadow">
                 <div className="w-3 h-3 rounded-full bg-[#FF6B00] animate-pulse"></div>
              </div>
              <h1 className="font-nunito font-black text-4xl text-[#111111]">Canlı Açık Artırmalar</h1>
            </div>
            <p className="font-inter text-[#666666] text-base sm:text-lg pl-0 sm:pl-14 mt-2 sm:mt-0">
              Nadir kartlar ve kapalı kutular için teklif verin. Şu an <span className="font-bold text-[#111111]">{filteredAndSortedData.length}</span> müzayede listeleniyor.
            </p>
         </div>

         <div className="flex items-center gap-3 relative">
           <button className="flex items-center gap-2 bg-[#F5F5F7] hover:bg-[#EAEAEA] border border-[#EAEAEA] px-4 py-2.5 rounded-full font-inter font-medium text-sm text-[#111111] transition-colors premium-shadow">
             <Filter className="w-4 h-4" />
             Filtrele
           </button>
           
           <div className="relative">
             <button 
               onClick={() => setIsSortOpen(!isSortOpen)}
               className="flex items-center gap-2 bg-white hover:bg-[#F5F5F7] border border-[#EAEAEA] px-4 py-2.5 rounded-full font-inter font-medium text-sm text-[#111111] transition-colors premium-shadow"
             >
               Sırala: {sortOption} <ChevronDown className="w-4 h-4 text-[#666666]" />
             </button>
             
             {isSortOpen && (
               <div className="absolute top-full right-0 mt-2 w-56 bg-white border border-[#EAEAEA] rounded-[20px] premium-shadow z-50 p-2">
                 <div className="flex flex-col gap-1">
                   {SORT_OPTIONS.map((opt) => (
                     <button
                       key={opt}
                       onClick={() => {
                         setSortOption(opt);
                         setIsSortOpen(false);
                       }}
                       className={clsx(
                         "flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#F5F5F7] transition-colors text-left",
                         sortOption === opt ? "bg-[#F5F5F7]" : ""
                       )}
                     >
                       {sortOption === opt && <Check className="w-4 h-4 text-[#FF6B00] shrink-0" />}
                       <span className={clsx("font-inter text-[13px]", sortOption === opt ? "text-[#111111] font-bold" : "text-[#666666] ml-7")}>{opt}</span>
                     </button>
                   ))}
                 </div>
               </div>
             )}
           </div>
         </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex overflow-x-auto hide-scrollbar gap-2 pb-2">
         {TABS.map((tab) => (
           <button 
             key={tab} 
             onClick={() => setActiveTab(tab)}
             className={clsx(
               "whitespace-nowrap px-6 py-2.5 rounded-full font-nunito font-bold text-sm transition-all",
               activeTab === tab 
                 ? "bg-[#111111] text-white premium-shadow" 
                 : "bg-white border border-[#EAEAEA] text-[#666666] hover:border-[#111111] hover:text-[#111111]"
             )}
           >
             {tab}
           </button>
         ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 pb-20">
         {filteredAndSortedData.map((auction) => (
           <AuctionCard key={auction.id} {...auction} />
         ))}
      </div>
    </div>
  );
}
