import React from 'react';
import { DemoItem } from '../data/demos';

interface RetroCardArtworkProps {
  demo: DemoItem;
}

/**
 * High-contrast, playful UI showcase artwork rendered inside each
 * Lars-style retro browser window card.
 */
export const RetroCardArtwork: React.FC<RetroCardArtworkProps> = ({ demo }) => {
  return (
    <div className={`retro-art art-${demo.id}`}>
      {demo.id === 'react-split-login' && (
        <div className="ra-split">
          <div className="ra-split-l">
            <span className="ra-chip">REACT 18</span>
            <strong>Split Auth</strong>
            <small>Slide + Shake</small>
          </div>
          <div className="ra-split-r">
            <div className="ra-box" />
            <div className="ra-box" />
            <div className="ra-meter" />
            <div className="ra-btn blue" />
          </div>
        </div>
      )}

      {demo.id === 'angular-otp-login' && (
        <div className="ra-otp">
          <div className="ra-otp-card">
            <span className="ra-chip rose">ANGULAR 14</span>
            <strong>Glass OTP Flow</strong>
            <div className="ra-digits">
              <span>4</span>
              <span>8</span>
              <span>2</span>
              <span>9</span>
              <span>1</span>
              <span>0</span>
            </div>
          </div>
        </div>
      )}

      {demo.id === 'react-morph-bento' && (
        <div className="ra-bento">
          <div className="ra-bento-head">
            <span className="ra-chip indigo">REACT MOTION</span>
            <strong>Expandable Bento</strong>
          </div>
          <div className="ra-bento-bars">
            <div className="on">Spring Curves · 60fps</div>
            <div>Staggered Feed · 45ms</div>
          </div>
        </div>
      )}

      {demo.id === 'angular-action-toast' && (
        <div className="ra-toast">
          <div className="ra-saved-pill">✓ Tokens Published</div>
          <div className="ra-toast-row">
            <i /> Build Deployed cleanly
          </div>
          <div className="ra-toast-row dim">
            <i /> Preview Synced
          </div>
        </div>
      )}

      {demo.id === 'react-pricing-motion' && (
        <div className="ra-pricing">
          <div className="ra-toggle">
            <span>Mo</span>
            <span className="on">Yr -20%</span>
          </div>
          <div className="ra-cols">
            <div>
              <small>Starter</small>
              <b>$15</b>
            </div>
            <div className="hot">
              <small>Pro</small>
              <b>$39</b>
            </div>
            <div>
              <small>Team</small>
              <b>$79</b>
            </div>
          </div>
        </div>
      )}

      {demo.id === 'angular-dashboard-shell' && (
        <div className="ra-dash">
          <div className="ra-side">
            <b>PulseUI</b>
            <span className="on">Overview</span>
            <span>Auth</span>
            <span>Tokens</span>
          </div>
          <div className="ra-main">
            <div className="ra-top">
              <span>ANGULAR SHELL</span>
              <kbd>⌘K</kbd>
            </div>
            <div className="ra-kpis">
              <div>
                <small>FPS</small>
                <b>60</b>
              </div>
              <div>
                <small>Auth</small>
                <b>94%</b>
              </div>
            </div>
          </div>
        </div>
      )}

      {demo.id === 'vanilla-theme-login' && (
        <div className="ra-dual">
          <div className="ra-dual-d">
            <span className="ra-chip amber">TS</span>
            <strong>☾ Dark</strong>
          </div>
          <div className="ra-dual-l">
            <span className="ra-chip dark">CSS</span>
            <strong>☀ Light</strong>
          </div>
        </div>
      )}

      {demo.id === 'vanilla-magnetic-ui' && (
        <div className="ra-magnetic">
          <span className="ra-chip mint">JAVASCRIPT + CSS 3D</span>
          <div className="ra-tilt">
            <strong>Magnetic &amp; 3D Tilt</strong>
            <small>Pointer-tracked 60fps</small>
          </div>
        </div>
      )}
    </div>
  );
};
