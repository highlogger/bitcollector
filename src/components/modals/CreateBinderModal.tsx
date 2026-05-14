"use client";

import { useGlobalContext, CollectionType } from "@/context/GlobalContext";
import { X, ShieldCheck, Box, Tag, FolderHeart, LayoutGrid } from "lucide-react";
import { useState } from "react";
import clsx from "clsx";

const TYPE_OPTIONS: { id: CollectionType, label: string, icon: any, desc: string }[] = [
  { id: "Graded", label: "Graded", icon: ShieldCheck, desc: "PSA, BGS vb. derecelendirilmiş kartlar." },
  { id: "Vintage", label: "Vintage", icon: FolderHeart, desc: "Eski jenerasyon ve nostaljik kartlar." },
  { id: "Sealed", label: "Sealed", icon: Box, desc: "Açılmamış kapalı kutu ürünler." },
  { id: "Personal", label: "Personal", icon: Tag, desc: "Kişisel favorileriniz ve özel kartlarınız." },
  { id: "Mixed", label: "Mixed", icon: LayoutGrid, desc: "Karışık türde ürünleri içeren genel klasör." },
];

export function CreateBinderModal() {
  const { isCreateBinderModalOpen, closeCreateBinderModal, createCollection } = useGlobalContext();

  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [type, setType] = useState<CollectionType>("Mixed");

  if (!isCreateBinderModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    createCollection(name, desc, type);
    // Modal will close inside createCollection logic
    setName("");
    setDesc("");
    setType("Mixed");
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={closeCreateBinderModal}
      ></div>
      
      <div className="relative bg-white rounded-[32px] w-full max-w-[500px] flex flex-col premium-shadow animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#EAEAEA]">
          <h2 className="font-nunito font-black text-2xl text-[#111111]">Yeni Binder</h2>
          <button 
            onClick={closeCreateBinderModal}
            className="w-10 h-10 rounded-full bg-[#F5F5F7] flex items-center justify-center text-[#666666] hover:bg-[#EAEAEA] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 max-h-[85vh]">
           <form onSubmit={handleSubmit} className="flex flex-col gap-6">
              
              {/* Binder Info */}
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="font-inter font-bold text-sm text-[#111111]">Koleksiyon Adı</label>
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Örn: PSA 10 Yatırımlık" 
                    className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl px-4 py-3 font-inter text-[#111111] focus:outline-none focus:border-[#FF6B00]"
                    autoFocus
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-inter font-bold text-sm text-[#111111]">Açıklama (Opsiyonel)</label>
                  <textarea 
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder="Bu klasördeki ürünlerin genel amacı..." 
                    className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl px-4 py-3 font-inter text-[#111111] focus:outline-none focus:border-[#FF6B00] min-h-[80px] resize-none"
                  />
                </div>
              </div>

              {/* Type Selection */}
              <div className="flex flex-col gap-2">
                 <label className="font-inter font-bold text-sm text-[#111111] mb-1">Klasör Tipi</label>
                 <div className="flex flex-col gap-2">
                   {TYPE_OPTIONS.map((opt) => (
                     <button
                       key={opt.id}
                       type="button"
                       onClick={() => setType(opt.id)}
                       className={clsx(
                         "flex items-center gap-4 p-3 rounded-2xl border transition-all text-left",
                         type === opt.id 
                           ? "bg-[#FF6B00]/5 border-[#FF6B00]" 
                           : "bg-white border-[#EAEAEA] hover:border-[#CCCCCC]"
                       )}
                     >
                       <div className={clsx(
                         "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors",
                         type === opt.id ? "bg-[#FF6B00] text-white" : "bg-[#F5F5F7] text-[#666666]"
                       )}>
                         <opt.icon className="w-5 h-5" />
                       </div>
                       <div className="flex flex-col flex-1">
                         <span className={clsx("font-nunito font-bold", type === opt.id ? "text-[#FF6B00]" : "text-[#111111]")}>{opt.label}</span>
                         <span className="font-inter text-xs text-[#666666]">{opt.desc}</span>
                       </div>
                     </button>
                   ))}
                 </div>
              </div>
              
              {/* Actions */}
              <div className="flex gap-3 mt-4 pt-4 border-t border-[#EAEAEA]">
                 <button 
                   type="button" 
                   onClick={closeCreateBinderModal}
                   className="flex-1 bg-[#F5F5F7] text-[#111111] font-nunito font-bold py-3.5 rounded-full hover:bg-[#EAEAEA] transition-colors"
                 >
                   İptal
                 </button>
                 <button 
                   type="submit"
                   className="flex-1 bg-[#111111] text-white font-nunito font-bold py-3.5 rounded-full premium-shadow disabled:opacity-50 hover:bg-[#FF6B00] transition-colors"
                   disabled={!name.trim()}
                 >
                   Koleksiyon Oluştur
                 </button>
              </div>
           </form>
        </div>
      </div>
    </div>
  );
}
