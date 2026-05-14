"use client";

import { PokemonCard } from "@/components/cards/PokemonCard";
import { Search, ChevronDown, Check, X, SlidersHorizontal } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";

// --- DUMMY DATA ---
const DEMO_CARDS = [
  { id: "charizard-base-1", name: "Charizard", set: "Base Set", price: "$320,000", rarity: "Holo Rare" as const, grade: "PSA 10", image: "https://images.pokemontcg.io/base1/4_hires.png", energyType: "Fire" as const, language: "İngilizce", type: "Single Card" },
  { id: "umbreon-vmax-1", name: "Umbreon VMAX", set: "Evolving Skies", price: "$850.00", rarity: "Secret Rare" as const, grade: "BGS 9.5", image: "https://images.pokemontcg.io/swsh7/215_hires.png", energyType: "Psychic" as const, language: "İngilizce", type: "Single Card" },
  { id: "crown-zenith-etb-1", name: "Crown Zenith ETB", set: "Sword & Shield", price: "$55.00", rarity: "Sealed Product" as const, image: "https://images.unsplash.com/photo-1640578631165-4f38f7f90f23?q=80&w=400&auto=format&fit=crop", energyType: "Colorless" as const, language: "İngilizce", type: "Elite Trainer Box (ETB)" },
  { id: "lugia-v-1", name: "Lugia V", set: "Silver Tempest", price: "$180.25", rarity: "Secret Rare" as const, grade: "CGC 10", image: "https://images.pokemontcg.io/swsh12/186_hires.png", energyType: "Colorless" as const, language: "İngilizce", type: "Single Card" },
  { id: "rayquaza-vmax-1", name: "Rayquaza VMAX", set: "Evolving Skies", price: "$240.00", rarity: "Secret Rare" as const, grade: "PSA 9", image: "https://images.pokemontcg.io/swsh7/218_hires.png", energyType: "Colorless" as const, language: "İngilizce", type: "Single Card" },
  { id: "mewtwo-gx-1", name: "Mewtwo GX", set: "Shining Legends", price: "$120.00", rarity: "Ultra Rare" as const, grade: "PSA 10", image: "https://images.pokemontcg.io/sm35/78_hires.png", energyType: "Psychic" as const, language: "Japonca", type: "Single Card" },
  { id: "151-bb-1", name: "151 Booster Bundle", set: "151", price: "$45.00", rarity: "Sealed Product" as const, image: "https://images.unsplash.com/photo-1613771404784-3a5686aa2be3?q=80&w=400&auto=format&fit=crop", energyType: "Colorless" as const, language: "Japonca", type: "Sealed Product" },
  { id: "pikachu-vmax-1", name: "Pikachu VMAX", set: "Vivid Voltage", price: "$150.00", rarity: "Secret Rare" as const, grade: "PSA 10", image: "https://images.pokemontcg.io/swsh4/188_hires.png", energyType: "Electric" as const, language: "İngilizce", type: "Single Card" },
  { id: "giratina-v-1", name: "Giratina V", set: "Lost Origin", price: "$290.00", rarity: "Ultra Rare" as const, grade: "PSA 10", image: "https://images.pokemontcg.io/swsh11/186_hires.png", energyType: "Psychic" as const, language: "İngilizce", type: "Single Card" },
  { id: "gyarados-gx-1", name: "Gyarados GX", set: "Crimson Invasion", price: "$18.00", rarity: "Ultra Rare" as const, image: "https://images.pokemontcg.io/sm4/114_hires.png", energyType: "Water" as const, language: "İngilizce", type: "Single Card" },
];

