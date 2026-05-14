import { LucideIcon } from "lucide-react";
import Link from "next/link";

interface CategoryCardProps {
  title: string;
  icon: LucideIcon;
  href: string;
}

export function CategoryCard({ title, icon: Icon, href }: CategoryCardProps) {
  return (
    <Link href={href} className="premium-panel premium-shadow flex flex-col items-center justify-center p-6 gap-4 hover:border-[#FF6B00] group transition-colors cursor-pointer bg-white">
       <div className="w-14 h-14 rounded-full bg-[#F5F5F7] flex items-center justify-center group-hover:bg-[#FF6B00]/10 transition-colors">
          <Icon className="w-6 h-6 text-[#111111] group-hover:text-[#FF6B00] transition-colors" />
       </div>
       <span className="font-nunito font-bold text-[#111111] text-sm text-center">
         {title}
       </span>
    </Link>
  );
}
