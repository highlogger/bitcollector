"use client";

import { PokemonCard } from "@/components/cards/PokemonCard";
import { 
  ShieldCheck, ArrowUpRight, ArrowDownRight, Share, Heart,
  ShoppingCart, ChevronRight, CheckCircle2, TrendingUp, TrendingDown, Eye, Star, Clock, Gavel, 
  ArrowRightLeft, AlertCircle, History
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import clsx from "clsx";
import { useGlobalContext } from "@/context/GlobalContext";
import { toast } from "sonner";
import { LiveAuctionChat } from "@/components/auction/LiveAuctionChat";
import { generateMockMarketData } from "@/utils/marketData";

// --- DUMMY DATA ---
const PRODUCT = {
  id: "charizard-base-1",
  name: "Charizard Holographic",
  set: "Base Set",
  printYear: "1999",
  language: "İngilizce",
  cardNumber: "4/102",
  rarity: "Holo Rare",
  type: "Single Card",
  grade: "PSA 9",
  condition: "Mint",
  price: "₺45.200",
  marketTrend: "+%3.2",
  isPositive: true,
  images: [
    "https://images.pokemontcg.io/base1/4_hires.png",
    "https://images.pokemontcg.io/base1/4_hires.png"
  ],
  seller: {
    name: "TCGVault",
    rating: 4.9,
    sales: 1240,
    response: "< 1 Saat"
  }
};

const RELATED_CARDS = [
  { name: "Blastoise", set: "Base Set", price: "₺18.500", rarity: "Holo Rare" as const, grade: "PSA 9", image: "https://images.pokemontcg.io/base1/2_hires.png", energyType: "Water" as const },
  { name: "Venusaur", set: "Base Set", price: "₺15.200", rarity: "Holo Rare" as const, grade: "PSA 9", image: "https://images.pokemontcg.io/base1/15_hires.png", energyType: "Grass" as const },
  { name: "Mewtwo", set: "Base Set", price: "₺8.400", rarity: "Holo Rare" as const, grade: "PSA 9", image: "https://images.pokemontcg.io/base1/10_hires.png", energyType: "Psychic" as const },
  { name: "Alakazam", set: "Base Set", price: "₺4.500", rarity: "Holo Rare" as const, grade: "PSA 9", image: "https://images.pokemontcg.io/base1/1_hires.png", energyType: "Psychic" as const }
];

const BID_HISTORY = [
  { user: "P***r", amount: "₺45.200", time: "2 dk önce" },
  { user: "T***9", amount: "₺44.500", time: "14 dk önce" },
  { user: "A***x", amount: "₺42.000", time: "1 saat önce" },
  { user: "M***o", amount: "₺38.500", time: "3 saat önce" },
];

// --- SHARED COMPONENTS ---

function Gallery({ badge, badgeIcon: BadgeIcon, badgeColor }: any) {
  const [activeImage, setActiveImage] = useState(0);
  const { isFavorite, openCollectionModal } = useGlobalContext();
  const isFav = isFavorite(PRODUCT.id);

  return (
    <div className="w-full flex flex-col gap-4">
       <div className="relative w-full aspect-[4/5] sm:aspect-square md:aspect-[4/5] bg-[#F5F5F7] rounded-[24px] sm:rounded-[32px] border border-[#EAEAEA] flex items-center justify-center p-4 sm:p-8 group overflow-hidden">
          {/* Dynamic Badge */}
          {badge && (
             <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 flex flex-col gap-2">
                <div className={clsx("text-white premium-shadow rounded-full px-3 py-1.5 flex items-center gap-1.5 w-fit", badgeColor)}>
                   <BadgeIcon className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                   <span className="font-nunito font-bold text-[10px] sm:text-xs">{badge}</span>
                </div>
             </div>
          )}

          <button 
             onClick={() => openCollectionModal(PRODUCT)}
             className="absolute top-4 right-4 sm:top-6 sm:right-6 z-20 bg-white border border-[#EAEAEA] premium-shadow rounded-full p-2.5 sm:p-3 text-[#666666] hover:text-[#E3350D] hover:border-[#E3350D] transition-colors"
          >
             <Heart className={clsx("w-4 h-4 sm:w-5 sm:h-5 transition-colors", isFav && "fill-[#E3350D] text-[#E3350D]")} />
          </button>

          <div className="relative w-full h-full flex items-center justify-center transition-transform duration-500 ease-out sm:group-hover:scale-110">
             <Image src={PRODUCT.images[activeImage]} alt={PRODUCT.name} fill className="object-contain mix-blend-multiply drop-shadow-2xl" priority />
          </div>
       </div>

       <div className="flex items-center gap-3 sm:gap-4 overflow-x-auto hide-scrollbar pb-2 px-1">
         {PRODUCT.images.map((img, idx) => (
            <button key={idx} onClick={() => setActiveImage(idx)} className={`relative w-[22%] sm:w-24 aspect-[3/4] bg-[#F5F5F7] rounded-xl sm:rounded-2xl border-2 transition-all shrink-0 ${activeImage === idx ? 'border-[#FF6B00] premium-shadow' : 'border-transparent hover:border-[#CCCCCC]'}`}>
              <Image src={img} alt="Thumbnail" fill className="object-contain p-2 sm:p-3 mix-blend-multiply" />
            </button>
         ))}
       </div>
    </div>
  );
}

function Breadcrumbs({ isAuction }: { isAuction?: boolean }) {
  return (
    <div className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8 mb-6">
       <div className="flex items-center gap-2 font-inter text-xs text-[#AAAAAA]">
          <Link href="/" className="hover:text-[#111111] transition-colors">Ana Sayfa</Link>
          <ChevronRight className="w-3 h-3" />
          {isAuction ? (
            <>
              <Link href="/auctions" className="hover:text-[#111111] transition-colors">Açık Artırma</Link>
              <ChevronRight className="w-3 h-3" />
              <Link href={`/auctions?set=${PRODUCT.set}`} className="hover:text-[#111111] transition-colors">{PRODUCT.set}</Link>
            </>
          ) : (
            <>
              <Link href="/marketplace" className="hover:text-[#111111] transition-colors">Marketplace</Link>
              <ChevronRight className="w-3 h-3" />
              <Link href={`/marketplace?set=${PRODUCT.set}`} className="hover:text-[#111111] transition-colors">{PRODUCT.set}</Link>
            </>
          )}
          <ChevronRight className="w-3 h-3" />
          <span className="text-[#111111] font-bold">{PRODUCT.name}</span>
       </div>
    </div>
  );
}

function SharedSellerProfile() {
  return (
    <div className="flex flex-col gap-3 mb-10">
       <h3 className="font-nunito font-black text-xl text-[#111111]">Satıcı Profil</h3>
       <div className="bg-white border border-[#EAEAEA] rounded-[24px] p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#111111] flex items-center justify-center text-white font-nunito font-bold text-lg">
             {PRODUCT.seller.name.charAt(0)}
          </div>
          <div className="flex-1">
             <div className="flex items-center gap-2">
                <span className="font-nunito font-bold text-[#111111]">{PRODUCT.seller.name}</span>
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4DAD5B]" />
             </div>
             <div className="flex items-center gap-3 font-inter text-xs text-[#666666] mt-0.5">
                <span className="flex items-center gap-1"><Star className="w-3 h-3 text-[#FFB800] fill-[#FFB800]" /> {PRODUCT.seller.rating}</span>
                <span>•</span>
                <span>{PRODUCT.seller.sales} Satış</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {PRODUCT.seller.response}</span>
             </div>
          </div>
          <button className="bg-[#F5F5F7] text-[#111111] px-4 py-2 rounded-full font-nunito font-bold text-xs hover:bg-[#EAEAEA] transition-colors">
             Profili Gör
          </button>
       </div>
    </div>
  );
}

