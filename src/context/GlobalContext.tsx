"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "sonner";

// Define generic types
export interface User {
  id: string;
  username: string;
  email: string;
  level: number;
  balance: number;
  pendingBonus?: number;
  phoneVerified?: boolean;
  referralCode?: string;
  referralStats?: {
    totalInvited: number;
    earned: number;
    pending: number;
  };
}

export interface CartItem {
  id: string;
  name: string;
  price: string;
  image: string;
  quantity: number;
}

// --- NEW: Collection Types ---
export interface CollectionItem {
  id: string; // Unique ID for the item in the collection
  productId: string;
  name: string;
  price: string;
  image: string;
  grade?: string;
  addedAt: string;
  estimatedValue?: number; // Simulated estimated value
}

export type CollectionType = "Vintage" | "Graded" | "Sealed" | "Personal" | "Mixed";

export interface Collection {
  id: string;
  name: string;
  description: string;
  type: CollectionType;
  coverImage: string; // Keeping field for compatibility but it will be ignored in minimal UI
  isPublic: boolean;
  items: CollectionItem[];
  updatedAt: string;
}

interface GlobalContextType {
  // Auth
  user: User | null;
  isAuthLoading: boolean;
  login: (userData: User) => void;
  logout: () => void;
  verifyPhone: (code: string) => void;
  
  // Cart
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (id: string) => void;
  updateCartQuantity: (id: string, newQuantity: number) => void;
  clearCart: () => void;
  cartTotal: number;
  
  // Cart Drawer
  isCartOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  
  // Favorites
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;

  // Collections
  collections: Collection[];
  createCollection: (name: string, description: string, type: CollectionType) => void;
  addToCollection: (collectionId: string, productData: any) => void;
  removeFromCollection: (collectionId: string, itemId: string) => void;
  
  // Modals
  isCollectionModalOpen: boolean;
  selectedProductForCollection: any | null;
  openCollectionModal: (productData: any) => void;
  closeCollectionModal: () => void;

  isCreateBinderModalOpen: boolean;
  openCreateBinderModal: () => void;
  closeCreateBinderModal: () => void;
}

const GlobalContext = createContext<GlobalContextType | undefined>(undefined);

import { useRouter } from "next/navigation";
import { createClient } from "@/utils/supabase/client";

