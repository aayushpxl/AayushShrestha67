import WorkFolderGrid from '../components/WorkFolderGrid/WorkFolderGrid';
import { workCategories } from '../data/work';
import './Work.css';

export default function Work({ onSelectCategory }) {
  return (
    <section className="work-section" id="work">
      <div className="work-container">
        {/* Section Header — unchanged */}
        <div className="work-header">
          <span className="work-eyebrow">WORK</span>
          <h2 className="work-heading">Selected work.</h2>
        </div>

        {/* Folder grid — replaces old project cards */}
        <div className="work-folder-showcase">
          <WorkFolderGrid
            categories={workCategories}
            onSelectCategory={onSelectCategory}
          />
        </div>
      </div>
    </section>
  );
}
