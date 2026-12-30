import React, { useState } from 'react';

interface BentoItem {
  id: string;
  tag: 'Design' | 'Motion' | 'Performance';
  title: string;
  metric: string;
  summary: string;
  tasks: string[];
}

const ITEMS: BentoItem[] = [
  {
    id: 'tokens',
    tag: 'Design',
    title: 'Design Token Pipeline',
    metric: '48 Tokens',
    summary: 'Unified color, radius, and elevation CSS variables synced across React and Angular components.',
    tasks: ['Audit dark-mode contrast ratios', 'Export semantic surface tokens', 'Verify focus ring consistency'],
  },
  {
    id: 'spring',
    tag: 'Motion',
    title: 'Spring Cubic-Bezier Curves',
    metric: '16.6 ms',
    summary: 'GPU-composited transform and opacity choreography with zero layout thrashing.',
    tasks: ['Stagger list entrance by 45ms', 'Animate drawer height via grid rows', 'Respect prefers-reduced-motion'],
  },
  {
    id: 'bundle',
    tag: 'Performance',
    title: 'Route-Split Micro Demos',
    metric: '99 Lighthouse',
    summary: 'Lazy-loaded interactive sandboxes kept lightweight with pure CSS micro-animations.',
    tasks: ['Tree-shake unused utilities', 'Preconnect font assets', 'Compress preview payloads'],
  },
];

export const MorphingBentoDemo: React.FC = () => {
  const [filter, setFilter] = useState<'All' | 'Design' | 'Motion' | 'Performance'>('All');
  const [expandedId, setExpandedId] = useState<string>('spring');
  const [completed, setCompleted] = useState<Record<string, boolean>>({
    'Stagger list entrance by 45ms': true,
  });

  const visibleItems = ITEMS.filter((item) => filter === 'All' || item.tag === filter);

  const toggleTask = (task: string) => {
    setCompleted((prev) => ({ ...prev, [task]: !prev[task] }));
  };

  return (
    <div className="react-demo-stage">
      <div className="bento-workspace">
        <div className="bento-toolbar">
          <div>
            <span className="eyebrow">React 18 · Layout Choreography</span>
            <h2>Expandable Bento &amp; Staggered Checklist</h2>
          </div>

          <div className="pill-tabs">
            {(['All', 'Design', 'Motion', 'Performance'] as const).map((tab) => (
              <button
                key={tab}
                type="button"
                className={filter === tab ? 'active' : ''}
                onClick={() => setFilter(tab)}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="bento-grid">
          {visibleItems.map((item, idx) => {
            const isOpen = expandedId === item.id;
            return (
              <div
                key={item.id}
                className={`bento-card ${isOpen ? 'expanded' : ''}`}
                style={{ '--stagger-delay': `${idx * 60}ms` } as React.CSSProperties}
              >
                <button
                  type="button"
                  className="bento-card-head"
                  onClick={() => setExpandedId(isOpen ? '' : item.id)}
                >
                  <div>
                    <span className="bento-tag">{item.tag}</span>
                    <h3>{item.title}</h3>
                  </div>
                  <div className="bento-right">
                    <span className="bento-metric">{item.metric}</span>
                    <span className={`chevron ${isOpen ? 'rotated' : ''}`}>▾</span>
                  </div>
                </button>

                <p className="bento-summary">{item.summary}</p>

                <div className={`bento-drawer ${isOpen ? 'open' : ''}`}>
                  <div className="bento-drawer-inner">
                    <ul className="stagger-list">
                      {item.tasks.map((task, tIdx) => {
                        const done = !!completed[task];
                        return (
                          <li
                            key={task}
                            style={{ transitionDelay: isOpen ? `${tIdx * 55}ms` : '0ms' }}
                          >
                            <label className={`task-row ${done ? 'done' : ''}`}>
                              <input
                                type="checkbox"
                                checked={done}
                                onChange={() => toggleTask(task)}
                              />
                              <span>{task}</span>
                            </label>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
