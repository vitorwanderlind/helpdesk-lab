
import { Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BreakpointObserver } from '@angular/cdk/layout';
import { MatSidenavModule } from '@angular/material/sidenav';

import { Sidebar } from '../sidebar/sidebar';
import { Topbar } from '../topbar/topbar';

@Component({
  selector: 'app-shell',
  imports: [
    RouterOutlet,
    Sidebar,
    Topbar,
    MatSidenavModule,
  ],
  templateUrl: './app-shell.html',
  styleUrl: './app-shell.scss',
})
export class AppShell {

  private readonly breakpointObserver = inject(BreakpointObserver);

  protected readonly isCompact = signal(false);

  protected readonly sidebarOpen = signal(true);

  constructor() {
    this.breakpointObserver
      .observe('(width < 1024px)')
      .pipe(takeUntilDestroyed())
      .subscribe(result => {
        this.isCompact.set(result.matches);
        this.sidebarOpen.set(!result.matches);
      });
  }

  protected toggleSidebar(): void {
    this.sidebarOpen.update(open => !open);
  }

  protected onMenuItemSelected(): void {
    if (this.isCompact()) {
      this.sidebarOpen.set(false);
    }
  }

}
