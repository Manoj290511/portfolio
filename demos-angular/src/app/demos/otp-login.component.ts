import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { animate, style, transition, trigger } from '@angular/animations';

@Component({
  selector: 'app-otp-login',
  animations: [
    trigger('stepFade', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(12px)' }),
        animate('260ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
    ]),
  ],
  template: `
    <div class="ng-stage">
      <div class="glass-card" [class.shake]="shakeError">
        <div class="glass-orb one"></div>
        <div class="glass-orb two"></div>

        <div class="card-content">
          <span class="ng-badge">Angular 14 · &#64;angular/animations</span>

          <div *ngIf="step === 'email'" @stepFade>
            <h2>Sign in with magic OTP</h2>
            <p class="sub">Enter your email to trigger an animated 6-digit verification flow.</p>

            <label class="field-label" for="otp-email">Email address</label>
            <input
              id="otp-email"
              type="email"
              [(ngModel)]="email"
              placeholder="you@company.com"
              class="glass-input"
              (keydown.enter)="sendCode()"
            />

            <p class="error-msg" *ngIf="errorMessage">{{ errorMessage }}</p>

            <button type="button" class="ng-primary-btn" (click)="sendCode()">
              Continue with OTP →
            </button>
          </div>

          <div *ngIf="step === 'otp'" @stepFade>
            <button type="button" class="back-link" (click)="backToEmail()">← Change email</button>
            <h2>Enter 6-digit code</h2>
            <p class="sub">
              Sent to <strong>{{ email }}</strong>. Tip: try pasting <code>482910</code> or typing any 6 digits.
            </p>

            <div class="otp-row" (paste)="handlePaste($event)">
              <input
                #otpBox
                *ngFor="let digit of otpDigits; let i = index; trackBy: trackByIndex"
                type="text"
                inputmode="numeric"
                maxlength="1"
                class="otp-box"
                [value]="digit"
                (input)="onDigitInput(i, $event)"
                (keydown)="onDigitKeydown(i, $event)"
                [attr.aria-label]="'Digit ' + (i + 1)"
              />
            </div>

            <p class="error-msg" *ngIf="errorMessage">{{ errorMessage }}</p>

            <div class="otp-actions">
              <button
                type="button"
                class="ng-primary-btn"
                [disabled]="verifying"
                (click)="verifyOtp()"
              >
                <span class="spinner" *ngIf="verifying"></span>
                {{ verifying ? 'Verifying code...' : 'Verify & Sign In' }}
              </button>
              <button type="button" class="fill-btn" (click)="autoFillDemo()">
                Auto-fill demo code
              </button>
            </div>
          </div>

          <div *ngIf="step === 'verified'" @stepFade class="verified-state">
            <div class="verified-ring">✓</div>
            <h2>Verified &amp; Authenticated</h2>
            <p class="sub">Welcome back, <strong>{{ email }}</strong>. Session token issued cleanly.</p>
            <button type="button" class="ng-primary-btn" (click)="resetFlow()">
              Replay Auth Flow
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .ng-stage {
        min-height: calc(100vh - 52px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1.5rem;
        background:
          radial-gradient(circle at 20% 25%, rgba(244, 63, 94, 0.16), transparent 42%),
          radial-gradient(circle at 80% 75%, rgba(99, 102, 241, 0.18), transparent 42%);
      }

      .glass-card {
        position: relative;
        width: min(440px, 100%);
        border-radius: 24px;
        padding: 2rem;
        background: rgba(15, 23, 42, 0.72);
        backdrop-filter: blur(20px);
        border: 1px solid rgba(255, 255, 255, 0.14);
        box-shadow: 0 28px 64px rgba(2, 6, 23, 0.65);
        overflow: hidden;
      }

      .glass-card.shake {
        animation: shakeX 0.4s ease;
      }

      @keyframes shakeX {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-8px); }
        50% { transform: translateX(8px); }
        75% { transform: translateX(-5px); }
      }

      .glass-orb {
        position: absolute;
        border-radius: 50%;
        filter: blur(38px);
        opacity: 0.35;
        pointer-events: none;
      }

      .glass-orb.one {
        width: 150px;
        height: 150px;
        top: -50px;
        right: -40px;
        background: #f43f5e;
      }

      .glass-orb.two {
        width: 140px;
        height: 140px;
        bottom: -50px;
        left: -40px;
        background: #6366f1;
      }

      .card-content {
        position: relative;
        z-index: 2;
      }

      .ng-badge {
        display: inline-block;
        padding: 0.28rem 0.68rem;
        border-radius: 999px;
        font-size: 0.74rem;
        font-weight: 700;
        color: #fda4af;
        background: rgba(244, 63, 94, 0.16);
        border: 1px solid rgba(244, 63, 94, 0.35);
        margin-bottom: 1rem;
      }

      h2 {
        margin: 0 0 0.4rem;
        font-size: 1.45rem;
      }

      .sub {
        margin: 0 0 1.25rem;
        color: #94a3b8;
        font-size: 0.9rem;
      }

      .sub code {
        color: #f8fafc;
        background: rgba(148, 163, 184, 0.16);
        padding: 0.1rem 0.35rem;
        border-radius: 5px;
      }

      .field-label {
        display: block;
        font-size: 0.8rem;
        color: #cbd5e1;
        margin-bottom: 0.4rem;
      }

      .glass-input {
        width: 100%;
        padding: 0.82rem 0.95rem;
        border-radius: 12px;
        border: 1px solid rgba(148, 163, 184, 0.25);
        background: rgba(2, 6, 23, 0.65);
        color: #fff;
        font-size: 0.95rem;
        outline: none;
        margin-bottom: 1rem;
        transition: border-color 0.2s ease, box-shadow 0.2s ease;
      }

      .glass-input:focus {
        border-color: #fb7185;
        box-shadow: 0 0 0 3px rgba(244, 63, 94, 0.18);
      }

      .back-link {
        border: none;
        background: none;
        padding: 0;
        color: #fda4af;
        font-size: 0.82rem;
        margin-bottom: 0.65rem;
      }

      .otp-row {
        display: grid;
        grid-template-columns: repeat(6, 1fr);
        gap: 0.5rem;
        margin-bottom: 1rem;
      }

      .otp-box {
        width: 100%;
        height: 50px;
        text-align: center;
        font-size: 1.25rem;
        font-weight: 700;
        border-radius: 12px;
        border: 1px solid rgba(148, 163, 184, 0.28);
        background: rgba(2, 6, 23, 0.7);
        color: #fff;
        outline: none;
        transition: transform 0.15s ease, border-color 0.2s ease, box-shadow 0.2s ease;
      }

      .otp-box:focus {
        border-color: #fb7185;
        transform: translateY(-2px);
        box-shadow: 0 0 0 3px rgba(244, 63, 94, 0.2);
      }

      .error-msg {
        margin: 0 0 0.85rem;
        color: #fda4af;
        font-size: 0.82rem;
      }

      .otp-actions {
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
      }

      .ng-primary-btn {
        width: 100%;
        padding: 0.82rem 1rem;
        border-radius: 12px;
        border: none;
        background: linear-gradient(135deg, #f43f5e, #6366f1);
        color: #fff;
        font-weight: 600;
        font-size: 0.94rem;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        transition: transform 0.2s ease, opacity 0.2s ease;
      }

      .ng-primary-btn:hover:not(:disabled) {
        transform: translateY(-1px);
      }

      .ng-primary-btn:disabled {
        opacity: 0.7;
        cursor: wait;
      }

      .fill-btn {
        border: 1px solid rgba(148, 163, 184, 0.24);
        background: rgba(148, 163, 184, 0.08);
        color: #cbd5e1;
        padding: 0.62rem 1rem;
        border-radius: 10px;
        font-size: 0.84rem;
      }

      .spinner {
        width: 16px;
        height: 16px;
        border: 2px solid rgba(255, 255, 255, 0.35);
        border-top-color: #fff;
        border-radius: 50%;
        animation: spin 0.7s linear infinite;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      .verified-state {
        text-align: center;
      }

      .verified-ring {
        width: 60px;
        height: 60px;
        margin: 0 auto 1rem;
        border-radius: 50%;
        background: rgba(16, 185, 129, 0.18);
        border: 2px solid #34d399;
        color: #34d399;
        display: grid;
        place-items: center;
        font-size: 1.65rem;
        font-weight: 700;
        animation: popCheck 0.35s cubic-bezier(0.22, 1, 0.36, 1);
      }

      @keyframes popCheck {
        from { transform: scale(0.7); opacity: 0; }
        to { transform: scale(1); opacity: 1; }
      }
    `,
  ],
})
export class OtpLoginComponent {
  @ViewChildren('otpBox') otpInputs!: QueryList<ElementRef<HTMLInputElement>>;

