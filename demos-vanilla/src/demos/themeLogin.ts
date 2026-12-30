/**
 * TypeScript + CSS custom-property dual-theme login page
 */
export function mountThemeLogin(container: HTMLElement): void {
  let dark = true;
  let showPass = false;

  container.innerHTML = `
    <div class="vanilla-stage theme-stage" data-theme="dark" id="themeStage">
      <div class="theme-login-card">
        <div class="theme-card-top">
          <span class="vanilla-badge">TypeScript · CSS Variables</span>
          <button type="button" class="theme-toggle-btn" id="themeToggleBtn">
            ☀ Light Mode
          </button>
        </div>

        <h2>Minimalist Dual-Theme Login</h2>
        <p class="vanilla-sub">Real-time validation badges and CSS-variable theme switching.</p>

        <form id="themeLoginForm" novalidate>
          <div class="field-group">
            <div class="label-row">
              <label for="vEmail">Email</label>
              <span class="valid-badge" id="emailBadge">Valid</span>
            </div>
            <input id="vEmail" type="email" value="manoj@frontend.dev" placeholder="you@company.com" />
          </div>

          <div class="field-group">
            <div class="label-row">
              <label for="vPassword">Password</label>
              <span class="valid-badge" id="passBadge">8+ chars</span>
            </div>
            <div class="pass-wrap">
              <input id="vPassword" type="password" value="DesignSystem99" placeholder="••••••••" />
              <button type="button" class="pass-toggle" id="passToggleBtn">Show</button>
            </div>
          </div>

          <button type="submit" class="theme-submit-btn">Sign In</button>
          <div class="theme-feedback" id="themeFeedback" aria-live="polite"></div>
        </form>
      </div>
    </div>
  `;

  const stage = container.querySelector('#themeStage') as HTMLElement | null;
  const toggleBtn = container.querySelector('#themeToggleBtn') as HTMLButtonElement | null;
  const form = container.querySelector('#themeLoginForm') as HTMLFormElement | null;
  const emailInput = container.querySelector('#vEmail') as HTMLInputElement | null;
  const passInput = container.querySelector('#vPassword') as HTMLInputElement | null;
  const emailBadge = container.querySelector('#emailBadge') as HTMLElement | null;
  const passBadge = container.querySelector('#passBadge') as HTMLElement | null;
  const passToggleBtn = container.querySelector('#passToggleBtn') as HTMLButtonElement | null;
  const feedback = container.querySelector('#themeFeedback') as HTMLElement | null;

  const updateValidation = () => {
    if (!emailInput || !passInput || !emailBadge || !passBadge) return;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
    const passOk = passInput.value.length >= 8;

    emailBadge.textContent = emailOk ? '✓ Looks good' : 'Enter valid email';
    emailBadge.className = `valid-badge ${emailOk ? 'ok' : 'warn'}`;

    passBadge.textContent = passOk ? '✓ Strong length' : `${passInput.value.length}/8 chars`;
    passBadge.className = `valid-badge ${passOk ? 'ok' : 'warn'}`;
  };

  toggleBtn?.addEventListener('click', () => {
    dark = !dark;
    if (stage) {
      stage.setAttribute('data-theme', dark ? 'dark' : 'light');
    }
    toggleBtn.textContent = dark ? '☀ Light Mode' : '🌙 Dark Mode';
  });

  passToggleBtn?.addEventListener('click', () => {
    showPass = !showPass;
    if (passInput) {
      passInput.type = showPass ? 'text' : 'password';
    }
    passToggleBtn.textContent = showPass ? 'Hide' : 'Show';
  });

  emailInput?.addEventListener('input', updateValidation);
  passInput?.addEventListener('input', updateValidation);

  form?.addEventListener('submit', (event) => {
    event.preventDefault();
    updateValidation();
    if (!emailInput || !passInput || !feedback) return;
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim());
    const passOk = passInput.value.length >= 8;

    if (!emailOk || !passOk) {
      feedback.textContent = 'Please fix the highlighted fields above.';
      feedback.className = 'theme-feedback error';
      return;
    }

    feedback.textContent = `✓ Signed in as ${emailInput.value.trim()} (${dark ? 'Dark' : 'Light'} theme)`;
    feedback.className = 'theme-feedback success';
  });

  updateValidation();
}
