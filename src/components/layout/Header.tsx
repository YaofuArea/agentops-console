import { Bell, ChevronDown, Search } from 'lucide-react';
import { useAppSelector, useAppDispatch } from '../../app/hooks';
import { setEnvironment } from '../../features/ui/uiSlice';
import { markAllRead } from '../../features/notifications/notificationSlice';
import { Badge } from '../ui/Badge';
import type { Environment } from '../../types';
import * as DropdownMenu from '@radix-ui/react-dropdown-menu';

const envOptions: { value: Environment; label: string }[] = [
  { value: 'draft', label: 'Draft' },
  { value: 'staging', label: 'Staging' },
  { value: 'production', label: 'Production' },
];

export function Header({ title }: { title: string }) {
  const dispatch = useAppDispatch();
  const env = useAppSelector((s) => s.ui.activeEnvironment);
  const user = useAppSelector((s) => s.auth.user);
  const unread = useAppSelector((s) => s.notifications.items.filter((n) => !n.read).length);

  return (
    <header className="h-14 flex items-center justify-between px-6 border-b border-gray-800 bg-gray-950/80 backdrop-blur sticky top-0 z-10">
      <h1 className="text-base font-semibold text-gray-100">{title}</h1>

      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="pl-8 pr-3 py-1.5 text-sm bg-gray-800 border border-gray-700 rounded-lg text-gray-300 placeholder-gray-600 focus:outline-none focus:border-brand-600 w-48"
          />
        </div>

        {/* Environment switcher */}
        <DropdownMenu.Root>
          <DropdownMenu.Trigger asChild>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gray-800 border border-gray-700 text-sm text-gray-300 hover:border-gray-600 transition-colors">
              <Badge variant={env as 'draft' | 'staging' | 'production'}>{env}</Badge>
              <ChevronDown size={12} className="text-gray-500" />
            </button>
          </DropdownMenu.Trigger>
          <DropdownMenu.Portal>
            <DropdownMenu.Content className="bg-gray-800 border border-gray-700 rounded-lg p-1 shadow-xl z-50 min-w-36" sideOffset={4}>
              {envOptions.map((opt) => (
                <DropdownMenu.Item
                  key={opt.value}
                  className="flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:text-gray-100 hover:bg-gray-700 rounded-md cursor-pointer outline-none"
                  onClick={() => dispatch(setEnvironment(opt.value))}
                >
                  <Badge variant={opt.value}>{opt.label}</Badge>
                </DropdownMenu.Item>
              ))}
            </DropdownMenu.Content>
          </DropdownMenu.Portal>
        </DropdownMenu.Root>

        {/* Notifications */}
        <button
          className="relative p-2 rounded-lg text-gray-400 hover:text-gray-200 hover:bg-gray-800 transition-colors"
          onClick={() => dispatch(markAllRead())}
        >
          <Bell size={16} />
          {unread > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 rounded-full text-[9px] font-bold text-white flex items-center justify-center">
              {unread}
            </span>
          )}
        </button>

        {/* User */}
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-full bg-brand-700 flex items-center justify-center text-xs font-medium text-white">
            {user?.name.split(' ').map((n) => n[0]).join('').slice(0, 2)}
          </div>
          {user && <span className="text-sm text-gray-400 hidden md:block">{user.name}</span>}
        </div>
      </div>
    </header>
  );
}