  step: 'email' | 'otp' | 'verified' = 'email';
  email = 'designer@angular.dev';
  otpDigits: string[] = ['', '', '', '', '', ''];
  errorMessage = '';
  shakeError = false;
  verifying = false;

  trackByIndex(index: number): number {
    return index;
  }

  private triggerError(message: string): void {
    this.errorMessage = message;
    this.shakeError = true;
    setTimeout(() => {
      this.shakeError = false;
    }, 420);
  }

  sendCode(): void {
    this.errorMessage = '';
    if (!this.email.includes('@') || !this.email.includes('.')) {
      this.triggerError('Enter a valid email address to continue.');
      return;
    }
    this.step = 'otp';
    setTimeout(() => {
      this.otpInputs?.first?.nativeElement.focus();
    }, 60);
  }

  onDigitInput(index: number, event: Event): void {
    const input = event.target as HTMLInputElement;
    const cleaned = input.value.replace(/\D/g, '').slice(-1);
    this.otpDigits[index] = cleaned;
    input.value = cleaned;

    if (cleaned && index < 5) {
      const target = this.otpInputs.toArray()[index + 1];
      target?.nativeElement.focus();
    }
  }

  onDigitKeydown(index: number, event: KeyboardEvent): void {
    if (event.key === 'Backspace' && !this.otpDigits[index] && index > 0) {
      const prev = this.otpInputs.toArray()[index - 1];
      prev?.nativeElement.focus();
    }
  }

  handlePaste(event: ClipboardEvent): void {
    const pasted = event.clipboardData?.getData('text')?.replace(/\D/g, '').slice(0, 6);
    if (!pasted) return;
    event.preventDefault();
    for (let i = 0; i < 6; i++) {
      this.otpDigits[i] = pasted[i] || '';
    }
    const focusIndex = Math.min(pasted.length, 5);
    this.otpInputs.toArray()[focusIndex]?.nativeElement.focus();
  }

  autoFillDemo(): void {
    this.otpDigits = ['4', '8', '2', '9', '1', '0'];
    this.errorMessage = '';
  }

  verifyOtp(): void {
    this.errorMessage = '';
    if (this.otpDigits.some((d) => !d)) {
      this.triggerError('Please enter all 6 digits.');
      return;
    }
    this.verifying = true;
    setTimeout(() => {
      this.verifying = false;
      this.step = 'verified';
    }, 800);
  }

  backToEmail(): void {
    this.step = 'email';
    this.errorMessage = '';
  }

  resetFlow(): void {
    this.step = 'email';
    this.otpDigits = ['', '', '', '', '', ''];
    this.errorMessage = '';
  }
}
