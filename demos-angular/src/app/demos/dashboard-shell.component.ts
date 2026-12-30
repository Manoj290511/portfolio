import { Component, HostListener } from '@angular/core';

interface MetricCard {
  label: string;
  value: string;
  delta: string;
}

@Component({
  selector: 'app-dashboard-shell',
  template: `
    <div class="shell-stage">
      <div class="saas-frame" [class.collapsed]="sidebarCollapsed">
        <aside class="saas-sidebar">
          <div class="sidebar-top">
            <span class="logo-dot"></span>
            <span class="logo-text" *ngIf="!sidebarCollapsed">PulseUI</span>
          </div>

          <nav class="side-nav">
            <button
              type="button"
              *ngFor="let item of navItems"
              [class.active]="activeNav === item"
              (click)="activeNav = item"
            >
              <span class="nav-bullet">◆</span>
              <span class="nav-label" *ngIf="!sidebarCollapsed">{{ item }}</span>
            </button>
          </nav>

          <button type="button" class="collapse-btn" (click)="sidebarCollapsed = !sidebarCollapsed">
            {{ sidebarCollapsed ? '→' : '← Collapse' }}
          </button>
        </aside>

        <div class="saas-main">
          <header class="saas-topbar">
            <div>
              <span class="ng-tag">Angular 14 · Layout Shell</span>
              <h3>{{ activeNav }}</h3>
            </div>

            <div class="topbar-actions">
              <button type="button" class="cmd-trigger" (click)="openCommandPalette()">
                Search actions… <kbd>Ctrl K</kbd>
              </button>
              <button type="button" class="reload-btn" (click)="simulateLoad()">
                {{ loading ? 'Loading…' : 'Simulate Skeleton' }}
              </button>
            </div>
          </header>

          <div class="saas-body">
            <div class="kpi-grid" *ngIf="!loading; else skeletonCards">
              <div class="kpi-card" *ngFor="let kpi of kpis">
                <span class="kpi-label">{{ kpi.label }}</span>
                <strong class="kpi-value">{{ kpi.value }}</strong>
                <span class="kpi-delta">{{ kpi.delta }}</span>
              </div>
            </div>

            <ng-template #skeletonCards>
              <div class="kpi-grid">
                <div class="kpi-card skeleton-box" *ngFor="let n of [1, 2, 3]">
                  <div class="sk-line w-40"></div>
                  <div class="sk-line w-70 tall"></div>
                  <div class="sk-line w-50"></div>
                </div>
              </div>
            </ng-template>

            <div class="activity-box">
              <h4>Recent UI Component Releases</h4>
              <div class="release-row" *ngFor="let rel of releases">
                <span>{{ rel.name }}</span>
                <span class="release-pill">{{ rel.stack }}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="cmd-backdrop" *ngIf="paletteOpen" (click)="paletteOpen = false">
        <div class="cmd-modal" (click)="$event.stopPropagation()">
          <input
            type="text"
            [(ngModel)]="commandQuery"
            placeholder="Type a command (e.g. Toggle sidebar, Reload skeleton)..."
            class="cmd-input"
            autofocus
          />
          <div class="cmd-list">
            <button
              type="button"
              *ngFor="let cmd of filteredCommands"
              class="cmd-item"
              (click)="runCommand(cmd.action)"
            >
              {{ cmd.label }}
            </button>
          </div>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .shell-stage {
        min-height: calc(100vh - 52px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 1.25rem;
        background: radial-gradient(circle at 20% 20%, rgba(249, 115, 22, 0.14), transparent 44%);
      }

      .saas-frame {
        width: min(920px, 100%);
        min-height: 460px;
        border-radius: 20px;
        border: 1px solid rgba(148, 163, 184, 0.22);
        background: #0b1120;
        display: grid;
        grid-template-columns: 200px 1fr;
        overflow: hidden;
        transition: grid-template-columns 0.28s cubic-bezier(0.22, 1, 0.36, 1);
      }

      .saas-frame.collapsed {
        grid-template-columns: 68px 1fr;
      }

      .saas-sidebar {
        background: #0f172a;
        border-right: 1px solid rgba(148, 163, 184, 0.16);
        padding: 1rem 0.75rem;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
      }

      .sidebar-top {
        display: flex;
        align-items: center;
        gap: 0.55rem;
        padding: 0.25rem 0.45rem;
        font-weight: 700;
      }

      .logo-dot {
        width: 12px;
        height: 12px;
        border-radius: 4px;
        background: linear-gradient(135deg, #f97316, #f43f5e);
        flex-shrink: 0;
      }

      .side-nav {
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
        margin: 1.25rem 0 auto;
      }

      .side-nav button {
        display: flex;
        align-items: center;
        gap: 0.65rem;
        padding: 0.55rem 0.65rem;
        border-radius: 10px;
        border: none;
        background: transparent;
        color: #94a3b8;
        text-align: left;
        font-size: 0.86rem;
      }

      .side-nav button.active {
        background: rgba(249, 115, 22, 0.16);
        color: #fed7aa;
      }

      .nav-bullet {
        font-size: 0.68rem;
      }

      .collapse-btn {
        padding: 0.48rem 0.65rem;
        border-radius: 9px;
        border: 1px solid rgba(148, 163, 184, 0.2);
        background: rgba(2, 6, 23, 0.5);
        color: #cbd5e1;
        font-size: 0.8rem;
      }

      .saas-main {
        display: flex;
        flex-direction: column;
      }

      .saas-topbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.75rem;
        padding: 1rem 1.25rem;
        border-bottom: 1px solid rgba(148, 163, 184, 0.16);
      }

      .ng-tag {
        font-size: 0.72rem;
        color: #fdba74;
        font-weight: 700;
      }

      .saas-topbar h3 {
        margin: 0.1rem 0 0;
        font-size: 1.12rem;
      }

      .topbar-actions {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
      }

      .cmd-trigger,
      .reload-btn {
        padding: 0.45rem 0.75rem;
        border-radius: 9px;
        border: 1px solid rgba(148, 163, 184, 0.24);
        background: rgba(15, 23, 42, 0.8);
        color: #cbd5e1;
        font-size: 0.8rem;
      }

      .cmd-trigger kbd {
        margin-left: 0.45rem;
        padding: 0.1rem 0.35rem;
        border-radius: 5px;
        background: rgba(148, 163, 184, 0.16);
        font-size: 0.72rem;
      }

      .reload-btn {
        background: rgba(249, 115, 22, 0.16);
        border-color: rgba(249, 115, 22, 0.4);
        color: #ffedd5;
      }

      .saas-body {
        padding: 1.25rem;
        display: flex;
        flex-direction: column;
        gap: 1rem;
      }

      .kpi-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(170px, 1fr));
        gap: 0.85rem;
      }

      .kpi-card {
        padding: 1rem;
        border-radius: 14px;
        background: rgba(15, 23, 42, 0.85);
        border: 1px solid rgba(148, 163, 184, 0.16);
        display: flex;
        flex-direction: column;
        gap: 0.35rem;
      }

      .kpi-label {
        font-size: 0.78rem;
        color: #94a3b8;
      }

      .kpi-value {
        font-size: 1.45rem;
      }

      .kpi-delta {
        font-size: 0.76rem;
        color: #34d399;
      }

      .sk-line {
        height: 10px;
        border-radius: 999px;
        background: linear-gradient(90deg, rgba(148,163,184,0.12) 25%, rgba(148,163,184,0.28) 50%, rgba(148,163,184,0.12) 75%);
        background-size: 200% 100%;
        animation: shimmer 1.2s infinite;
      }

      .sk-line.tall { height: 22px; }
      .sk-line.w-40 { width: 45%; }
      .sk-line.w-50 { width: 55%; }
      .sk-line.w-70 { width: 75%; }

      @keyframes shimmer {
        from { background-position: 200% 0; }
        to { background-position: -200% 0; }
      }

      .activity-box {
        border-radius: 14px;
        padding: 1rem;
        background: rgba(15, 23, 42, 0.65);
        border: 1px solid rgba(148, 163, 184, 0.16);
      }

      .activity-box h4 {
        margin: 0 0 0.75rem;
        font-size: 0.9rem;
      }

      .release-row {
        display: flex;
        justify-content: space-between;
        padding: 0.5rem 0;
        border-top: 1px solid rgba(148, 163, 184, 0.12);
        font-size: 0.84rem;
      }

      .release-pill {
        color: #fdba74;
        font-size: 0.76rem;
      }

      .cmd-backdrop {
        position: fixed;
        inset: 0;
        background: rgba(2, 6, 23, 0.75);
        display: flex;
        align-items: flex-start;
        justify-content: center;
        padding-top: 14vh;
        z-index: 40;
      }

      .cmd-modal {
        width: min(460px, 92%);
        border-radius: 16px;
        background: #0f172a;
        border: 1px solid rgba(148, 163, 184, 0.3);
        overflow: hidden;
      }

      .cmd-input {
        width: 100%;
        padding: 0.9rem 1rem;
        border: none;
        border-bottom: 1px solid rgba(148, 163, 184, 0.18);
        background: transparent;
        color: #fff;
        font-size: 0.92rem;
        outline: none;
      }

      .cmd-list {
        padding: 0.5rem;
        display: flex;
        flex-direction: column;
        gap: 0.25rem;
      }

      .cmd-item {
        padding: 0.6rem 0.75rem;
        border-radius: 8px;
        border: none;
        background: transparent;
        color: #e2e8f0;
        text-align: left;
        font-size: 0.86rem;
      }

      .cmd-item:hover {
        background: rgba(249, 115, 22, 0.18);
      }
    `,
  ],
})
export class DashboardShellComponent {
  sidebarCollapsed = false;
  activeNav = 'Overview';
  loading = false;
  paletteOpen = false;
  commandQuery = '';

