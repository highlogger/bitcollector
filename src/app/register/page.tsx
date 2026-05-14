"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Lock, Mail, User, Gift, CheckCircle2, AlertCircle } from "lucide-react";
import { useGlobalContext } from "@/context/GlobalContext";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { createClient } from "@/utils/supabase/client";
import { toast } from "sonner";

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const supabase = createClient();
  const [refCode, setRefCode] = useState("");
  const [refStatus, setRefStatus] = useState<"idle" | "valid" | "invalid">("idle");

  const handleRefChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.toUpperCase();
    setRefCode(val);
    if (val === "COLLECTORX12") {
      setRefStatus("valid");
    } else if (val.length > 5) {
      setRefStatus("invalid");
    } else {
      setRefStatus("idle");
    }
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !email || !password) {
      toast.error("Lütfen tüm zorunlu alanları doldurun.");
      return;
    }

    setIsLoading(true);
    
    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            username: username,
            // referral_code: refCode // Can be used by trigger later
          }
        }
      });

      if (error) {
        throw error;
      }

      toast.success("Hesabınız başarıyla oluşturuldu! Yönlendiriliyorsunuz...");
      router.push("/profile");
      router.refresh();
    } catch (error: any) {
      toast.error(error.message || "Kayıt işlemi başarısız oldu.");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <div className="flex w-full min-h-screen bg-white">
      
      {/* LEFT SIDE: VISUAL AREA */}
      <div className="hidden lg:flex w-1/2 relative bg-[#F5F5F7] items-center justify-center overflow-hidden">
         <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-[#3B82F6]/10 rounded-full blur-[150px] mix-blend-multiply pointer-events-none"></div>
         <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-[#111111]/5 rounded-full blur-[150px] mix-blend-multiply pointer-events-none"></div>

         <div className="relative z-10 flex flex-col items-center max-w-md text-center">
            <div className="relative w-64 h-80 mb-10 transform rotate-6 hover:rotate-0 transition-transform duration-700 ease-out preserve-3d group">
               <Image 
                 src="https://images.pokemontcg.io/swsh7/215_hires.png" 
                 alt="Umbreon" 
                 fill 
                 className="object-contain drop-shadow-2xl mix-blend-multiply group-hover:scale-105 transition-transform duration-700" 
                 priority
               />
               <div className="absolute inset-0 bg-gradient-to-tr from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-[24px]"></div>
            </div>
            
            <h2 className="font-nunito font-black text-4xl text-[#111111] mb-4">
               Koleksiyoner<br/>Ağına Katıl.
            </h2>
            <p className="font-inter text-[#666666] text-lg">
               Sadece doğrulanmış satıcılardan güvenle alışveriş yapın, premium ürünleri anında satın alın.
            </p>
         </div>
      </div>

      {/* RIGHT SIDE: REGISTER FORM */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 lg:p-24 relative overflow-y-auto">
         <div className="w-full max-w-md flex flex-col my-auto">
            
            <Link href="/" className="flex items-center gap-3 mb-12 w-fit">
               <div className="w-8 h-8 rounded-full bg-[#111111] border-2 border-[#EAEAEA] flex items-center justify-center overflow-hidden">
                 <div className="w-full h-1/2 bg-[#111111]"></div>
                 <div className="w-full h-1/2 bg-white"></div>
                 <div className="absolute top-1/2 left-0 w-full h-[2px] bg-[#EAEAEA] -translate-y-1/2"></div>
               </div>
               <span className="font-nunito font-black text-lg text-[#111111]">Bit Collector</span>
            </Link>

            <h1 className="font-nunito font-black text-3xl text-[#111111] mb-2">Hesap Oluştur</h1>
            <p className="font-inter text-[#666666] mb-8">Koleksiyoner maceranıza bugün başlayın.</p>

            {/* Social Logins */}
            <div className="flex gap-4 mb-8">
               <button className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-white border border-[#EAEAEA] rounded-xl font-inter font-bold text-[#111111] text-sm hover:bg-[#F5F5F7] hover:border-[#CCCCCC] transition-colors premium-shadow">
                  Google
               </button>
               <button className="flex-1 flex items-center justify-center gap-2 py-3.5 bg-white border border-[#EAEAEA] rounded-xl font-inter font-bold text-[#111111] text-sm hover:bg-[#F5F5F7] hover:border-[#CCCCCC] transition-colors premium-shadow">
                  Discord
               </button>
            </div>

            <div className="flex items-center gap-4 mb-8">
               <div className="h-[1px] flex-1 bg-[#EAEAEA]"></div>
               <span className="font-inter text-xs font-bold text-[#AAAAAA] uppercase tracking-wider">Veya E-posta ile</span>
               <div className="h-[1px] flex-1 bg-[#EAEAEA]"></div>
            </div>

            <form onSubmit={handleRegister} className="flex flex-col gap-5">
               
               {/* Username */}
               <div className="flex flex-col gap-2">
                  <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Kullanıcı Adı</label>
                  <div className="relative">
                     <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#AAAAAA]" />
                     <input 
                       type="text" 
                       value={username}
                       onChange={(e) => setUsername(e.target.value)}
                       placeholder="CollectorName" 
                       className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-2xl py-4 pl-12 pr-4 font-inter text-[#111111] focus:outline-none focus:border-[#FF6B00] focus:bg-white focus:ring-4 focus:ring-[#FF6B00]/10 transition-all"
                     />
                  </div>
               </div>

               {/* Email */}
               <div className="flex flex-col gap-2">
                  <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">E-posta Adresi</label>
                  <div className="relative">
                     <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#AAAAAA]" />
                     <input 
                       type="email" 
                       value={email}
                       onChange={(e) => setEmail(e.target.value)}
                       placeholder="ornek@email.com" 
                       className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-2xl py-4 pl-12 pr-4 font-inter text-[#111111] focus:outline-none focus:border-[#FF6B00] focus:bg-white focus:ring-4 focus:ring-[#FF6B00]/10 transition-all"
                     />
                  </div>
               </div>

               {/* Password */}
               <div className="flex flex-col gap-2">
                  <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Şifre</label>
                  <div className="relative">
                     <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#AAAAAA]" />
                     <input 
                       type="password" 
                       value={password}
                       onChange={(e) => setPassword(e.target.value)}
                       placeholder="••••••••" 
                       className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-2xl py-4 pl-12 pr-4 font-inter text-[#111111] focus:outline-none focus:border-[#FF6B00] focus:bg-white focus:ring-4 focus:ring-[#FF6B00]/10 transition-all"
                     />
                  </div>
               </div>

                {/* Optional: Favorite Pokemon */}
               <div className="flex flex-col gap-2 mt-2">
                  <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1">Favori Pokemonunuz (Opsiyonel)</label>
                  <input 
                    type="text" 
                    placeholder="Örn: Gengar, Charizard..." 
                    className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-2xl py-4 px-4 font-inter text-[#111111] focus:outline-none focus:border-[#FF6B00] focus:bg-white focus:ring-4 focus:ring-[#FF6B00]/10 transition-all"
                  />
               </div>

               {/* Referral Code */}
               <div className="flex flex-col gap-2 mt-2">
                  <label className="font-inter font-bold text-[#111111] text-xs uppercase tracking-wider ml-1 flex items-center justify-between">
                     <span>Referans Kodu (Opsiyonel)</span>
                     {refStatus === "valid" && <span className="text-[#4DAD5B] text-[10px] bg-[#4DAD5B]/10 px-2 py-0.5 rounded-full">₺10 Bonus Aktif</span>}
                     {refStatus === "invalid" && <span className="text-[#E3350D] text-[10px] bg-[#E3350D]/10 px-2 py-0.5 rounded-full">Geçersiz Kod</span>}
                  </label>
                  <div className="relative">
                     <Gift className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#AAAAAA]" />
                     <input 
                       type="text" 
                       value={refCode}
                       onChange={handleRefChange}
                       placeholder="COLLECTORX12" 
                       className="w-full bg-[#F5F5F7] border border-[#EAEAEA] rounded-2xl py-4 pl-12 pr-12 font-inter text-[#111111] focus:outline-none focus:border-[#FF6B00] focus:bg-white focus:ring-4 focus:ring-[#FF6B00]/10 transition-all uppercase"
                     />
                     {refStatus === "valid" && <CheckCircle2 className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#4DAD5B]" />}
                     {refStatus === "invalid" && <AlertCircle className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#E3350D]" />}
                  </div>
               </div>

               {/* TOS */}
               <div className="flex items-start gap-3 mt-2">
                  <input type="checkbox" id="tos" className="w-4 h-4 mt-0.5 rounded border-[#EAEAEA] text-[#FF6B00] focus:ring-[#FF6B00]" />
                  <label htmlFor="tos" className="font-inter text-sm text-[#666666] leading-relaxed">
                     <Link href="#" className="font-bold text-[#111111] hover:underline">Kullanım Şartları</Link> ve <Link href="#" className="font-bold text-[#111111] hover:underline">Gizlilik Politikasını</Link> okudum ve kabul ediyorum.
                  </label>
               </div>

               <button type="submit" disabled={isLoading} className="w-full bg-[#111111] text-white hover:bg-[#FF6B00] py-4 rounded-full font-nunito font-bold text-lg transition-all premium-shadow flex items-center justify-center gap-2 group mt-4 disabled:opacity-50 disabled:cursor-not-allowed">
                  {isLoading ? "Hesap Oluşturuluyor..." : "Hesap Oluştur"}
                  {!isLoading && <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />}
               </button>
            </form>

            <p className="font-inter text-center text-[#666666] mt-10">
               Zaten hesabınız var mı? <Link href="/login" className="font-bold text-[#111111] hover:text-[#FF6B00] transition-colors">Giriş Yap</Link>
            </p>

         </div>
      </div>

    </div>
  );
}
