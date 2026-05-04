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
