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
    color: "#1a3a6b",
    region: "Akdeniz"
  },
  {
    id: "roma",
    label: "Roma Mitolojisi",
    file: "roma.json",
    icon: "🏛️",
    color: "#5a2a00",
    region: "Akdeniz"
  },
  {
    id: "kuzey",
    label: "Kuzey Mitolojisi",
    file: "kuzey.json",
    icon: "🪬",
    color: "#1a3a5a",
    region: "Kuzey Avrupa"
  },
  {
    id: "misir",
    label: "Mısır Mitolojisi",
    file: "misir.json",
    icon: "𓂀",
    color: "#7a5a00",
    region: "Afrika"
  },
  {
    id: "hinduizm",
    label: "Hindu Mitolojisi",
    file: "hinduizm.json",
    icon: "🕉️",
    color: "#8b4000",
    region: "Güney Asya"
  },
  {
    id: "mezopotamya",
    label: "Mezopotamya",
    file: "mezopotamya.json",
    icon: "🌙",
    color: "#4a3a00",
    region: "Orta Doğu"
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
    id: "aztek",
    label: "Aztek Mitolojisi",
    file: "aztek.json",
    icon: "🌞",
    color: "#5a3a00",
    region: "Amerika"
  }
];
