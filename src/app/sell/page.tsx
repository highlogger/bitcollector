"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  ArrowRight, Search, Camera, ShieldCheck, Banknote, Package, CheckCircle2, 
  ChevronRight, Wallet, BadgePercent, Star, ArrowUpRight, Upload
} from "lucide-react";
import clsx from "clsx";
import { toast } from "sonner";
import { generateMockMarketData } from "@/utils/marketData";

export default function SellPage() {
  const [selectedOption, setSelectedOption] = useState<'cash' | 'credit'>('credit');
  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);

  const handleNextStep = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(prev => prev + 1);
      toast.success(step === 1 ? "Kart seçildi, fotoğrafları yükleyin." : "Piyasa analizi tamamlandı, teklif hazırlandı!");
    }, step === 2 ? 2500 : 1000);
  };

  const marketData = generateMockMarketData("Charizard", "Raw");


  const handleComplete = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setStep(4); // Success step
      toast.success("Talebiniz başarıyla oluşturuldu!");
    }, 1500);
  };

  return (
    <div className="flex flex-col w-full bg-white pb-32">
      
      {/* HERO SECTION */}
      <section className="relative w-full min-h-[70vh] flex flex-col items-center justify-center text-center px-4 overflow-hidden pt-20 pb-12 bg-[#FAFAFA] border-b border-[#EAEAEA]">
        {/* Subtle Background Glows */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#111111]/5 rounded-full blur-[150px] mix-blend-multiply pointer-events-none"></div>

        <div className="relative z-10 max-w-4xl flex flex-col items-center">
           <div className="flex items-center gap-2 bg-white border border-[#EAEAEA] px-4 py-2 rounded-full font-nunito font-bold text-sm text-[#111111] mb-8 premium-shadow">
             <ShieldCheck className="w-4 h-4 text-[#4DAD5B]" />
             Bit Collector Güvencesiyle
           </div>
           
           <h1 className="font-nunito font-black text-4xl sm:text-5xl md:text-7xl lg:text-8xl text-[#111111] leading-tight sm:leading-[1.05] tracking-tight mb-6 sm:mb-8 break-words max-w-full">
             Koleksiyonunu<br className="hidden md:block"/>
             <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#111111] to-[#666666]">Nakit'e Dönüştür.</span>
           </h1>
           
           <p className="font-inter text-lg sm:text-xl text-[#666666] max-w-2xl mb-10 sm:mb-12 leading-relaxed">
             Değerli kartlarınızı platformumuza satın. Uzman ekspertiz, şeffaf fiyatlandırma ve aynı gün ödeme ayrıcalığıyla koleksiyonunuzun gerçek değerini alın.
           </p>

           <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
             <button 
               onClick={() => document.getElementById('sell-widget')?.scrollIntoView({ behavior: 'smooth' })}
               className="w-full sm:w-auto bg-[#111111] text-white hover:bg-[#FF6B00] px-10 py-5 rounded-full font-nunito font-bold text-lg transition-all premium-shadow flex items-center justify-center gap-2 group"
             >
               Değerlendirme Başlat
               <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
             </button>
           </div>
        </div>
      </section>

      {/* HOW IT WORKS - 6 STEP SYSTEM */}
      <section className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-32 border-b border-[#F5F5F7]">
         <div className="text-center mb-20">
            <h2 className="font-nunito font-black text-4xl text-[#111111] mb-4">Nasıl Satış Yaparım?</h2>
            <p className="font-inter text-[#666666] text-lg max-w-xl mx-auto">Profesyonel, şeffaf ve güvenli 6 adımlı satın alma sürecimiz.</p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 relative">
            {[
              { icon: Search, title: "1. Kartını Bul", desc: "Veri tabanımızdan satmak istediğiniz ürünü seçin." },
              { icon: Camera, title: "2. Fotoğraf Yükle", desc: "Ön, arka ve köşe detaylarını gösteren net fotoğraflar ekleyin." },
              { icon: ShieldCheck, title: "3. Değerlendirme", desc: "Eksperlerimiz kartı inceleyip ön bir kondisyon tahmini yapsın." },
              { icon: Banknote, title: "4. Teklif Al", desc: "Sistemimizin sunduğu nakit veya kredi tekliflerinden birini seçin." },
              { icon: Package, title: "5. Bize Gönder", desc: "Ücretsiz ve sigortalı kargo koduyla ürününüzü ofisimize kargolayın." },
              { icon: Wallet, title: "6. Ödeme Al", desc: "Fiziksel doğrulama sonrası ödemeniz anında hesabınıza yatsın." }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-start p-6 sm:p-8 bg-[#F5F5F7] rounded-[32px] border border-[#EAEAEA] hover:bg-white hover:border-[#CCCCCC] hover:premium-shadow transition-all group overflow-hidden break-words">
                 <div className="w-16 h-16 bg-white rounded-[20px] flex items-center justify-center premium-shadow mb-8 border border-[#EAEAEA] group-hover:-translate-y-2 transition-transform duration-300">
                   <step.icon className="w-7 h-7 text-[#111111]" />
                 </div>
                 <h3 className="font-nunito font-black text-xl text-[#111111] mb-3">{step.title}</h3>
                 <p className="font-inter text-[#666666] leading-relaxed">{step.desc}</p>
              </div>
            ))}
         </div>
      </section>

      {/* CORE UX: CASH VS CREDIT WIDGET */}
      <section id="sell-widget" className="bg-[#111111] py-32 px-4 overflow-hidden relative">
         <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-[url('https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?q=80&w=2000&auto=format&fit=crop')] opacity-5 bg-cover bg-center mix-blend-overlay"></div>
         
         <div className="max-w-[1200px] mx-auto w-full flex flex-col lg:flex-row items-center gap-16 relative z-10">
            <div className="flex-1">
               <div className="bg-[#FF6B00]/20 border border-[#FF6B00]/30 w-fit px-4 py-1.5 rounded-full mb-8 flex items-center gap-2">
                  <BadgePercent className="w-4 h-4 text-[#FF6B00]" />
                  <span className="font-inter font-bold text-xs text-[#FF6B00] uppercase tracking-wider">%15 Marketplace Bonusu</span>
               </div>
               <h2 className="font-nunito font-black text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-6 sm:mb-8 break-words">
                 Nasıl Ödeme Almak <br className="hidden sm:block"/>İstersiniz?
               </h2>
               <p className="font-inter text-[#AAAAAA] text-base sm:text-lg lg:text-xl mb-8 sm:mb-10 leading-relaxed max-w-lg">
                 İster anında banka hesabınıza nakit EFT alın, isterseniz %15 bonus ile Marketplace kredisi kazanıp koleksiyonunuzu büyütün. Seçim tamamen sizin.
               </p>
               <button className="bg-white hover:bg-[#F5F5F7] text-[#111111] px-8 py-4 rounded-full font-nunito font-bold text-lg transition-colors flex items-center gap-2">
                 Satış İşlemini Başlat <ChevronRight className="w-5 h-5" />
               </button>
            </div>

            {/* Interactive Widget Area */}
            <div className="w-full max-w-lg bg-white rounded-[40px] p-6 sm:p-8 lg:p-10 premium-shadow border border-[#EAEAEA] min-h-[500px] flex flex-col justify-center overflow-hidden">
               
               {step === 1 && (
                 <div className="flex flex-col gap-6 animate-in fade-in zoom-in duration-300">
                    <h3 className="font-nunito font-black text-2xl text-[#111111] text-center">Hangi Kartı Satmak İstiyorsunuz?</h3>
                    <div className="relative">
                      <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#AAAAAA]" />
                      <input type="text" placeholder="Kart adını aratın (Örn: Charizard)" className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-4 pl-12 pr-4 font-inter text-[#111111] focus:outline-none focus:border-[#FF6B00]" />
                    </div>
                    
                    {/* Mock Results */}
                    <div className="flex flex-col gap-2 mt-2">
                       <button onClick={handleNextStep} disabled={isLoading} className="flex items-center gap-4 p-3 border border-[#EAEAEA] rounded-xl hover:border-[#FF6B00] hover:bg-[#FFF0ED] transition-colors text-left disabled:opacity-50">
                          <Image src="https://images.pokemontcg.io/base1/4_hires.png" alt="Charizard" width={40} height={56} className="object-contain" />
                          <div>
                             <p className="font-nunito font-bold text-[#111111]">Charizard</p>
                             <p className="font-inter text-xs text-[#666666]">Base Set • Holo Rare</p>
                          </div>
                       </button>
                    </div>
                 </div>
               )}

               {step === 2 && (
                 <div className="flex flex-col gap-6 animate-in slide-in-from-right duration-300">
                    <h3 className="font-nunito font-black text-2xl text-[#111111] text-center mb-2">Kartın Fotoğraflarını Yükleyin</h3>
                    <div className="w-full border-2 border-dashed border-[#CCCCCC] rounded-2xl p-10 flex flex-col items-center justify-center text-center cursor-pointer hover:border-[#FF6B00] hover:bg-[#FFF0ED] transition-colors">
                       <Upload className="w-8 h-8 text-[#AAAAAA] mb-4" />
                       <p className="font-inter font-bold text-[#111111] mb-1">Ön ve Arka Yüz Fotoğrafı Yükle</p>
                       <p className="font-inter text-xs text-[#666666]">Sürükle bırak veya klasörden seç</p>
                    </div>
                    <button 
                      onClick={handleNextStep} 
                      disabled={isLoading}
                      className="w-full bg-[#111111] text-white py-4 rounded-full font-nunito font-bold text-lg hover:bg-[#FF6B00] transition-colors disabled:opacity-50"
                    >
                      {isLoading ? "Piyasa Verileri Analiz Ediliyor..." : "Devam Et"}
                    </button>
                 </div>
               )}

               {step === 3 && (
                 <div className="flex flex-col gap-4 animate-in slide-in-from-right duration-300">
                   <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 mb-2 border-b border-[#F5F5F7] pb-6">
                      <div className="w-20 h-28 relative bg-[#F5F5F7] rounded-xl border border-[#EAEAEA] p-2 premium-shadow shrink-0">
                         <Image src="https://images.pokemontcg.io/base1/4_hires.png" alt="Charizard" fill className="object-contain mix-blend-multiply" />
                      </div>
                      <div className="flex flex-col w-full">
                        <h4 className="font-nunito font-black text-2xl text-[#111111] mb-1">Charizard</h4>
                        <p className="font-inter text-[#666666] text-sm mb-4">Base Set • Holo Rare • NM Durum</p>
                        
                        {/* Market Data Simulation Card */}
                        <div className="bg-[#FAFAFA] border border-[#EAEAEA] rounded-xl p-4 w-full flex flex-col gap-3">
                           <div className="flex items-center justify-between">
                              <span className="font-inter text-xs text-[#666666] font-bold uppercase tracking-wider">Piyasa Değeri</span>
                              <span className="font-nunito font-black text-xl text-[#111111]">{marketData.marketValueFormatted}</span>
                           </div>
                           <div className="h-px w-full bg-[#EAEAEA]"></div>
                           <div className="flex items-center justify-between">
                              <span className="font-inter text-xs text-[#666666]">Talep Seviyesi</span>
                              <span className={clsx("font-inter font-bold text-xs px-2 py-1 rounded-md uppercase", marketData.demandLevel.includes("Yüksek") ? "bg-[#4DAD5B]/10 text-[#4DAD5B]" : "bg-[#FFB800]/10 text-[#FFB800]")}>
                                {marketData.demandLevel}
                              </span>
                           </div>
                           <div className="flex items-center justify-between">
                              <span className="font-inter text-xs text-[#666666]">Son Satış</span>
                              <span className="font-inter font-bold text-xs text-[#111111]">{marketData.lastSoldDate}</span>
                           </div>
                        </div>
                      </div>
                   </div>

                   {/* Option 1: Cash */}
                   <div 
                     onClick={() => setSelectedOption('cash')}
                     className={clsx(
                       "relative overflow-hidden cursor-pointer rounded-[24px] p-6 border-2 transition-all duration-300",
                       selectedOption === 'cash' 
                         ? "border-[#111111] bg-white shadow-[0_8px_30px_rgb(0,0,0,0.08)]" 
                         : "border-[#EAEAEA] bg-[#F5F5F7] opacity-60 hover:opacity-100"
                     )}
                   >
                      {selectedOption === 'cash' && <div className="absolute top-6 right-6 w-5 h-5 rounded-full bg-[#111111] flex items-center justify-center text-white"><CheckCircle2 className="w-3 h-3" /></div>}
                      <span className="block font-inter font-bold text-[#666666] text-xs uppercase tracking-wider mb-2">Seçenek 1</span>
                      <h4 className="font-nunito font-black text-xl text-[#111111] mb-1">Nakit Ödeme</h4>
                      <p className="font-inter text-sm text-[#AAAAAA] mb-4">Aynı gün EFT/Havale</p>
                      <span className="block font-nunito font-black text-3xl text-[#111111]">₺8.000</span>
                   </div>

                   {/* Option 2: Credit (Bonus) */}
                   <div 
                     onClick={() => setSelectedOption('credit')}
                     className={clsx(
                       "relative overflow-hidden cursor-pointer rounded-[24px] p-6 border-2 transition-all duration-300",
                       selectedOption === 'credit' 
                         ? "border-[#FF6B00] bg-[#FFF0ED] shadow-[0_8px_30px_rgba(255,107,0,0.15)]" 
                         : "border-[#EAEAEA] bg-[#F5F5F7] opacity-60 hover:opacity-100"
                     )}
                   >
                      {selectedOption === 'credit' && <div className="absolute top-6 right-6 w-5 h-5 rounded-full bg-[#FF6B00] flex items-center justify-center text-white"><CheckCircle2 className="w-3 h-3" /></div>}
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-inter font-bold text-[#FF6B00] text-xs uppercase tracking-wider">Seçenek 2</span>
                        <span className="bg-[#FF6B00] text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">+ %15 Bonus</span>
                      </div>
                      <h4 className="font-nunito font-black text-xl text-[#111111] mb-1">Marketplace Kredisi</h4>
                      <p className="font-inter text-sm text-[#E3350D]/70 mb-4">Platformda dilediğiniz gibi harcayın</p>
                      <span className="block font-nunito font-black text-4xl text-[#FF6B00]">₺9.200</span>
                   </div>

                   <button 
                      onClick={handleComplete}
                      disabled={isLoading}
                      className="w-full mt-4 bg-[#FF6B00] text-white py-4 rounded-full font-nunito font-bold text-lg hover:bg-[#E66000] transition-colors disabled:opacity-50"
                   >
                      {isLoading ? "Onaylanıyor..." : "Teklifi Kabul Et"}
                   </button>
                 </div>
               )}

               {step === 4 && (
                 <div className="flex flex-col items-center justify-center text-center py-10 animate-in zoom-in duration-300">
                    <div className="w-20 h-20 bg-[#4DAD5B]/10 rounded-full flex items-center justify-center mb-6">
                       <CheckCircle2 className="w-10 h-10 text-[#4DAD5B]" />
                    </div>
                    <h3 className="font-nunito font-black text-3xl text-[#111111] mb-2">Talebiniz Alındı!</h3>
                    <p className="font-inter text-[#666666] mb-8">Ürününüzü bize göndermek için kargo kodunuz oluşturuldu.</p>
                    <div className="bg-[#F5F5F7] border border-[#EAEAEA] p-4 rounded-xl w-full mb-6">
                       <p className="font-inter text-xs text-[#AAAAAA] uppercase tracking-wider mb-1">Yurtiçi Kargo Gönderi Kodu</p>
                       <p className="font-nunito font-black text-2xl tracking-widest text-[#111111]">BCL-8402</p>
                    </div>
                    <Link href="/profile" className="w-full bg-[#111111] text-white py-4 rounded-full font-nunito font-bold text-lg hover:bg-[#333333] transition-colors">
                       Siparişlerimi Görüntüle
                    </Link>
                 </div>
               )}

            </div>
         </div>
      </section>

      {/* TRUST PANELS */}
      <section className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-32">
         <div className="text-center mb-16">
            <h2 className="font-nunito font-black text-4xl text-[#111111] mb-4">Neden Bit Collector?</h2>
            <p className="font-inter text-[#666666] text-lg">Pazar yerlerinde alıcı beklemekle veya dolandırıcılık riskiyle uğraşmayın.</p>
         </div>

         <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <div className="bg-white border border-[#EAEAEA] p-6 sm:p-8 md:p-10 rounded-[40px] premium-shadow hover:-translate-y-2 transition-transform duration-300">
               <ShieldCheck className="w-10 h-10 text-[#4DAD5B] mb-6" />
               <h3 className="font-nunito font-black text-xl sm:text-2xl text-[#111111] mb-4">Tam Sigortalı Süreç</h3>
               <p className="font-inter text-[#666666] leading-relaxed text-base sm:text-lg">
                 Kargonuzu teslim ettiğiniz andan itibaren ürünleriniz %100 sigortamız altındadır. Hiçbir risk taşımazsınız.
               </p>
            </div>
            <div className="bg-white border border-[#EAEAEA] p-6 sm:p-8 md:p-10 rounded-[40px] premium-shadow hover:-translate-y-2 transition-transform duration-300">
               <Star className="w-10 h-10 text-[#FFB800] fill-[#FFB800] mb-6" />
               <h3 className="font-nunito font-black text-xl sm:text-2xl text-[#111111] mb-4">Uzman Değerlendirme</h3>
               <p className="font-inter text-[#666666] leading-relaxed text-base sm:text-lg">
                 Kartlarınız TCG alanında yılların deneyimine sahip sertifikalı eksperlerimiz tarafından adil bir şekilde puanlanır.
               </p>
            </div>
            <div className="bg-white border border-[#EAEAEA] p-6 sm:p-8 md:p-10 rounded-[40px] premium-shadow hover:-translate-y-2 transition-transform duration-300">
               <Banknote className="w-10 h-10 text-[#111111] mb-6" />
               <h3 className="font-nunito font-black text-xl sm:text-2xl text-[#111111] mb-4">Hızlı ve Şeffaf Ödeme</h3>
               <p className="font-inter text-[#666666] leading-relaxed text-base sm:text-lg">
                 Kartınız merkezimize ulaşıp onaylandığı gün, ödemeniz hiçbir gizli ücret kesintisi olmadan banka hesabınıza geçer.
               </p>
            </div>
         </div>
      </section>
      
    </div>
  );
}
