import React, { useMemo, useState } from 'react';

function getPasswordStrength(password: string): { score: number; label: string; color: string } {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;

  if (!password) return { score: 0, label: 'Enter password', color: '#475569' };
  if (score <= 1) return { score: 1, label: 'Weak', color: '#f43f5e' };
  if (score === 2) return { score: 2, label: 'Fair', color: '#f59e0b' };
  if (score === 3) return { score: 3, label: 'Good', color: '#38bdf8' };
  return { score: 4, label: 'Strong', color: '#10b981' };
}

export const SplitLoginDemo: React.FC = () => {
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('alex@studio.dev');
  const [password, setPassword] = useState('ReactMotion#24');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState('');
  const [shake, setShake] = useState(false);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const strength = useMemo(() => getPasswordStrength(password), [password]);

  const triggerShake = (msg: string) => {
    setError(msg);
    setShake(true);
    setTimeout(() => setShake(false), 450);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (mode === 'signup' && name.trim().length < 2) {
      triggerShake('Please enter your full name.');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      triggerShake('Please enter a valid work email address.');
      return;
    }
    if (password.length < 6) {
      triggerShake('Password must be at least 6 characters.');
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
    }, 850);
  };

  const switchMode = (next: 'signin' | 'signup') => {
    setMode(next);
    setError('');
    setStatus('idle');
  };

  return (
    <div className="react-demo-stage">
      <div className={`split-auth-card ${mode === 'signup' ? 'is-signup' : ''} ${shake ? 'shake' : ''}`}>
        {/* Brand showcase column */}
        <div className="split-brand-panel">
          <div className="brand-badge">React 18 · Auth Motion</div>
          <h2>{mode === 'signin' ? 'Welcome back, builder.' : 'Start your studio workspace.'}</h2>
          <p>
            {mode === 'signin'
              ? 'Sign in to preview component releases, inspect motion tokens, and ship UI faster.'
              : 'Create an account in seconds with instant inline strength checks and zero page reloads.'}
          </p>

          <div className="brand-metrics">
            <div>
              <strong>60 fps</strong>
              <span>CSS Transitions</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Keyboard Ready</span>
            </div>
          </div>

          <button
            type="button"
            className="ghost-switch-btn"
            onClick={() => switchMode(mode === 'signin' ? 'signup' : 'signin')}
          >
            {mode === 'signin' ? 'Need an account? Sign Up →' : '← Already have an account? Sign In'}
          </button>
        </div>

        {/* Form column */}
        <div className="split-form-panel">
          {status === 'success' ? (
            <div className="auth-success-box">
              <div className="check-circle">✓</div>
              <h3>{mode === 'signin' ? 'Signed in successfully' : 'Account created'}</h3>
              <p>
                Authenticated as <strong>{email}</strong>. Smooth state transition complete.
              </p>
              <button type="button" className="primary-demo-btn" onClick={() => setStatus('idle')}>
                Try Another Flow
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="form-header">
                <h3>{mode === 'signin' ? 'Sign In' : 'Create Account'}</h3>
                <span className="hint-text">Try invalid inputs to preview shake feedback</span>
              </div>

              {mode === 'signup' && (
                <div className="floating-field">
                  <input
                    id="split-name"
                    type="text"
                    placeholder=" "
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                  <label htmlFor="split-name">Full Name</label>
                </div>
              )}

              <div className="floating-field">
                <input
                  id="split-email"
                  type="email"
                  placeholder=" "
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <label htmlFor="split-email">Work Email</label>
              </div>

              <div className="floating-field with-action">
                <input
                  id="split-password"
                  type={showPass ? 'text' : 'password'}
                  placeholder=" "
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <label htmlFor="split-password">Password</label>
                <button
                  type="button"
                  className="eye-toggle"
                  onClick={() => setShowPass((v) => !v)}
                >
                  {showPass ? 'Hide' : 'Show'}
                </button>
              </div>

              <div className="strength-row">
                <div className="strength-bars">
                  {[1, 2, 3, 4].map((step) => (
                    <span
                      key={step}
                      style={{
                        backgroundColor: strength.score >= step ? strength.color : 'rgba(148,163,184,0.2)',
                      }}
                    />
                  ))}
                </div>
                <span className="strength-label" style={{ color: strength.color }}>
                  {strength.label}
                </span>
              </div>

              {error && <div className="inline-error">{error}</div>}

              <button type="submit" className="primary-demo-btn" disabled={status === 'submitting'}>
                {status === 'submitting'
                  ? 'Authenticating...'
                  : mode === 'signin'
                  ? 'Sign In to Workspace'
                  : 'Create Free Account'}
              </button>

              <div className="mobile-mode-toggle">
                <button
                  type="button"
                  onClick={() => switchMode(mode === 'signin' ? 'signup' : 'signin')}
                >
                  {mode === 'signin' ? 'Switch to Sign Up' : 'Switch to Sign In'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
