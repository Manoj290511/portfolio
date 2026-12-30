import React from 'react';
import { DemoItem } from '../data/demos';
import { RetroCardArtwork } from './RetroCardArtwork';

interface RetroProjectCardProps {
  demo: DemoItem;
  onSelect: (demo: DemoItem) => void;
}

/**
 * Lars-Olson-inspired retro browser-window project card:
 * - Purple titlebar with 3 square window buttons
 * - Offset wireframe shadow border peeking out behind
 * - Clean bold project title & stack label below
 */
export const RetroProjectCard: React.FC<RetroProjectCardProps> = ({ demo, onSelect }) => {
  return (
    <article
      className="retro-card-wrap"
      onClick={() => onSelect(demo)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(demo);
        }
      }}
    >
      <div className="retro-card-frame">
        <div className="retro-card-offset" aria-hidden="true" />
        <div className="retro-card-window">
          <div className="retro-card-bar">
            <span className="win-sq" />
            <span className="win-sq" />
            <span className="win-sq" />
            <span className="win-stack">{demo.frameworkLabel}</span>
          </div>
          <div className="retro-card-thumb">
            <RetroCardArtwork demo={demo} />
            <span className="retro-launch-badge">Launch Live ↗</span>
          </div>
        </div>
      </div>

      <h3 className="retro-card-title">{demo.title}</h3>
      <p className="retro-card-sub">{demo.categoryLabel}</p>
    </article>
  );
};
