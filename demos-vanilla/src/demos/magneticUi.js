/**
 * Pure JavaScript + CSS micro-interaction lab:
 * - Magnetic CTA buttons
 * - Click ripple feedback
 * - 3D perspective tilt card with glare tracking
 */
export function mountMagneticUi(container) {
  container.innerHTML = `
    <div class="vanilla-stage">
      <div class="lab-wrapper">
        <span class="vanilla-badge">JavaScript · CSS 3D &amp; Pointer Tracking</span>
        <h2>Magnetic Buttons &amp; 3D Tilt Card</h2>
        <p class="vanilla-sub">Move your cursor across the card and buttons below, or click to trigger ripples.</p>

        <div class="tilt-card" id="tiltCard">
          <div class="tilt-glare" id="tiltGlare"></div>
          <div class="tilt-content">
            <span class="chip">60fps Transform</span>
            <h3>Interactive Design Card</h3>
            <p>Zero external animation libraries — computed cleanly with pointer coordinates and CSS perspective.</p>
            <div class="tilt-stats">
              <span>rotateX / rotateY</span>
              <span>Radial Glare</span>
            </div>
          </div>
        </div>

        <div class="magnetic-row">
          <button type="button" class="magnetic-btn primary" data-magnetic>
            <span>Explore Components</span>
          </button>
          <button type="button" class="magnetic-btn secondary" data-magnetic>
            <span>View Resume</span>
          </button>
          <button type="button" class="magnetic-btn accent" data-magnetic>
            <span>Connect on LinkedIn</span>
          </button>
        </div>

        <p class="click-status" id="clickStatus">Click any magnetic button to test ripple feedback.</p>
      </div>
    </div>
  `;

  const tiltCard = container.querySelector('#tiltCard');
  const tiltGlare = container.querySelector('#tiltGlare');
  const clickStatus = container.querySelector('#clickStatus');

  if (tiltCard && tiltGlare) {
    tiltCard.addEventListener('pointermove', (event) => {
      const rect = tiltCard.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateY = ((x - centerX) / centerX) * 9;
      const rotateX = -((y - centerY) / centerY) * 9;

      tiltCard.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02)`;
      tiltGlare.style.opacity = '1';
      tiltGlare.style.background = `radial-gradient(280px circle at ${x}px ${y}px, rgba(52, 211, 153, 0.24), transparent 70%)`;
    });

    tiltCard.addEventListener('pointerleave', () => {
      tiltCard.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)';
      tiltGlare.style.opacity = '0';
    });
  }

  const buttons = container.querySelectorAll('[data-magnetic]');
  buttons.forEach((btn) => {
    btn.addEventListener('pointermove', (event) => {
      const rect = btn.getBoundingClientRect();
      const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.28;
      const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.28;
      btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    });

    btn.addEventListener('pointerleave', () => {
      btn.style.transform = 'translate3d(0, 0, 0)';
    });

    btn.addEventListener('click', (event) => {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement('span');
      ripple.className = 'ripple-wave';
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;
      btn.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());

      if (clickStatus) {
        clickStatus.textContent = `Triggered: "${btn.textContent.trim()}" at ${new Date().toLocaleTimeString()}`;
      }
    });
  });
}
