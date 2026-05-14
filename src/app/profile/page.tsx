"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useSearchParams, useRouter } from "next/navigation";
import { PokemonCard } from "@/components/cards/PokemonCard";
import { useGlobalContext } from "@/context/GlobalContext";
import { 
  Settings, Package, Heart, ChevronRight, MapPin, CreditCard, ShieldCheck, 
  Wallet, TrendingUp, TrendingDown, Star, ArrowUpRight, FolderHeart, Box, Tag, LayoutGrid, BookOpen, Gift, Users, Copy, CheckCircle2, AlertCircle, Smartphone
} from "lucide-react";
import { toast } from "sonner";
import clsx from "clsx";
import { CollectionType } from "@/context/GlobalContext";
import { generateMockMarketData } from "@/utils/marketData";

const TYPE_ICONS: Record<string, any> = {
  Graded: ShieldCheck,
  Vintage: FolderHeart,
  Sealed: Box,
  Personal: Tag,
  Mixed: LayoutGrid
};

// --- MOCK DATA ---
// Mock Data Pool to match favorites
const ALL_CARDS = [
  { id: "umbreon-vmax-1", name: "Umbreon VMAX", set: "Evolving Skies", price: "₺42.500", rarity: "Secret Rare" as const, grade: "PSA 10", image: "https://images.pokemontcg.io/swsh7/215_hires.png", energyType: "Darkness" as const },
  { id: "rayquaza-vmax-1", name: "Rayquaza VMAX", set: "Evolving Skies", price: "₺18.400", rarity: "Secret Rare" as const, grade: "PSA 9", image: "https://images.pokemontcg.io/swsh7/218_hires.png", energyType: "Colorless" as const },
  { id: "charizard-base-1", name: "Charizard Holographic", set: "Base Set", price: "₺45.200", rarity: "Holo Rare" as const, grade: "PSA 9", image: "https://images.pokemontcg.io/base1/4_hires.png", energyType: "Fire" as const }
];


const ORDERS = [
  { id: "ORD-10924", item: "Crown Zenith ETB", status: "Kargoya Verildi", date: "13 Mayıs 2026", total: "₺1.850" },
  { id: "ORD-10855", item: "Pikachu VMAX", status: "Teslim Edildi", date: "5 Mayıs 2026", total: "₺4.500" },
];

