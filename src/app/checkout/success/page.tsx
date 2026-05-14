"use client";

import { CheckCircle2, Package, ArrowRight, Home } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function CheckoutSuccessPage() {
  const orderNumber = "ORD-" + Math.floor(100000 + Math.random() * 900000);

  return (
    <div className="flex flex-col items-center justify-center min-h-[80vh] bg-[#FAFAFA] px-4">
       <motion.div 
         initial={{ scale: 0.8, opacity: 0 }}
         animate={{ scale: 1, opacity: 1 }}
         transition={{ type: "spring", stiffness: 200, damping: 20 }}
         className="w-24 h-24 bg-[#4DAD5B]/10 rounded-full flex items-center justify-center mb-6"
       >
         <CheckCircle2 className="w-12 h-12 text-[#4DAD5B]" />
       </motion.div>
       
       <motion.h1 
         initial={{ y: 20, opacity: 0 }}
         animate={{ y: 0, opacity: 1 }}
         transition={{ delay: 0.1 }}
         className="font-nunito font-black text-4xl text-[#111111] text-center mb-4"
       >
         Siparişiniz Alındı!
       </motion.h1>

       <motion.p 
         initial={{ y: 20, opacity: 0 }}
         animate={{ y: 0, opacity: 1 }}
         transition={{ delay: 0.2 }}
         className="font-inter text-[#666666] text-center max-w-md mb-8 leading-relaxed"
       >
         Teşekkür ederiz. Siparişiniz başarıyla oluşturuldu. Sipariş onayınız ve detaylar e-posta adresinize gönderilecektir.
       </motion.p>

       <motion.div 
         initial={{ y: 20, opacity: 0 }}
         animate={{ y: 0, opacity: 1 }}
         transition={{ delay: 0.3 }}
         className="bg-white border border-[#EAEAEA] rounded-2xl p-6 flex flex-col items-center gap-2 mb-8 premium-shadow w-full max-w-sm"
       >
          <span className="font-inter text-xs font-bold text-[#AAAAAA] uppercase tracking-wider">Sipariş Numarası</span>
          <span className="font-nunito font-black text-2xl text-[#111111] tracking-wide">{orderNumber}</span>
       </motion.div>

       <motion.div 
         initial={{ y: 20, opacity: 0 }}
         animate={{ y: 0, opacity: 1 }}
         transition={{ delay: 0.4 }}
         className="flex flex-col sm:flex-row gap-4 w-full max-w-md"
       >
          <Link 
            href="/profile?tab=orders" 
            className="flex-1 bg-[#111111] hover:bg-[#FF6B00] text-white py-4 rounded-xl font-nunito font-bold text-base transition-colors premium-shadow flex items-center justify-center gap-2"
          >
             <Package className="w-5 h-5" /> Siparişi Görüntüle
          </Link>
          <Link 
            href="/marketplace" 
            className="flex-1 bg-white border border-[#EAEAEA] hover:border-[#111111] text-[#111111] py-4 rounded-xl font-nunito font-bold text-base transition-colors flex items-center justify-center gap-2"
          >
             <Home className="w-5 h-5" /> Alışverişe Dön
          </Link>
       </motion.div>
    </div>
  );
}
