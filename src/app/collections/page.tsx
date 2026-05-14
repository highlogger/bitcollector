"use client";

import { useGlobalContext } from "@/context/GlobalContext";
import { FolderHeart, Plus, Lock, Globe, BookOpen, ShieldCheck, Box, Tag, LayoutGrid } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

const TYPE_ICONS: Record<string, any> = {
  Graded: ShieldCheck,
  Vintage: FolderHeart,
  Sealed: Box,
  Personal: Tag,
  Mixed: LayoutGrid
};

export default function CollectionsPage() {
  const { user, collections, openCreateBinderModal } = useGlobalContext();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!mounted || !user) return null;

  const totalCards = collections.reduce((acc, col) => acc + col.items.length, 0);

  return (
    <div className="flex flex-col w-full max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-20">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
           <div className="flex items-center gap-3 mb-2">
             <div className="w-12 h-12 rounded-full bg-[#111111] flex items-center justify-center premium-shadow">
                <BookOpen className="w-6 h-6 text-white" />
             </div>
             <h1 className="font-nunito font-black text-4xl text-[#111111]">Koleksiyonlarım</h1>
           </div>
           <p className="font-inter text-[#666666] text-base sm:text-lg pl-0 sm:pl-16 mt-2 sm:mt-0">
             Dijital binder'larınızı yönetin. Toplam <span className="font-bold text-[#111111]">{totalCards}</span> kart koleksiyonunuzda bulunuyor.
           </p>
        </div>
        
        <button 
          onClick={openCreateBinderModal}
          className="flex items-center justify-center gap-2 bg-[#111111] hover:bg-[#FF6B00] text-white px-6 py-3.5 rounded-full font-nunito font-bold transition-colors premium-shadow"
        >
          <Plus className="w-5 h-5" /> Yeni Binder
        </button>
      </div>

      {/* Minimal Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
         {collections.map(col => {
           const Icon = TYPE_ICONS[col.type || "Mixed"] || LayoutGrid;
           // Calculate estimated value
           const totalValue = col.items.reduce((sum, item) => sum + (item.estimatedValue || 0), 0);

           return (
             <Link 
               href={`/collections/${col.id}`} 
               key={col.id}
               className="group relative flex flex-col bg-white border border-[#EAEAEA] rounded-[24px] p-5 hover:border-[#111111] transition-all duration-300 premium-shadow"
             >
               {/* Icon & Privacy Header */}
               <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F5F5F7] group-hover:bg-[#FF6B00] group-hover:text-white flex items-center justify-center text-[#111111] transition-colors">
                     <Icon className="w-6 h-6" />
                  </div>
                  <div className="flex items-center gap-1.5 font-inter text-[10px] uppercase font-bold tracking-widest text-[#AAAAAA]">
                    {col.isPublic ? <Globe className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                    {col.isPublic ? "Public" : "Private"}
                  </div>
               </div>

               {/* Info */}
               <h3 className="font-nunito font-black text-lg text-[#111111] leading-tight mb-1">{col.name}</h3>
               <p className="font-inter text-[#666666] text-xs line-clamp-2 h-8 mb-4">
                 {col.description || "Açıklama yok."}
               </p>

               {/* Stats Footer */}
               <div className="flex items-center gap-4 pt-4 border-t border-[#F5F5F7] mt-auto">
                 <div className="flex flex-col">
                   <span className="font-inter text-[10px] uppercase tracking-wider font-bold text-[#AAAAAA]">Kart</span>
                   <span className="font-nunito font-bold text-sm text-[#111111]">{col.items.length}</span>
                 </div>
                 <div className="w-px h-6 bg-[#EAEAEA]"></div>
                 <div className="flex flex-col">
                   <span className="font-inter text-[10px] uppercase tracking-wider font-bold text-[#AAAAAA]">Değer</span>
                   <span className="font-nunito font-bold text-sm text-[#4DAD5B]">
                     {totalValue > 0 ? `₺${totalValue.toLocaleString('tr-TR')}` : '-'}
                   </span>
                 </div>
               </div>
             </Link>
           );
         })}

         {collections.length === 0 && (
           <div className="col-span-full py-20 flex flex-col items-center justify-center bg-white border-2 border-dashed border-[#EAEAEA] rounded-[32px]">
              <FolderHeart className="w-16 h-16 text-[#CCCCCC] mb-4" />
              <h3 className="font-nunito font-black text-2xl text-[#111111] mb-2">Koleksiyonunuz Boş</h3>
              <p className="font-inter text-[#666666] max-w-md text-center">
                Henüz hiçbir dijital binder oluşturmadınız. Marketplace'te gezinirken "Koleksiyona Ekle" butonunu kullanarak kartlarınızı burada toplayabilirsiniz.
              </p>
           </div>
         )}
      </div>
    </div>
  );
}
