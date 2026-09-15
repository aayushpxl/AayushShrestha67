import { FolderInteraction } from "@/components/ui/folder-interaction";
import "./WorkFolderGrid.css";

// ─── Individual folder item ────────────────────────────────────────────────
function FolderItem({ title, slug, count, color, ariaLabel, onFolderClick }) {
  const handleClick = () => {
    if (onFolderClick) {
      onFolderClick(slug);
    }
  };

  return (
    <div
      className="folder-cell"
      onClick={handleClick}
      style={{ cursor: onFolderClick ? "pointer" : "default" }}
    >
      {/* The interactive folder component — hover triggers animation independently */}
      <FolderInteraction
        color={color}
        ariaLabel={ariaLabel || `${title} folder`}
        onClick={handleClick}
      />

      {/* Label block below the folder */}
      <div className="folder-label" aria-hidden="true">
        <span className="folder-label-title">{title}</span>
        <span className="folder-label-count">
          {String(count).padStart(2, "0")} PROJECTS
        </span>
      </div>
    </div>
  );
}

// ─── Grid ──────────────────────────────────────────────────────────────────
export default function WorkFolderGrid({ categories, onSelectCategory }) {
  return (
    <div className="work-folder-grid" role="list">
      {categories.map((cat) => (
        <div key={cat.slug} role="listitem">
          <FolderItem
            title={cat.title}
            slug={cat.slug}
            count={cat.count}
            color={cat.color}
            ariaLabel={cat.ariaLabel}
            onFolderClick={onSelectCategory}
          />
        </div>
      ))}
    </div>
  );
}
