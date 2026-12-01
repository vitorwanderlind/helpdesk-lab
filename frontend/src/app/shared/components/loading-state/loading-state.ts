
import { Component, input, computed } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

export type LoadingStateSize =
  | 'small'
  | 'medium'
  | 'large';

@Component({
  selector: 'app-loading-state',
  imports: [MatProgressSpinnerModule],
  templateUrl: './loading-state.html',
  styleUrl: './loading-state.scss',
})
export class LoadingState {
  readonly title = input<string>('Carregando...');
  readonly description = input<string>('');
  readonly size = input<LoadingStateSize>('medium');

  protected readonly diameter = computed(() => {
    switch (this.size()) {
      case 'small':
        return 24;

      case 'large':
        return 64;

      default:
        return 40;
    }
  });
}
