import React, { useEffect, useState } from 'react';
import { SplitLoginDemo } from './demos/SplitLoginDemo';
import { MorphingBentoDemo } from './demos/MorphingBentoDemo';
import { PricingMotionDemo } from './demos/PricingMotionDemo';

type DemoSlug = 'split-login' | 'morph-bento' | 'pricing-motion';

function readDemoFromQuery(): DemoSlug {
  const param = new URLSearchParams(window.location.search).get('demo');
  if (param === 'morph-bento' || param === 'pricing-motion') return param;
  return 'split-login';
}

export const App: React.FC = () => {
  const [demo, setDemo] = useState<DemoSlug>(readDemoFromQuery);
  const isEmbedded = window.self !== window.top;

  useEffect(() => {
    const onPop = () => setDemo(readDemoFromQuery());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const selectDemo = (next: DemoSlug) => {
    setDemo(next);
    const url = new URL(window.location.href);
    url.searchParams.set('demo', next);
    window.history.replaceState({}, '', url.toString());
  };

  return (
    <div className="demos-root">
      {!isEmbedded && (
        <nav className="standalone-bar">
          <span className="standalone-title">React Standalone Demos</span>
          <div className="standalone-links">
            <button
              type="button"
              className={demo === 'split-login' ? 'active' : ''}
              onClick={() => selectDemo('split-login')}
            >
              Split Auth
            </button>
            <button
              type="button"
              className={demo === 'morph-bento' ? 'active' : ''}
              onClick={() => selectDemo('morph-bento')}
            >
              Morph Bento
            </button>
            <button
              type="button"
              className={demo === 'pricing-motion' ? 'active' : ''}
              onClick={() => selectDemo('pricing-motion')}
            >
              Pricing Motion
            </button>
          </div>
        </nav>
      )}

      {demo === 'split-login' && <SplitLoginDemo />}
      {demo === 'morph-bento' && <MorphingBentoDemo />}
      {demo === 'pricing-motion' && <PricingMotionDemo />}
    </div>
  );
};

export default App;
