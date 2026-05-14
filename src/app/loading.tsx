export default function Loading() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center min-h-[60vh] w-full bg-[#FAFAFA]">
      <div className="relative w-16 h-16 animate-bounce">
         {/* Minimal Pokeball Spinner */}
         <div className="absolute inset-0 rounded-full border-4 border-[#EAEAEA]"></div>
         <div className="absolute inset-0 rounded-full border-4 border-[#FF6B00] border-t-transparent animate-spin"></div>
         <div className="absolute top-1/2 left-1/2 w-4 h-4 bg-[#FF6B00] rounded-full -translate-x-1/2 -translate-y-1/2"></div>
      </div>
      <p className="mt-4 font-nunito font-bold text-sm text-[#666666] tracking-wider animate-pulse">
        Yükleniyor...
      </p>
    </div>
  );
}
