import { useState, useEffect } from "react";
import { God, MythologyData } from "@/types/mythology";
import { TreeNode } from "./TreeNode";
import { GodCard } from "./GodCard";
import { Search, X } from "lucide-react";
import { motion } from "framer-motion";

export function MythologyTree() {
  const [data, setData] = useState<MythologyData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedGod, setSelectedGod] = useState<God | null>(null);
  const [search, setSearch] = useState("");

  const BASE = import.meta.env.BASE_URL;

  useEffect(() => {
    fetch(`${BASE}yunan.json`)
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
  }, [BASE]);

  if (loading) {
    return (
      <div className="loading-screen">
        <div className="loading-spinner" />
        <p>Tanrılar yükleniyor...</p>
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="error-screen">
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
    <div className="app-layout">
      <aside className="sidebar">
        <div className="sidebar-header">
          <div className="category-badge">
            <span>⚡</span> Yunan Mitolojisi
          </div>
          <p className="sidebar-description">{data.description}</p>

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
        </div>

        <div className="sidebar-footer">
          <span>{allGods.length} tanrı</span>
        </div>
      </aside>

      <main className="main-panel">
        <GodCard god={selectedGod} onClose={() => setSelectedGod(null)} />
      </main>
    </div>
  );
}