export function GlobalProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  const [user, setUser] = useState<User | null>(null);
  const [isAuthLoading, setIsAuthLoading] = useState(true);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [collections, setCollections] = useState<Collection[]>([]);
  
  // Collection Modal State
  const [isCollectionModalOpen, setIsCollectionModalOpen] = useState(false);
  const [selectedProductForCollection, setSelectedProductForCollection] = useState<any | null>(null);

  // Create Binder Modal State
  const [isCreateBinderModalOpen, setIsCreateBinderModalOpen] = useState(false);

  // Cart Drawer State
  const [isCartOpen, setIsCartOpen] = useState(false);

  const supabase = createClient();

  // Supabase Auth Integration
  useEffect(() => {
    const initAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) {
          // Temporarily mock the user profile data using session data
          // In Phase 2, we will fetch this from the 'profiles' table
          setUser({
            id: session.user.id,
            username: session.user.user_metadata?.username || session.user.email?.split('@')[0] || "Collector",
            email: session.user.email || "",
            level: 1,
            balance: 0,
            phoneVerified: false,
            pendingBonus: 0
          });
        }
      } catch (error) {
        console.error("Auth init error", error);
      } finally {
        setIsAuthLoading(false);
      }
    };

    initAuth();

    const { data: authListener } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        setUser({
          id: session.user.id,
          username: session.user.user_metadata?.username || session.user.email?.split('@')[0] || "Collector",
          email: session.user.email || "",
          level: 1,
          balance: 0,
          phoneVerified: false,
          pendingBonus: 0
        });
      } else {
        setUser(null);
      }
    });

    return () => {
      authListener.subscription.unsubscribe();
    };
  }, []);

  // Load local data (Cart, Collections, Favorites) on mount
  useEffect(() => {
    const storedFavorites = localStorage.getItem("bc_favorites");
    const storedCollections = localStorage.getItem("bc_collections");
    
    if (storedFavorites) setFavorites(JSON.parse(storedFavorites));
    
    if (storedCollections) {
      setCollections(JSON.parse(storedCollections));
    } else {
      // Create a default collection with DEMO data
      const demoCollections: Collection[] = [
        {
          id: "demo-col-1",
          name: "PSA 10 Hedeflerim",
          description: "Sadece kusursuz durumda olan graded kartlar.",
          type: "Graded",
          coverImage: "",
          isPublic: true,
          items: [
            { id: "item-1", productId: "umbreon-vmax-1", name: "Umbreon VMAX", price: "₺42.500", image: "https://images.pokemontcg.io/swsh7/215_hires.png", grade: "PSA 10", addedAt: new Date().toISOString(), estimatedValue: 42500 },
            { id: "item-2", productId: "rayquaza-vmax-1", name: "Rayquaza VMAX", price: "₺18.400", image: "https://images.pokemontcg.io/swsh7/218_hires.png", grade: "PSA 9", addedAt: new Date().toISOString(), estimatedValue: 18400 }
          ],
          updatedAt: new Date().toISOString()
        },
        {
          id: "demo-col-2",
          name: "Vintage Base Set",
          description: "Nostalji! Eski jenerasyon temiz kartlar.",
          type: "Vintage",
          coverImage: "",
          isPublic: false,
          items: [
            { id: "item-3", productId: "charizard-base-1", name: "Charizard Holographic", price: "₺45.200", image: "https://images.pokemontcg.io/base1/4_hires.png", grade: "PSA 9", addedAt: new Date().toISOString(), estimatedValue: 45200 }
          ],
          updatedAt: new Date().toISOString()
        },
        {
          id: "demo-col-3",
          name: "Sealed Investments",
          description: "Açılmamış kutular, uzun vadeli yatırım.",
          type: "Sealed",
          coverImage: "",
          isPublic: false,
          items: [],
          updatedAt: new Date().toISOString()
        }
      ];
      setCollections(demoCollections);
      // We don't save demo data to local storage unless they login or we just let it be initial state
    }
  }, []);

  // --- Auth Actions ---
  // The login and logout are now handled directly by Supabase in the respective pages,
  // but we keep these wrapper functions to maintain compatibility with the UI.
  const login = (userData: User) => {
    setUser(userData);
  };

  const logout = async () => {
    try {
      await supabase.auth.signOut();
      setUser(null);
      toast.info("Çıkış yapıldı.");
      router.push("/");
    } catch (error) {
      toast.error("Çıkış yapılırken bir hata oluştu.");
    }
  };

  const verifyPhone = (code: string) => {
    if (!user) return;
    
    // Simulate API call for phone verification
    if (code === "123456") {
      const bonusAmount = user.pendingBonus || 0;
      
      const updatedUser = { 
        ...user, 
        phoneVerified: true,
        balance: user.balance + bonusAmount,
        pendingBonus: 0
      };
      
      setUser(updatedUser);
      localStorage.setItem("bc_user", JSON.stringify(updatedUser));
      
      toast.success("Telefon başarıyla doğrulandı!");
      if (bonusAmount > 0) {
        toast.success(`₺${bonusAmount} referans bonusu bakiyenize eklendi!`);
      }
    } else {
      toast.error("Hatalı doğrulama kodu.");
    }
  };

  // --- Cart Actions ---
  const addToCart = (item: CartItem) => {
    setCart((prev) => {
      const existing = prev.find(i => i.id === item.id);
      if (existing) {
        toast.success("Sepetteki ürün güncellendi.");
        return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      toast.success("Ürün sepete eklendi!");
      return [...prev, item];
    });
    // Optional: open cart when item is added
    // setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(i => i.id !== id));
    toast.info("Ürün sepetten çıkarıldı.");
  };

  const updateCartQuantity = (id: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: newQuantity } : i));
  };

  const clearCart = () => {
    setCart([]);
  };

  const openCart = () => setIsCartOpen(true);
  const closeCart = () => setIsCartOpen(false);

  const cartTotal = cart.reduce((total, item) => {
    // Basic string parse for mock data (₺45.200 -> 45200)
    const numericPrice = parseInt(item.price.replace(/\D/g, ""));
    return total + (numericPrice * item.quantity);
  }, 0);

  // --- Favorite Actions ---
  const toggleFavorite = (id: string) => {
    if (!user) {
      toast.error("Favorilere eklemek için giriş yapmalısınız.");
      router.push("/login");
      return;
    }

    setFavorites(prev => {
      const isFav = prev.includes(id);
      const newFavs = isFav ? prev.filter(f => f !== id) : [...prev, id];
      
      localStorage.setItem("bc_favorites", JSON.stringify(newFavs));
      
      if (isFav) {
        toast.info("Favorilerden çıkarıldı.");
      } else {
        toast.success("Favorilere eklendi!");
      }
      
      return newFavs;
    });
  };

  const isFavorite = (id: string) => favorites.includes(id);

  // --- Collection Modal Actions ---
  const openCollectionModal = (productData: any) => {
    if (!user) {
      toast.error("Koleksiyon oluşturmak için giriş yapmalısınız.");
      router.push("/login");
      return;
    }
    setSelectedProductForCollection(productData);
    setIsCollectionModalOpen(true);
  };

  const closeCollectionModal = () => {
    setIsCollectionModalOpen(false);
    setTimeout(() => setSelectedProductForCollection(null), 300); // clear after animation
  };

  const openCreateBinderModal = () => {
    if (!user) {
      toast.error("Koleksiyon oluşturmak için giriş yapmalısınız.");
      router.push("/login");
      return;
    }
    setIsCreateBinderModalOpen(true);
  };

  const closeCreateBinderModal = () => setIsCreateBinderModalOpen(false);

  // --- Collection Logic ---
  const createCollection = (name: string, description: string, type: CollectionType) => {
    const newCollection: Collection = {
      id: "col-" + Date.now().toString(),
      name,
      description,
      type,
      coverImage: "", // Deprecated
      isPublic: false,
      items: [],
      updatedAt: new Date().toISOString()
    };
    const updated = [...collections, newCollection];
    setCollections(updated);
    localStorage.setItem("bc_collections", JSON.stringify(updated));
    toast.success(`"${name}" adlı binder oluşturuldu!`);
    closeCreateBinderModal();
  };

  const addToCollection = (collectionId: string, productData: any) => {
    const updated = collections.map(col => {
      if (col.id === collectionId) {
        const newItem: CollectionItem = {
          id: "item-" + Date.now().toString(),
          productId: productData.id || "unknown",
          name: productData.name,
          price: productData.price || "₺0",
          image: productData.image || productData.images?.[0] || "",
          grade: productData.grade || productData.condition || "Raw",
          addedAt: new Date().toISOString()
        };
        // Update cover image if it's empty or default
        const newCover = col.items.length === 0 ? newItem.image : col.coverImage;
        return { 
          ...col, 
          coverImage: newCover,
          items: [...col.items, newItem], 
          updatedAt: new Date().toISOString() 
        };
      }
      return col;
    });
    setCollections(updated);
    localStorage.setItem("bc_collections", JSON.stringify(updated));
    toast.success("Koleksiyona eklendi!");
    closeCollectionModal();
  };

  const removeFromCollection = (collectionId: string, itemId: string) => {
    const updated = collections.map(col => {
      if (col.id === collectionId) {
        return {
          ...col,
          items: col.items.filter(item => item.id !== itemId),
          updatedAt: new Date().toISOString()
        };
      }
      return col;
    });
    setCollections(updated);
    localStorage.setItem("bc_collections", JSON.stringify(updated));
    toast.info("Ürün koleksiyondan silindi.");
  };

  return (
    <GlobalContext.Provider value={{
      user, isAuthLoading, login, logout, verifyPhone,
      cart, addToCart, removeFromCart, updateCartQuantity, clearCart, cartTotal,
      isCartOpen, openCart, closeCart,
      favorites, toggleFavorite, isFavorite,
      collections, createCollection, addToCollection, removeFromCollection,
      isCollectionModalOpen, selectedProductForCollection, openCollectionModal, closeCollectionModal,
      isCreateBinderModalOpen, openCreateBinderModal, closeCreateBinderModal
    }}>
      {children}
    </GlobalContext.Provider>
  );
}

export function useGlobalContext() {
  const context = useContext(GlobalContext);
  if (context === undefined) {
    throw new Error("useGlobalContext must be used within a GlobalProvider");
  }
  return context;
}
