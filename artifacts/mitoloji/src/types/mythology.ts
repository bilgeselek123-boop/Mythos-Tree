export interface God {
  id: string;
  name: string;
  title: string;
  domain: string;
  symbol: string;
  generation: number;
  parentIds: string[];
  description: string;
  powers: string[];
  epithets: string[];
  childrenIds: string[];
  color: string;
  attributes?: string[];
}

export interface MythologyData {
  category: string;
  description: string;
  gods: God[];
}

export interface Category {
  id: string;
  label: string;
  file: string;
  icon: string;
  color: string;
  region: string;
}

export const CATEGORIES: Category[] = [
  {
    id: "yunan",
    label: "Yunan Mitolojisi",
    file: "yunan.json",
    icon: "⚡",
    color: "#2a5a9b",
    region: "Akdeniz"
  },
  {
    id: "roma",
    label: "Roma Mitolojisi",
    file: "roma.json",
    icon: "🏛️",
    color: "#8b4a00",
    region: "Akdeniz"
  },
  {
    id: "misir",
    label: "Mısır Mitolojisi",
    file: "misir.json",
    icon: "𓂀",
    color: "#b8860b",
    region: "Afrika"
  },
  {
    id: "aborijin",
    label: "Aborijin Mitolojisi",
    file: "aborijin.json",
    icon: "🌀",
    color: "#8b4a10",
    region: "Afrika & Okyanusya"
  },
  {
    id: "ibrahim",
    label: "İbrahimi Dinler",
    file: "ibrahim.json",
    icon: "✡️",
    color: "#1a5a8a",
    region: "Orta Doğu"
  },
  {
    id: "mezopotamya",
    label: "Mezopotamya",
    file: "mezopotamya.json",
    icon: "🌙",
    color: "#6a5a00",
    region: "Orta Doğu"
  },
  {
    id: "iran",
    label: "İran / Zerdüşt",
    file: "iran.json",
    icon: "🔥",
    color: "#8b3a00",
    region: "Orta Asya"
  },
  {
    id: "turk",
    label: "Türk & Altay Mitolojisi",
    file: "turk.json",
    icon: "🐺",
    color: "#4a6a1a",
    region: "Orta Asya"
  },
  {
    id: "mogol",
    label: "Moğol Mitolojisi",
    file: "mogol.json",
    icon: "🐎",
    color: "#6a4a1a",
    region: "Orta Asya"
  },
  {
    id: "hinduizm",
    label: "Hindu Mitolojisi",
    file: "hinduizm.json",
    icon: "🕉️",
    color: "#cc6600",
    region: "Güney Asya"
  },
  {
    id: "kuzey",
    label: "Kuzey Mitolojisi",
    file: "kuzey.json",
    icon: "🪬",
    color: "#2a5a7a",
    region: "Kuzey Avrupa"
  },
  {
    id: "kelt",
    label: "Kelt Mitolojisi",
    file: "kelt.json",
    icon: "🍀",
    color: "#2a6a2a",
    region: "Kuzey Avrupa"
  },
  {
    id: "japon",
    label: "Japon Mitolojisi",
    file: "japon.json",
    icon: "⛩️",
    color: "#8b0000",
    region: "Uzak Doğu"
  },
  {
    id: "cin",
    label: "Çin Mitolojisi",
    file: "cin.json",
    icon: "🐉",
    color: "#9b0000",
    region: "Uzak Doğu"
  },
  {
    id: "aztek",
    label: "Aztek Mitolojisi",
    file: "aztek.json",
    icon: "🌞",
    color: "#7a4a00",
    region: "Amerika"
  },
  {
    id: "maya",
    label: "Maya Mitolojisi",
    file: "maya.json",
    icon: "🌿",
    color: "#2a6a3a",
    region: "Amerika"
  }
];
