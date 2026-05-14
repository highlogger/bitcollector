"use client";

import { useGlobalContext } from "@/context/GlobalContext";
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";
import clsx from "clsx";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function CartDrawer() {
  const router = useRouter();
  const { isCartOpen, closeCart, cart, removeFromCart, updateCartQuantity, clearCart, cartTotal, user } = useGlobalContext();

  // Prevent scrolling when drawer is open
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isCartOpen]);

  if (!isCartOpen) return null;

  const handleCheckout = () => {
    if (!user) {
      toast.error("Ödemeye geçmek için giriş yapmalısınız.");
      return;
    }
    
    if (cart.length === 0) return;

    closeCart();
    router.push("/checkout");
  };

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity"
        onClick={closeCart}
      ></div>
      
      {/* Drawer */}
      <div className="relative w-full max-w-md bg-[#FAFAFA] h-full flex flex-col premium-shadow animate-in slide-in-from-right duration-300">
         
         {/* Header */}
         <div className="flex items-center justify-between p-6 bg-white border-b border-[#EAEAEA]">
            <div className="flex items-center gap-3">
               <div className="w-10 h-10 rounded-full bg-[#F5F5F7] flex items-center justify-center text-[#111111]">
                 <ShoppingBag className="w-5 h-5" />
               </div>
               <h2 className="font-nunito font-black text-2xl text-[#111111]">Sepetim</h2>
               {cart.length > 0 && (
                 <span className="bg-[#111111] text-white text-xs font-bold px-2 py-0.5 rounded-full ml-1">
                   {cart.length}
                 </span>
               )}
            </div>
            <button 
              onClick={closeCart}
              className="w-10 h-10 rounded-full bg-[#F5F5F7] flex items-center justify-center text-[#666666] hover:bg-[#EAEAEA] hover:text-[#111111] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
         </div>

         {/* Cart Items */}
         <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-4">
            {cart.length === 0 ? (
               <div className="flex flex-col items-center justify-center h-full text-center opacity-50">
                  <ShoppingBag className="w-16 h-16 text-[#AAAAAA] mb-4" />
                  <p className="font-nunito font-bold text-xl text-[#111111] mb-2">Sepetiniz Boş</p>
                  <p className="font-inter text-sm text-[#666666] max-w-[250px]">
                    Marketplace'teki eşsiz kartları keşfetmeye başlayabilirsiniz.
                  </p>
               </div>
            ) : (
               cart.map((item) => (
                 <div key={item.id} className="flex gap-4 bg-white p-4 rounded-2xl border border-[#EAEAEA] premium-shadow group">
                    <div className="w-20 h-24 bg-[#F5F5F7] rounded-xl flex items-center justify-center relative shrink-0 p-2 border border-[#EAEAEA]">
                       <Image 
                         src={item.image} 
                         alt={item.name} 
                         fill 
                         className="object-contain p-2 mix-blend-multiply drop-shadow-sm"
                       />
                    </div>
                    <div className="flex flex-col flex-1">
                       <div className="flex justify-between items-start mb-1">
                          <h4 className="font-nunito font-bold text-[#111111] text-sm line-clamp-2 pr-4">{item.name}</h4>
                          <button 
                            onClick={() => removeFromCart(item.id)}
                            className="text-[#AAAAAA] hover:text-[#E3350D] transition-colors p-1 -mr-2"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                       </div>
                       <span className="font-nunito font-black text-[#111111] mb-auto">{item.price}</span>
                       
                       <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center bg-[#F5F5F7] rounded-lg p-1 border border-[#EAEAEA]">
                             <button 
                               onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                               disabled={item.quantity <= 1}
                               className="w-6 h-6 flex items-center justify-center text-[#666666] hover:bg-white hover:text-[#111111] rounded-md disabled:opacity-50 transition-colors"
                             >
                               <Minus className="w-3 h-3" />
                             </button>
                             <span className="w-8 text-center font-inter font-bold text-xs text-[#111111]">
                               {item.quantity}
                             </span>
                             <button 
                               onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                               className="w-6 h-6 flex items-center justify-center text-[#666666] hover:bg-white hover:text-[#111111] rounded-md transition-colors"
                             >
                               <Plus className="w-3 h-3" />
                             </button>
                          </div>
                       </div>
                    </div>
                 </div>
               ))
            )}
         </div>

         {/* Footer / Checkout */}
         {cart.length > 0 && (
           <div className="bg-white p-6 border-t border-[#EAEAEA]">
              <div className="flex items-center justify-between mb-4">
                 <span className="font-inter font-bold text-[#AAAAAA] uppercase tracking-wider text-xs">Toplam Tutar</span>
                 <span className="font-nunito font-black text-2xl text-[#111111]">₺{cartTotal.toLocaleString('tr-TR')}</span>
              </div>
              <button 
                onClick={handleCheckout}
                className="w-full bg-[#111111] hover:bg-[#FF6B00] text-white py-4 rounded-xl font-nunito font-bold text-lg transition-colors premium-shadow flex items-center justify-center gap-2"
              >
                 Ödemeye Geç
              </button>
           </div>
         )}

      </div>
    </div>
  );
}