export default function ProfilePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialTab = searchParams.get('tab') || 'orders';
  const [activeTab, setActiveTab] = useState(initialTab);
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);
  
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [verificationStep, setVerificationStep] = useState<1 | 2>(1);
  const [phoneInput, setPhoneInput] = useState("");
  const [otpCode, setOtpCode] = useState("");
  const [isCopied, setIsCopied] = useState(false);
  
  const { user, isAuthLoading, collections, favorites, toggleFavorite, verifyPhone } = useGlobalContext();
  
  // Protect route
  useEffect(() => {
    if (!isAuthLoading && !user) {
      router.push("/login");
    }
  }, [user, isAuthLoading, router]);

  if (isAuthLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FAFAFA]">
        <div className="w-8 h-8 border-4 border-[#111111] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!user) return null;

  const favoriteCardsData = ALL_CARDS.filter(c => favorites.includes(c.id));

  // PORTFOLIO CALCULATION
  const portfolioStats = collections.reduce((acc, col) => {
    col.items.forEach(item => {
      const market = generateMockMarketData(item.name, item.grade || "Raw");
      acc.totalValue += market.marketValue;
      acc.totalTrend += market.trendPercentage * (market.isPositive ? 1 : -1);
      acc.itemCount++;
    });
    return acc;
  }, { totalValue: 0, totalTrend: 0, itemCount: 0 });

  const averageTrend = portfolioStats.itemCount > 0 ? (portfolioStats.totalTrend / portfolioStats.itemCount).toFixed(1) : "0.0";
  const isPortfolioPositive = Number(averageTrend) >= 0;

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#FAFAFA] pb-32 pt-6">
      
      {/* BREADCRUMBS */}
      <div className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8 mb-6">
         <div className="flex items-center gap-2 font-inter text-xs text-[#AAAAAA]">
            <Link href="/" className="hover:text-[#111111] transition-colors">Ana Sayfa</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#111111] font-bold">Koleksiyoner Profili</span>
         </div>
      </div>

      <div className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8">
         
         {/* HEADER PROFILE CARD */}
         <div className="bg-white rounded-[32px] p-8 sm:p-10 border border-[#EAEAEA] premium-shadow mb-8 relative overflow-hidden flex flex-col md:flex-row items-center md:items-start gap-8">
            {/* Background Accent */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#FF6B00]/5 rounded-full blur-[80px] pointer-events-none"></div>

            {/* Avatar */}
            <div className="relative">
               <div className="w-32 h-32 rounded-full bg-[#111111] border-4 border-white premium-shadow flex items-center justify-center text-white font-nunito font-black text-5xl z-10 relative">
                  C
               </div>
               <div className="absolute -bottom-2 -right-2 bg-[#4DAD5B] border-4 border-white w-10 h-10 rounded-full flex items-center justify-center premium-shadow z-20">
                  <ShieldCheck className="w-5 h-5 text-white" />
               </div>
            </div>

            {/* User Info */}
            <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left z-10">
               <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 sm:gap-3 mb-2">
                 <h1 className="font-nunito font-black text-3xl sm:text-4xl text-[#111111] break-words max-w-full">CollectorX</h1>
                 <span className="bg-[#111111]/5 text-[#111111] px-3 py-1 rounded-full font-inter font-bold text-xs uppercase tracking-wider whitespace-nowrap">
                   Seviye 12
                 </span>
               </div>
               <p className="font-inter text-[#666666] mb-4">Katılım: Ocak 2025 • Favori Pokemon: Gengar</p>
               
               <Link href="/settings" className="bg-[#F5F5F7] hover:bg-[#EAEAEA] text-[#111111] px-5 py-2.5 rounded-full font-nunito font-bold text-sm transition-colors border border-[#EAEAEA] flex items-center gap-2">
                 <Settings className="w-4 h-4" /> Profili Düzenle
               </Link>
            </div>

            {/* Credit Balance Box */}
            <div className="w-full md:w-auto bg-[#F5F5F7] border border-[#EAEAEA] rounded-[24px] p-6 flex flex-col items-center md:items-end justify-center min-w-[240px] z-10">
               <span className="font-inter font-bold text-[#666666] text-xs uppercase tracking-wider mb-2 flex items-center gap-2">
                 <Wallet className="w-4 h-4" /> Bakiye
               </span>
               <span className="font-nunito font-black text-3xl sm:text-4xl text-[#FF6B00] mb-2 break-all sm:break-normal">₺{user.balance.toLocaleString('tr-TR')}</span>
               
               {user.pendingBonus && user.pendingBonus > 0 && !user.phoneVerified ? (
                  <button 
                    onClick={() => setIsVerifyModalOpen(true)}
                    className="flex flex-col items-center md:items-end mt-1 mb-2 bg-[#FFB800]/10 border border-[#FFB800]/20 px-3 py-2 rounded-xl text-left hover:bg-[#FFB800]/20 transition-colors w-full md:w-auto"
                  >
                     <span className="font-inter font-bold text-[#FFB800] text-xs flex items-center gap-1">
                        <Gift className="w-3.5 h-3.5" /> ₺{user.pendingBonus} Bekleyen Bonus
                     </span>
                     <span className="font-inter text-[#666666] text-[10px] mt-0.5 underline">Aktifleştirmek için telefonunuzu doğrulayın</span>
                  </button>
               ) : (
                 <Link href="/sell" className="font-inter font-bold text-[#111111] text-xs hover:text-[#FF6B00] hover:underline flex items-center gap-1 mt-1">
                   Bize Sat & Bakiye Kazan <ArrowUpRight className="w-3 h-3" />
                 </Link>
               )}
            </div>
         </div>

         {/* STAT CARDS */}
         <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4 mb-10">
            <div className="bg-white rounded-[24px] p-6 border border-[#EAEAEA] flex flex-col">
               <Package className="w-6 h-6 text-[#AAAAAA] mb-4" />
               <span className="font-nunito font-black text-2xl text-[#111111] mb-1">12</span>
               <span className="font-inter text-[#666666] text-xs font-bold uppercase tracking-wider">Toplam Sipariş</span>
            </div>

            <div className="bg-white rounded-[24px] p-6 border border-[#EAEAEA] flex flex-col">
               <BookOpen className="w-6 h-6 text-[#AAAAAA] mb-4" />
               <span className="font-nunito font-black text-2xl text-[#111111] mb-1">{collections.length}</span>
               <span className="font-inter text-[#666666] text-xs font-bold uppercase tracking-wider">Klasör (Binder)</span>
            </div>
            <div className="bg-white rounded-[24px] p-6 border border-[#EAEAEA] flex flex-col col-span-2 sm:col-span-1 relative overflow-hidden group">
               <div className={clsx("absolute top-0 right-0 w-32 h-32 rounded-full blur-[40px] pointer-events-none transition-colors", isPortfolioPositive ? "bg-[#4DAD5B]/5" : "bg-[#E3350D]/5")}></div>
               <div className="flex items-center justify-between mb-4 relative z-10">
                  {isPortfolioPositive ? <TrendingUp className="w-6 h-6 text-[#4DAD5B]" /> : <TrendingDown className="w-6 h-6 text-[#E3350D]" />}
                  {portfolioStats.itemCount > 0 && (
                     <div className={clsx("font-inter font-bold text-[10px] px-2 py-1 rounded-md uppercase tracking-wider", isPortfolioPositive ? "bg-[#4DAD5B]/10 text-[#4DAD5B]" : "bg-[#E3350D]/10 text-[#E3350D]")}>
                        {isPortfolioPositive ? "+" : ""}{averageTrend}% (30 Gün)
                     </div>
                  )}
               </div>
               <span className="font-nunito font-black text-2xl text-[#111111] mb-1 relative z-10">
                 {portfolioStats.totalValue > 0 ? `₺${portfolioStats.totalValue.toLocaleString('tr-TR')}` : "₺0"}
               </span>
               <span className="font-inter text-[#666666] text-xs font-bold uppercase tracking-wider relative z-10">Koleksiyon Değeri</span>
            </div>
         </div>

         {/* MAIN TAB SYSTEM */}
         <div className="bg-white rounded-[32px] border border-[#EAEAEA] min-h-[500px] flex flex-col overflow-hidden">
            {/* Tab Headers */}
            <div className="flex items-center gap-6 sm:gap-8 px-4 sm:px-8 border-b border-[#EAEAEA] overflow-x-auto hide-scrollbar">
               {[
                 { id: "orders", icon: Package, label: "Aktif Siparişler" },
                 { id: "collections", icon: BookOpen, label: "Koleksiyonlarım" },
                 { id: "favorites", icon: Heart, label: "Favoriler" },
                 { id: "referral", icon: Gift, label: "Referans Programı" },
                 { id: "sell", icon: Tag, label: "Bize Sat Geçmişi" }
               ].map((tab) => (
                 <button 
                   key={tab.id}
                   onClick={() => setActiveTab(tab.id)}
                   className={clsx(
                     "flex items-center gap-2 py-6 font-nunito font-bold text-[15px] border-b-2 transition-colors whitespace-nowrap",
                     activeTab === tab.id ? "border-[#FF6B00] text-[#111111]" : "border-transparent text-[#AAAAAA] hover:text-[#666666]"
                   )}
                 >
                   <tab.icon className="w-4 h-4" />
                   {tab.label}
                 </button>
               ))}
            </div>

            {/* Tab Contents */}
            <div className="p-4 sm:p-8">
               
               {/* 1. ORDERS TAB */}
               {activeTab === 'orders' && (
                 <div className="flex flex-col gap-4">
                    {ORDERS.map((order) => (
                       <div key={order.id} className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-white hover:border-[#111111] transition-colors rounded-[24px] border border-[#EAEAEA] premium-shadow group">
                          <div className="flex flex-col gap-1 mb-4 sm:mb-0">
                             <div className="flex items-center gap-3">
                               <div className="w-10 h-10 rounded-full bg-[#F5F5F7] flex items-center justify-center text-[#111111] border border-[#EAEAEA]">
                                 <Package className="w-5 h-5" />
                               </div>
                               <div className="flex flex-col min-w-0">
                                 <span className="font-nunito font-bold text-base sm:text-lg text-[#111111] truncate">{order.item}</span>
                                 <span className="font-inter font-bold text-[10px] text-[#666666] uppercase tracking-wider">{order.id} • {order.date}</span>
                               </div>
                             </div>
                          </div>
                          <div className="flex flex-col sm:items-end gap-3 w-full sm:w-auto">
                             <div className="flex items-center gap-4">
                                <span className="font-nunito font-black text-xl text-[#111111]">{order.total}</span>
                                <span className={clsx(
                                  "font-inter font-bold text-xs uppercase tracking-wider px-3 py-1.5 rounded-full",
                                  order.status === "Teslim Edildi" ? "bg-[#4DAD5B]/10 text-[#4DAD5B] border border-[#4DAD5B]/20" : "bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/20"
                                )}>
                                  {order.status}
                                </span>
                             </div>
                             <button 
                               onClick={() => setSelectedOrder(order)}
                               className="text-sm font-inter font-bold text-[#111111] hover:text-[#FF6B00] transition-colors underline-offset-4 hover:underline"
                             >
                               Sipariş Detayı
                             </button>
                          </div>
                       </div>
                    ))}
                 </div>
               )}

               {/* 2. COLLECTIONS TAB */}
               {activeTab === 'collections' && (
                 <div className="flex flex-col gap-6">
                    <div className="flex justify-between items-center mb-2">
                       <h3 className="font-nunito font-black text-2xl text-[#111111]">Dijital Klasörlerim</h3>
                       <Link href="/collections" className="bg-[#111111] text-white px-4 py-2 rounded-full font-nunito font-bold text-sm hover:bg-[#FF6B00] transition-colors premium-shadow">
                         Koleksiyonları Yönet
                       </Link>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                       {collections.length > 0 ? collections.map((col) => {
                          const Icon = TYPE_ICONS[col.type || "Mixed"] || LayoutGrid;
                          return (
                          <div key={col.id} className="flex flex-col border border-[#EAEAEA] rounded-[24px] overflow-hidden bg-white premium-shadow hover:border-[#111111] transition-colors p-5">
                             <div className="flex items-center justify-between mb-4">
                               <div className="w-12 h-12 rounded-xl bg-[#F5F5F7] text-[#111111] flex items-center justify-center">
                                 <Icon className="w-6 h-6" />
                               </div>
                               <div className="bg-[#F5F5F7] px-2 py-1 rounded-md text-[10px] font-bold text-[#666666] uppercase tracking-wider">
                                 {col.isPublic ? "Public" : "Private"}
                               </div>
                             </div>
                             <div className="flex-1">
                               <h4 className="font-nunito font-bold text-lg text-[#111111] mb-1">{col.name}</h4>
                               <p className="font-inter text-xs text-[#666666] mb-4">{col.items.length} Kart</p>
                             </div>
                             <Link href={`/collections/${col.id}`} className="block w-full text-center py-2.5 bg-[#F5F5F7] hover:bg-[#111111] hover:text-white rounded-xl font-inter font-bold text-sm text-[#111111] transition-colors">
                               İçine Bak
                             </Link>
                          </div>
                       )}) : (
                          <div className="col-span-full py-16 text-center flex flex-col items-center border border-dashed border-[#EAEAEA] rounded-3xl bg-[#FAFAFA]">
                             <BookOpen className="w-12 h-12 text-[#EAEAEA] mb-4" />
                             <p className="font-nunito font-bold text-lg text-[#666666]">Henüz koleksiyonunuz yok.</p>
                             <Link href="/marketplace" className="mt-4 font-inter text-sm text-[#FF6B00] hover:underline font-bold">Marketplace'ten Kart Ekle</Link>
                          </div>
                       )}
                     </div>
                  </div>
               )}

               {/* 3. FAVORITES TAB */}
               {activeTab === 'favorites' && (
                 <div className="flex flex-col gap-6">
                    <div className="flex justify-between items-center mb-2">
                       <h3 className="font-nunito font-black text-2xl text-[#111111]">Favorilerim</h3>
                    </div>
                    {favoriteCardsData.length > 0 ? (
                      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {favoriteCardsData.map(card => (
                          <PokemonCard key={card.id} {...card} />
                        ))}
                      </div>
                    ) : (
                      <div className="py-16 text-center flex flex-col items-center border border-dashed border-[#EAEAEA] rounded-3xl bg-[#FAFAFA]">
                         <Heart className="w-12 h-12 text-[#EAEAEA] mb-4" />
                         <p className="font-nunito font-bold text-lg text-[#666666]">Favorilerinizde hiç kart yok.</p>
                         <Link href="/marketplace" className="mt-4 font-inter text-sm text-[#FF6B00] hover:underline font-bold">Marketplace'i Keşfet</Link>
                      </div>
                    )}
                 </div>
               )}

               {/* 4. REFERRAL TAB */}
               {activeTab === 'referral' && (
                 <div className="flex flex-col gap-8 animate-fade-in">
                    <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
                       <div>
                         <h3 className="font-nunito font-black text-2xl text-[#111111] mb-2">Referans Programı</h3>
                         <p className="font-inter text-[#666666] text-sm max-w-lg">
                           Arkadaşlarınızı davet edin, her başarılı kayıt için hem siz hem de arkadaşınız ₺10 kazansın. Sahte hesapları önlemek amacıyla SMS doğrulaması gereklidir.
                         </p>
                       </div>
                       
                       <div className="bg-[#F5F5F7] border border-[#EAEAEA] rounded-[24px] p-4 flex items-center gap-4 premium-shadow w-full md:w-auto">
                          <div className="flex flex-col">
                            <span className="font-inter font-bold text-[#AAAAAA] text-[10px] uppercase tracking-wider mb-1">Davet Kodunuz</span>
                            <span className="font-nunito font-black text-xl text-[#111111] tracking-widest">{user.referralCode || "MYREF1234"}</span>
                          </div>
                          <button 
                            onClick={() => {
                              navigator.clipboard.writeText(user.referralCode || "MYREF1234");
                              setIsCopied(true);
                              toast.success("Kod kopyalandı!");
                              setTimeout(() => setIsCopied(false), 2000);
                            }}
                            className="bg-white border border-[#EAEAEA] p-3 rounded-xl text-[#111111] hover:text-[#FF6B00] hover:border-[#FF6B00] transition-colors"
                          >
                            {isCopied ? <CheckCircle2 className="w-5 h-5 text-[#4DAD5B]" /> : <Copy className="w-5 h-5" />}
                          </button>
                       </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                       <div className="bg-white rounded-[24px] border border-[#EAEAEA] p-6 flex flex-col premium-shadow">
                          <Users className="w-8 h-8 text-[#111111] mb-4" />
                          <span className="font-inter font-bold text-[#666666] text-xs uppercase tracking-wider mb-1">Davet Edilen</span>
                          <span className="font-nunito font-black text-3xl text-[#111111]">{user.referralStats?.totalInvited || 0}</span>
                       </div>
                       <div className="bg-white rounded-[24px] border border-[#EAEAEA] p-6 flex flex-col premium-shadow relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-32 h-32 bg-[#4DAD5B]/5 rounded-full blur-[40px] pointer-events-none"></div>
                          <Wallet className="w-8 h-8 text-[#4DAD5B] mb-4" />
                          <span className="font-inter font-bold text-[#666666] text-xs uppercase tracking-wider mb-1">Kazanılan Bakiye</span>
                          <span className="font-nunito font-black text-3xl text-[#111111]">₺{user.referralStats?.earned || 0}</span>
                       </div>
                       <div className="bg-[#F5F5F7] rounded-[24px] border border-[#EAEAEA] p-6 flex flex-col premium-shadow">
                          <Gift className="w-8 h-8 text-[#FFB800] mb-4" />
                          <span className="font-inter font-bold text-[#666666] text-xs uppercase tracking-wider mb-1">Bekleyen Bonus</span>
                          <span className="font-nunito font-black text-3xl text-[#111111]">₺{user.referralStats?.pending || 0}</span>
                          <span className="font-inter text-[#AAAAAA] text-[10px] mt-2">SMS onayı yapmamış davetliler</span>
                       </div>
                    </div>
                 </div>
               )}

               {/* 5. SELL HISTORY TAB */}
               {activeTab === 'sell' && (
                 <div className="flex flex-col gap-6">
                    <div className="flex justify-between items-center mb-2">
                       <h3 className="font-nunito font-black text-2xl text-[#111111]">Bize Sat Taleplerim</h3>
                       <Link href="/sell" className="bg-[#111111] text-white px-4 py-2 rounded-full font-nunito font-bold text-sm hover:bg-[#FF6B00] transition-colors premium-shadow">
                         Yeni Talep Oluştur
                       </Link>
                    </div>
                    
                    <div className="flex flex-col gap-4">
                       {/* Mock Sell Request */}
                       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-white rounded-[24px] border border-[#EAEAEA] premium-shadow">
                          <div className="flex flex-col gap-1 mb-4 sm:mb-0">
                             <div className="flex items-center gap-3">
                               <span className="font-nunito font-bold text-lg text-[#111111]">Base Set Pikachu (PSA 8)</span>
                               <span className="bg-[#F5F5F7] border border-[#EAEAEA] px-2 py-1 rounded-md font-inter font-bold text-[10px] text-[#666666] uppercase tracking-wider">SRQ-9012</span>
                             </div>
                             <span className="font-inter text-sm text-[#666666]">Talep Tarihi: 14 Mayıs 2026</span>
                          </div>
                          <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto">
                             <span className="font-inter font-bold text-[10px] uppercase tracking-wider text-[#AAAAAA]">Teklif Bekleniyor</span>
                             <span className="bg-[#FFB800]/10 text-[#FFB800] font-inter font-bold text-xs uppercase tracking-wider px-3 py-1.5 rounded-full w-fit">
                               İnceleniyor
                             </span>
                          </div>
                       </div>
                       
                       <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 bg-white rounded-[24px] border border-[#EAEAEA] premium-shadow opacity-60">
                          <div className="flex flex-col gap-1 mb-4 sm:mb-0">
                             <div className="flex items-center gap-3">
                               <span className="font-nunito font-bold text-lg text-[#111111]">Charizard VMAX (Raw)</span>
                               <span className="bg-[#F5F5F7] border border-[#EAEAEA] px-2 py-1 rounded-md font-inter font-bold text-[10px] text-[#666666] uppercase tracking-wider">SRQ-8854</span>
                             </div>
                             <span className="font-inter text-sm text-[#666666]">Talep Tarihi: 10 Mayıs 2026</span>
                          </div>
                          <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto">
                             <span className="font-nunito font-black text-xl text-[#111111]">₺1.200</span>
                             <span className="bg-[#4DAD5B]/10 text-[#4DAD5B] font-inter font-bold text-xs uppercase tracking-wider px-3 py-1.5 rounded-full w-fit">
                               Satıldı
                             </span>
                          </div>
                       </div>
                    </div>
                 </div>
               )}

            </div>
         </div>
      </div>

      {/* ORDER DETAIL MODAL */}
      {selectedOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setSelectedOrder(null)}></div>
          <div className="relative bg-white rounded-[32px] w-[95vw] max-w-lg premium-shadow overflow-hidden animate-fade-in flex flex-col max-h-[90vh]">
             <div className="flex items-center justify-between p-6 border-b border-[#EAEAEA] bg-[#FAFAFA]">
                <h3 className="font-nunito font-black text-2xl text-[#111111]">Sipariş Detayı</h3>
                <button onClick={() => setSelectedOrder(null)} className="text-[#AAAAAA] hover:text-[#111111] transition-colors">Kapat</button>
             </div>
             <div className="p-4 sm:p-6 flex flex-col gap-6 overflow-y-auto">
                <div className="flex justify-between items-start">
                   <div className="flex flex-col">
                      <span className="font-inter text-[#666666] text-xs font-bold uppercase tracking-wider mb-1">Sipariş No</span>
                      <span className="font-nunito font-bold text-lg text-[#111111]">{selectedOrder.id}</span>
                   </div>
                   <span className={clsx(
                     "font-inter font-bold text-xs uppercase tracking-wider px-3 py-1.5 rounded-full",
                     selectedOrder.status === "Teslim Edildi" ? "bg-[#4DAD5B]/10 text-[#4DAD5B] border border-[#4DAD5B]/20" : "bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/20"
                   )}>
                     {selectedOrder.status}
                   </span>
                </div>
                
                <div className="h-[1px] bg-[#EAEAEA]"></div>
                
                {/* Timeline */}
                <div className="flex flex-col gap-4 pl-2 relative">
                   <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-[#EAEAEA]"></div>
                   <div className="flex gap-4 relative z-10">
                      <div className="w-5 h-5 rounded-full bg-[#4DAD5B] border-4 border-white premium-shadow shrink-0 mt-0.5"></div>
                      <div className="flex flex-col">
                         <span className="font-nunito font-bold text-[#111111]">Sipariş Alındı</span>
                         <span className="font-inter text-xs text-[#AAAAAA]">{selectedOrder.date}</span>
                      </div>
                   </div>
                   <div className="flex gap-4 relative z-10">
                      <div className={clsx("w-5 h-5 rounded-full border-4 border-white premium-shadow shrink-0 mt-0.5", selectedOrder.status === "Teslim Edildi" ? "bg-[#4DAD5B]" : "bg-[#FF6B00]")}></div>
                      <div className="flex flex-col">
                         <span className="font-nunito font-bold text-[#111111]">Kargoya Verildi</span>
                         <span className="font-inter text-xs text-[#AAAAAA]">MNG Kargo - Takip: 129038102</span>
                      </div>
                   </div>
                   {selectedOrder.status === "Teslim Edildi" && (
                     <div className="flex gap-4 relative z-10">
                        <div className="w-5 h-5 rounded-full bg-[#4DAD5B] border-4 border-white premium-shadow shrink-0 mt-0.5"></div>
                        <div className="flex flex-col">
                           <span className="font-nunito font-bold text-[#111111]">Teslim Edildi</span>
                           <span className="font-inter text-xs text-[#AAAAAA]">Kendisi teslim aldı.</span>
                        </div>
                     </div>
                   )}
                </div>

                <div className="h-[1px] bg-[#EAEAEA]"></div>

                <div className="flex items-center justify-between">
                   <div className="flex flex-col">
                      <span className="font-nunito font-bold text-[#111111]">{selectedOrder.item}</span>
                      <span className="font-inter text-[#666666] text-sm">Adet: 1</span>
                   </div>
                   <span className="font-nunito font-black text-2xl text-[#111111]">{selectedOrder.total}</span>
                </div>
             </div>
          </div>
        </div>
      )}

      {/* SMS VERIFICATION MODAL */}
      {isVerifyModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsVerifyModalOpen(false)}></div>
          <div className="relative bg-white rounded-[32px] w-[95vw] max-w-md premium-shadow overflow-hidden animate-fade-in flex flex-col p-6 sm:p-8 max-h-[90vh] overflow-y-auto">
             
             <div className="flex flex-col items-center text-center mb-8">
                <div className="w-16 h-16 bg-[#F5F5F7] rounded-full flex items-center justify-center mb-4">
                   <Smartphone className="w-8 h-8 text-[#111111]" />
                </div>
                <h3 className="font-nunito font-black text-2xl text-[#111111] mb-2">Telefon Doğrulaması</h3>
                <p className="font-inter text-sm text-[#666666]">
                  Bonuslarınızı kullanabilmek ve güvenliğinizi sağlamak için numaranızı doğrulayın.
                </p>
             </div>

             {verificationStep === 1 ? (
               <div className="flex flex-col gap-4">
                  <div className="flex flex-col gap-2">
                     <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Telefon Numarası</label>
                     <div className="flex gap-2">
                        <select className="bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl px-3 py-4 font-inter text-[#111111] focus:outline-none focus:border-[#FF6B00]">
                           <option>+90</option>
                        </select>
                        <input 
                          type="tel" 
                          placeholder="555 123 45 67" 
                          value={phoneInput}
                          onChange={(e) => setPhoneInput(e.target.value)}
                          className="flex-1 bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl px-4 py-4 font-inter text-[#111111] focus:outline-none focus:border-[#FF6B00] transition-colors"
                        />
                     </div>
                  </div>
                  <button 
                    onClick={() => {
                      if(phoneInput.length < 10) return toast.error("Geçerli bir numara girin.");
                      setVerificationStep(2);
                      toast.success("Doğrulama kodu gönderildi. (Demo: 123456)");
                    }}
                    className="w-full bg-[#111111] text-white py-4 rounded-xl font-nunito font-bold text-lg hover:bg-[#FF6B00] transition-colors premium-shadow mt-2"
                  >
                     Doğrulama Kodu Gönder
                  </button>
               </div>
             ) : (
               <div className="flex flex-col gap-4 animate-fade-in">
                  <div className="flex flex-col gap-2">
                     <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">6 Haneli Doğrulama Kodu</label>
                     <input 
                       type="text" 
                       placeholder="123456" 
                       value={otpCode}
                       onChange={(e) => setOtpCode(e.target.value)}
                       maxLength={6}
                       className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl px-4 py-4 font-inter font-black tracking-widest text-center text-2xl text-[#111111] focus:outline-none focus:border-[#FF6B00] transition-colors"
                     />
                  </div>
                  <button 
                    onClick={() => {
                      if(otpCode.length !== 6) return toast.error("Kod 6 haneli olmalıdır.");
                      verifyPhone(otpCode);
                      setIsVerifyModalOpen(false);
                    }}
                    className="w-full bg-[#111111] text-white py-4 rounded-xl font-nunito font-bold text-lg hover:bg-[#FF6B00] transition-colors premium-shadow mt-2 flex items-center justify-center gap-2"
                  >
                     <CheckCircle2 className="w-5 h-5" /> Kodu Doğrula
                  </button>
                  <button 
                    onClick={() => setVerificationStep(1)}
                    className="text-center font-inter font-bold text-sm text-[#AAAAAA] hover:text-[#111111] transition-colors mt-2"
                  >
                    Geri Dön
                  </button>
               </div>
             )}
          </div>
        </div>
      )}

    </div>
  );
}
