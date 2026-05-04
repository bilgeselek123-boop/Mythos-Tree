import { useState, useEffect } from "react";
import { God, MythologyData, Category } from "@/types/mythology";
import { TreeNode } from "./TreeNode";
import { GodCard } from "./GodCard";
import { Search, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface MythologyTreeProps {
  category: Category;
}

export function MythologyTree({ category }: MythologyTreeProps) {
  const [data, setData] = useState<MythologyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedGod, setSelectedGod] = useState<God | null>(null);
  const [search, setSearch] = useState("");

  const BASE = import.meta.env.BASE_URL;

  useEffect(() => {
    if (!category?.file) return;
    setLoading(true);
    setError(null);
    setSelectedGod(null);
    setSearch("");

    fetch(`${BASE}${category.file}`)
      .then((r) => {
        if (!r.ok) throw new Error("Veri yüklenemedi");
        return r.json() as Promise<MythologyData>;
      })
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((e) => {
        setError(e.message);
        setLoading(false);
      });
  }, [BASE, category.file]);

  if (loading) {
    return (
      <div className="tree-loading">
        <div className="loading-spinner" />
        <p>Tanrılar yükleniyor...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="tree-error">
        <span>⚠️</span>
        <p>{error ?? "Bilinmeyen hata"}</p>
      </div>
    );
  }

  const allGods = data.gods;
  const childIds = new Set(allGods.flatMap((g) => g.childrenIds));
  const roots = allGods.filter((g) => !childIds.has(g.id));

  const filtered = search.trim()
    ? allGods.filter(
        (g) =>
          g.name.toLowerCase().includes(search.toLowerCase()) ||
          g.title.toLowerCase().includes(search.toLowerCase()) ||
          g.domain.toLowerCase().includes(search.toLowerCase())
      )
    : null;

  return (
    <div className="tree-layout">
      {/* Left: Tree panel */}
      <div className="tree-panel">
        <div className="tree-panel-header">
          <div className="tree-category-badge" style={{ borderColor: category.color + "55", background: category.color + "18" }}>
            <span>{category.icon}</span>
            <span style={{ color: category.color }}>{category.label}</span>
          </div>
          <p className="tree-panel-desc">{data.description}</p>
          <div className="search-box">
            <Search size={15} className="search-icon" />
            <input
              type="text"
              placeholder="Tanrı ara..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
            {search && (
              <button className="search-clear" onClick={() => setSearch("")}>
                <X size={13} />
              </button>
            )}
          </div>
        </div>

        <div className="tree-container">
          <AnimatePresence mode="wait">
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {filtered ? (
                filtered.length === 0 ? (
                  <div className="no-results">Sonuç bulunamadı</div>
                ) : (
                  filtered.map((g) => (
                    <motion.button
                      key={g.id}
                      className={`search-result-item ${selectedGod?.id === g.id ? "selected" : ""}`}
                      style={{ "--node-color": g.color } as React.CSSProperties}
                      onClick={() => setSelectedGod(g)}
                      whileHover={{ x: 2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <span className="node-symbol">{g.symbol}</span>
                      <div>
                        <span className="node-name">{g.name}</span>
                        <span className="node-title"> — {g.title}</span>
                      </div>
                    </motion.button>
                  ))
                )
              ) : (
                roots.map((god) => (
                  <TreeNode
                    key={god.id}
                    god={god}
                    allGods={allGods}
                    selectedId={selectedGod?.id ?? null}
                    onSelect={setSelectedGod}
                    depth={0}
                  />
                ))
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="tree-panel-footer">
          <span>{allGods.length} tanrı / figür</span>
        </div>
      </div>

      {/* Right: Info card */}
      <div className="card-panel">
        <GodCard god={selectedGod} onClose={() => setSelectedGod(null)} />
      </div>
    </div>
  );
}
