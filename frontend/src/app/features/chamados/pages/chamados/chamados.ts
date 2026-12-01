
import {
  Component,
  computed,
  DestroyRef,
  inject,
  signal,
} from '@angular/core';

import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import { StatusBadge } from '../../../../shared/components/status-badge/status-badge';
import { LoadingState } from '../../../../shared/components/loading-state/loading-state';
import { EmptyState } from '../../../../shared/components/empty-state/empty-state';

import {
  CHAMADO_STATUS_CONFIG,
  type ChamadoStatus,
} from '../../models/chamado-status';

@Component({
  selector: 'app-chamados',
  imports: [
    PageHeader,
    MatButtonModule,
    MatIconModule,
    StatusBadge,
    LoadingState,
    EmptyState,
  ],
  templateUrl: './chamados.html',
  styleUrl: './chamados.scss',
})
export class Chamados {
  private readonly destroyRef = inject(DestroyRef);

  private loadingTimer?: ReturnType<typeof setTimeout>;

  protected readonly loading = signal(false);

  protected readonly statusConfig = CHAMADO_STATUS_CONFIG;

  protected readonly statuses = signal<ChamadoStatus[]>([
    'ABERTO',
    'EM_ANDAMENTO',
    'RESOLVIDO',
  ]);

  protected readonly isEmpty = computed(
    () => this.statuses().length === 0
  );

  constructor() {
    this.destroyRef.onDestroy(() => {
      clearTimeout(this.loadingTimer);
    });
  }

  protected simulateLoading(): void {
    if (this.loading()) {
      return;
    }

    this.loading.set(true);

    this.loadingTimer = setTimeout(() => {
      this.statuses.set([
        'ABERTO',
        'EM_ANDAMENTO',
        'RESOLVIDO',
      ]);

      this.loading.set(false);
      this.loadingTimer = undefined;
    }, 3000);
  }

  protected simulateEmpty(): void {
    if (this.loading()) {
      return;
    }

    this.statuses.set([]);
  }
}