  navItems = ['Overview', 'Auth Flows', 'Motion Tokens', 'Settings'];

  kpis: MetricCard[] = [
    { label: 'Interaction FPS', value: '60 fps', delta: '+0 dropped frames' },
    { label: 'Auth Completion', value: '94.2%', delta: '+6.4% vs static form' },
    { label: 'UI Components', value: '24', delta: 'Angular + React' },
  ];

  releases = [
    { name: 'Glassmorphic OTP Login', stack: 'Angular 14' },
    { name: 'Split-Screen Auth Slide', stack: 'React 18' },
    { name: 'Magnetic CTA & 3D Tilt', stack: 'JS + CSS' },
  ];

  commands = [
    { label: 'Toggle Sidebar Collapse', action: 'toggle-sidebar' },
    { label: 'Simulate Skeleton Loading', action: 'reload' },
    { label: 'Switch to Auth Flows Tab', action: 'nav-auth' },
    { label: 'Switch to Motion Tokens Tab', action: 'nav-motion' },
  ];

  get filteredCommands() {
    const q = this.commandQuery.trim().toLowerCase();
    return this.commands.filter((c) => !q || c.label.toLowerCase().includes(q));
  }

  @HostListener('window:keydown', ['$event'])
  onKeydown(event: KeyboardEvent): void {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      this.openCommandPalette();
    } else if (event.key === 'Escape') {
      this.paletteOpen = false;
    }
  }

  openCommandPalette(): void {
    this.commandQuery = '';
    this.paletteOpen = true;
  }

  simulateLoad(): void {
    this.loading = true;
    setTimeout(() => {
      this.loading = false;
    }, 1000);
  }

  runCommand(action: string): void {
    this.paletteOpen = false;
    if (action === 'toggle-sidebar') this.sidebarCollapsed = !this.sidebarCollapsed;
    if (action === 'reload') this.simulateLoad();
    if (action === 'nav-auth') this.activeNav = 'Auth Flows';
    if (action === 'nav-motion') this.activeNav = 'Motion Tokens';
  }
}
