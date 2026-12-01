
import { Component } from '@angular/core';

import { PageHeader } from '../../../../shared/components/page-header/page-header';
import {
  StatCard,
  type StatCardData,
} from '../../../../shared/components/stat-card/stat-card';

@Component({
  selector: 'app-dashboard',
  imports: [
    PageHeader,
    StatCard,
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss',
})
export class Dashboard {
  protected readonly stats: StatCardData[] = [
    {
      title: 'Total de chamados',
      value: 48,
      icon: 'confirmation_number',
      description: 'Todos os registros',
      variant: 'primary',
    },
    {
      title: 'Abertos',
      value: 18,
      icon: 'folder_open',
      description: 'Aguardando atendimento',
      variant: 'info',
    },
    {
      title: 'Em andamento',
      value: 12,
      icon: 'schedule',
      description: 'Em atendimento',
      variant: 'warning',
    },
    {
      title: 'Resolvidos',
      value: 18,
      icon: 'check_circle',
      description: 'Atendimentos finalizados',
      variant: 'success',
    },
  ];
}
