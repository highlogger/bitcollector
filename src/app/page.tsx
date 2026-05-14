import { AuctionCard } from "@/components/cards/AuctionCard";
import { PokemonCard } from "@/components/cards/PokemonCard";
import { CategoryCard } from "@/components/cards/CategoryCard";
import { MarketTicker } from "@/components/home/MarketTicker";
import { ArrowRight, ChevronDown, PackageOpen, Layers, ShieldCheck, CheckCircle2, Star, Truck, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const LIVE_AUCTIONS = [
  { image: "https://images.pokemontcg.io/swsh7/215_hires.png", title: "Umbreon VMAX (Alternate Art) - Evolving Skies", grade: "BGS 9.5", currentBid: "$850.00", timeLeft: "00:14:59", bidCount: 24 },
  { image: "https://images.pokemontcg.io/base1/4_hires.png", title: "Charizard Holographic - Base Set (1st Edition)", grade: "PSA 9", currentBid: "$45,200", timeLeft: "02:45:12", bidCount: 112 },
  { image: "https://images.pokemontcg.io/sm35/78_hires.png", title: "Mewtwo GX (Secret Rare) - Shining Legends", grade: "PSA 10", currentBid: "$120.00", timeLeft: "18:05:00", bidCount: 1 }
];

const SEALED_PRODUCTS = [
  { name: "Crown Zenith Elite Trainer Box", set: "Sword & Shield", price: "$55.00", rarity: "Sealed Product" as const, image: "https://images.unsplash.com/photo-1640578631165-4f38f7f90f23?q=80&w=400&auto=format&fit=crop" },
  { name: "Evolving Skies Booster Box", set: "Sword & Shield", price: "$650.00", rarity: "Sealed Product" as const, image: "https://images.unsplash.com/photo-1620062831885-2e5f5f4b5f8c?q=80&w=400&auto=format&fit=crop" },
  { name: "151 Booster Bundle", set: "Scarlet & Violet", price: "$45.00", rarity: "Sealed Product" as const, image: "https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?q=80&w=400&auto=format&fit=crop" },
  { name: "Shiny Treasure ex Box", set: "Scarlet & Violet JP", price: "$85.00", rarity: "Sealed Product" as const, image: "https://images.unsplash.com/photo-1590497554904-74dcc1d7931b?q=80&w=400&auto=format&fit=crop" },
];

const SINGLE_CARDS = [
  { name: "Rayquaza VMAX", set: "Evolving Skies", price: "$240.00", rarity: "Secret Rare" as const, image: "https://images.pokemontcg.io/swsh7/218_hires.png", energyType: "Colorless" as const },
  { name: "Pikachu VMAX", set: "Vivid Voltage", price: "$150.00", rarity: "Secret Rare" as const, image: "https://images.pokemontcg.io/swsh4/188_hires.png", energyType: "Electric" as const },
  { name: "Mew Gold", set: "Celebrations", price: "$45.00", rarity: "Secret Rare" as const, image: "https://images.pokemontcg.io/cel25/25_hires.png", energyType: "Psychic" as const },
  { name: "Gyarados GX", set: "Crimson Invasion", price: "$18.00", rarity: "Ultra Rare" as const, image: "https://images.pokemontcg.io/sm4/114_hires.png", energyType: "Water" as const },
];

const GRADED_CARDS = [
  { name: "Charizard", set: "Base Set", price: "$1,200.00", rarity: "Holo Rare" as const, grade: "PSA 8", image: "https://images.pokemontcg.io/base1/4_hires.png", energyType: "Fire" as const },
  { name: "Umbreon VMAX", set: "Evolving Skies", price: "$950.00", rarity: "Secret Rare" as const, grade: "BGS 9.5", image: "https://images.pokemontcg.io/swsh7/215_hires.png", energyType: "Psychic" as const },
  { name: "Lugia V", set: "Silver Tempest", price: "$210.00", rarity: "Ultra Rare" as const, grade: "PSA 10", image: "https://images.pokemontcg.io/swsh12/186_hires.png", energyType: "Colorless" as const },
  { name: "Giratina V", set: "Lost Origin", price: "$320.00", rarity: "Ultra Rare" as const, grade: "CGC 10", image: "https://images.pokemontcg.io/swsh11/186_hires.png", energyType: "Psychic" as const },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-12 w-full bg-white pb-20">
      
      {/* Hero Section */}
      <section className="relative mt-8 mx-4 sm:mx-6 lg:mx-8 rounded-[32px] overflow-hidden bg-[#F5F5F7] min-h-[500px] flex items-center border border-[#EAEAEA]">
        <div className="relative z-10 w-full px-8 md:px-16 py-16 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 max-w-2xl overflow-hidden">
            <h1 className="font-nunito font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-[#111111] leading-tight sm:leading-[1.1] tracking-tight mb-4 md:mb-6 break-words">
              Koleksiyonunuzu <br />
              <span className="text-[#FF6B00]">Geleceğe Taşıyın.</span>
            </h1>
            <p className="font-inter text-base sm:text-lg text-[#666666] mb-8 sm:mb-10 max-w-xl leading-relaxed">
              Orijinalliği onaylanmış binlerce nadir kart, kapalı kutu ve koleksiyon ürünü. Güvenle keşfedin, satın alın ve koleksiyonunuzu büyütün.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link href="/marketplace" className="w-full sm:w-auto shrink-0 bg-[#111111] hover:bg-[#FF6B00] text-white px-8 py-4 rounded-full font-inter font-bold text-[15px] transition-colors flex items-center justify-center gap-2 premium-shadow h-14">
                Marketplace'e Gir
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/sell" className="w-full sm:w-auto shrink-0 bg-white hover:bg-[#F5F5F7] text-[#111111] border border-[#EAEAEA] premium-shadow px-8 py-4 rounded-full font-inter font-bold text-[15px] transition-colors flex items-center justify-center h-14">
                Bize Sat
              </Link>
              <Link href="/auctions" className="w-full sm:w-auto shrink-0 bg-transparent hover:bg-white/50 text-[#666666] hover:text-[#111111] px-6 py-4 rounded-full font-inter font-bold text-[15px] transition-colors flex items-center justify-center h-14">
                Açık Artırmaları Keşfet
              </Link>
            </div>
          </div>

          <div className="flex-1 w-full flex justify-center relative perspective-[1000px] mt-8 md:mt-0">
             <div className="relative w-[200px] sm:w-[280px] lg:w-[320px] aspect-[3/4] premium-shadow rounded-2xl bg-white p-3 sm:p-4 z-20 transform rotate-[-5deg]">
               <div className="w-full h-full relative bg-[#F5F5F7] rounded-xl overflow-hidden flex items-center justify-center">
                 <Image src="https://images.pokemontcg.io/base1/4_hires.png" alt="Charizard" fill className="object-contain p-4 mix-blend-multiply" />
               </div>
               <div className="absolute top-6 right-6 bg-white shadow-sm border border-[#EAEAEA] px-3 py-1 rounded-full font-nunito font-bold text-xs">
                 PSA 10
               </div>
             </div>
             <div className="absolute top-10 -right-4 sm:-right-4 w-[160px] sm:w-[240px] lg:w-[280px] aspect-[3/4] premium-shadow rounded-2xl bg-white p-3 sm:p-4 z-10 transform rotate-[8deg] opacity-60 blur-[1px]">
               <div className="w-full h-full relative bg-[#F5F5F7] rounded-xl overflow-hidden flex items-center justify-center">
                 <Image src="https://images.pokemontcg.io/swsh7/215_hires.png" alt="Umbreon" fill className="object-contain p-4 mix-blend-multiply" />
               </div>
             </div>
          </div>
        </div>
      </section>

      {/* Live Market Ticker */}
      <MarketTicker />

      {/* Trust Guarantees */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 px-4">
         {[
           { icon: ShieldCheck, title: "%100 Orijinal", desc: "Uzman onaylı" },
           { icon: CheckCircle2, title: "Güvenli Alışveriş", desc: "Escrow altyapısı" },
           { icon: Star, title: "Dereceli Ürünler", desc: "PSA, BGS, CGC" },
           { icon: Truck, title: "Hızlı Kargo", desc: "Aynı gün gönderim" },
         ].map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center p-4 sm:p-6 bg-[#F5F5F7] rounded-[24px]">
               <item.icon className="w-6 h-6 text-[#111111] mb-2 sm:mb-3" strokeWidth={2} />
               <h4 className="font-nunito font-bold text-[#111111] text-xs sm:text-sm mb-1">{item.title}</h4>
               <p className="font-inter text-[10px] sm:text-xs text-[#666666]">{item.desc}</p>
            </div>
         ))}
      </section>

      {/* Popular Categories */}
      <section className="flex flex-col gap-8 px-4">
        <h2 className="font-nunito font-black text-3xl text-[#111111]">Kategoriler</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
           <CategoryCard title="Tekli Kartlar" icon={Layers} href="/marketplace?cat=singles" />
           <CategoryCard title="Dereceli Kartlar" icon={ShieldCheck} href="/marketplace?cat=graded" />
           <CategoryCard title="Elite Trainer Box" icon={PackageOpen} href="/marketplace?cat=etb" />
           <CategoryCard title="Booster Box" icon={PackageOpen} href="/marketplace?cat=booster" />
           <CategoryCard title="Aksesuarlar" icon={Star} href="/marketplace?cat=accessories" />
        </div>
      </section>

      {/* Sealed Products Showcase */}
      <section className="flex flex-col gap-6 px-4">
        <div className="flex items-end justify-between border-b border-[#EAEAEA] pb-4">
           <div>
             <h2 className="font-nunito font-black text-3xl text-[#111111] mb-1">Kapalı Kutular (Sealed)</h2>
             <p className="font-inter text-sm text-[#666666]">Yatırımlık mühürlü ürünler.</p>
           </div>
           <Link href="/marketplace?cat=sealed" className="group flex items-center gap-1 font-inter font-bold text-sm text-[#111111] hover:text-[#FF6B00] transition-colors">
             Tümünü Gör <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
           </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
           {SEALED_PRODUCTS.map((p, i) => <PokemonCard key={`sealed-${i}`} {...p} />)}
        </div>
      </section>

      {/* Single Cards Showcase */}
      <section className="flex flex-col gap-6 px-4">
        <div className="flex items-end justify-between border-b border-[#EAEAEA] pb-4">
           <div>
             <h2 className="font-nunito font-black text-3xl text-[#111111] mb-1">Single Kartlar</h2>
             <p className="font-inter text-sm text-[#666666]">Derecelendirilmemiş (Raw) nadir kartlar.</p>
           </div>
           <Link href="/marketplace?cat=singles" className="group flex items-center gap-1 font-inter font-bold text-sm text-[#111111] hover:text-[#FF6B00] transition-colors">
             Tümünü Gör <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
           </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
           {SINGLE_CARDS.map((p, i) => <PokemonCard key={`single-${i}`} {...p} />)}
        </div>
      </section>

      {/* Graded Cards Showcase */}
      <section className="flex flex-col gap-6 px-4">
        <div className="flex items-end justify-between border-b border-[#EAEAEA] pb-4">
           <div>
             <h2 className="font-nunito font-black text-3xl text-[#111111] mb-1">Dereceli Kartlar</h2>
             <p className="font-inter text-sm text-[#666666]">PSA, BGS ve CGC onaylı ürünler.</p>
           </div>
           <Link href="/marketplace?cat=graded" className="group flex items-center gap-1 font-inter font-bold text-sm text-[#111111] hover:text-[#FF6B00] transition-colors">
             Tümünü Gör <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
           </Link>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
           {GRADED_CARDS.map((p, i) => <PokemonCard key={`graded-${i}`} {...p} />)}
        </div>
      </section>

      {/* Live Auctions Short Showcase */}
      <section className="flex flex-col gap-8 bg-[#F5F5F7] -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-16 rounded-[40px] mb-8">
        <div className="flex items-center justify-between">
           <div>
             <h2 className="font-nunito font-black text-3xl text-[#111111] mb-1">Popüler Açık Artırmalar</h2>
             <p className="font-inter text-sm text-[#666666]">Şu an devam eden canlı müzayedeler.</p>
           </div>
           <Link href="/auctions" className="group flex items-center gap-1 font-inter font-bold text-sm text-[#111111] hover:text-[#FF6B00] transition-colors">
             Tümünü Gör <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
           </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {LIVE_AUCTIONS.map((auction, i) => (
            <AuctionCard key={`auction-${i}`} {...auction} />
          ))}
        </div>
      </section>
      
    </div>
  );
}
