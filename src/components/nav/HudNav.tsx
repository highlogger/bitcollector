"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Bell, User, Search, Tag, LogOut, Settings, Heart, Package, BookOpen, Check, Menu, X } from "lucide-react";
import clsx from "clsx";
import { useGlobalContext } from "@/context/GlobalContext";

const NAV_ITEMS = [
  { name: "Keşfet", path: "/" },
  { name: "Marketplace", path: "/marketplace" },
  { name: "Açık Artırma", path: "/auctions" },
  { name: "Bize Sat", path: "/sell", special: true },
  { name: "Koleksiyonum", path: "/collections" },
];

export function HudNav() {
  const pathname = usePathname();
  const [hoveredPath, setHoveredPath] = useState<string | null>(null);
  
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  
  const { user, logout, cart, openCart } = useGlobalContext();
  const isLoggedIn = !!user;

  // Mock Notifications
  const [notifications, setNotifications] = useState([
    { id: 1, title: "Yeni Teklif!", desc: "Charizard Base Set için yeni teklif verildi.", time: "2 saat önce", read: false },
    { id: 2, title: "Sipariş Kargoya Verildi", desc: "ORD-10924 nolu siparişiniz yola çıktı.", time: "5 saat önce", read: false },
    { id: 3, title: "Fiyat Düştü", desc: "Favorilerinizdeki Umbreon VMAX indirime girdi.", time: "1 gün önce", read: true }
  ]);
  const unreadNotifCount = notifications.filter(n => !n.read).length;

  const markAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  // Close dropdowns on outside click
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotifOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => { document.body.style.overflow = "auto"; };
  }, [isMobileMenuOpen]);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 pointer-events-none px-4 sm:px-6 lg:px-8 pt-4">
      <div className="max-w-[1400px] mx-auto pointer-events-auto relative">
        <div className="bg-white/90 backdrop-blur-xl rounded-[24px] shadow-[0_4px_24px_rgb(0,0,0,0.04)] border border-[#EAEAEA] flex items-center justify-between px-6 py-2.5 relative transition-all duration-300">
          
          {/* Logo / Brand */}
          <Link href="/" className="flex items-center gap-3 group relative z-10 shrink-0">
            <div className="relative w-8 h-8 flex items-center justify-center">
               <div className="w-8 h-8 rounded-full bg-[#111111] absolute group-hover:rotate-180 transition-transform duration-700 ease-in-out border-2 border-[#EAEAEA] shadow-inner overflow-hidden">
                 <div className="w-full h-1/2 bg-[#111111]"></div>
                 <div className="w-full h-1/2 bg-white"></div>
                 <div className="absolute top-1/2 left-0 w-full h-[2px] bg-[#EAEAEA] -translate-y-1/2"></div>
                 <div className="absolute top-1/2 left-1/2 w-3 h-3 bg-white border-2 border-[#EAEAEA] rounded-full -translate-x-1/2 -translate-y-1/2 flex items-center justify-center"></div>
               </div>
            </div>
            <span className="font-nunito font-black text-lg tracking-tight text-[#111111]">
              Bit Collector
            </span>
          </Link>

          {/* Central Navigation */}
          <div className="hidden lg:flex items-center relative z-10 bg-[#F5F5F7] p-1 rounded-full border border-[#EAEAEA]">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.path;
              const isHovered = hoveredPath === item.path;

              if (item.special) {
                return (
                  <Link
                    key={item.path}
                    href={item.path}
                    onMouseEnter={() => setHoveredPath(item.path)}
                    onMouseLeave={() => setHoveredPath(null)}
                    className={clsx(
                      "relative px-4 py-1.5 font-inter font-bold text-[13px] rounded-full transition-all duration-300 flex items-center gap-1.5 mx-1",
                      isActive 
                        ? "bg-[#FF6B00] text-white premium-shadow" 
                        : "bg-white border border-[#FF6B00]/30 text-[#FF6B00] hover:bg-[#FF6B00]/10 hover:border-[#FF6B00]"
                    )}
                  >
                    <Tag className="w-3.5 h-3.5" />
                    <span className="relative z-10 uppercase tracking-wide">{item.name}</span>
                  </Link>
                );
              }

              return (
                <Link
                  key={item.path}
                  href={item.path}
                  onMouseEnter={() => setHoveredPath(item.path)}
                  onMouseLeave={() => setHoveredPath(null)}
                  className={clsx(
                    "relative px-4 py-1.5 font-inter font-bold text-[13px] rounded-full transition-colors duration-300",
                    isActive ? "text-[#111111]" : "text-[#666666] hover:text-[#111111]"
                  )}
                >
                  <span className="relative z-10 uppercase tracking-wide">{item.name}</span>
                  
                  {/* Active Indicator Pill */}
                  {isActive && (
                    <motion.div
                      layoutId="nav-active-pill"
                      className="absolute inset-0 bg-white rounded-full premium-shadow border border-[#EAEAEA]"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}

                  {/* Hover Sweep */}
                  {isHovered && !isActive && (
                    <motion.div
                      layoutId="nav-hover-bg"
                      className="absolute inset-0 bg-white/50 rounded-full"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Side Tools & Auth */}
          <div className="flex items-center gap-2 sm:gap-4 relative z-10">
            {/* Search */}
            <div className="hidden md:flex items-center bg-[#F5F5F7] border border-[#EAEAEA] rounded-full px-4 py-2 group hover:bg-white hover:border-[#CCCCCC] transition-colors focus-within:border-[#111111] focus-within:bg-white">
              <Search className="w-4 h-4 text-[#666666] group-focus-within:text-[#111111] transition-colors" />
              <input 
                type="text" 
                placeholder="Arama..." 
                className="bg-transparent border-none outline-none ml-2 text-[13px] font-inter text-[#111111] placeholder-[#AAAAAA] w-24 focus:w-40 transition-all duration-300"
              />
            </div>

            {/* Icons (Only if logged in) */}
            {isLoggedIn && (
              <div className="flex items-center gap-1 lg:border-r border-[#EAEAEA] lg:pr-4">
                
                {/* Cart Button */}
                <button 
                  onClick={openCart}
                  className="relative p-2 rounded-full hover:bg-[#F5F5F7] transition-colors group text-[#666666]"
                >
                  <ShoppingBag className="w-4 h-4 group-hover:text-[#111111] transition-colors" />
                  {cart.length > 0 && (
                    <span className="absolute top-1 right-1 w-4 h-4 bg-[#FF6B00] border-2 border-white rounded-full flex items-center justify-center text-[8px] font-bold text-white">
                      {cart.length}
                    </span>
                  )}
                </button>
                
                {/* Notifications Button */}
                <div className="relative" ref={notifRef}>
                  <button 
                    onClick={() => {
                      setIsNotifOpen(!isNotifOpen);
                      if (isDropdownOpen) setIsDropdownOpen(false);
                    }}
                    className="relative p-2 rounded-full hover:bg-[#F5F5F7] transition-colors group text-[#666666]"
                  >
                    <Bell className="w-4 h-4 group-hover:text-[#FF6B00] transition-colors" />
                    {unreadNotifCount > 0 && (
                      <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-[#FF6B00] border-2 border-white rounded-full"></span>
                    )}
                  </button>

                  <AnimatePresence>
                    {isNotifOpen && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.95 }}
                        transition={{ duration: 0.15 }}
                        className="absolute top-[calc(100%+16px)] right-0 w-80 bg-white rounded-[24px] premium-shadow border border-[#EAEAEA] flex flex-col pointer-events-auto z-50 overflow-hidden"
                      >
                         <div className="flex items-center justify-between p-4 border-b border-[#EAEAEA] bg-[#FAFAFA]">
                           <span className="font-nunito font-black text-[#111111]">Bildirimler</span>
                           {unreadNotifCount > 0 && (
                             <button onClick={markAllRead} className="text-[#FF6B00] hover:text-[#E3350D] text-[10px] font-bold uppercase tracking-wider transition-colors">
                               Tümünü Okundu İşaretle
                             </button>
                           )}
                         </div>
                         <div className="max-h-[300px] overflow-y-auto">
                           {notifications.length === 0 ? (
                             <div className="p-8 text-center text-[#AAAAAA] font-inter text-sm">
                               Henüz bildiriminiz yok.
                             </div>
                           ) : (
                             notifications.map((n) => (
                               <div 
                                 key={n.id} 
                                 onClick={() => {
                                   setNotifications(prev => prev.map(item => item.id === n.id ? { ...item, read: true } : item));
                                 }}
                                 className={clsx(
                                   "p-4 border-b border-[#F5F5F7] last:border-none hover:bg-[#F5F5F7] transition-colors cursor-pointer relative",
                                   !n.read ? "bg-[#FF6B00]/5" : "bg-white"
                                 )}
                               >
                                  {!n.read && <div className="absolute left-2 top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-[#FF6B00] rounded-full"></div>}
                                  <div className={clsx("flex flex-col gap-1", !n.read && "pl-3")}>
                                     <h5 className={clsx("font-nunito font-bold text-sm", !n.read ? "text-[#111111]" : "text-[#666666]")}>{n.title}</h5>
                                     <p className="font-inter text-xs text-[#AAAAAA] line-clamp-2">{n.desc}</p>
                                     <span className="font-inter text-[10px] text-[#CCCCCC] mt-1">{n.time}</span>
                                  </div>
                               </div>
                             ))
                           )}
                         </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

              </div>
            )}

            {/* Auth Logic */}
            {!isLoggedIn ? (
              <div className="flex items-center gap-3 pl-2">
                <Link href="/login" className="hidden sm:block font-nunito font-bold text-sm text-[#111111] hover:text-[#FF6B00] transition-colors whitespace-nowrap">
                  Giriş Yap
                </Link>
                <Link href="/register" className="bg-[#111111] text-white px-4 sm:px-5 py-2 rounded-full font-nunito font-bold text-xs sm:text-sm premium-shadow hover:bg-[#FF6B00] transition-colors whitespace-nowrap">
                  Kayıt Ol
                </Link>
              </div>
            ) : (
              <div className="relative" ref={dropdownRef}>
                <button 
                  onClick={() => {
                    setIsDropdownOpen(!isDropdownOpen);
                    if (isNotifOpen) setIsNotifOpen(false);
                  }}
                  className="flex items-center gap-2 pl-2 group"
                >
                  <div className="flex flex-col text-right hidden sm:flex">
                    <span className="font-nunito font-bold text-[#111111] text-xs leading-none mb-1">{user.username}</span>
                    <span className="font-inter text-[#AAAAAA] text-[10px] leading-none uppercase tracking-widest">Level {user.level}</span>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#111111] flex items-center justify-center text-white font-nunito font-black text-lg border-2 border-[#EAEAEA] premium-shadow group-hover:border-[#FF6B00] transition-colors">
                    {user.username.charAt(0).toUpperCase()}
                  </div>
                </button>

                {/* Premium Dropdown */}
                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div 
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-[calc(100%+16px)] right-0 w-64 bg-white rounded-[24px] premium-shadow border border-[#EAEAEA] p-2 flex flex-col pointer-events-auto z-50"
                    >
                       {/* Header Info */}
                       <div className="flex items-center gap-3 p-3 mb-1 bg-[#F5F5F7] rounded-xl border border-[#EAEAEA]/50">
                          <div className="w-10 h-10 rounded-full bg-[#111111] flex items-center justify-center text-white font-nunito font-black text-lg shrink-0">
                            {user.username.charAt(0).toUpperCase()}
                          </div>
                          <div className="flex flex-col">
                            <span className="font-nunito font-black text-[#111111] leading-none mb-1">{user.username}</span>
                            <span className="font-inter text-[#666666] text-[10px] uppercase font-bold tracking-wider">Level {user.level} Collector</span>
                          </div>
                       </div>
                       
                       <div className="h-[1px] bg-[#EAEAEA] my-1 mx-2"></div>
                       
                       {/* Primary Links */}
                       <Link href="/profile" onClick={() => setIsDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-[#F5F5F7] hover:text-[#FF6B00] transition-colors text-[#111111] font-nunito font-bold text-sm group">
                         <User className="w-4 h-4 text-[#666666] group-hover:text-[#FF6B00] transition-colors" /> Profilim
                       </Link>
                       <Link href="/collections" onClick={() => setIsDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-[#F5F5F7] hover:text-[#FF6B00] transition-colors text-[#111111] font-nunito font-bold text-sm group">
                         <BookOpen className="w-4 h-4 text-[#666666] group-hover:text-[#FF6B00] transition-colors" /> Koleksiyonum
                       </Link>
                       <Link href="/profile?tab=favorites" onClick={() => setIsDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-[#F5F5F7] hover:text-[#FF6B00] transition-colors text-[#111111] font-nunito font-bold text-sm group">
                         <Heart className="w-4 h-4 text-[#666666] group-hover:text-[#FF6B00] transition-colors" /> Favoriler
                       </Link>
                       
                       <div className="h-[1px] bg-[#EAEAEA] my-1 mx-2"></div>
                       
                       {/* Secondary Links */}
                       <Link href="/profile?tab=orders" onClick={() => setIsDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-[#F5F5F7] hover:text-[#FF6B00] transition-colors text-[#111111] font-nunito font-bold text-sm group">
                         <Package className="w-4 h-4 text-[#666666] group-hover:text-[#FF6B00] transition-colors" /> Siparişlerim
                       </Link>
                       <Link href="/profile?tab=sell" onClick={() => setIsDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-[#F5F5F7] hover:text-[#FF6B00] transition-colors text-[#111111] font-nunito font-bold text-sm group">
                         <Tag className="w-4 h-4 text-[#666666] group-hover:text-[#FF6B00] transition-colors" /> Bize Sat Geçmişi
                       </Link>
                       
                       <div className="h-[1px] bg-[#EAEAEA] my-1 mx-2"></div>
                       
                       {/* System Links */}
                       <Link href="/settings" onClick={() => setIsDropdownOpen(false)} className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-[#F5F5F7] hover:text-[#FF6B00] transition-colors text-[#111111] font-nunito font-bold text-sm group">
                         <Settings className="w-4 h-4 text-[#666666] group-hover:text-[#FF6B00] transition-colors" /> Ayarlar
                       </Link>
                       <button 
                         onClick={() => {
                           logout();
                           setIsDropdownOpen(false);
                         }}
                         className="flex items-center gap-3 px-4 py-2.5 rounded-xl hover:bg-[#FFF0ED] text-[#E3350D] transition-colors font-nunito font-bold text-sm text-left w-full group"
                       >
                         <LogOut className="w-4 h-4" /> Çıkış Yap
                       </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <div className="flex lg:hidden items-center border-l border-[#EAEAEA] pl-2 sm:pl-4">
               <button 
                 onClick={() => setIsMobileMenuOpen(true)}
                 className="p-2 rounded-full hover:bg-[#F5F5F7] transition-colors"
               >
                  <Menu className="w-5 h-5 text-[#111111]" />
               </button>
            </div>

          </div>
        </div>
      </div>

      {/* MOBILE FULL-SCREEN MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white pointer-events-auto flex flex-col"
          >
             <div className="flex justify-between items-center px-6 py-5 border-b border-[#EAEAEA]">
                <span className="font-nunito font-black text-xl text-[#111111]">Menü</span>
                <button 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 bg-[#F5F5F7] rounded-full text-[#111111]"
                >
                  <X className="w-6 h-6" />
                </button>
             </div>
             
             <div className="flex flex-col p-6 gap-6 overflow-y-auto">
                {/* Search */}
                <div className="flex items-center bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl px-4 py-3 w-full">
                  <Search className="w-5 h-5 text-[#666666]" />
                  <input 
                    type="text" 
                    placeholder="Arama yapın..." 
                    className="bg-transparent border-none outline-none ml-3 text-base font-inter text-[#111111] placeholder-[#AAAAAA] w-full"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  {NAV_ITEMS.map((item) => (
                    <Link 
                      key={item.path}
                      href={item.path}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={clsx(
                        "font-nunito font-bold text-xl py-4 border-b border-[#F5F5F7]",
                        pathname === item.path ? "text-[#FF6B00]" : "text-[#111111]"
                      )}
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>

                {!isLoggedIn && (
                  <div className="flex flex-col gap-3 mt-4">
                    <Link 
                      href="/login" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-full text-center py-4 bg-[#F5F5F7] rounded-xl font-nunito font-bold text-[#111111]"
                    >
                      Giriş Yap
                    </Link>
                    <Link 
                      href="/register" 
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="w-full text-center py-4 bg-[#111111] text-white rounded-xl font-nunito font-bold"
                    >
                      Kayıt Ol
                    </Link>
                  </div>
                )}
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
