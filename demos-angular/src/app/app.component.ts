import { Component, OnInit } from '@angular/core';

type AngularDemoSlug = 'otp-login' | 'action-toast' | 'dashboard-shell';

@Component({
  selector: 'app-root',
  template: `
    <nav class="standalone-bar" *ngIf="!isEmbedded">
      <span class="standalone-title">Angular Standalone Demos</span>
      <div class="standalone-links">
        <button type="button" [class.active]="demo === 'otp-login'" (click)="selectDemo('otp-login')">
          OTP Login
        </button>
        <button type="button" [class.active]="demo === 'action-toast'" (click)="selectDemo('action-toast')">
          Button &amp; Toast
        </button>
        <button type="button" [class.active]="demo === 'dashboard-shell'" (click)="selectDemo('dashboard-shell')">
          SaaS Shell
        </button>
      </div>
    </nav>

    <app-otp-login *ngIf="demo === 'otp-login'"></app-otp-login>
    <app-action-toast *ngIf="demo === 'action-toast'"></app-action-toast>
    <app-dashboard-shell *ngIf="demo === 'dashboard-shell'"></app-dashboard-shell>
  `,
  styles: [
    `
      .standalone-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
        padding: 0.75rem 1.25rem;
        border-bottom: 1px solid rgba(148, 163, 184, 0.2);
        background: rgba(15, 23, 42, 0.92);
      }

      .standalone-title {
        font-size: 0.88rem;
        font-weight: 700;
        color: #fda4af;
      }

      .standalone-links {
        display: flex;
        gap: 0.5rem;
      }

      .standalone-links button {
        padding: 0.35rem 0.75rem;
        border-radius: 8px;
        border: 1px solid rgba(148, 163, 184, 0.2);
        background: transparent;
        color: #94a3b8;
        font-size: 0.82rem;
      }

      .standalone-links button.active {
        background: rgba(244, 63, 94, 0.16);
        border-color: rgba(244, 63, 94, 0.45);
        color: #fff;
      }
    `,
  ],
})
export class AppComponent implements OnInit {
  demo: AngularDemoSlug = 'otp-login';
  isEmbedded = false;

  ngOnInit(): void {
    this.isEmbedded = window.self !== window.top;
    const param = new URLSearchParams(window.location.search).get('demo');
    if (param === 'action-toast' || param === 'dashboard-shell') {
      this.demo = param;
    }
  }

  selectDemo(next: AngularDemoSlug): void {
    this.demo = next;
    const url = new URL(window.location.href);
    url.searchParams.set('demo', next);
    window.history.replaceState({}, '', url.toString());
  }
}
