export interface MarketData {
  marketValue: number;
  marketValueFormatted: string;
  trendPercentage: number;
  isPositive: boolean;
  lastSoldDate: string;
  demandLevel: "Çok Yüksek" | "Yüksek" | "Normal" | "Düşük";
  estimated1YearGrowth: string;
}

export function generateMockMarketData(cardName: string, grade?: string): MarketData {
  // Deterministic pseudo-random generation based on string lengths and char codes 
  // to ensure consistent data across renders for the same card.
  let seed = 0;
  const combinedStr = cardName + (grade || "Raw");
  for (let i = 0; i < combinedStr.length; i++) {
    seed += combinedStr.charCodeAt(i);
  }
  
  // Base value logic: higher seed = higher base value generally
  // Adding some multipliers for realistic premium numbers
  let multiplier = 50;
  if (grade?.includes("10")) multiplier = 400;
  else if (grade?.includes("9")) multiplier = 150;
  else if (grade?.includes("Sealed")) multiplier = 250;
  
  const baseValue = (seed % 100) * multiplier + 500;
  
  // 70% chance of being positive trend in a collector market
  const isPositive = (seed % 10) > 3;
  
  // Trend percentage between 0.5 and 25.0
  const trend = (seed % 24) + (seed % 10) / 10 + 0.5; 
  
  const demands: ("Çok Yüksek" | "Yüksek" | "Normal" | "Düşük")[] = ["Çok Yüksek", "Yüksek", "Normal", "Düşük"];
  // Bias towards High/Normal
  const demandIndex = (seed % 10) > 7 ? 0 : (seed % 10) > 4 ? 1 : (seed % 10) > 1 ? 2 : 3;
  const demandLevel = demands[demandIndex];
  
  const daysAgo = (seed % 30) + 1;
  const lastSoldDate = daysAgo === 1 ? "Dün" : `${daysAgo} gün önce`;
  
  // 1-year growth projection (bullish market assumption)
  const growth = `+${((seed % 40) + 5).toFixed(1)}%`;

  return {
    marketValue: baseValue,
    marketValueFormatted: `₺${baseValue.toLocaleString('tr-TR')}`,
    trendPercentage: Number(trend.toFixed(1)),
    isPositive,
    lastSoldDate,
    demandLevel,
    estimated1YearGrowth: growth
  };
}
