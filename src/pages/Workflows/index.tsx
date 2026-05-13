import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Search, GitBranch, Edit2, Trash2, Copy } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { MOCK_WORKFLOWS } from '../../services/mockData';
import { useAppSelector } from '../../app/hooks';
import { hasPermission } from '../../features/auth/permissions';
import { formatDistanceToNow } from 'date-fns';
import type { Environment } from '../../types';

export default function WorkflowsPage() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const user = useAppSelector((s) => s.auth.user);
  const canCreate = user && hasPermission(user.role, 'workflow.create');

  const filtered = MOCK_WORKFLOWS.filter(
    (w) => w.name.toLowerCase().includes(search.toLowerCase()) || w.tags.some((t) => t.includes(search.toLowerCase())),
  );

  return (
    <div className="p-6 space-y-4 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search workflows..."
            className="pl-9 pr-3 py-2 text-sm bg-gray-800 border border-gray-700 rounded-lg text-gray-300 placeholder-gray-600 focus:outline-none focus:border-brand-600 w-64"
          />
        </div>
        {canCreate && (
          <Button variant="primary" size="sm" onClick={() => navigate('/workflows/new')}>
            <Plus size={14} /> New Workflow
          </Button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((wf) => (
          <Card key={wf.id} className="group" onClick={() => navigate(`/workflows/${wf.id}`)}>
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-brand-900/50 border border-brand-800 rounded-lg flex items-center justify-center">
                  <GitBranch size={14} className="text-brand-400" />
                </div>
                <div>
                  <h3 className="text-sm font-medium text-gray-100">{wf.name}</h3>
                  <p className="text-xs text-gray-500">v{wf.version}</p>
                </div>
              </div>
              <Badge variant={wf.environment as Environment}>{wf.environment}</Badge>
            </div>
            <p className="text-xs text-gray-500 mb-3 line-clamp-2">{wf.description}</p>
            <div className="flex items-center gap-2 mb-3 flex-wrap">
              {wf.tags.map((t) => (
                <span key={t} className="text-xs px-1.5 py-0.5 bg-gray-800 text-gray-400 rounded">{t}</span>
              ))}
            </div>
            <div className="flex items-center justify-between border-t border-gray-800 pt-2 mt-2">
              <span className="text-xs text-gray-600">{formatDistanceToNow(new Date(wf.updatedAt), { addSuffix: true })}</span>
              <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1 rounded text-gray-500 hover:text-gray-300 hover:bg-gray-700" onClick={(e) => { e.stopPropagation(); }}>
                  <Copy size={12} />
                </button>
                <button className="p-1 rounded text-gray-500 hover:text-gray-300 hover:bg-gray-700" onClick={(e) => { e.stopPropagation(); navigate(`/workflows/${wf.id}`); }}>
                  <Edit2 size={12} />
                </button>
                {user && hasPermission(user.role, 'workflow.delete') && (
                  <button className="p-1 rounded text-gray-500 hover:text-red-400 hover:bg-gray-700" onClick={(e) => { e.stopPropagation(); }}>
                    <Trash2 size={12} />
                  </button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
