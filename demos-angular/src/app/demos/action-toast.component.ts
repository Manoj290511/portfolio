import { Component } from '@angular/core';
import { animate, style, transition, trigger } from '@angular/animations';

interface ToastItem {
  id: number;
  kind: 'success' | 'info' | 'warning';
  title: string;
  detail: string;
}

@Component({
  selector: 'app-action-toast',
  animations: [
    trigger('toastMotion', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(24px) scale(0.95)' }),
        animate('240ms cubic-bezier(0.22, 1, 0.36, 1)', style({ opacity: 1, transform: 'translateX(0) scale(1)' })),
      ]),
      transition(':leave', [
        animate('200ms ease', style({ opacity: 0, transform: 'translateX(28px) scale(0.94)' })),
      ]),
    ]),
  ],
  template: `
    <div class="ng-stage">
      <div class="lab-card">
        <span class="ng-badge">Angular 14 · Morphing Button &amp; Toast Queue</span>
        <h2>Micro-Feedback &amp; Staggered Toasts</h2>
        <p class="sub">
          Trigger a multi-state save button or queue animated notifications with enter/leave transitions.
        </p>

        <div class="controls-panel">
          <button
            type="button"
            class="morph-btn"
            [class.loading]="buttonState === 'loading'"
            [class.saved]="buttonState === 'saved'"
            (click)="runSaveSequence()"
          >
            <span class="btn-spinner" *ngIf="buttonState === 'loading'"></span>
            <span *ngIf="buttonState === 'idle'">Save Design Tokens</span>
            <span *ngIf="buttonState === 'loading'">Publishing...</span>
            <span *ngIf="buttonState === 'saved'">✓ Tokens Published</span>
          </button>

          <div class="quick-triggers">
            <button type="button" class="chip-btn" (click)="pushToast('success', 'Build Deployed', 'Static bundle pushed to /demos/angular.')">
              + Success Toast
            </button>
            <button type="button" class="chip-btn" (click)="pushToast('info', 'Preview Synced', 'Viewport breakpoints refreshed at 60fps.')">
              + Info Toast
            </button>
            <button type="button" class="chip-btn" (click)="pushToast('warning', 'Rate Limit Notice', '2 draft revisions pending review.')">
              + Warning Toast
            </button>
          </div>
        </div>

        <div class="toast-stack" aria-live="polite">
          <div
            class="toast-item"
            *ngFor="let toast of toasts; trackBy: trackById"
            [ngClass]="'kind-' + toast.kind"
            @toastMotion
          >
            <div class="toast-dot"></div>
            <div class="toast-body">
              <strong>{{ toast.title }}</strong>
              <p>{{ toast.detail }}</p>
            </div>
            <button type="button" class="toast-close" (click)="dismiss(toast.id)" aria-label="Dismiss">✕</button>
          </div>

          <p class="empty-toasts" *ngIf="toasts.length === 0">
            No active notifications — click a button above to trigger Angular animations.
          </p>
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
          radial-gradient(circle at 75% 20%, rgba(251, 113, 133, 0.15), transparent 42%),
          radial-gradient(circle at 20% 80%, rgba(99, 102, 241, 0.15), transparent 42%);
      }

      .lab-card {
        width: min(680px, 100%);
        border-radius: 22px;
        padding: 1.75rem;
        background: rgba(15, 23, 42, 0.88);
        border: 1px solid rgba(148, 163, 184, 0.2);
        box-shadow: 0 24px 60px rgba(2, 6, 23, 0.65);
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
        margin-bottom: 0.85rem;
      }

      h2 {
        margin: 0 0 0.35rem;
        font-size: 1.4rem;
      }

      .sub {
        margin: 0 0 1.4rem;
        color: #94a3b8;
        font-size: 0.9rem;
      }

      .controls-panel {
        display: flex;
        flex-direction: column;
        gap: 0.95rem;
        margin-bottom: 1.5rem;
      }

      .morph-btn {
        align-self: flex-start;
        min-width: 210px;
        height: 46px;
        padding: 0 1.35rem;
        border-radius: 12px;
        border: none;
        background: linear-gradient(135deg, #f43f5e, #6366f1);
        color: #fff;
        font-weight: 600;
        font-size: 0.92rem;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.55rem;
        transition: all 0.28s cubic-bezier(0.22, 1, 0.36, 1);
      }

      .morph-btn.loading {
        min-width: 170px;
        border-radius: 999px;
        background: #334155;
      }

      .morph-btn.saved {
        min-width: 205px;
        border-radius: 12px;
        background: linear-gradient(135deg, #10b981, #059669);
      }

      .btn-spinner {
        width: 15px;
        height: 15px;
        border: 2px solid rgba(255, 255, 255, 0.35);
        border-top-color: #fff;
        border-radius: 50%;
        animation: spin 0.7s linear infinite;
      }

      @keyframes spin {
        to { transform: rotate(360deg); }
      }

      .quick-triggers {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
      }

      .chip-btn {
        padding: 0.45rem 0.85rem;
        border-radius: 10px;
        border: 1px solid rgba(148, 163, 184, 0.24);
        background: rgba(2, 6, 23, 0.55);
        color: #e2e8f0;
        font-size: 0.82rem;
      }

      .chip-btn:hover {
        border-color: rgba(244, 63, 94, 0.5);
      }

      .toast-stack {
        display: flex;
        flex-direction: column;
        gap: 0.65rem;
        min-height: 150px;
        padding: 0.9rem;
        border-radius: 16px;
        background: rgba(2, 6, 23, 0.55);
        border: 1px dashed rgba(148, 163, 184, 0.22);
      }

      .toast-item {
        display: flex;
        align-items: flex-start;
        gap: 0.75rem;
        padding: 0.8rem 0.95rem;
        border-radius: 12px;
        background: #131c31;
        border: 1px solid rgba(148, 163, 184, 0.2);
      }

      .toast-dot {
        width: 10px;
        height: 10px;
        border-radius: 50%;
        margin-top: 0.32rem;
        flex-shrink: 0;
      }

      .kind-success .toast-dot { background: #34d399; box-shadow: 0 0 10px #34d399; }
      .kind-info .toast-dot { background: #38bdf8; box-shadow: 0 0 10px #38bdf8; }
      .kind-warning .toast-dot { background: #fbbf24; box-shadow: 0 0 10px #fbbf24; }

      .toast-body {
        flex: 1;
      }

      .toast-body strong {
        display: block;
        font-size: 0.88rem;
      }

      .toast-body p {
        margin: 0.18rem 0 0;
        color: #94a3b8;
        font-size: 0.81rem;
      }

      .toast-close {
        border: none;
        background: transparent;
        color: #94a3b8;
        font-size: 0.85rem;
        padding: 0.15rem;
      }

      .empty-toasts {
        margin: auto;
        color: #64748b;
        font-size: 0.85rem;
        text-align: center;
      }
    `,
  ],
})
export class ActionToastComponent {
  buttonState: 'idle' | 'loading' | 'saved' = 'idle';
  private nextId = 3;

  toasts: ToastItem[] = [
    {
      id: 1,
      kind: 'success',
      title: 'Motion System Ready',
      detail: 'Click "Save Design Tokens" or add more toasts to test enter/leave animations.',
    },
  ];

  trackById(_: number, item: ToastItem): number {
    return item.id;
  }

  runSaveSequence(): void {
    if (this.buttonState !== 'idle') return;
    this.buttonState = 'loading';
    setTimeout(() => {
      this.buttonState = 'saved';
      this.pushToast('success', 'Tokens Published', 'Updated Angular & CSS theme variables.');
      setTimeout(() => {
        this.buttonState = 'idle';
      }, 1800);
    }, 850);
  }

  pushToast(kind: ToastItem['kind'], title: string, detail: string): void {
    const id = this.nextId++;
    this.toasts = [{ id, kind, title, detail }, ...this.toasts].slice(0, 4);
  }

  dismiss(id: number): void {
    this.toasts = this.toasts.filter((t) => t.id !== id);
  }
}
