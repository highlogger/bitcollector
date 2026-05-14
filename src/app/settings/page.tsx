"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  ChevronRight, User, Lock, MapPin, Bell, Shield, Wallet, 
  Smartphone, Mail, CreditCard, Copy, Trash, Plus, 
  CheckCircle2, AlertCircle, ShieldCheck, Laptop, Building2,
  Bitcoin, Smartphone as SmartphoneIcon
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { toast } from "sonner";

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('security');
  
  // Modals
  const [isIbanModalOpen, setIsIbanModalOpen] = useState(false);
  const [isCryptoModalOpen, setIsCryptoModalOpen] = useState(false);

  // Form states
  const [is2FAEnabled, setIs2FAEnabled] = useState(false);

  // Address Management States
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [addresses, setAddresses] = useState([
    {
      id: 1,
      title: 'Ev Adresi',
      fullName: 'Collector X',
      phone: '+90 555 123 45 67',
      fullAddress: 'Barbaros Mah. Sütçü Yolu Cad. No:12 D:34',
      district: 'Ataşehir',
      city: 'İstanbul',
      zipCode: '34746',
      isDefault: true
    }
  ]);

  // Contact Management States
  const [emailState, setEmailState] = useState({ value: 'collector@example.com', verified: true });
  const [phoneState, setPhoneState] = useState({ value: '', verified: false });
  
  const [isEmailModalOpen, setIsEmailModalOpen] = useState(false);
  const [isPhoneModalOpen, setIsPhoneModalOpen] = useState(false);
  
  const [emailStep, setEmailStep] = useState<'form'|'otp'>('form');
  const [phoneStep, setPhoneStep] = useState<'form'|'otp'>('form');

  const SETTINGS_TABS = [
    { id: 'profile', label: 'Profil Düzenleme', icon: User },
    { id: 'security', label: 'Güvenlik & Giriş', icon: Lock },
    { id: 'payment', label: 'Ödeme Ayarları', icon: Wallet },
    { id: 'address', label: 'Adres Yönetimi', icon: MapPin },
  ];

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Kopyalandı!");
  };

  const handleSavePassword = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Şifreniz başarıyla güncellendi.");
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-[#FAFAFA] pb-32 pt-6">
      
      {/* BREADCRUMBS */}
      <div className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8 mb-6">
         <div className="flex items-center gap-2 font-inter text-xs text-[#AAAAAA]">
            <Link href="/" className="hover:text-[#111111] transition-colors">Ana Sayfa</Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/profile" className="hover:text-[#111111] transition-colors">Profil</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#111111] font-bold">Ayarlar</span>
         </div>
      </div>

      <div className="max-w-[1200px] mx-auto w-full px-4 sm:px-6 lg:px-8">
         <div className="flex flex-col md:flex-row gap-8">
            
            {/* SIDEBAR MENU */}
            <div className="w-full md:w-64 shrink-0 flex flex-col gap-2">
               <h2 className="font-nunito font-black text-2xl text-[#111111] mb-4">Ayarlar</h2>
               {SETTINGS_TABS.map((tab) => (
                  <button 
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={clsx(
                      "flex items-center gap-3 w-full px-4 py-3 rounded-xl font-nunito font-bold text-sm transition-all text-left",
                      activeTab === tab.id 
                        ? "bg-[#111111] text-white premium-shadow" 
                        : "bg-transparent text-[#666666] hover:bg-[#F5F5F7] hover:text-[#111111]"
                    )}
                  >
                     <tab.icon className="w-4 h-4" />
                     {tab.label}
                  </button>
               ))}
               
               <div className="h-[1px] bg-[#EAEAEA] my-4 mx-2"></div>
               
               <button className="flex items-center gap-3 w-full px-4 py-3 rounded-xl font-nunito font-bold text-sm text-[#E3350D] hover:bg-[#FFF0ED] transition-colors text-left">
                  Hesabı Sil
               </button>
            </div>

            {/* MAIN CONTENT AREA */}
            <div className="flex-1 bg-white rounded-[32px] border border-[#EAEAEA] premium-shadow p-8 sm:p-10 min-h-[600px] relative">
               
               {/* --- PROFILE TAB --- */}
               {activeTab === 'profile' && (
                 <div className="flex flex-col max-w-xl animate-fade-in">
                    <h3 className="font-nunito font-black text-2xl text-[#111111] mb-2">Profil Düzenleme</h3>
                    <p className="font-inter text-[#666666] mb-8">Platform üzerinde görünecek kimliğinizi buradan yönetebilirsiniz.</p>

                    <div className="flex items-center gap-6 mb-8">
                       <div className="w-24 h-24 rounded-full bg-[#111111] flex items-center justify-center text-white font-nunito font-black text-3xl">C</div>
                       <div className="flex flex-col gap-2">
                          <button className="bg-[#F5F5F7] border border-[#EAEAEA] px-4 py-2 rounded-full font-nunito font-bold text-xs text-[#111111] hover:border-[#CCCCCC] transition-colors">
                            Fotoğraf Değiştir
                          </button>
                          <span className="font-inter text-[#AAAAAA] text-[10px]">JPG, PNG • Max 2MB</span>
                       </div>
                    </div>

                    <form className="flex flex-col gap-6" onSubmit={(e) => { e.preventDefault(); toast.success("Profil güncellendi."); }}>
                       <div className="flex flex-col gap-2">
                          <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Kullanıcı Adı</label>
                          <input type="text" defaultValue="CollectorX" className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-2xl py-3 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors" />
                       </div>
                       <div className="flex flex-col gap-2">
                          <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Koleksiyoner Bio</label>
                          <textarea rows={4} placeholder="Koleksiyon hedeflerinizi yazın..." className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-2xl py-3 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors"></textarea>
                       </div>
                       
                       <div className="pt-4 mt-2 border-t border-[#EAEAEA] flex justify-end">
                          <button type="submit" className="bg-[#111111] text-white hover:bg-[#FF6B00] px-8 py-3.5 rounded-full font-nunito font-bold text-sm premium-shadow transition-colors">
                            Değişiklikleri Kaydet
                          </button>
                       </div>
                    </form>
                 </div>
               )}

               {/* --- SECURITY & LOGIN TAB --- */}
               {activeTab === 'security' && (
                 <div className="flex flex-col animate-fade-in max-w-2xl">
                    <div className="flex items-center gap-3 mb-2">
                      <ShieldCheck className="w-8 h-8 text-[#4DAD5B]" />
                      <h3 className="font-nunito font-black text-2xl text-[#111111]">Güvenlik & Giriş</h3>
                    </div>
                    <p className="font-inter text-[#666666] mb-8">Hesap güvenliğinizi, iletişim bilgilerinizi ve giriş yöntemlerinizi yönetin.</p>

                    {/* Contact Verifications */}
                    <div className="bg-[#F5F5F7] border border-[#EAEAEA] rounded-[24px] p-6 mb-8 flex flex-col gap-6">
                       <h4 className="font-nunito font-bold text-[#111111] text-lg">İletişim & Doğrulama</h4>
                       
                       {/* Email */}
                       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-white rounded-2xl border border-[#EAEAEA] hover:border-[#CCCCCC] transition-colors group">
                         <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded-full bg-[#F5F5F7] flex items-center justify-center group-hover:bg-[#FF6B00]/10 transition-colors">
                             <Mail className="w-5 h-5 text-[#111111] group-hover:text-[#FF6B00] transition-colors" />
                           </div>
                           <div className="flex flex-col">
                             <span className="font-nunito font-bold text-[#111111] text-sm">E-posta Adresi</span>
                             {emailState.value ? (
                               <span className="font-inter text-[#666666] text-xs">{emailState.value}</span>
                             ) : (
                               <span className="font-inter text-[#AAAAAA] text-xs italic">Henüz eklenmedi</span>
                             )}
                           </div>
                         </div>
                         <div className="flex items-center gap-3">
                           {emailState.value && (
                             emailState.verified ? (
                               <span className="flex items-center gap-1.5 bg-[#4DAD5B]/10 text-[#4DAD5B] px-3 py-1.5 rounded-full font-inter font-bold text-[10px] uppercase tracking-wider">
                                 <CheckCircle2 className="w-3.5 h-3.5" /> Doğrulandı
                               </span>
                             ) : (
                               <span className="flex items-center gap-1.5 bg-[#FFB800]/10 text-[#FFB800] px-3 py-1.5 rounded-full font-inter font-bold text-[10px] uppercase tracking-wider">
                                 <AlertCircle className="w-3.5 h-3.5" /> Doğrulanmadı
                               </span>
                             )
                           )}
                           <button 
                             onClick={() => { setIsEmailModalOpen(true); setEmailStep('form'); }} 
                             className="text-[#111111] font-inter font-bold text-xs hover:text-[#FF6B00] transition-colors"
                           >
                             {emailState.value ? 'Değiştir' : 'Ekle'}
                           </button>
                         </div>
                       </div>

                       {/* Phone */}
                       <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 bg-white rounded-2xl border border-[#EAEAEA] hover:border-[#CCCCCC] transition-colors group">
                         <div className="flex items-center gap-4">
                           <div className="w-10 h-10 rounded-full bg-[#F5F5F7] flex items-center justify-center group-hover:bg-[#FF6B00]/10 transition-colors">
                             <Smartphone className="w-5 h-5 text-[#111111] group-hover:text-[#FF6B00] transition-colors" />
                           </div>
                           <div className="flex flex-col">
                             <span className="font-nunito font-bold text-[#111111] text-sm">Telefon Numarası</span>
                             {phoneState.value ? (
                               <span className="font-inter text-[#666666] text-xs">{phoneState.value}</span>
                             ) : (
                               <span className="font-inter text-[#AAAAAA] text-xs italic">Henüz eklenmedi</span>
                             )}
                           </div>
                         </div>
                         <div className="flex items-center gap-3">
                           {phoneState.value ? (
                             phoneState.verified ? (
                               <span className="flex items-center gap-1.5 bg-[#4DAD5B]/10 text-[#4DAD5B] px-3 py-1.5 rounded-full font-inter font-bold text-[10px] uppercase tracking-wider">
                                 <CheckCircle2 className="w-3.5 h-3.5" /> Doğrulandı
                               </span>
                             ) : (
                               <>
                                 <span className="flex items-center gap-1.5 bg-[#FFB800]/10 text-[#FFB800] px-3 py-1.5 rounded-full font-inter font-bold text-[10px] uppercase tracking-wider">
                                   <AlertCircle className="w-3.5 h-3.5" /> Doğrulanmadı
                                 </span>
                                 <button onClick={() => { setIsPhoneModalOpen(true); setPhoneStep('otp'); }} className="bg-[#111111] text-white px-4 py-2 rounded-full font-inter font-bold text-xs hover:bg-[#FF6B00] transition-colors premium-shadow">
                                   Doğrula
                                 </button>
                               </>
                             )
                           ) : (
                             <button 
                               onClick={() => { setIsPhoneModalOpen(true); setPhoneStep('form'); }} 
                               className="text-[#111111] font-inter font-bold text-xs hover:text-[#FF6B00] transition-colors"
                             >
                               Ekle
                             </button>
                           )}
                           {phoneState.value && (
                             <button 
                               onClick={() => { setIsPhoneModalOpen(true); setPhoneStep('form'); }} 
                               className="text-[#111111] font-inter font-bold text-xs hover:text-[#FF6B00] transition-colors"
                             >
                               Değiştir
                             </button>
                           )}
                         </div>
                       </div>
                    </div>

                    {/* Change Password */}
                    <div className="mb-8 border-b border-[#EAEAEA] pb-8">
                      <h4 className="font-nunito font-bold text-[#111111] text-lg mb-4">Şifre Değiştir</h4>
                      <form onSubmit={handleSavePassword} className="flex flex-col gap-4">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <input type="password" placeholder="Mevcut Şifre" required className="bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] text-sm focus:bg-white focus:border-[#111111] transition-colors outline-none" />
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <input type="password" placeholder="Yeni Şifre" required className="bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] text-sm focus:bg-white focus:border-[#111111] transition-colors outline-none" />
                          <input type="password" placeholder="Yeni Şifre (Tekrar)" required className="bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] text-sm focus:bg-white focus:border-[#111111] transition-colors outline-none" />
                        </div>
                        <button type="submit" className="w-fit mt-2 bg-[#111111] text-white hover:bg-[#FF6B00] px-6 py-2.5 rounded-full font-nunito font-bold text-sm transition-colors">
                          Şifreyi Güncelle
                        </button>
                      </form>
                    </div>

                    {/* 2FA & Devices */}
                    <div className="flex flex-col gap-6">
                      <div className="flex items-center justify-between p-4 bg-[#F5F5F7] rounded-2xl border border-[#EAEAEA]">
                         <div className="flex flex-col">
                           <span className="font-nunito font-bold text-[#111111]">İki Faktörlü Doğrulama (2FA)</span>
                           <span className="font-inter text-[#666666] text-xs mt-1">Hesabınıza giriş yaparken ekstra bir güvenlik katmanı ekler.</span>
                         </div>
                         <button 
                           onClick={() => setIs2FAEnabled(!is2FAEnabled)}
                           className={clsx("w-12 h-6 rounded-full flex items-center px-1 transition-colors relative", is2FAEnabled ? "bg-[#4DAD5B]" : "bg-[#CCCCCC]")}
                         >
                           <motion.div 
                             layout
                             className="w-4 h-4 bg-white rounded-full shadow-sm"
                             animate={{ x: is2FAEnabled ? 24 : 0 }}
                             transition={{ type: "spring", stiffness: 500, damping: 30 }}
                           />
                         </button>
                      </div>

                      <div>
                        <h4 className="font-nunito font-bold text-[#111111] text-lg mb-4">Aktif Cihazlar</h4>
                        <div className="flex flex-col gap-3">
                           <div className="flex items-center justify-between p-4 border border-[#111111] rounded-xl bg-white premium-shadow">
                             <div className="flex items-center gap-4">
                               <Laptop className="w-5 h-5 text-[#111111]" />
                               <div className="flex flex-col">
                                 <span className="font-nunito font-bold text-[#111111] text-sm">MacBook Pro 14" <span className="text-[#4DAD5B] text-[10px] ml-2 bg-[#4DAD5B]/10 px-2 py-0.5 rounded-full uppercase tracking-wider">Şu An Aktif</span></span>
                                 <span className="font-inter text-[#AAAAAA] text-xs">Chrome • İstanbul, Türkiye</span>
                               </div>
                             </div>
                           </div>
                           <div className="flex items-center justify-between p-4 border border-[#EAEAEA] rounded-xl bg-[#FAFAFA]">
                             <div className="flex items-center gap-4">
                               <SmartphoneIcon className="w-5 h-5 text-[#666666]" />
                               <div className="flex flex-col">
                                 <span className="font-nunito font-bold text-[#666666] text-sm">iPhone 14 Pro Max</span>
                                 <span className="font-inter text-[#AAAAAA] text-xs">Safari • Dün, 14:30</span>
                               </div>
                             </div>
                             <button className="text-[#E3350D] font-inter font-bold text-xs hover:underline">Çıkış Yap</button>
                           </div>
                        </div>
                      </div>
                    </div>
                 </div>
               )}

               {/* --- PAYMENT SETTINGS TAB --- */}
               {activeTab === 'payment' && (
                 <div className="flex flex-col animate-fade-in max-w-2xl">
                    <div className="flex items-center justify-between mb-2">
                       <div className="flex items-center gap-3">
                         <Shield className="w-8 h-8 text-[#FF6B00]" />
                         <h3 className="font-nunito font-black text-2xl text-[#111111]">Ödeme Ayarları</h3>
                       </div>
                    </div>
                    <p className="font-inter text-[#666666] mb-8">Bize Sat sisteminden elde ettiğiniz gelirlerin yatırılacağı hesapları yönetin.</p>

                    {/* Bank Accounts (IBAN) */}
                    <div className="mb-10">
                       <div className="flex items-center justify-between mb-4">
                         <h4 className="font-nunito font-bold text-[#111111] text-lg">Banka Hesapları (IBAN)</h4>
                         <button 
                           onClick={() => setIsIbanModalOpen(true)}
                           className="flex items-center gap-1.5 text-sm font-nunito font-bold text-[#111111] hover:text-[#FF6B00] transition-colors"
                         >
                           <Plus className="w-4 h-4" /> Yeni IBAN Ekle
                         </button>
                       </div>
                       
                       <div className="flex flex-col gap-4">
                          <div className="border border-[#111111] rounded-[24px] p-5 bg-white premium-shadow relative overflow-hidden group">
                             <div className="absolute top-0 right-0 w-32 h-32 bg-[#FF6B00]/5 rounded-full blur-[40px] pointer-events-none group-hover:bg-[#FF6B00]/10 transition-colors"></div>
                             
                             <div className="flex items-start justify-between relative z-10">
                               <div className="flex items-center gap-3 mb-3">
                                 <div className="w-10 h-10 rounded-xl bg-[#F5F5F7] flex items-center justify-center">
                                   <Building2 className="w-5 h-5 text-[#111111]" />
                                 </div>
                                 <div className="flex flex-col">
                                   <span className="font-nunito font-bold text-[#111111]">Garanti BBVA</span>
                                   <span className="font-inter text-[#666666] text-xs">Vadesiz TL Hesabı</span>
                                 </div>
                               </div>
                               <span className="bg-[#111111] text-white px-2 py-1 rounded-md font-inter font-bold text-[10px] uppercase tracking-wider">Varsayılan</span>
                             </div>

                             <div className="flex items-center justify-between mt-2 bg-[#F5F5F7] rounded-xl p-3 relative z-10">
                               <div className="flex flex-col overflow-hidden min-w-0 mr-2">
                                 <span className="font-inter text-[#AAAAAA] text-[10px] uppercase tracking-wider font-bold mb-1">TR IBAN</span>
                                 <span className="font-inter font-medium text-[#111111] text-sm tracking-wide break-all sm:break-normal">{`TR12 3456 7890 0000 0000 0000 00`}</span>
                               </div>
                               <div className="flex items-center gap-2">
                                 <button onClick={() => handleCopy("TR123456789000000000000000")} className="p-2 hover:bg-white rounded-lg transition-colors text-[#666666] hover:text-[#111111]">
                                   <Copy className="w-4 h-4" />
                                 </button>
                                 <button className="p-2 hover:bg-white rounded-lg transition-colors text-[#E3350D]">
                                   <Trash className="w-4 h-4" />
                                 </button>
                               </div>
                             </div>
                          </div>
                       </div>
                    </div>

                    {/* Crypto Wallets */}
                    <div>
                       <div className="flex items-center justify-between mb-4">
                         <h4 className="font-nunito font-bold text-[#111111] text-lg">Kripto Cüzdanlar</h4>
                         <button 
                           onClick={() => setIsCryptoModalOpen(true)}
                           className="flex items-center gap-1.5 text-sm font-nunito font-bold text-[#111111] hover:text-[#FF6B00] transition-colors"
                         >
                           <Plus className="w-4 h-4" /> Cüzdan Ekle
                         </button>
                       </div>
                       
                       <div className="flex flex-col gap-4">
                          <div className="border border-[#EAEAEA] rounded-[24px] p-5 bg-white hover:border-[#CCCCCC] transition-colors relative overflow-hidden">
                             <div className="flex items-start justify-between relative z-10">
                               <div className="flex items-center gap-3 mb-3">
                                 <div className="w-10 h-10 rounded-xl bg-[#F3BA2F]/10 flex items-center justify-center">
                                   <Bitcoin className="w-5 h-5 text-[#F3BA2F]" />
                                 </div>
                                 <div className="flex flex-col">
                                   <span className="font-nunito font-bold text-[#111111]">Binance Tether (USDT)</span>
                                   <span className="font-inter text-[#666666] text-xs">TRC-20 Ağı</span>
                                 </div>
                               </div>
                             </div>

                             <div className="flex items-center justify-between mt-2 bg-[#F5F5F7] rounded-xl p-3 relative z-10">
                               <div className="flex flex-col overflow-hidden mr-4">
                                 <span className="font-inter text-[#AAAAAA] text-[10px] uppercase tracking-wider font-bold mb-1">Cüzdan Adresi</span>
                                 <span className="font-inter font-medium text-[#111111] text-sm truncate max-w-[200px] sm:max-w-[300px]">T9zQ...xP2K</span>
                               </div>
                               <div className="flex items-center gap-2 shrink-0">
                                 <button onClick={() => handleCopy("T9zQ...xP2K")} className="p-2 hover:bg-white rounded-lg transition-colors text-[#666666] hover:text-[#111111]">
                                   <Copy className="w-4 h-4" />
                                 </button>
                                 <button className="p-2 hover:bg-white rounded-lg transition-colors text-[#E3350D]">
                                   <Trash className="w-4 h-4" />
                                 </button>
                               </div>
                             </div>
                          </div>
                       </div>
                    </div>

                 </div>
               )}

               {/* --- ADDRESS MANAGEMENT TAB --- */}
               {activeTab === 'address' && (
                 <div className="flex flex-col animate-fade-in max-w-4xl">
                    <div className="flex items-center justify-between mb-8">
                       <div>
                         <h3 className="font-nunito font-black text-2xl text-[#111111] mb-2">Adres Yönetimi</h3>
                         <p className="font-inter text-[#666666]">Siparişleriniz ve kargolarınız için adreslerinizi yönetin.</p>
                       </div>
                       <button 
                         onClick={() => setIsAddressModalOpen(true)}
                         className="bg-[#111111] text-white px-5 py-2.5 rounded-full font-nunito font-bold text-sm hover:bg-[#FF6B00] transition-colors premium-shadow flex items-center gap-2"
                       >
                         <Plus className="w-4 h-4" /> Yeni Adres Ekle
                       </button>
                    </div>

                    {addresses.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-16 px-4 border border-dashed border-[#CCCCCC] rounded-[32px] bg-[#FAFAFA]">
                        <div className="w-16 h-16 rounded-full bg-[#EAEAEA] flex items-center justify-center mb-4">
                          <MapPin className="w-8 h-8 text-[#AAAAAA]" />
                        </div>
                        <h4 className="font-nunito font-black text-xl text-[#111111] mb-2">Henüz adres eklemediniz</h4>
                        <p className="font-inter text-[#666666] text-center max-w-sm mb-6">Sipariş verebilmek veya Bize Sat üzerinden kargo gönderebilmek için en az bir adres eklemelisiniz.</p>
                        <button onClick={() => setIsAddressModalOpen(true)} className="bg-[#111111] text-white px-6 py-3 rounded-full font-nunito font-bold text-sm hover:bg-[#FF6B00] transition-colors">
                          İlk Adresinizi Ekleyin
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {addresses.map((address) => (
                          <div key={address.id} className="border border-[#EAEAEA] rounded-[24px] p-6 relative bg-white hover:border-[#111111] transition-colors group flex flex-col">
                            {address.isDefault && (
                              <div className="absolute top-6 right-6 bg-[#111111] text-white px-3 py-1 rounded-full font-inter font-bold text-[10px] uppercase tracking-wider">
                                Varsayılan
                              </div>
                            )}
                            <div className="flex items-center gap-2 mb-4">
                              <MapPin className="w-5 h-5 text-[#111111]" />
                              <h4 className="font-nunito font-black text-lg text-[#111111]">{address.title}</h4>
                            </div>
                            
                            <div className="flex flex-col gap-1 mb-6 flex-1">
                              <span className="font-nunito font-bold text-[#111111]">{address.fullName}</span>
                              <span className="font-inter text-[#666666] text-sm">{address.phone}</span>
                              <p className="font-inter text-[#666666] text-sm mt-2 leading-relaxed">
                                {address.fullAddress}<br/>
                                {address.district} {"/"} {address.city}<br/>
                                {address.zipCode}
                              </p>
                            </div>
                            
                            <div className="flex items-center gap-4 pt-4 border-t border-[#EAEAEA]">
                               <button className="text-[#111111] font-inter font-bold text-sm hover:text-[#FF6B00] transition-colors">Düzenle</button>
                               <button onClick={() => setAddresses([])} className="text-[#E3350D] font-inter font-bold text-sm hover:underline">Sil</button>
                               {!address.isDefault && (
                                 <button className="text-[#666666] font-inter font-bold text-sm hover:text-[#111111] ml-auto transition-colors">Varsayılan Yap</button>
                               )}
                            </div>
                          </div>
                        ))}
                      </div>
                     )}
                  </div>
               )}

            </div>
         </div>
      </div>

      {/* --- MODALS --- */}
      
      {/* ADD IBAN MODAL */}
      <AnimatePresence>
        {isIbanModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsIbanModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[32px] p-8 shadow-2xl border border-[#EAEAEA] flex flex-col z-10"
            >
              <h3 className="font-nunito font-black text-2xl text-[#111111] mb-2">IBAN Ekle</h3>
              <p className="font-inter text-sm text-[#666666] mb-6">Bize Sat ödemeleri için banka hesap bilgilerinizi girin. Hesap adının sizin adınıza olması gerekmektedir.</p>
              
              <form onSubmit={(e) => { e.preventDefault(); toast.success("IBAN eklendi."); setIsIbanModalOpen(false); }} className="flex flex-col gap-4">
                 <div className="flex flex-col gap-1.5">
                   <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Ad Soyad</label>
                   <input type="text" required placeholder="Kimlikteki Ad Soyad" className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors" />
                 </div>
                 <div className="flex flex-col gap-1.5">
                   <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Banka Adı</label>
                   <select required className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors appearance-none">
                     <option value="">Seçiniz...</option>
                     <option value="garanti">Garanti BBVA</option>
                     <option value="isbank">İş Bankası</option>
                     <option value="yapi">Yapı Kredi</option>
                     <option value="akbank">Akbank</option>
                     <option value="ziraat">Ziraat Bankası</option>
                     <option value="other">Diğer</option>
                   </select>
                 </div>
                 <div className="flex flex-col gap-1.5">
                   <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">IBAN Numarası</label>
                   <div className="relative">
                     <span className="absolute left-4 top-1/2 -translate-y-1/2 font-inter font-bold text-[#666666]">TR</span>
                     <input type="text" required placeholder="00 0000 0000 0000 0000 0000 00" maxLength={24} className="w-full pl-10 pr-4 bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 font-inter text-[#111111] tracking-widest focus:outline-none focus:border-[#111111] focus:bg-white transition-colors" />
                   </div>
                 </div>

                 <div className="flex gap-3 mt-4 pt-4 border-t border-[#EAEAEA]">
                    <button type="button" onClick={() => setIsIbanModalOpen(false)} className="flex-1 py-3 rounded-xl font-nunito font-bold text-[#111111] bg-[#F5F5F7] hover:bg-[#EAEAEA] transition-colors">İptal</button>
                    <button type="submit" className="flex-1 py-3 rounded-xl font-nunito font-bold text-white bg-[#111111] hover:bg-[#FF6B00] premium-shadow transition-colors">Kaydet</button>
                 </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ADD CRYPTO MODAL */}
      <AnimatePresence>
        {isCryptoModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsCryptoModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[32px] p-8 shadow-2xl border border-[#EAEAEA] flex flex-col z-10"
            >
              <h3 className="font-nunito font-black text-2xl text-[#111111] mb-2">Kripto Cüzdan Ekle</h3>
              <p className="font-inter text-sm text-[#666666] mb-6">Ödemelerinizi USDT veya popüler coin'lerle almak için ağ destekleyen bir cüzdan adresi girin.</p>
              
              <form onSubmit={(e) => { e.preventDefault(); toast.success("Cüzdan eklendi."); setIsCryptoModalOpen(false); }} className="flex flex-col gap-4">
                 <div className="grid grid-cols-2 gap-4">
                   <div className="flex flex-col gap-1.5">
                     <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Coin / Token</label>
                     <select required className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors appearance-none">
                       <option value="usdt">USDT</option>
                       <option value="btc">BTC</option>
                       <option value="eth">ETH</option>
                       <option value="sol">SOL</option>
                     </select>
                   </div>
                   <div className="flex flex-col gap-1.5">
                     <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Ağ (Network)</label>
                     <select required className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors appearance-none">
                       <option value="trc20">TRC-20</option>
                       <option value="erc20">ERC-20</option>
                       <option value="solana">Solana</option>
                       <option value="bep20">BEP-20</option>
                     </select>
                   </div>
                 </div>
                 
                 <div className="flex flex-col gap-1.5 mt-2">
                   <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Cüzdan Adresi</label>
                   <input type="text" required placeholder="0x..." className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors" />
                   <p className="text-[10px] text-[#AAAAAA] mt-1 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> Yanlış ağa ait adres girmek para kaybına yol açabilir.</p>
                 </div>

                 <div className="flex gap-3 mt-4 pt-4 border-t border-[#EAEAEA]">
                    <button type="button" onClick={() => setIsCryptoModalOpen(false)} className="flex-1 py-3 rounded-xl font-nunito font-bold text-[#111111] bg-[#F5F5F7] hover:bg-[#EAEAEA] transition-colors">İptal</button>
                    <button type="submit" className="flex-1 py-3 rounded-xl font-nunito font-bold text-white bg-[#111111] hover:bg-[#FF6B00] premium-shadow transition-colors">Kaydet</button>
                 </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* EMAIL MANAGEMENT MODAL */}
      <AnimatePresence>
        {isEmailModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsEmailModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[32px] p-8 shadow-2xl border border-[#EAEAEA] flex flex-col z-10"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#F5F5F7] flex items-center justify-center mb-4">
                <Mail className="w-6 h-6 text-[#111111]" />
              </div>
              <h3 className="font-nunito font-black text-2xl text-[#111111] mb-2">
                {emailState.value ? 'E-posta Değiştir' : 'E-posta Ekle'}
              </h3>
              <p className="font-inter text-sm text-[#666666] mb-6">
                {emailStep === 'form' 
                  ? "Hesap güvenliğiniz için yeni e-posta adresinizi ve mevcut şifrenizi girin." 
                  : "Yeni e-posta adresinize gönderilen 6 haneli doğrulama kodunu girin."}
              </p>
              
              {emailStep === 'form' ? (
                <form onSubmit={(e) => { e.preventDefault(); setEmailStep('otp'); toast.success("Doğrulama kodu gönderildi."); }} className="flex flex-col gap-4">
                   <div className="flex flex-col gap-1.5">
                     <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Yeni E-posta</label>
                     <input type="email" required placeholder="yeni@mail.com" className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors" />
                   </div>
                   <div className="flex flex-col gap-1.5">
                     <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Mevcut Şifre</label>
                     <input type="password" required placeholder="••••••••" className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors" />
                   </div>

                   <div className="flex gap-3 mt-4 pt-4 border-t border-[#EAEAEA]">
                      <button type="button" onClick={() => setIsEmailModalOpen(false)} className="flex-1 py-3 rounded-xl font-nunito font-bold text-[#111111] bg-[#F5F5F7] hover:bg-[#EAEAEA] transition-colors">İptal</button>
                      <button type="submit" className="flex-1 py-3 rounded-xl font-nunito font-bold text-white bg-[#111111] hover:bg-[#FF6B00] premium-shadow transition-colors">Kod Gönder</button>
                   </div>
                </form>
              ) : (
                <form onSubmit={(e) => { 
                  e.preventDefault(); 
                  setEmailState({ value: 'yeni@mail.com', verified: true }); 
                  toast.success("E-posta adresi başarıyla güncellendi."); 
                  setIsEmailModalOpen(false); 
                }} className="flex flex-col gap-6">
                   <input 
                     type="text" 
                     maxLength={6} 
                     required
                     placeholder="• • • • • •" 
                     className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-2xl py-4 font-nunito font-black text-3xl text-center text-[#111111] tracking-[0.5em] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors"
                   />
                   <button type="button" className="text-[#FF6B00] font-inter font-bold text-xs hover:underline text-center">
                     Kodu Tekrar Gönder
                   </button>
                   
                   <div className="flex gap-3 pt-2">
                      <button type="button" onClick={() => setEmailStep('form')} className="flex-1 py-3 rounded-xl font-nunito font-bold text-[#111111] bg-[#F5F5F7] hover:bg-[#EAEAEA] transition-colors">Geri</button>
                      <button type="submit" className="flex-1 py-3 rounded-xl font-nunito font-bold text-white bg-[#111111] hover:bg-[#FF6B00] premium-shadow transition-colors">Doğrula</button>
                   </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* PHONE MANAGEMENT MODAL */}
      <AnimatePresence>
        {isPhoneModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsPhoneModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-white rounded-[32px] p-8 shadow-2xl border border-[#EAEAEA] flex flex-col z-10"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#F5F5F7] flex items-center justify-center mb-4">
                <Smartphone className="w-6 h-6 text-[#111111]" />
              </div>
              <h3 className="font-nunito font-black text-2xl text-[#111111] mb-2">
                {phoneStep === 'otp' ? 'SMS Doğrulama' : (phoneState.value ? 'Telefonu Değiştir' : 'Telefon Ekle')}
              </h3>
              <p className="font-inter text-sm text-[#666666] mb-6">
                {phoneStep === 'form' 
                  ? "Sipariş güncellemeleri ve güvenlik için aktif bir telefon numarası girin." 
                  : "Telefonunuza gönderilen 6 haneli doğrulama kodunu girin."}
              </p>
              
              {phoneStep === 'form' ? (
                <form onSubmit={(e) => { e.preventDefault(); setPhoneStep('otp'); toast.success("SMS kodu gönderildi."); }} className="flex flex-col gap-4">
                   <div className="flex flex-col gap-1.5">
                     <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Telefon Numarası</label>
                     <div className="flex gap-2">
                        <select className="w-24 bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-2 font-inter font-bold text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors appearance-none text-center">
                          <option value="+90">+90</option>
                          <option value="+1">+1</option>
                          <option value="+44">+44</option>
                        </select>
                        <input type="tel" required placeholder="5XX XXX XX XX" className="flex-1 bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors" />
                     </div>
                   </div>

                   <div className="flex gap-3 mt-4 pt-4 border-t border-[#EAEAEA]">
                      <button type="button" onClick={() => setIsPhoneModalOpen(false)} className="flex-1 py-3 rounded-xl font-nunito font-bold text-[#111111] bg-[#F5F5F7] hover:bg-[#EAEAEA] transition-colors">İptal</button>
                      <button type="submit" className="flex-1 py-3 rounded-xl font-nunito font-bold text-white bg-[#111111] hover:bg-[#FF6B00] premium-shadow transition-colors">SMS Gönder</button>
                   </div>
                </form>
              ) : (
                <form onSubmit={(e) => { 
                  e.preventDefault(); 
                  setPhoneState({ value: '+90 555 123 45 67', verified: true }); 
                  toast.success("Telefon başarıyla doğrulandı."); 
                  setIsPhoneModalOpen(false); 
                }} className="flex flex-col gap-6">
                   <input 
                     type="text" 
                     maxLength={6} 
                     required
                     placeholder="• • • • • •" 
                     className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-2xl py-4 font-nunito font-black text-3xl text-center text-[#111111] tracking-[0.5em] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors"
                   />
                   <button type="button" className="text-[#FF6B00] font-inter font-bold text-xs hover:underline text-center">
                     Kodu Tekrar Gönder
                   </button>
                   
                   <div className="flex gap-3 pt-2">
                      <button type="button" onClick={() => setPhoneStep('form')} className="flex-1 py-3 rounded-xl font-nunito font-bold text-[#111111] bg-[#F5F5F7] hover:bg-[#EAEAEA] transition-colors">Geri</button>
                      <button type="submit" className="flex-1 py-3 rounded-xl font-nunito font-bold text-white bg-[#111111] hover:bg-[#FF6B00] premium-shadow transition-colors">Doğrula</button>
                   </div>
                </form>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ADDRESS MODAL */}
      <AnimatePresence>
        {isAddressModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setIsAddressModalOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-[32px] p-8 shadow-2xl border border-[#EAEAEA] flex flex-col z-10 max-h-[90vh] overflow-y-auto"
            >
              <h3 className="font-nunito font-black text-2xl text-[#111111] mb-2">Adres Ekle</h3>
              <p className="font-inter text-sm text-[#666666] mb-8">Teslimat veya gönderimleriniz için yeni bir adres tanımlayın.</p>
              
              <form onSubmit={(e) => { 
                e.preventDefault(); 
                toast.success("Adres başarıyla eklendi."); 
                setIsAddressModalOpen(false); 
              }} className="flex flex-col gap-5">
                 
                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                   <div className="flex flex-col gap-1.5">
                     <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Ad Soyad</label>
                     <input type="text" required placeholder="Teslim alacak kişi" className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors" />
                   </div>
                   <div className="flex flex-col gap-1.5">
                     <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Telefon Numarası</label>
                     <input type="tel" required placeholder="05XX XXX XX XX" className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors" />
                   </div>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                   <div className="flex flex-col gap-1.5">
                     <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">İl</label>
                     <input type="text" required placeholder="Örn: İstanbul" className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors" />
                   </div>
                   <div className="flex flex-col gap-1.5">
                     <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">İlçe</label>
                     <input type="text" required placeholder="Örn: Kadıköy" className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors" />
                   </div>
                 </div>

                 <div className="flex flex-col gap-1.5">
                   <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Açık Adres</label>
                   <textarea required rows={3} placeholder="Mahalle, cadde, sokak, bina ve daire no..." className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors"></textarea>
                 </div>

                 <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                   <div className="flex flex-col gap-1.5">
                     <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Posta Kodu</label>
                     <input type="text" required placeholder="Örn: 34000" className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors" />
                   </div>
                   <div className="flex flex-col gap-1.5">
                     <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Adres Başlığı</label>
                     <input type="text" required placeholder="Örn: Ev, İş, Depo" className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl py-3 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#111111] focus:bg-white transition-colors" />
                   </div>
                 </div>

                 <div className="flex gap-3 mt-6 pt-6 border-t border-[#EAEAEA]">
                    <button type="button" onClick={() => setIsAddressModalOpen(false)} className="flex-1 py-3.5 rounded-xl font-nunito font-bold text-[#111111] bg-[#F5F5F7] hover:bg-[#EAEAEA] transition-colors">İptal</button>
                    <button type="submit" className="flex-1 py-3.5 rounded-xl font-nunito font-bold text-white bg-[#111111] hover:bg-[#FF6B00] premium-shadow transition-colors">Adresi Kaydet</button>
                 </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
