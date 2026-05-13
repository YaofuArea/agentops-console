import { NavLink } from 'react-router-dom';
import { clsx } from 'clsx';
import {
  LayoutDashboard, GitBranch, Play, BarChart2, Rocket, FileText, Settings, ChevronLeft, Bot
} from 'lucide-react';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { toggleSidebar } from '../../features/ui/uiSlice';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/workflows', icon: GitBranch, label: 'Workflows' },
  { to: '/execution', icon: Play, label: 'Execution' },
  { to: '/evaluation', icon: BarChart2, label: 'Evaluation' },
  { to: '/deployments', icon: Rocket, label: 'Deployments' },
  { to: '/audit', icon: FileText, label: 'Audit Logs' },
  { to: '/settings', icon: Settings, label: 'Settings' },
];

export function Sidebar() {
  const collapsed = useAppSelector((s) => s.ui.sidebarCollapsed);
  const dispatch = useAppDispatch();

  return (
    <aside className={clsx(
      'flex flex-col bg-gray-900 border-r border-gray-800 transition-all duration-200 h-screen sticky top-0',
      collapsed ? 'w-16' : 'w-56',
    )}>
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 py-4 border-b border-gray-800">
        <div className="flex-shrink-0 w-7 h-7 bg-brand-600 rounded-lg flex items-center justify-center">
          <Bot size={14} className="text-white" />
        </div>
        {!collapsed && <span className="font-semibold text-sm text-gray-100">AgentOps</span>}
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {navItems.map(({ to, icon: Icon, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => clsx(
              'flex items-center gap-3 px-2.5 py-2 rounded-lg text-sm transition-colors',
              isActive
                ? 'bg-brand-900/60 text-brand-300 border border-brand-800/50'
                : 'text-gray-400 hover:text-gray-200 hover:bg-gray-800',
            )}
          >
            <Icon size={16} className="flex-shrink-0" />
            {!collapsed && <span>{label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Collapse button */}
      <div className="p-2 border-t border-gray-800">
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="w-full flex items-center justify-center p-2 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-gray-800 transition-colors"
        >
          <ChevronLeft size={16} className={clsx('transition-transform', collapsed && 'rotate-180')} />
        </button>
      </div>
    </aside>
  );
}
