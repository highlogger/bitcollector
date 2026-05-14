"use client";

import Image from "next/image";
import Link from "next/link";
import { Clock, Heart, Gavel, ArrowUpRight } from "lucide-react";
import { useGlobalContext } from "@/context/GlobalContext";

interface AuctionCardProps {
  id?: string;
  image: string;
  title: string;
  grade: string;
  currentBid: string;
  timeLeft: string;
  bidCount: number;
}

export function AuctionCard({ id = "auction-demo-1", image, title, grade, currentBid, timeLeft, bidCount }: AuctionCardProps) {
  const { openCollectionModal } = useGlobalContext();

  return (
    <Link 
      href={`/product/${id}?type=auction`}
      className="group flex flex-col bg-white border border-[#EAEAEA] rounded-[24px] overflow-hidden premium-shadow hover:border-[#CCCCCC] transition-colors"
    >
      {/* Top Image Section */}
      <div className="relative w-full aspect-[4/3] bg-[#F5F5F7] flex items-center justify-center p-6 overflow-hidden">
        {/* Badges */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
           <div className="bg-[#111111] text-white px-3 py-1 rounded-full font-nunito font-black text-[10px] tracking-wider uppercase shadow-sm">
             {grade}
           </div>
           <div className="bg-[#FF6B00]/10 text-[#FF6B00] px-3 py-1 rounded-full font-nunito font-bold text-[10px] tracking-wider uppercase flex items-center gap-1 border border-[#FF6B00]/20">
             <Gavel className="w-3 h-3" /> Açık Artırma
           </div>
        </div>

        {/* Favorite Icon */}
        <button 
          onClick={(e) => {
            e.preventDefault();
            openCollectionModal({ id, name: title, image, price: currentBid, grade });
          }} 
          className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur-sm p-2 rounded-full text-[#666666] hover:text-[#E3350D] hover:bg-white transition-colors premium-shadow"
        >
          <Heart className="w-4 h-4" />
        </button>

        {/* Image */}
        <div className="relative w-full h-full flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
           <Image 
             src={image} 
             alt={title} 
             fill 
             className="object-contain drop-shadow-xl mix-blend-multiply" 
             sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
           />
        </div>
      </div>

      {/* Bottom Details Section */}
      <div className="flex flex-col p-5 bg-white">
        <h3 className="font-nunito font-bold text-[#111111] text-[15px] leading-tight mb-4 line-clamp-2">
          {title}
        </h3>

        <div className="flex items-center justify-between mb-4">
           <div className="flex flex-col">
             <span className="font-inter text-[#AAAAAA] text-xs uppercase tracking-wider font-bold mb-1">Güncel Teklif</span>
             <span className="font-nunito font-black text-2xl text-[#111111] leading-none">{currentBid}</span>
           </div>
           <div className="flex flex-col items-end text-right">
             <span className="font-inter text-[#AAAAAA] text-xs uppercase tracking-wider font-bold mb-1">Teklifler</span>
             <span className="font-nunito font-black text-xl text-[#666666] leading-none">{bidCount}</span>
           </div>
        </div>

        {/* Timer & Action Bar */}
        <div className="flex items-center justify-between pt-4 border-t border-[#EAEAEA]">
           <div className="flex items-center gap-1.5 text-[#E3350D] bg-[#E3350D]/5 px-3 py-1.5 rounded-full font-inter font-bold text-xs">
             <Clock className="w-3.5 h-3.5" />
             {timeLeft}
           </div>
           <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#111111] text-white group-hover:bg-[#FF6B00] transition-colors">
             <ArrowUpRight className="w-4 h-4" />
           </div>
        </div>
      </div>
    </Link>
  );
}