// --- LAYOUT A: DIRECT SALE (CALM, E-COMMERCE FOCUS) ---
function DirectSaleLayout() {
  const { addToCart, openCart } = useGlobalContext();
  const router = useRouter();
  
  const handleAddToCart = () => {
    addToCart({
      id: PRODUCT.id,
      name: PRODUCT.name,
      price: PRODUCT.price,
      image: PRODUCT.images[0],
      quantity: 1
    });
    openCart();
  };

  const handleBuyNow = () => {
    addToCart({
      id: PRODUCT.id,
      name: PRODUCT.name,
      price: PRODUCT.price,
      image: PRODUCT.images[0],
      quantity: 1
    });
    router.push("/checkout");
  };
  return (
    <div className="flex flex-col w-full bg-[#FAFAFA] min-h-screen pt-6 pb-32">
      <Breadcrumbs />
      <div className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8">
         <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
            <Gallery badge="Bit Collector Onaylı" badgeIcon={ShieldCheck} badgeColor="bg-[#111111]" />

            <div className="w-full lg:w-1/2 flex flex-col pt-2">
               <div className="mb-6">
                 <div className="flex items-center gap-2 mb-3">
                    <span className="font-inter font-bold text-xs uppercase tracking-wider text-[#666666]">{PRODUCT.set}</span>
                    <span className="w-1 h-1 rounded-full bg-[#CCCCCC]"></span>
                    <span className="font-inter font-bold text-xs uppercase tracking-wider text-[#FF6B00]">{PRODUCT.grade}</span>
                 </div>
                 <h1 className="font-nunito font-black text-3xl sm:text-4xl text-[#111111] leading-tight mb-2 break-words">{PRODUCT.name}</h1>
                 <p className="font-inter text-[#666666] break-words">{PRODUCT.cardNumber} • {PRODUCT.language}</p>
               </div>

               {/* Calm Fixed Pricing */}
               <div className="flex items-end gap-3 sm:gap-4 mb-8">
                  <span className="font-nunito font-black text-3xl sm:text-4xl md:text-5xl text-[#111111] break-all sm:break-normal">{PRODUCT.price}</span>
                  <div className={`flex items-center gap-1 font-inter font-bold text-sm mb-1 sm:mb-2 text-[#4DAD5B]`}>
                    <ArrowUpRight className="w-4 h-4" /> %3.2 (Piyasa Ort.)
                  </div>
               </div>

               {/* Standard E-commerce CTA */}
               <div className="hidden md:flex flex-col gap-3 mb-10">
                  <button 
                     onClick={handleBuyNow}
                     className="w-full bg-[#111111] hover:bg-[#FF6B00] text-white py-4 rounded-full font-nunito font-bold text-lg premium-shadow transition-colors flex items-center justify-center gap-2"
                  >
                     <ShoppingCart className="w-5 h-5" /> Hemen Satın Al
                  </button>
                  <div className="flex gap-3">
                     <button 
                       onClick={handleAddToCart}
                       className="flex-1 bg-white hover:bg-[#F5F5F7] border border-[#EAEAEA] text-[#111111] py-4 rounded-full font-nunito font-bold transition-colors"
                     >
                        Sepete Ekle
                     </button>
                     <button className="w-14 shrink-0 flex items-center justify-center bg-white hover:bg-[#F5F5F7] border border-[#EAEAEA] rounded-full transition-colors text-[#666666]">
                        <Share className="w-5 h-5" />
                     </button>
                  </div>
               </div>

               {/* Standard Specs Grid */}
               <div className="flex flex-col gap-4 mb-10">
                  <h3 className="font-nunito font-black text-xl text-[#111111]">Ürün Detayları</h3>
                  <div className="grid grid-cols-2 gap-y-4 gap-x-8 border-t border-[#EAEAEA] pt-4">
                     <div className="flex items-center justify-between border-b border-[#F5F5F7] pb-2"><span className="font-inter text-[#666666] text-sm">Set</span><span className="font-inter font-bold text-[#111111] text-sm">{PRODUCT.set}</span></div>
                     <div className="flex items-center justify-between border-b border-[#F5F5F7] pb-2"><span className="font-inter text-[#666666] text-sm">Kart Numarası</span><span className="font-inter font-bold text-[#111111] text-sm">{PRODUCT.cardNumber}</span></div>
                     <div className="flex items-center justify-between border-b border-[#F5F5F7] pb-2"><span className="font-inter text-[#666666] text-sm">Dil</span><span className="font-inter font-bold text-[#111111] text-sm">{PRODUCT.language}</span></div>
                     <div className="flex items-center justify-between border-b border-[#F5F5F7] pb-2"><span className="font-inter text-[#666666] text-sm">Durum</span><span className="font-inter font-bold text-[#111111] text-sm">{PRODUCT.condition}</span></div>
                  </div>
               </div>

               {/* Seller Profile */}
               <SharedSellerProfile />
            </div>
         </div>
      </div>
      
      {/* Mobile Sticky (Direct Sale) */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-xl border-t border-[#EAEAEA] p-4 z-50 flex gap-3 pb-6 shadow-[0_-10px_40px_rgba(0,0,0,0.05)]">
         <button 
           onClick={handleBuyNow}
           className="flex-1 bg-[#111111] text-white py-3.5 rounded-full font-nunito font-bold text-base premium-shadow flex items-center justify-center gap-2"
         >
            Hemen Satın Al
         </button>
         <button 
           onClick={handleAddToCart}
           className="px-6 bg-[#F5F5F7] border border-[#EAEAEA] text-[#111111] rounded-full font-nunito font-bold text-base"
         >
            Sepete Ekle
         </button>
      </div>
    </div>
  );
}

// --- LAYOUT B: AUCTION (DYNAMIC, URGENT, COMPETITIVE) ---
function AuctionLayout() {
  const [bidAmount, setBidAmount] = useState("46000");
  const marketData = generateMockMarketData(PRODUCT.name, PRODUCT.grade);

  const handleBid = () => {
    if (parseInt(bidAmount) < 46000) {
      toast.error("Teklifiniz minimum tutardan (₺46.000) yüksek olmalıdır.");
      return;
    }
    toast.success(`₺${bidAmount} tutarında teklifiniz başarıyla alındı!`);
  };

  return (
    <div className="flex flex-col w-full bg-[#FAFAFA] min-h-screen pt-6 pb-32">
      <Breadcrumbs isAuction={true} />
      <div className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8">
         <div className="flex flex-col gap-10 lg:gap-16">
            
            {/* ================================================== */}
            {/* TOP SECTION (2 Columns on Desktop)                   */}
            {/* ================================================== */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-x-12 gap-y-8 lg:gap-y-10">
               {/* 1. GALLERY (Mobile: 1, Desktop: Left Column) */}
               <div className="lg:col-span-5 flex flex-col">
                  <Gallery badge="Canlı Müzayede" badgeIcon={Gavel} badgeColor="bg-[#FF6B00]" />
               </div>

               {/* 2. HEADER & BIDDING BOX (Mobile: 2, Desktop: Right Column) */}
               <div className="lg:col-start-6 lg:col-span-7 flex flex-col lg:pt-2">
                  {/* URGENT HEADER */}
                  <div className="mb-6">
                    <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                       <div className="flex items-center gap-2">
                          <span className="font-inter font-bold text-xs uppercase tracking-wider text-[#666666]">{PRODUCT.set}</span>
                          <span className="w-1 h-1 rounded-full bg-[#CCCCCC]"></span>
                          <span className="font-inter font-bold text-xs uppercase tracking-wider text-[#111111]">{PRODUCT.grade}</span>
                       </div>
                       {/* Live Countdown Timer */}
                       <div className="flex items-center gap-2 bg-[#E3350D]/10 border border-[#E3350D]/20 px-3 py-1.5 rounded-full">
                          <Clock className="w-4 h-4 text-[#E3350D] animate-pulse" />
                          <span className="font-inter font-black text-sm text-[#E3350D]">02:45:12</span>
                          <span className="hidden sm:inline font-inter text-xs font-bold text-[#E3350D] ml-1 uppercase tracking-wider">(Bitmek Üzere)</span>
                       </div>
                    </div>
                    
                    <h1 className="font-nunito font-black text-2xl sm:text-3xl md:text-4xl text-[#111111] leading-tight mb-2 break-words">{PRODUCT.name}</h1>
                  </div>

                  {/* DYNAMIC AUCTION PRICING & CTA */}
                  <div className="bg-white border-2 border-[#FF6B00] rounded-[24px] p-5 sm:p-6 mb-2 flex flex-col relative overflow-hidden premium-shadow">
                     {/* Subtle Background Icon */}
                     <Gavel className="absolute -bottom-4 -right-4 w-32 h-32 text-[#FF6B00]/5 rotate-[-15deg] pointer-events-none" />
                     
                     <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="font-inter text-[#666666] text-xs sm:text-sm font-bold uppercase tracking-wider">Güncel En Yüksek Teklif</span>
                        <span className="font-inter font-bold text-[#111111] text-xs sm:text-sm flex items-center gap-1"><Eye className="w-4 h-4 text-[#666666]"/> 45 İzleyici</span>
                     </div>
                     
                     <div className="relative z-10 flex items-end gap-4 mb-6">
                        <span className="font-nunito font-black text-3xl sm:text-4xl md:text-5xl text-[#111111] break-all sm:break-normal">{PRODUCT.price}</span>
                        <div className="flex flex-col gap-1 mb-2">
                           <span className="font-inter font-bold text-[#666666] text-sm">{BID_HISTORY.length} Teklif</span>
                           <span className={clsx("font-inter font-bold text-[10px] flex items-center gap-1 uppercase tracking-wider", marketData.isPositive ? "text-[#4DAD5B]" : "text-[#E3350D]")}>
                             {marketData.isPositive ? <TrendingUp className="w-3 h-3"/> : <TrendingDown className="w-3 h-3"/>}
                             {marketData.isPositive ? "+" : ""}{marketData.trendPercentage}% (Tahmini Piyasa)
                           </span>
                        </div>
                     </div>

                     {/* Bidding Input & Button (Hidden on Mobile, sticky bottom used instead) */}
                     <div className="hidden md:flex relative z-10 flex-col gap-3">
                        <div className="flex items-center gap-3">
                           <div className="relative flex-1">
                              <span className="absolute left-4 top-1/2 -translate-y-1/2 font-nunito font-bold text-lg text-[#111111]">₺</span>
                              <input 
                                type="number" 
                                value={bidAmount}
                                onChange={(e) => setBidAmount(e.target.value)}
                                className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-full py-4 pl-10 pr-4 font-nunito font-black text-lg text-[#111111] focus:outline-none focus:border-[#FF6B00] transition-colors"
                              />
                              <span className="absolute right-4 top-1/2 -translate-y-1/2 font-inter text-xs text-[#666666] font-bold">Min: ₺46.000</span>
                           </div>
                           <button 
                              onClick={handleBid}
                              className="bg-[#FF6B00] hover:bg-[#E66000] text-white px-8 py-4 rounded-full font-nunito font-black text-lg premium-shadow transition-colors whitespace-nowrap"
                           >
                              Teklif Ver
                           </button>
                        </div>
                     </div>
                  </div>
               </div>
            </div>

            {/* ================================================== */}
            {/* BOTTOM SECTION (3 Columns on Desktop)                */}
            {/* ================================================== */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
               
               {/* 3. SPECS & SELLER (Mobile: 3, Tablet: 1-2, Desktop: 1) */}
               <div className="flex flex-col gap-8 order-1 md:col-span-2 lg:col-span-1">
                  {/* Premium Specs Grid */}
                  <div className="flex flex-col gap-4">
                     <h3 className="font-nunito font-black text-xl text-[#111111]">Ürün Detayları</h3>
                     <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2 gap-y-3 gap-x-4 border-t border-[#EAEAEA] pt-4">
                        <div className="flex items-center justify-between border-b border-[#F5F5F7] pb-2"><span className="font-inter text-[#666666] text-xs sm:text-sm">Set</span><span className="font-inter font-bold text-[#111111] text-sm">{PRODUCT.set}</span></div>
                        <div className="flex items-center justify-between border-b border-[#F5F5F7] pb-2"><span className="font-inter text-[#666666] text-xs sm:text-sm">Kart No</span><span className="font-inter font-bold text-[#111111] text-sm">{PRODUCT.cardNumber}</span></div>
                        <div className="flex items-center justify-between border-b border-[#F5F5F7] pb-2"><span className="font-inter text-[#666666] text-xs sm:text-sm">Dil</span><span className="font-inter font-bold text-[#111111] text-sm">{PRODUCT.language}</span></div>
                        <div className="flex items-center justify-between border-b border-[#F5F5F7] pb-2"><span className="font-inter text-[#666666] text-xs sm:text-sm">Durum</span><span className="font-inter font-bold text-[#111111] text-sm">{PRODUCT.condition}</span></div>
                        <div className="flex items-center justify-between border-b border-[#F5F5F7] pb-2"><span className="font-inter text-[#666666] text-xs sm:text-sm">Baskı Yılı</span><span className="font-inter font-bold text-[#111111] text-sm">{PRODUCT.printYear}</span></div>
                        <div className="flex items-center justify-between border-b border-[#F5F5F7] pb-2"><span className="font-inter text-[#666666] text-xs sm:text-sm">Gönderim</span><span className="font-inter font-bold text-[#111111] text-sm">Ücretsiz</span></div>
                     </div>
                     <p className="font-inter text-sm text-[#666666] leading-relaxed mt-2 bg-[#FAFAFA] p-4 rounded-2xl border border-[#F5F5F7]">
                        Satıcı Notu: "Kart kusursuz durumdadır. Kasaya konulmuş olup direkt güneş ışığı almayan, nemsiz ortamda saklanmıştır. PSA veya BGS için potansiyel 10 grade adayıdır."
                     </p>
                  </div>

                  {/* Seller Profile */}
                  <SharedSellerProfile />
               </div>

               {/* 4. HISTORY (Mobile: 4, Tablet: 1, Desktop: 2) */}
               <div className="flex flex-col gap-4 order-2 md:col-span-1 lg:col-span-1">
                  <h3 className="font-nunito font-black text-xl text-[#111111] flex items-center justify-between">
                     <span className="flex items-center gap-2"><History className="w-5 h-5 text-[#FF6B00]" /> Teklif Geçmişi</span>
                     <span className="font-inter font-bold text-[10px] text-[#FF6B00] bg-[#FF6B00]/10 px-2 py-1 rounded-full uppercase tracking-wider">Son Teklifler</span>
                  </h3>
                  <div className="bg-white border border-[#EAEAEA] rounded-[24px] flex flex-col h-auto md:h-[450px] lg:h-[500px] overflow-y-auto hide-scrollbar premium-shadow">
                     {BID_HISTORY.map((bid, i) => (
                        <div key={i} className="flex items-center justify-between p-4 sm:p-5 border-b border-[#F5F5F7] last:border-0 hover:bg-[#FAFAFA] transition-colors">
                           <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-[#F5F5F7] rounded-full flex items-center justify-center font-nunito font-bold text-[#666666] text-sm shrink-0 border border-[#EAEAEA]">
                                 {bid.user.charAt(0)}
                              </div>
                              <div className="flex flex-col">
                                 <span className="font-inter font-bold text-[#111111] text-sm">{bid.user}</span>
                                 <span className="font-inter text-[#AAAAAA] text-[11px]">{bid.time}</span>
                              </div>
                           </div>
                           <div className="flex items-center justify-center bg-[#F5F5F7] px-3 py-1.5 rounded-lg border border-[#EAEAEA]">
                              <span className="font-nunito font-black text-[#111111] text-base">{bid.amount}</span>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

               {/* 5. LIVE CHAT (Mobile: 5, Tablet: 2, Desktop: 3) */}
               <div className="flex flex-col gap-4 order-3 md:col-span-1 lg:col-span-1">
                  <h3 className="font-nunito font-black text-xl text-[#111111] hidden md:block opacity-0 select-none">
                     Chat Spacer
                  </h3>
                  <LiveAuctionChat />
               </div>

            </div>
         </div>
      </div>
      
      {/* Mobile Sticky (Auction) - Sticky Bottom CTA */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white/95 backdrop-blur-xl border-t border-[#EAEAEA] p-4 z-50 flex flex-col gap-3 pb-6 shadow-[0_-20px_40px_rgba(0,0,0,0.08)]">
         <div className="flex items-center justify-between px-1">
            <span className="font-inter text-xs font-bold text-[#666666] uppercase tracking-wider">Güncel Fiyat</span>
            <span className="font-nunito font-black text-xl text-[#111111]">{PRODUCT.price}</span>
         </div>
         <div className="flex gap-2">
            <div className="relative flex-1">
               <span className="absolute left-3 top-1/2 -translate-y-1/2 font-nunito font-bold text-sm text-[#111111]">₺</span>
               <input 
                 type="number" 
                 value={bidAmount}
                 onChange={(e) => setBidAmount(e.target.value)}
                 className="w-full h-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-full py-3 pl-8 pr-3 font-nunito font-black text-sm text-[#111111] focus:outline-none focus:border-[#FF6B00] transition-colors"
               />
            </div>
            <button 
              onClick={handleBid}
              className="w-[140px] shrink-0 bg-[#FF6B00] text-white py-3 rounded-full font-nunito font-black text-sm premium-shadow flex items-center justify-center gap-1"
            >
               Teklif Ver
            </button>
         </div>
      </div>
    </div>
  );
}


// --- MAIN ROUTER COMPONENT ---
function ProductDetailRouter() {
  const searchParams = useSearchParams();
  const type = searchParams.get('type') || 'sale';

  if (type === 'auction') {
    return <AuctionLayout />;
  }

  // Fallback to direct sale for 'sale' or undefined
  return <DirectSaleLayout />;
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center">Yükleniyor...</div>}>
      <ProductDetailRouter />
    </Suspense>
  );
}
