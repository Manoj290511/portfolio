import './style.css';
import { mountThemeLogin } from './demos/themeLogin';
import { mountMagneticUi } from './demos/magneticUi.js';

type VanillaSlug = 'theme-login' | 'magnetic-ui';

function getInitialDemo(): VanillaSlug {
  const param = new URLSearchParams(window.location.search).get('demo');
  return param === 'magnetic-ui' ? 'magnetic-ui' : 'theme-login';
}

const root = document.getElementById('app');

if (root) {
  const isEmbedded = window.self !== window.top;

  const render = (slug: VanillaSlug) => {
    root.innerHTML = '';

    if (!isEmbedded) {
      const nav = document.createElement('nav');
      nav.className = 'standalone-bar';
      nav.innerHTML = `
        <span class="standalone-title">JS / TypeScript + CSS Demos</span>
        <div class="standalone-links">
          <button type="button" data-slug="theme-login" class="${slug === 'theme-login' ? 'active' : ''}">Theme Login (TS)</button>
          <button type="button" data-slug="magnetic-ui" class="${slug === 'magnetic-ui' ? 'active' : ''}">Magnetic &amp; 3D (JS)</button>
        </div>
      `;
      nav.querySelectorAll('button').forEach((btn) => {
        btn.addEventListener('click', () => {
          const next = (btn.getAttribute('data-slug') as VanillaSlug) || 'theme-login';
          const url = new URL(window.location.href);
          url.searchParams.set('demo', next);
          window.history.replaceState({}, '', url.toString());
          render(next);
        });
      });
      root.appendChild(nav);
    }

    const stageHost = document.createElement('div');
    stageHost.className = 'stage-host';
    root.appendChild(stageHost);

    if (slug === 'magnetic-ui') {
      mountMagneticUi(stageHost);
    } else {
      mountThemeLogin(stageHost);
    }
  };

  render(getInitialDemo());
}
