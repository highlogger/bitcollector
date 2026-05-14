import type { Metadata } from "next";
import { Inter, Nunito } from "next/font/google";
import "./globals.css";
import { HudNav } from "@/components/nav/HudNav";

import { CollectionModal } from "@/components/modals/CollectionModal";
import { CreateBinderModal } from "@/components/modals/CreateBinderModal";
import { CartDrawer } from "@/components/modals/CartDrawer";
import { GlobalProvider } from "@/context/GlobalContext";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const nunito = Nunito({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800", "900"], variable: "--font-nunito" });

export const metadata: Metadata = {
  title: "Bit Collector | Modern Pokemon TCG Marketplace",
  description: "A premium Pokemon collector universe to buy and sell TCG products.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${nunito.variable} antialiased min-h-screen flex flex-col relative bg-[#FAFAFA]`}>
        <GlobalProvider>
          <div className="flex flex-col min-h-screen bg-[#FAFAFA]">
            <HudNav />
            <main className="flex-1 w-full pt-20">
              {children}
            </main>
          </div>

          <CollectionModal />
          <CreateBinderModal />
          <CartDrawer />
          <Toaster position="bottom-right" toastOptions={{ 
            style: { 
              background: '#111111', 
              color: 'white', 
              border: '1px solid #333',
              borderRadius: '16px'
            } 
          }} />
        </GlobalProvider>
      </body>
    </html>
  );
}
