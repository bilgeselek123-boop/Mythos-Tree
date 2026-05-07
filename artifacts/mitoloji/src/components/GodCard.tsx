import { motion, AnimatePresence } from "framer-motion";
import { God } from "@/types/mythology";
import { X, Zap, Star, Crown, Gem } from "lucide-react";

interface GodCardProps {
  god: God | null;
  onClose: () => void;
}

export function GodCard({ god, onClose }: GodCardProps) {
  return (
    <AnimatePresence mode="wait">
      {god ? (
        <motion.div
          key={god.id}
          initial={{ opacity: 0, x: 40, scale: 0.96 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: 40, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="god-card"
          style={{ "--god-color": god.color } as React.CSSProperties}
        >
          <div className="god-card-header">
            <div className="god-symbol-ring">
              <span className="god-symbol">{god.symbol}</span>
            </div>
            <div className="god-header-text">
              <h2 className="god-name">{god.name}</h2>
              <p className="god-title">{god.title}</p>
            </div>
            <button onClick={onClose} className="close-btn" aria-label="Kapat">
              <X size={18} />
            </button>
          </div>

          <div className="god-card-divider" style={{ background: god.color }} />

          <div className="god-domain-badge">
            <Crown size={13} />
            <span>{god.domain}</span>
          </div>

          <p className="god-description">{god.description}</p>

          {god.attributes && god.attributes.length > 0 && (
            <div className="god-section">
              <h3 className="god-section-title">
                <Gem size={14} />
                Atribütler &amp; Semboller
              </h3>
              <div className="attributes-grid">
                {god.attributes.map((attr) => (
                  <span key={attr} className="attribute-tag" style={{ borderColor: god.color + "66", color: god.color }}>
                    {attr}
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="god-section">
            <h3 className="god-section-title">
              <Zap size={14} />
              Güçler &amp; Yetenekler
            </h3>
            <div className="powers-grid">
              {god.powers.map((power) => (
                <span key={power} className="power-tag" style={{ borderColor: god.color + "55", background: god.color + "18" }}>
                  {power}
                </span>
              ))}
            </div>
          </div>

          {god.epithets.length > 0 && (
            <div className="god-section">
              <h3 className="god-section-title">
                <Star size={14} />
                Lakaplar
              </h3>
              <div className="epithets-list">
                {god.epithets.map((epithet) => (
                  <span key={epithet} className="epithet-tag">
                    "{epithet}"
                  </span>
                ))}
              </div>
            </div>
          )}

          {god.childrenIds.length > 0 && (
            <div className="god-children-count">
              <span style={{ color: god.color }}>
                {god.childrenIds.length}
              </span>{" "}
              çocuk / soy bağı
            </div>
          )}
        </motion.div>
      ) : (
        <motion.div
          key="empty"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="god-card-empty"
        >
          <div className="empty-icon">⚡</div>
          <p>Bir tanrıya tıklayarak detaylarını görüntüleyin</p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
