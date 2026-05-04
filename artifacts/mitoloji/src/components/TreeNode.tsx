import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { God } from "@/types/mythology";

interface TreeNodeProps {
  god: God;
  allGods: God[];
  selectedId: string | null;
  onSelect: (god: God) => void;
  depth: number;
}

export function TreeNode({ god, allGods, selectedId, onSelect, depth }: TreeNodeProps) {
  const children = allGods.filter((g) => god.childrenIds.includes(g.id));
  const hasChildren = children.length > 0;
  const isSelected = selectedId === god.id;
  const [isExpanded, setIsExpanded] = useState(depth < 2);

  const handleClick = () => {
    onSelect(god);
    if (hasChildren) {
      setIsExpanded((prev) => !prev);
    }
  };

  return (
    <div className="tree-node-wrapper" style={{ "--depth": depth } as React.CSSProperties}>
      <motion.button
        className={`tree-node ${isSelected ? "tree-node-selected" : ""} ${hasChildren ? "has-children" : ""}`}
        style={{
          "--node-color": god.color,
          paddingLeft: `${16 + depth * 20}px`,
        } as React.CSSProperties}
        onClick={handleClick}
        whileHover={{ x: 2 }}
        whileTap={{ scale: 0.98 }}
        layout
      >
        {hasChildren && (
          <motion.span
            className="chevron"
            animate={{ rotate: isExpanded ? 90 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronRight size={14} />
          </motion.span>
        )}
        {!hasChildren && <span className="leaf-dot" style={{ background: god.color }} />}

        <span className="node-symbol">{god.symbol}</span>
        <span className="node-name">{god.name}</span>
        <span className="node-title">{god.title}</span>

        {hasChildren && (
          <span className="children-count" style={{ background: god.color + "33", color: god.color }}>
            {children.length}
          </span>
        )}

        {isSelected && (
          <motion.div
            className="node-selected-bar"
            style={{ background: god.color }}
            layoutId="selectedBar"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
        )}
      </motion.button>

      <AnimatePresence initial={false}>
        {hasChildren && isExpanded && (
          <motion.div
            className="tree-children"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            style={{ overflow: "hidden" }}
          >
            <div className="tree-children-connector" style={{ left: `${24 + depth * 20}px` }} />
            {children.map((child) => (
              <TreeNode
                key={child.id}
                god={child}
                allGods={allGods}
                selectedId={selectedId}
                onSelect={onSelect}
                depth={depth + 1}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
