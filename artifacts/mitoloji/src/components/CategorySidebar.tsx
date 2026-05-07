import { motion } from "framer-motion";
import { CATEGORIES, Category } from "@/types/mythology";

interface CategorySidebarProps {
  activeId: string;
  onChange: (cat: Category) => void;
}

const REGION_ORDER = [
  "Akdeniz",
  "Afrika & Okyanusya",
  "Afrika",
  "Orta Doğu",
  "Orta Asya",
  "Güney Asya",
  "Kuzey Avrupa",
  "Uzak Doğu",
  "Amerika",
  "Okyanusya",
];

export function CategorySidebar({ activeId, onChange }: CategorySidebarProps) {
  const allRegions = Array.from(new Set(CATEGORIES.map((c) => c.region)));
  const REGIONS = REGION_ORDER.filter((r) => allRegions.includes(r)).concat(
    allRegions.filter((r) => !REGION_ORDER.includes(r))
  );

  const grouped = REGIONS.reduce<Record<string, typeof CATEGORIES>>((acc, region) => {
    acc[region] = CATEGORIES.filter((c) => c.region === region);
    return acc;
  }, {});

  return (
    <aside className="cat-sidebar">
      <div className="cat-sidebar-title">
        <span>🌐</span> Dünya Mitolojileri
      </div>
      <div className="cat-list">
        {REGIONS.map((region) => {
          const cats = grouped[region];
          if (!cats || cats.length === 0) return null;
          return (
            <div key={region} className="cat-region">
              <div className="cat-region-label">{region}</div>
              {cats.map((cat) => (
                <motion.button
                  key={cat.id}
                  className={`cat-item ${activeId === cat.id ? "cat-item-active" : ""}`}
                  style={{ "--cat-color": cat.color } as React.CSSProperties}
                  onClick={() => onChange(cat)}
                  whileHover={{ x: 2 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span className="cat-icon">{cat.icon}</span>
                  <span className="cat-label">{cat.label}</span>
                  {activeId === cat.id && (
                    <motion.div
                      className="cat-active-bar"
                      layoutId="catBar"
                      style={{ background: cat.color }}
                    />
                  )}
                </motion.button>
              ))}
            </div>
          );
        })}
      </div>
    </aside>
  );
}
