import { useState } from "react";
import { MythologyTree } from "@/components/MythologyTree";
import { CategorySidebar } from "@/components/CategorySidebar";
import { CATEGORIES, Category } from "@/types/mythology";

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>(CATEGORIES[0]);

  return (
    <div className="app-root">
      <header className="app-header">
        <div className="header-inner">
          <div className="header-logo">
            <span className="header-icon">🌐</span>
            <div>
              <h1 className="header-title">Mitoloji &amp; Dinler</h1>
              <p className="header-subtitle">Tüm dünya mitolojileri ve kadim inançlar</p>
            </div>
          </div>
          <div className="header-meta">
            <span className="header-count">{CATEGORIES.length} Mitoloji</span>
            <span className="header-dot">·</span>
            <span className="header-badge">{activeCategory.icon} {activeCategory.label}</span>
          </div>
        </div>
      </header>

      <div className="app-body">
        <CategorySidebar activeId={activeCategory.id} onChange={setActiveCategory} />
        <MythologyTree category={activeCategory} />
      </div>
    </div>
  );
}
