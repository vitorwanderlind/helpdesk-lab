
import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

export type StatCardVariant =
  | 'primary'
  | 'info'
  | 'success'
  | 'warning'
  | 'danger';

export interface StatCardData {
  title: string;
  value: number | string;
  icon: string;
  description?: string;
  variant?: StatCardVariant;
}

@Component({
  selector: 'app-stat-card',
  imports: [MatIconModule],
  templateUrl: './stat-card.html',
  styleUrl: './stat-card.scss',
})
export class StatCard {
  readonly title = input.required<string>();
  readonly value = input.required<number | string>();
  readonly icon = input.required<string>();

  readonly description = input<string>('');
  readonly variant = input<StatCardVariant>('primary');
}
