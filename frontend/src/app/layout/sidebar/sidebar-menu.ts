
export interface MenuItem {
  label: string;
  icon: string;
  route: string;
  enabled?: boolean;
}

export interface MenuGroup {
  label: string;
  items: MenuItem[];
}

export const SIDEBAR_MENU: MenuGroup[] = [
  {
    label: 'Principal',
    items: [
      {
        label: 'Dashboard',
        icon: 'dashboard',
        route: '/dashboard',
        enabled: true,
      },
      {
        label: 'Chamados',
        icon: 'confirmation_number',
        route: '/chamados',
        enabled: true,
      },
      {
        label: 'Usuários',
        icon: 'group',
        route: '/usuarios',
      },
      {
        label: 'Departamentos',
        icon: 'apartment',
        route: '/departamentos',
      },
      {
        label: 'Relatórios',
        icon: 'bar_chart',
        route: '/relatorios',
      },
    ],
  },
  {
    label: 'Sistema',
    items: [
      {
        label: 'Configurações',
        icon: 'settings',
        route: '/configuracoes',
      },
    ],
  },
];