const TCG_SETS = [
  { era: "Scarlet & Violet", sets: ["Base Set", "Paldea Evolved", "Obsidian Flames", "Paradox Rift", "Temporal Forces", "Twilight Masquerade", "Shrouded Fable"] },
  { era: "Sword & Shield", sets: ["Base Set", "Rebel Clash", "Darkness Ablaze", "Vivid Voltage", "Battle Styles", "Chilling Reign", "Evolving Skies", "Brilliant Stars", "Lost Origin", "Silver Tempest", "Crown Zenith"] },
  { era: "Sun & Moon", sets: ["Cosmic Eclipse", "Unified Minds", "Team Up", "Hidden Fates"] },
  { era: "XY", sets: ["Evolutions", "Flashfire", "Ancient Origins"] },
  { era: "Vintage / Classic", sets: ["Base Set", "Jungle", "Fossil", "Team Rocket", "Gym Heroes", "Neo Genesis", "Legendary Collection"] },
  { era: "Japanese Exclusive", sets: ["VSTAR Universe", "151", "Tag Team GX", "Dream League"] },
];

const LANGUAGES = ["İngilizce", "Japonca", "Korece", "Çince"];
const PRODUCT_TYPES = ["Single Card", "Sealed Product", "Graded Card", "Booster Box", "Elite Trainer Box (ETB)"];
const SORT_OPTIONS = ["En Yeni", "Fiyat: Düşükten Yükseğe", "Fiyat: Yüksekten Düşüğe", "Süresi Bitmek Üzere", "En Popüler"];

// --- CUSTOM HOOK ---
function useOnClickOutside(ref: any, handler: () => void) {
  useEffect(() => {
    const listener = (event: any) => {
      if (!ref.current || ref.current.contains(event.target)) return;
      handler();
    };
    document.addEventListener("mousedown", listener);
    return () => document.removeEventListener("mousedown", listener);
  }, [ref, handler]);
}

