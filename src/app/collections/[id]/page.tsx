"use client";

import { useGlobalContext } from "@/context/GlobalContext";
import { ArrowLeft, Trash2, Tag, ChevronRight, SlidersHorizontal, ArrowUpDown, LayoutGrid, ShieldCheck, Box, FolderHeart, TrendingUp, TrendingDown } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import clsx from "clsx";
import { generateMockMarketData } from "@/utils/marketData";

const TYPE_ICONS: Record<string, any> = {
  Graded: ShieldCheck,
  Vintage: FolderHeart,
  Sealed: Box,
  Personal: Tag,
  Mixed: LayoutGrid
};

export default function CollectionDetailPage() {
  const { id } = useParams();
  const { user, collections, removeFromCollection } = useGlobalContext();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!mounted || !user) return null;

  const collection = collections.find(c => c.id === id);

  if (!collection) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] gap-4">
        <h2 className="font-nunito font-black text-2xl text-[#111111]">Koleksiyon Bulunamadı</h2>
        <Link href="/collections" className="text-[#FF6B00] font-inter font-bold hover:underline">
          Koleksiyonlarıma Dön
        </Link>
      </div>
    );
  }

  const handleSellRequest = (itemName: string) => {
    // This simulates the "Bize Sat" modal/flow
    toast.success(`"${itemName}" için satış/değerlendirme talebi oluşturuldu! Ekiplerimiz sizinle iletişime geçecek.`);
  };

  const Icon = TYPE_ICONS[collection.type || "Mixed"] || LayoutGrid;
  
  const portfolioStats = collection.items.reduce((acc, item) => {
    const market = generateMockMarketData(item.name, item.grade || "Raw");
    acc.totalValue += market.marketValue;
    acc.totalTrend += market.trendPercentage * (market.isPositive ? 1 : -1);
    acc.itemCount++;
    return acc;
  }, { totalValue: 0, totalTrend: 0, itemCount: 0 });

  const averageTrend = portfolioStats.itemCount > 0 ? (portfolioStats.totalTrend / portfolioStats.itemCount).toFixed(1) : "0.0";
  const isPortfolioPositive = Number(averageTrend) >= 0;

  return (
    <div className="flex flex-col w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-20">
      
      {/* Breadcrumb & Back */}
      <div className="flex items-center gap-2 font-inter text-xs text-[#AAAAAA] mb-8">
        <Link href="/collections" className="hover:text-[#111111] transition-colors flex items-center gap-1">
          <ArrowLeft className="w-3 h-3" /> Klasörlerim
        </Link>
        <ChevronRight className="w-3 h-3" />
        <span className="text-[#111111] font-bold">{collection.name}</span>
      </div>

      {/* Header - Minimal Apple Notes Style */}
      <div className="flex flex-col mb-10 pb-10 border-b border-[#EAEAEA]">
         <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-2xl bg-[#F5F5F7] flex items-center justify-center text-[#111111]">
               <Icon className="w-8 h-8" />
            </div>
            <div>
               <h1 className="font-nunito font-black text-4xl text-[#111111] leading-none mb-1">{collection.name}</h1>
               <span className="font-inter text-sm text-[#AAAAAA] font-bold uppercase tracking-widest">{collection.type} BINDER</span>
            </div>
         </div>
         <p className="font-inter text-[#666666] text-lg max-w-2xl">
           {collection.description || "Bu klasör için bir açıklama girilmemiş."}
         </p>
      </div>

      {/* Toolbar (Stats + Filters) */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
         <div className="flex items-center gap-6">
            <div className="flex flex-col">
               <span className="text-[#AAAAAA] font-bold uppercase tracking-wider text-[10px]">Toplam Kart</span>
               <span className="text-[#111111] font-nunito font-black text-xl">{collection.items.length}</span>
            </div>
            <div className="w-px h-8 bg-[#EAEAEA]"></div>
            <div className="flex flex-col">
               <span className="text-[#AAAAAA] font-bold uppercase tracking-wider text-[10px]">Tahmini Değer</span>
               <div className="flex items-end gap-2">
                 <span className="text-[#111111] font-nunito font-black text-xl">
                   {portfolioStats.totalValue > 0 ? `₺${portfolioStats.totalValue.toLocaleString('tr-TR')}` : 'Belirsiz'}
                 </span>
                 {portfolioStats.itemCount > 0 && (
                   <span className={clsx("font-inter font-bold text-[10px] mb-1 flex items-center gap-1", isPortfolioPositive ? "text-[#4DAD5B]" : "text-[#E3350D]")}>
                     {isPortfolioPositive ? <TrendingUp className="w-3 h-3"/> : <TrendingDown className="w-3 h-3"/>}
                     {isPortfolioPositive ? "+" : ""}{averageTrend}%
                   </span>
                 )}
               </div>
            </div>
         </div>

         <div className="flex items-center gap-2">
            <button className="flex items-center gap-2 bg-white border border-[#EAEAEA] px-4 py-2 rounded-full font-inter font-bold text-xs text-[#111111] hover:bg-[#F5F5F7] transition-colors">
               <SlidersHorizontal className="w-3.5 h-3.5" /> Filtrele
            </button>
            <button className="flex items-center gap-2 bg-white border border-[#EAEAEA] px-4 py-2 rounded-full font-inter font-bold text-xs text-[#111111] hover:bg-[#F5F5F7] transition-colors">
               <ArrowUpDown className="w-3.5 h-3.5" /> Fiyata Göre Sırala
            </button>
         </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 sm:gap-6">
         {collection.items.map(item => (
           <div key={item.id} className="flex flex-col bg-white border border-[#EAEAEA] rounded-[24px] premium-shadow hover:border-[#111111] transition-colors overflow-hidden group">
              <div className="relative w-full aspect-[4/5] bg-[#F5F5F7] p-6 flex items-center justify-center">
                 <button 
                   onClick={() => removeFromCollection(collection.id, item.id)}
                   className="absolute top-3 right-3 z-10 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center text-[#666666] hover:text-[#E3350D] opacity-0 group-hover:opacity-100 transition-opacity border border-[#EAEAEA]"
                   title="Klasörden Çıkar"
                 >
                   <Trash2 className="w-4 h-4" />
                 </button>

                 {item.grade && item.grade !== "Raw" && (
                   <div className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-md font-nunito font-black text-[10px] text-[#111111] border border-[#EAEAEA]">
                     {item.grade}
                   </div>
                 )}

                 <Image 
                   src={item.image} 
                   alt={item.name} 
                   fill 
                   className="object-contain p-6 drop-shadow-xl group-hover:scale-105 transition-transform duration-500" 
                 />
              </div>
              <div className="flex flex-col p-4 flex-1">
                 <h3 className="font-nunito font-bold text-[#111111] text-[13px] leading-tight line-clamp-2 mb-2">{item.name}</h3>
                 
                 <div className="mt-auto flex flex-col gap-3">
                    <div className="flex flex-col">
                       <span className="font-inter text-[#AAAAAA] text-[9px] uppercase font-bold tracking-wider mb-0.5">Tahmini Değer</span>
                       {(() => {
                          const itemMarket = generateMockMarketData(item.name, item.grade || "Raw");
                          return (
                            <div className="flex items-center justify-between">
                              <span className="font-nunito font-black text-base text-[#111111]">
                                {itemMarket.marketValueFormatted}
                              </span>
                              <span className={clsx("font-inter font-bold text-[10px] flex items-center gap-0.5", itemMarket.isPositive ? "text-[#4DAD5B]" : "text-[#E3350D]")}>
                                {itemMarket.isPositive ? <TrendingUp className="w-3 h-3"/> : <TrendingDown className="w-3 h-3"/>}
                                {itemMarket.isPositive ? "+" : ""}{itemMarket.trendPercentage}%
                              </span>
                            </div>
                          );
                       })()}
                    </div>
                    
                    <button 
                      onClick={() => handleSellRequest(item.name)}
                      className="w-full py-2.5 rounded-xl bg-[#F5F5F7] text-[#111111] group-hover:bg-[#111111] group-hover:text-white transition-colors font-nunito font-bold text-xs flex items-center justify-center gap-1.5 border border-[#EAEAEA] group-hover:border-[#111111]"
                    >
                      <Tag className="w-3.5 h-3.5" /> Bize Sat
                    </button>
                 </div>
              </div>
           </div>
         ))}
      </div>

      {collection.items.length === 0 && (
         <div className="py-20 flex flex-col items-center justify-center bg-white border-2 border-dashed border-[#EAEAEA] rounded-[32px]">
            <div className="w-16 h-16 bg-[#F5F5F7] rounded-full flex items-center justify-center mb-4">
               <Icon className="w-8 h-8 text-[#CCCCCC]" />
            </div>
            <p className="font-inter text-[#666666] font-bold text-sm">Bu klasörde henüz kart bulunmuyor.</p>
         </div>
      )}
    </div>
  );
}
