
import { INavData } from '@coreui/angular';

export const navItems: INavData[] = [
  {
    name: 'Dashboard',
    url: '/dashboard',
    iconComponent: { name: 'cil-speedometer' }
  },
  {
    title: true,
    name: 'WORKSPACE'
  },
  {
    name: 'My Tasks',
    url: '/tasks',
    iconComponent: { name: 'cil-list' }
  },
  {
    name: 'Calendar',
    url: '/calendar',
    iconComponent: { name: 'cil-calendar' }
  },
  {
    name: 'Reports',
    url: '/reports',
    iconComponent: { name: 'cil-chart-pie' }
  },
  {
    title: true,
    name: 'MANAGEMENT'
  },
  {
    name: 'Team',
    url: '/team',
    iconComponent: { name: 'cil-people' }
  },
  {
    name: 'Settings',
    url: '/settings',
    iconComponent: { name: 'cil-settings' }
  }
];
