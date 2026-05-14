"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";
import { CheckCircle2, ShieldCheck, Tag, ArrowRightLeft } from "lucide-react";
import clsx from "clsx";

export interface PokemonCardProps {
  id?: string;
  name: string;
  set: string;
  price: string;
  rarity?: "Holo Rare" | "Ultra Rare" | "Secret Rare" | "Promo" | "Sealed Product";
  grade?: string;
  image: string;
  energyType?: "Fire" | "Water" | "Grass" | "Electric" | "Psychic" | "Fighting" | "Colorless" | "Darkness" | "Metal";

}

export function PokemonCard({ 
  id = "charizard-base-1",
  name, 
  set, 
  price, 
  rarity, 
  grade, 
  image,
  energyType = "Colorless",

}: PokemonCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  // Derive styles based on energy type for subtle glows
  const energyColors = {
    Fire: "from-[#FF6B00]/20",
    Water: "from-[#3B82F6]/20",
    Grass: "from-[#4DAD5B]/20",
    Electric: "from-[#FBBF24]/20",
    Psychic: "from-[#A855F7]/20",
    Fighting: "from-[#EA580C]/20",
    Colorless: "from-[#9CA3AF]/20",
    Darkness: "from-[#374151]/20",
    Metal: "from-[#6B7280]/20",
  };

  const isSealed = rarity === "Sealed Product";
  const glowColor = energyColors[energyType];

  return (
    <Link 
      href={`/product/${id}?type=sale`}
      className="group relative w-full aspect-[3/4] max-w-[280px] perspective-[1000px] block"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div 
        className={clsx(
          "w-full h-full rounded-[24px] bg-white border border-[#EAEAEA] p-4 flex flex-col justify-between relative transition-all duration-500 ease-out preserve-3d premium-shadow",
          isHovered ? "rotate-y-[-5deg] rotate-x-[5deg] scale-[1.02]" : "rotate-y-0 rotate-x-0"
        )}
      >
        {/* Soft Background Glow based on Energy Type */}
        {!isSealed && (
          <div className={clsx("absolute inset-0 bg-gradient-to-tr to-transparent opacity-0 transition-opacity duration-500 rounded-[24px] pointer-events-none", glowColor, isHovered && "opacity-100")}></div>
        )}

        {/* Top Badges */}
        <div className="flex justify-between items-start z-10 relative">
           {grade ? (
             <div className="bg-[#111111] text-white px-3 py-1 rounded-full font-nunito font-black text-[10px] tracking-wider uppercase shadow-sm">
                {grade}
             </div>
           ) : isSealed ? (
             <div className="bg-[#4DAD5B] text-white px-3 py-1 rounded-full font-nunito font-black text-[10px] tracking-wider uppercase shadow-sm flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> Orijinal
             </div>
           ) : (
             <div className="bg-[#F5F5F7] text-[#111111] px-3 py-1 rounded-full font-nunito font-bold text-[10px] tracking-wider uppercase border border-[#EAEAEA]">
                Raw / Derecesiz
             </div>
           )}

             <div className="bg-[#111111]/5 text-[#111111] px-2 py-1 rounded-full flex items-center gap-1 font-bold text-[10px]">
               <Tag className="w-3 h-3" /> Satılık
             </div>
        </div>

        {/* Card Image */}
        <div className="relative flex-1 w-full my-4 flex items-center justify-center z-10">
          <div className={clsx(
            "relative w-full h-full transition-transform duration-500",
            isHovered && "scale-105"
          )}>
            <Image 
              src={image} 
              alt={name} 
              fill 
              className={clsx("object-contain drop-shadow-xl", !isSealed && "mix-blend-multiply")}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            />
          </div>
        </div>

        {/* Bottom Details */}
        <div className="z-10 relative bg-white/80 backdrop-blur-sm -mx-2 -mb-2 p-3 rounded-2xl">
          <h3 className="font-nunito font-black text-[#111111] text-sm truncate leading-tight mb-0.5">
            {name}
          </h3>
          <div className="flex items-center justify-between mb-2">
            <span className="font-inter text-[#666666] text-[11px] truncate mr-2">{set}</span>
            {rarity && <span className="font-inter font-bold text-[#AAAAAA] text-[10px] whitespace-nowrap">{rarity}</span>}
          </div>
          
          <div className="flex items-center justify-between pt-2 border-t border-[#EAEAEA]">
            <span className="font-nunito font-black text-lg text-[#111111]">{price}</span>
            <div className="w-6 h-6 rounded-full bg-[#F5F5F7] flex items-center justify-center text-[#CCCCCC] group-hover:bg-[#111111] group-hover:text-white transition-colors">
               <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
