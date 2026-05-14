"use client";

import { useGlobalContext } from "@/context/GlobalContext";
import { ChevronRight, MapPin, Truck, CreditCard, Wallet, Bitcoin, CheckCircle2, AlertCircle } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import clsx from "clsx";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export default function CheckoutPage() {
  const { cart, cartTotal, clearCart, user } = useGlobalContext();
  const router = useRouter();

  const [shippingMethod, setShippingMethod] = useState("standard");
  const [paymentMethod, setPaymentMethod] = useState("credit_card");

  // If cart is empty, redirect to marketplace
  useEffect(() => {
    if (cart.length === 0) {
      router.push("/marketplace");
    }
  }, [cart, router]);

  const handleCompleteOrder = () => {
    // In a real app, this would send an API request
    toast.success("Ödemeniz işleniyor...");
    setTimeout(() => {
      clearCart();
      router.push("/checkout/success");
    }, 1500);
  };

  if (cart.length === 0) return null; // Avoid rendering empty state before redirect

  const shippingCost = shippingMethod === "express" ? 150 : 0;
  const finalTotal = cartTotal + shippingCost;

  return (
    <div className="flex flex-col w-full bg-[#FAFAFA] min-h-screen pt-6 pb-32">
      <div className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8 mb-6">
         <div className="flex items-center gap-2 font-inter text-xs text-[#AAAAAA]">
            <Link href="/" className="hover:text-[#111111] transition-colors">Ana Sayfa</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/marketplace" className="hover:text-[#111111] transition-colors">Marketplace</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#111111] font-bold">Ödeme</span>
         </div>
      </div>

      <div className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8">
         <h1 className="font-nunito font-black text-3xl text-[#111111] mb-8">Ödemeyi Tamamla</h1>

         <div className="flex flex-col lg:flex-row gap-10">
            {/* LEFT COLUMN: FORMS */}
            <div className="w-full lg:w-2/3 flex flex-col gap-8">
               
               {/* 1. Teslimat Adresi */}
               <div className="bg-white border border-[#EAEAEA] rounded-[24px] p-6 premium-shadow">
                  <div className="flex items-center gap-3 mb-6">
                     <div className="w-10 h-10 rounded-full bg-[#F5F5F7] flex items-center justify-center text-[#111111]">
                       <MapPin className="w-5 h-5" />
                     </div>
                     <h2 className="font-nunito font-black text-xl text-[#111111]">Teslimat Adresi</h2>
                  </div>
                  
                  <div className="border border-[#111111] bg-[#FAFAFA] rounded-2xl p-5 relative">
                     <div className="absolute top-5 right-5 bg-[#111111] text-white px-3 py-1 rounded-full font-inter font-bold text-[10px] uppercase tracking-wider">
                       Seçili
                     </div>
                     <div className="flex items-center gap-2 mb-3">
                        <MapPin className="w-4 h-4 text-[#111111]" />
                        <h4 className="font-nunito font-bold text-base text-[#111111]">Ev Adresi</h4>
                     </div>
                     <div className="flex flex-col gap-1">
                        <span className="font-nunito font-bold text-[#111111] text-sm">{user?.username || "John Doe"}</span>
                        <p className="font-inter text-[#666666] text-sm leading-relaxed mt-1">
                          Barbaros Mah. Ahlat Sok. Watergarden AVM Yanı No:2 Kat:5<br/>
                          Ataşehir / İstanbul<br/>
                          34746
                        </p>
                     </div>
                     <button className="mt-4 text-[#FF6B00] font-inter font-bold text-sm hover:underline">Farklı Bir Adres Seç</button>
                  </div>
               </div>

               {/* 2. Kargo Seçimi */}
               <div className="bg-white border border-[#EAEAEA] rounded-[24px] p-6 premium-shadow">
                  <div className="flex items-center gap-3 mb-6">
                     <div className="w-10 h-10 rounded-full bg-[#F5F5F7] flex items-center justify-center text-[#111111]">
                       <Truck className="w-5 h-5" />
                     </div>
                     <h2 className="font-nunito font-black text-xl text-[#111111]">Kargo Seçimi</h2>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4">
                     <button 
                       onClick={() => setShippingMethod("standard")}
                       className={clsx(
                         "flex-1 border rounded-2xl p-4 text-left transition-all relative overflow-hidden",
                         shippingMethod === "standard" ? "border-[#111111] bg-[#FAFAFA] premium-shadow" : "border-[#EAEAEA] hover:border-[#CCCCCC]"
                       )}
                     >
                        {shippingMethod === "standard" && <CheckCircle2 className="absolute top-4 right-4 w-5 h-5 text-[#111111]" />}
                        <h4 className="font-nunito font-bold text-[#111111] mb-1">Standart Teslimat</h4>
                        <p className="font-inter text-[#666666] text-sm mb-3">3-5 İş Günü İçinde</p>
                        <span className="font-nunito font-black text-[#111111]">Ücretsiz</span>
                     </button>
                     <button 
                       onClick={() => setShippingMethod("express")}
                       className={clsx(
                         "flex-1 border rounded-2xl p-4 text-left transition-all relative overflow-hidden",
                         shippingMethod === "express" ? "border-[#111111] bg-[#FAFAFA] premium-shadow" : "border-[#EAEAEA] hover:border-[#CCCCCC]"
                       )}
                     >
                        {shippingMethod === "express" && <CheckCircle2 className="absolute top-4 right-4 w-5 h-5 text-[#111111]" />}
                        <h4 className="font-nunito font-bold text-[#111111] mb-1">Aynı Gün Teslimat</h4>
                        <p className="font-inter text-[#666666] text-sm mb-3">Sadece İstanbul İçi</p>
                        <span className="font-nunito font-black text-[#111111]">₺150,00</span>
                     </button>
                  </div>
               </div>

               {/* 3. Ödeme Yöntemi */}
               <div className="bg-white border border-[#EAEAEA] rounded-[24px] p-6 premium-shadow">
                  <div className="flex items-center gap-3 mb-6">
                     <div className="w-10 h-10 rounded-full bg-[#F5F5F7] flex items-center justify-center text-[#111111]">
                       <CreditCard className="w-5 h-5" />
                     </div>
                     <h2 className="font-nunito font-black text-xl text-[#111111]">Ödeme Yöntemi</h2>
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4 mb-6">
                     <button 
                       onClick={() => setPaymentMethod("credit_card")}
                       className={clsx(
                         "flex-1 border rounded-2xl p-4 flex flex-col items-center justify-center gap-2 transition-all",
                         paymentMethod === "credit_card" ? "border-[#111111] bg-[#111111] text-white premium-shadow" : "border-[#EAEAEA] bg-white text-[#666666] hover:bg-[#F5F5F7]"
                       )}
                     >
                        <CreditCard className="w-6 h-6" />
                        <span className="font-nunito font-bold text-sm">Kredi / Banka Kartı</span>
                     </button>
                     <button 
                       onClick={() => setPaymentMethod("balance")}
                       className={clsx(
                         "flex-1 border rounded-2xl p-4 flex flex-col items-center justify-center gap-2 transition-all",
                         paymentMethod === "balance" ? "border-[#111111] bg-[#111111] text-white premium-shadow" : "border-[#EAEAEA] bg-white text-[#666666] hover:bg-[#F5F5F7]"
                       )}
                     >
                        <Wallet className="w-6 h-6" />
                        <span className="font-nunito font-bold text-sm">Bit Collector Bakiye</span>
                     </button>
                     <button 
                       onClick={() => setPaymentMethod("crypto")}
                       className={clsx(
                         "flex-1 border rounded-2xl p-4 flex flex-col items-center justify-center gap-2 transition-all",
                         paymentMethod === "crypto" ? "border-[#111111] bg-[#111111] text-white premium-shadow" : "border-[#EAEAEA] bg-white text-[#666666] hover:bg-[#F5F5F7]"
                       )}
                     >
                        <Bitcoin className="w-6 h-6" />
                        <span className="font-nunito font-bold text-sm">Kripto Ödeme</span>
                     </button>
                  </div>

                  {/* Payment Forms */}
                  {paymentMethod === "credit_card" && (
                    <div className="flex flex-col gap-4 animate-fade-in">
                       <div className="flex flex-col gap-1.5">
                          <label className="font-inter font-bold text-xs text-[#666666] uppercase tracking-wider">Kart Üzerindeki İsim</label>
                          <input type="text" placeholder="John Doe" className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl px-4 py-3 font-inter text-[#111111] focus:outline-none focus:border-[#111111] transition-colors" />
                       </div>
                       <div className="flex flex-col gap-1.5">
                          <label className="font-inter font-bold text-xs text-[#666666] uppercase tracking-wider">Kart Numarası</label>
                          <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl px-4 py-3 font-inter text-[#111111] focus:outline-none focus:border-[#111111] transition-colors" />
                       </div>
                       <div className="flex gap-4">
                          <div className="flex flex-col gap-1.5 flex-1">
                             <label className="font-inter font-bold text-xs text-[#666666] uppercase tracking-wider">Son Kullanma (AA/YY)</label>
                             <input type="text" placeholder="12/26" className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl px-4 py-3 font-inter text-[#111111] focus:outline-none focus:border-[#111111] transition-colors" />
                          </div>
                          <div className="flex flex-col gap-1.5 flex-1">
                             <label className="font-inter font-bold text-xs text-[#666666] uppercase tracking-wider">CVV</label>
                             <input type="text" placeholder="123" className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl px-4 py-3 font-inter text-[#111111] focus:outline-none focus:border-[#111111] transition-colors" />
                          </div>
                       </div>
                    </div>
                  )}

                  {paymentMethod === "balance" && (
                    <div className="flex flex-col items-center justify-center py-8 bg-[#F5F5F7] rounded-xl animate-fade-in border border-[#EAEAEA]">
                       <Wallet className="w-12 h-12 text-[#111111] mb-4" />
                       <span className="font-inter text-[#666666] mb-2">Mevcut Bakiyeniz</span>
                       <span className="font-nunito font-black text-3xl text-[#111111]">₺{(user?.balance || 0).toLocaleString('tr-TR')}</span>
                       {user?.balance && user.balance < finalTotal && (
                         <div className="mt-4 flex items-center gap-2 text-[#E3350D] bg-[#E3350D]/10 px-4 py-2 rounded-lg">
                            <AlertCircle className="w-4 h-4" />
                            <span className="font-inter text-sm font-bold">Bakiyeniz yetersiz.</span>
                         </div>
                       )}
                    </div>
                  )}

                  {paymentMethod === "crypto" && (
                    <div className="flex flex-col items-center justify-center py-8 bg-[#F5F5F7] rounded-xl animate-fade-in border border-[#EAEAEA]">
                       <Bitcoin className="w-12 h-12 text-[#111111] mb-4" />
                       <span className="font-nunito font-bold text-[#111111] mb-2">USDT veya BTC ile Ödeme Yapın</span>
                       <p className="font-inter text-sm text-[#666666] text-center max-w-sm">
                         Siparişi tamamla butonuna tıkladıktan sonra cüzdan adresleri ve QR kod ekranına yönlendirileceksiniz.
                       </p>
                    </div>
                  )}
               </div>

            </div>

            {/* RIGHT COLUMN: ORDER SUMMARY */}
            <div className="w-full lg:w-1/3">
               <div className="bg-white border border-[#111111] rounded-[24px] p-6 premium-shadow sticky top-24">
                  <h3 className="font-nunito font-black text-xl text-[#111111] mb-6">Sipariş Özeti</h3>
                  
                  <div className="flex flex-col gap-4 mb-6">
                     {cart.map((item) => (
                       <div key={item.id} className="flex gap-4 items-center">
                          <div className="w-16 h-16 bg-[#F5F5F7] rounded-xl flex items-center justify-center relative shrink-0 border border-[#EAEAEA]">
                             <Image src={item.image} alt={item.name} fill className="object-contain p-2 mix-blend-multiply" />
                             <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#111111] text-white rounded-full flex items-center justify-center text-[10px] font-bold">
                               {item.quantity}
                             </span>
                          </div>
                          <div className="flex flex-col">
                             <h4 className="font-nunito font-bold text-sm text-[#111111] line-clamp-1">{item.name}</h4>
                             <span className="font-inter text-xs text-[#666666]">{item.price}</span>
                          </div>
                       </div>
                     ))}
                  </div>

                  <div className="border-t border-[#EAEAEA] pt-4 mb-6 flex flex-col gap-3">
                     <div className="flex justify-between items-center">
                        <span className="font-inter text-[#666666] text-sm">Ara Toplam</span>
                        <span className="font-nunito font-bold text-[#111111]">₺{cartTotal.toLocaleString('tr-TR')}</span>
                     </div>
                     <div className="flex justify-between items-center">
                        <span className="font-inter text-[#666666] text-sm">Kargo</span>
                        <span className="font-nunito font-bold text-[#111111]">{shippingCost === 0 ? "Ücretsiz" : `₺${shippingCost.toLocaleString('tr-TR')}`}</span>
                     </div>
                  </div>

                  <div className="border-t border-[#111111] pt-4 mb-8 flex justify-between items-end">
                     <span className="font-inter font-bold text-[#111111]">Toplam</span>
                     <span className="font-nunito font-black text-3xl text-[#111111]">₺{finalTotal.toLocaleString('tr-TR')}</span>
                  </div>

                  <button 
                    onClick={handleCompleteOrder}
                    disabled={paymentMethod === "balance" && (user?.balance || 0) < finalTotal}
                    className="w-full bg-[#111111] hover:bg-[#FF6B00] text-white py-4 rounded-xl font-nunito font-bold text-lg premium-shadow transition-colors flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                     Siparişi Tamamla
                  </button>
                  <p className="font-inter text-xs text-[#AAAAAA] text-center mt-4">
                    Siparişi Tamamla butonuna tıklayarak <Link href="#" className="underline">Mesafeli Satış Sözleşmesini</Link> kabul etmiş olursunuz.
                  </p>
               </div>
            </div>
         </div>
      </div>
    </div>
  );
}
