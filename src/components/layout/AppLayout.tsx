import { Outlet, useLocation } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

const titles: Record<string, string> = {
  '/': 'Dashboard',
  '/workflows': 'Workflows',
  '/evaluation': 'Evaluation',
  '/deployments': 'Deployments',
  '/audit': 'Audit Logs',
  '/settings': 'Settings',
};

export function AppLayout() {
  const { pathname } = useLocation();
  const base = '/' + pathname.split('/')[1];
  const title = pathname.startsWith('/execution') ? 'Execution Monitor' :
    pathname.startsWith('/workflows/') ? 'Workflow Editor' :
    titles[base] ?? 'AgentOps';

  return (
    <div className="flex h-screen overflow-hidden bg-gray-950">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header title={title} />
        <main className="flex-1 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
