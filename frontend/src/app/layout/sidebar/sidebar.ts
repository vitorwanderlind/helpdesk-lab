
import { Component, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

import { SIDEBAR_MENU } from './sidebar-menu';

@Component({
  selector: 'app-sidebar',
  imports: [
    MatIconModule,
    RouterLink,
    RouterLinkActive,
  ],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
})
export class Sidebar {
  protected readonly menuGroups = SIDEBAR_MENU;

  readonly itemSelected = output<void>();
}
