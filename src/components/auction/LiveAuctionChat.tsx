"use client";

import { useState, useEffect, useRef } from "react";
import { MessageCircle, Users, Activity, ChevronDown, ChevronUp } from "lucide-react";
import clsx from "clsx";

const MOCK_MESSAGES = [
  { user: "PokeMaster99", text: "Bu kart çok undervalued gerçekten." },
  { user: "TCGVault", text: "PSA10 olsa uçardı fiyatı." },
  { user: "CharizardFan", text: "Son 5 dakikada savaş çıkar burada." },
  { user: "AshK", text: "Çok temiz görünüyor, teklif vereceğim." },
  { user: "CollectorX", text: "Evolving Skies kutuları çok yükseliyor son zamanlarda." },
  { user: "RareHunter", text: "BGS 9.5 da gayet iyi bir not bu set için." },
  { user: "ProTrader", text: "Bu fiyata giderse bedava." },
  { user: "PikaPika", text: "Son saniyeyi bekliyorum 👀" },
];

export function LiveAuctionChat() {
  const [messages, setMessages] = useState<any[]>([]);
  const [viewers, setViewers] = useState(128);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  // Initialize with a few messages
  useEffect(() => {
    setMessages([
      { id: 1, user: "System", text: "Canlı sohbete hoş geldiniz. Lütfen saygılı olun.", isSystem: true, time: "12:00" },
      { id: 2, user: "CardNinja", text: "Harika bir parça, müzayedeyi takipteyim.", time: "12:01" }
    ]);
  }, []);

  // Simulate incoming messages
  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly pick a message
      const randomMsg = MOCK_MESSAGES[Math.floor(Math.random() * MOCK_MESSAGES.length)];
      const now = new Date();
      const timeString = `${now.getHours().toString().padStart(2, '0')}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      setMessages(prev => [...prev, {
        id: Date.now(),
        user: randomMsg.user,
        text: randomMsg.text,
        time: timeString
      }]);

      // Fluctuate viewers slightly
      setViewers(prev => prev + (Math.random() > 0.5 ? 1 : -1) * Math.floor(Math.random() * 3));

    }, Math.random() * 5000 + 4000); // Every 4-9 seconds

    return () => clearInterval(interval);
  }, []);

  // Auto scroll
  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className={clsx(
      "flex flex-col bg-white border border-[#EAEAEA] rounded-[24px] premium-shadow overflow-hidden transition-all duration-300",
      isMobileOpen ? "h-[500px]" : "h-auto md:h-[450px] lg:h-[500px]"
    )}>
      
      {/* Header (Clickable on Mobile) */}
      <div 
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="flex items-center justify-between p-4 border-b border-[#F5F5F7] bg-[#FAFAFA] cursor-pointer md:cursor-default"
      >
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#FF6B00]/10">
            <MessageCircle className="w-4 h-4 text-[#FF6B00]" />
          </div>
          <span className="font-nunito font-black text-[#111111] text-[15px]">Collector Chat</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-white border border-[#EAEAEA] px-2.5 py-1 rounded-full premium-shadow">
            <span className="w-2 h-2 rounded-full bg-[#4DAD5B] animate-pulse"></span>
            <span className="hidden sm:inline-block font-inter font-bold text-[#111111] text-[11px] uppercase tracking-wider">Canlı</span>
          </div>
          <div className="flex items-center gap-1 text-[#666666]">
            <Users className="w-3.5 h-3.5" />
            <span className="font-inter font-bold text-xs">{viewers}</span>
          </div>
          {/* Mobile Toggle Icon */}
          <div className="md:hidden ml-2 flex items-center justify-center text-[#666666]">
            {isMobileOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </div>
        </div>
      </div>

      {/* Messages & Input (Hidden on Mobile if !isMobileOpen) */}
      <div className={clsx("flex-col flex-1 overflow-hidden", isMobileOpen ? "flex" : "hidden md:flex")}>
        {/* Messages */}
        <div ref={chatRef} className="flex-1 overflow-y-auto p-4 flex flex-col gap-3 hide-scrollbar bg-[#FAFAFA]/50">
          {messages.map((msg) => (
            <div key={msg.id} className={clsx("flex flex-col animate-in fade-in slide-in-from-bottom-2 duration-300", msg.isSystem ? "items-center" : "items-start")}>
              {msg.isSystem ? (
                <span className="bg-[#F5F5F7] border border-[#EAEAEA] px-3 py-1 rounded-full font-inter text-[10px] font-bold text-[#AAAAAA] uppercase tracking-wider text-center max-w-[90%] leading-relaxed">
                  {msg.text}
                </span>
              ) : (
                <div className="flex items-start gap-2 max-w-[95%] sm:max-w-[90%]">
                  <div className="w-6 h-6 rounded-full bg-[#111111] flex items-center justify-center shrink-0 mt-0.5">
                    <span className="font-nunito font-bold text-white text-[10px]">{msg.user.charAt(0).toUpperCase()}</span>
                  </div>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className="font-inter font-bold text-[#111111] text-xs">{msg.user}</span>
                      <span className="font-inter text-[#AAAAAA] text-[10px]">{msg.time}</span>
                    </div>
                    <div className="bg-white border border-[#EAEAEA] px-3 py-2 rounded-2xl rounded-tl-sm premium-shadow-sm">
                      <p className="font-inter text-[#666666] text-[13px] leading-snug">{msg.text}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Input Area (Mock) */}
        <div className="p-4 border-t border-[#F5F5F7] bg-white shrink-0">
          <div className="relative">
            <input 
              type="text" 
              placeholder="Sohbete katıl..." 
              className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-full py-2.5 pl-4 pr-10 font-inter text-sm text-[#111111] focus:outline-none focus:border-[#CCCCCC] transition-colors"
            />
            <button className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#111111] flex items-center justify-center hover:bg-[#FF6B00] transition-colors">
              <Activity className="w-3 h-3 text-white" />
            </button>
          </div>
        </div>
      </div>

    </div>
  );
}