// --- DROPDOWN COMPONENTS ---
function GenericDropdown({ title, options, selected, onSelect, isMulti = true }: any) {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  useOnClickOutside(ref, () => setIsOpen(false));

  const hasSelection = isMulti ? selected.length > 0 : !!selected;

  return (
    <div className="relative" ref={ref}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={clsx(
          "flex items-center gap-2 px-4 py-2 rounded-full font-inter text-xs transition-colors border",
          hasSelection 
            ? "bg-[#111111] text-white border-[#111111] premium-shadow" 
            : "bg-white text-[#111111] border-[#EAEAEA] hover:border-[#CCCCCC]"
        )}
      >
        {title} {isMulti && selected.length > 0 && `(${selected.length})`}
        {!isMulti && selected && `: ${selected}`}
        <ChevronDown className="w-3.5 h-3.5 opacity-70" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-2 w-56 bg-white border border-[#EAEAEA] rounded-[20px] premium-shadow z-50 p-2"
          >
            <div className="flex flex-col gap-1 max-h-64 overflow-y-auto hide-scrollbar">
              {options.map((opt: string) => {
                const isSelected = isMulti ? selected.includes(opt) : selected === opt;
                return (
                  <button 
                    key={opt}
                    onClick={() => onSelect(opt)}
                    className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#F5F5F7] transition-colors text-left"
                  >
                    {isMulti ? (
                       <div className={clsx("w-4 h-4 rounded-[4px] border flex items-center justify-center transition-colors shrink-0", isSelected ? "bg-[#111111] border-[#111111]" : "border-[#CCCCCC]")}>
                         {isSelected && <Check className="w-3 h-3 text-white" />}
                       </div>
                    ) : (
                       isSelected && <Check className="w-4 h-4 text-[#FF6B00] shrink-0" />
                    )}
                    <span className={clsx("font-inter text-[13px]", isSelected ? "text-[#111111] font-bold" : "text-[#666666]")}>{opt}</span>
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function SeriesDropdown({ selectedSets, onToggleSet }: any) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeEra, setActiveEra] = useState(TCG_SETS[0].era);
  const ref = useRef(null);
  useOnClickOutside(ref, () => setIsOpen(false));

  return (
    <div className="relative" ref={ref}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={clsx(
          "flex items-center gap-2 px-4 py-2 rounded-full font-inter text-xs transition-colors border",
          selectedSets.length > 0
            ? "bg-[#111111] text-white border-[#111111] premium-shadow" 
            : "bg-white text-[#111111] border-[#EAEAEA] hover:border-[#CCCCCC]"
        )}
      >
        Seri / Set {selectedSets.length > 0 && `(${selectedSets.length})`}
        <ChevronDown className="w-3.5 h-3.5 opacity-70" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-2 w-[550px] max-w-[90vw] bg-white border border-[#EAEAEA] rounded-[24px] premium-shadow z-50 flex overflow-hidden h-[400px]"
          >
             {/* Left Pane - Eras */}
             <div className="w-1/2 bg-[#F5F5F7] border-r border-[#EAEAEA] flex flex-col p-2 overflow-y-auto hide-scrollbar">
                {TCG_SETS.map((item) => (
                  <button 
                    key={item.era}
                    onClick={() => setActiveEra(item.era)}
                    onMouseEnter={() => setActiveEra(item.era)}
                    className={clsx(
                      "px-4 py-3 rounded-xl text-left font-nunito font-bold text-sm transition-colors",
                      activeEra === item.era ? "bg-white text-[#111111] premium-shadow" : "text-[#666666] hover:text-[#111111]"
                    )}
                  >
                    {item.era}
                  </button>
                ))}
             </div>

             {/* Right Pane - Specific Sets */}
             <div className="w-1/2 bg-white flex flex-col p-4 overflow-y-auto hide-scrollbar">
                <h4 className="font-inter text-[10px] font-bold text-[#AAAAAA] uppercase tracking-wider mb-3">{activeEra} Setleri</h4>
                <div className="flex flex-col gap-1">
                   {TCG_SETS.find(e => e.era === activeEra)?.sets.map((set) => {
                     const isSelected = selectedSets.includes(set);
                     return (
                        <button 
                          key={set}
                          onClick={() => onToggleSet(set)}
                          className="flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#F5F5F7] transition-colors text-left"
                        >
                          <div className={clsx("w-4 h-4 rounded-[4px] border flex items-center justify-center transition-colors shrink-0", isSelected ? "bg-[#111111] border-[#111111]" : "border-[#CCCCCC]")}>
                            {isSelected && <Check className="w-3 h-3 text-white" />}
                          </div>
                          <span className={clsx("font-inter text-[13px]", isSelected ? "text-[#111111] font-bold" : "text-[#666666]")}>{set}</span>
                        </button>
                     )
                   })}
                </div>
             </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// --- MAIN PAGE ---
export default function Marketplace() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLangs, setSelectedLangs] = useState<string[]>([]);
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedSets, setSelectedSets] = useState<string[]>([]);
  const [sortOption, setSortOption] = useState<string>("En Popüler");

  const toggleArrayItem = (arr: string[], item: string, setter: any) => {
    if (arr.includes(item)) setter(arr.filter(i => i !== item));
    else setter([...arr, item]);
  };

  const activeFiltersCount = selectedLangs.length + selectedTypes.length + selectedSets.length;

  const filteredCards = DEMO_CARDS.filter(card => {
    const matchesSearch = card.name.toLowerCase().includes(searchQuery.toLowerCase()) || card.set.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesSet = selectedSets.length === 0 || selectedSets.includes(card.set);
    const matchesLang = selectedLangs.length === 0 || selectedLangs.includes(card.language);
    const matchesType = selectedTypes.length === 0 || selectedTypes.includes(card.type);
    
    return matchesSearch && matchesSet && matchesLang && matchesType;
  });

  return (
    <div className="flex flex-col w-full min-h-[85vh] mt-6 bg-white relative pb-20">
      
      {/* 1. Advanced Search Header */}
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 mb-6">
        <div className="relative group">
           <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-[#AAAAAA] group-focus-within:text-[#111111] transition-colors" />
           <input 
             type="text" 
             value={searchQuery}
             onChange={(e) => setSearchQuery(e.target.value)}
             placeholder="Kart adı, set, pokemon veya karakter ara..." 
             className="w-full pl-16 pr-6 py-5 bg-[#F5F5F7] border border-[#EAEAEA] rounded-[32px] font-nunito font-bold text-lg text-[#111111] placeholder-[#AAAAAA] focus:outline-none focus:bg-white premium-shadow transition-all"
           />
           {searchQuery && (
             <button onClick={() => setSearchQuery("")} className="absolute right-6 top-1/2 -translate-y-1/2 p-1 bg-[#EAEAEA] rounded-full hover:bg-[#CCCCCC] transition-colors">
                <X className="w-4 h-4 text-[#111111]" />
             </button>
           )}
        </div>
      </div>

      {/* 2. Sticky Horizontal Filter Bar */}
      <div className="sticky top-[88px] z-40 bg-white/80 backdrop-blur-xl border-b border-[#EAEAEA] py-3 px-4 sm:px-6 lg:px-8 shadow-[0_4px_20px_rgba(0,0,0,0.02)] overflow-x-auto hide-scrollbar">
        <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4 w-max md:w-auto min-w-full">
           
           {/* Filters Group */}
           <div className="flex flex-wrap items-center gap-2">
              <div className="flex items-center gap-2 mr-2 text-[#666666]">
                 <SlidersHorizontal className="w-4 h-4" />
                 <span className="font-nunito font-bold text-sm hidden lg:inline">Filtreler</span>
              </div>
              
              <SeriesDropdown 
                selectedSets={selectedSets} 
                onToggleSet={(set: string) => toggleArrayItem(selectedSets, set, setSelectedSets)} 
              />
              
              <GenericDropdown 
                title="Dil" 
                options={LANGUAGES} 
                selected={selectedLangs} 
                onSelect={(opt: string) => toggleArrayItem(selectedLangs, opt, setSelectedLangs)} 
              />
              
              <GenericDropdown 
                title="Ürün Tipi" 
                options={PRODUCT_TYPES} 
                selected={selectedTypes} 
                onSelect={(opt: string) => toggleArrayItem(selectedTypes, opt, setSelectedTypes)} 
              />

              {/* Reset button if active filters */}
              {activeFiltersCount > 0 && (
                <button 
                  onClick={() => { setSelectedLangs([]); setSelectedTypes([]); setSelectedSets([]); }}
                  className="px-4 py-2 font-inter font-medium text-xs text-[#666666] hover:text-[#111111] underline transition-colors"
                >
                  Temizle
                </button>
              )}
           </div>

           {/* Sorting */}
           <div className="flex items-center gap-3 shrink-0 mt-2 md:mt-0 md:ml-auto w-full md:w-auto justify-between md:justify-end border-t border-[#EAEAEA] md:border-t-0 pt-3 md:pt-0">
              <span className="font-inter text-xs text-[#666666]"><span className="font-bold text-[#111111]">{filteredCards.length}</span> Ürün</span>
              <GenericDropdown 
                title="Sırala" 
                options={SORT_OPTIONS} 
                selected={sortOption} 
                onSelect={(opt: string) => setSortOption(opt)} 
                isMulti={false}
              />
           </div>

        </div>
      </div>

      {/* 3. Massive Product Grid */}
      <div className="max-w-[1400px] mx-auto w-full px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
         <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-6 justify-items-center">
           {filteredCards.length > 0 ? filteredCards.map((card, i) => (
             <PokemonCard key={i} {...card} />
           )) : (
             <div className="col-span-full py-20 flex flex-col items-center justify-center">
               <Search className="w-12 h-12 text-[#EAEAEA] mb-4" />
               <p className="font-nunito font-bold text-xl text-[#111111] mb-2">Ürün Bulunamadı</p>
               <p className="font-inter text-[#666666]">Filtrelerinizi değiştirerek tekrar deneyin.</p>
             </div>
           )}
         </div>
         
         {/* Load More Placeholder */}
         <div className="flex justify-center mt-16">
            <button className="bg-[#F5F5F7] border border-[#EAEAEA] text-[#111111] px-12 py-3 rounded-full font-nunito font-bold text-sm hover:border-[#CCCCCC] transition-colors premium-shadow">
              Daha Fazla Yükle
            </button>
         </div>
      </div>

    </div>
  );
}
