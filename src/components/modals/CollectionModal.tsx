"use client";

import { useGlobalContext } from "@/context/GlobalContext";
import { X, Plus, Image as ImageIcon, FolderHeart } from "lucide-react";
import { useState } from "react";
import Image from "next/image";

export function CollectionModal() {
  const { 
    isCollectionModalOpen, 
    closeCollectionModal, 
    selectedProductForCollection,
    collections,
    addToCollection,
    createCollection
  } = useGlobalContext();

  const [isCreating, setIsCreating] = useState(false);
  const [newColName, setNewColName] = useState("");
  const [newColDesc, setNewColDesc] = useState("");

  if (!isCollectionModalOpen || !selectedProductForCollection) return null;

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColName.trim()) return;
    
    // Create the collection, use the current product's image as default cover
    createCollection(
      newColName, 
      newColDesc, 
      selectedProductForCollection.image || selectedProductForCollection.images?.[0] || ""
    );
    
    setIsCreating(false);
    setNewColName("");
    setNewColDesc("");
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={closeCollectionModal}
      ></div>
      
      <div className="relative bg-white rounded-[32px] w-full max-w-[500px] max-h-[85vh] overflow-hidden flex flex-col premium-shadow animate-in fade-in zoom-in-95 duration-200">
        
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-[#EAEAEA]">
          <h2 className="font-nunito font-black text-2xl text-[#111111]">Koleksiyona Ekle</h2>
          <button 
            onClick={closeCollectionModal}
            className="w-10 h-10 rounded-full bg-[#F5F5F7] flex items-center justify-center text-[#666666] hover:bg-[#EAEAEA] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
           {/* Product Preview */}
           <div className="flex items-center gap-4 bg-[#F5F5F7] p-4 rounded-2xl mb-6">
             <div className="w-16 h-16 bg-white rounded-xl border border-[#EAEAEA] flex items-center justify-center relative overflow-hidden shrink-0">
               <Image 
                 src={selectedProductForCollection.image || selectedProductForCollection.images?.[0] || ""} 
                 alt={selectedProductForCollection.name}
                 fill
                 className="object-contain p-2 mix-blend-multiply"
               />
             </div>
             <div>
                <h3 className="font-nunito font-bold text-[#111111] leading-tight line-clamp-1">{selectedProductForCollection.name}</h3>
                <p className="font-inter text-[#666666] text-sm">{selectedProductForCollection.price || "Fiyat Belirtilmemiş"}</p>
             </div>
           </div>

           {isCreating ? (
             <form onSubmit={handleCreate} className="flex flex-col gap-4 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="flex flex-col gap-1.5">
                  <label className="font-inter font-bold text-sm text-[#111111]">Koleksiyon Adı</label>
                  <input 
                    type="text" 
                    value={newColName}
                    onChange={(e) => setNewColName(e.target.value)}
                    placeholder="Örn: PSA 10 Klasörüm" 
                    className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl px-4 py-3 font-inter text-[#111111] focus:outline-none focus:border-[#FF6B00]"
                    autoFocus
                  />
                </div>
                <div className="flex flex-col gap-1.5">
                  <label className="font-inter font-bold text-sm text-[#111111]">Açıklama (Opsiyonel)</label>
                  <textarea 
                    value={newColDesc}
                    onChange={(e) => setNewColDesc(e.target.value)}
                    placeholder="Koleksiyonunuz hakkında kısa bir not..." 
                    className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-xl px-4 py-3 font-inter text-[#111111] focus:outline-none focus:border-[#FF6B00] min-h-[100px] resize-none"
                  />
                </div>
                
                <div className="flex gap-3 mt-2">
                   <button 
                     type="button" 
                     onClick={() => setIsCreating(false)}
                     className="flex-1 bg-[#F5F5F7] text-[#111111] font-nunito font-bold py-3.5 rounded-full hover:bg-[#EAEAEA] transition-colors"
                   >
                     İptal
                   </button>
                   <button 
                     type="submit"
                     className="flex-1 bg-[#111111] text-white font-nunito font-bold py-3.5 rounded-full premium-shadow disabled:opacity-50"
                     disabled={!newColName.trim()}
                   >
                     Oluştur
                   </button>
                </div>
             </form>
           ) : (
             <div className="flex flex-col gap-3 animate-in fade-in slide-in-from-left-4 duration-300">
               <button 
                 onClick={() => setIsCreating(true)}
                 className="flex items-center gap-3 w-full p-4 border-2 border-dashed border-[#CCCCCC] hover:border-[#FF6B00] hover:bg-[#FF6B00]/5 rounded-2xl transition-all group"
               >
                 <div className="w-12 h-12 rounded-full bg-[#F5F5F7] group-hover:bg-white flex items-center justify-center text-[#666666] group-hover:text-[#FF6B00] transition-colors">
                   <Plus className="w-6 h-6" />
                 </div>
                 <span className="font-nunito font-bold text-[#111111] group-hover:text-[#FF6B00]">Yeni Koleksiyon Oluştur</span>
               </button>

               <div className="flex flex-col gap-2 mt-2">
                 <h4 className="font-inter font-bold text-xs uppercase tracking-wider text-[#AAAAAA] mb-1">Mevcut Koleksiyonlar</h4>
                 {collections.length === 0 ? (
                    <div className="text-center py-6">
                      <FolderHeart className="w-12 h-12 text-[#EAEAEA] mx-auto mb-2" />
                      <p className="font-inter text-[#AAAAAA] text-sm">Henüz koleksiyonunuz yok.</p>
                    </div>
                 ) : (
                   collections.map(col => (
                     <button 
                       key={col.id}
                       onClick={() => addToCollection(col.id, selectedProductForCollection)}
                       className="flex items-center gap-4 w-full p-3 bg-white border border-[#EAEAEA] hover:border-[#111111] rounded-2xl transition-colors text-left"
                     >
                       <div className="w-12 h-12 rounded-xl bg-[#F5F5F7] overflow-hidden relative shrink-0 flex items-center justify-center border border-[#EAEAEA]">
                          {col.coverImage ? (
                            <Image src={col.coverImage} alt={col.name} fill className="object-cover" />
                          ) : (
                            <ImageIcon className="w-5 h-5 text-[#AAAAAA]" />
                          )}
                       </div>
                       <div className="flex flex-col flex-1">
                         <span className="font-nunito font-bold text-[#111111]">{col.name}</span>
                         <span className="font-inter text-xs text-[#666666]">{col.items.length} Kart</span>
                       </div>
                     </button>
                   ))
                 )}
               </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
}
