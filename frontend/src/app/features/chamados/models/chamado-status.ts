
import type { StatusBadgeVariant } from '../../../shared/components/status-badge/status-badge';

export type ChamadoStatus =
  | 'ABERTO'
  | 'EM_ANDAMENTO'
  | 'RESOLVIDO';

export interface ChamadoStatusConfig {
  label: string;
  variant: StatusBadgeVariant;
}

export const CHAMADO_STATUS_CONFIG: Record<
  ChamadoStatus,
  ChamadoStatusConfig
> = {
  ABERTO: {
    label: 'Aberto',
    variant: 'info',
  },
  EM_ANDAMENTO: {
    label: 'Em andamento',
    variant: 'warning',
  },
  RESOLVIDO: {
    label: 'Resolvido',
    variant: 'success',
  },
};
