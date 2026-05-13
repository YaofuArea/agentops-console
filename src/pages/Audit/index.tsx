import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { MOCK_AUDIT_LOGS } from '../../services/mockData';
import { format } from 'date-fns';

const actionBadgeVariant = (action: string): 'success' | 'error' | 'info' | 'warning' | 'default' => {
  if (action.includes('create') || action.includes('approve') || action.includes('deploy')) return 'success';
  if (action.includes('delete') || action.includes('reject') || action.includes('cancel')) return 'error';
  if (action.includes('update') || action.includes('edit')) return 'info';
  return 'default';
};

export default function AuditPage() {
  const [search, setSearch] = useState('');
  const filtered = MOCK_AUDIT_LOGS.filter(
    (log) =>
      log.action.includes(search.toLowerCase()) ||
      log.userName.toLowerCase().includes(search.toLowerCase()) ||
      log.resource.includes(search.toLowerCase()),
  );

  return (
    <div className="p-6 space-y-4 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search actions, users, resources..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-gray-800 border border-gray-700 rounded-lg text-gray-300 placeholder-gray-600 focus:outline-none focus:border-brand-600"
          />
        </div>
        <button className="flex items-center gap-1.5 px-3 py-2 text-sm bg-gray-800 border border-gray-700 rounded-lg text-gray-400 hover:border-gray-600">
          <Filter size={13} /> Filter
        </button>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-800">
                {['Timestamp', 'User', 'Action', 'Resource', 'Resource ID', 'IP Address'].map((h) => (
                  <th key={h} className="text-left py-2 px-3 text-gray-500 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((log) => (
                <tr key={log.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                  <td className="py-2.5 px-3 text-gray-500 font-mono whitespace-nowrap">{format(new Date(log.timestamp), 'MMM d HH:mm:ss')}</td>
                  <td className="py-2.5 px-3 text-gray-300">{log.userName}</td>
                  <td className="py-2.5 px-3">
                    <Badge variant={actionBadgeVariant(log.action)}>{log.action}</Badge>
                  </td>
                  <td className="py-2.5 px-3 text-gray-400">{log.resource}</td>
                  <td className="py-2.5 px-3 text-gray-600 font-mono">{log.resourceId}</td>
                  <td className="py-2.5 px-3 text-gray-600">{log.ipAddress ?? '—'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-gray-600 mt-3 px-1">Showing {filtered.length} of {MOCK_AUDIT_LOGS.length} entries</p>
      </Card>
    </div>
  );
}
