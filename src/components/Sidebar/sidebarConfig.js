import {
  LuLayoutDashboard,
  LuMic,
  LuHistory,
  LuListChecks,
  LuTrendingUp,
  LuSettings,
  LuLogOut,
} from 'react-icons/lu';

export const primaryNavItems = [
  { label: 'Dashboard', path: '/dashboard', icon: LuLayoutDashboard },
  { label: 'Practice', path: '/practice', icon: LuMic },
  { label: 'Sessions', path: '/sessions', icon: LuHistory },
  { label: 'Questions', path: '/questions', icon: LuListChecks },
  { label: 'Progress', path: '/progress', icon: LuTrendingUp },
];

export const secondaryNavItems = [
  { label: 'Settings', path: '/settings', icon: LuSettings },
];

export const logoutItem = { label: 'Logout', icon: LuLogOut };
