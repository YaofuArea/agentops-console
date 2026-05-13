import { useState } from 'react';
import { Rocket, CheckCircle, XCircle, RotateCcw, Clock, AlertTriangle } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Button } from '../../components/ui/Button';
import { MOCK_DEPLOYMENTS } from '../../services/mockData';
import { useAppSelector } from '../../app/hooks';
import { hasPermission } from '../../features/auth/permissions';
import { formatDistanceToNow, format } from 'date-fns';
import type { Deployment } from '../../types';

const statusIcons = {
  pending_approval: <Clock size={14} className="text-yellow-400" />,
  approved: <CheckCircle size={14} className="text-blue-400" />,
  rejected: <XCircle size={14} className="text-red-400" />,
  deployed: <CheckCircle size={14} className="text-green-400" />,
  rolled_back: <RotateCcw size={14} className="text-orange-400" />,
};

const statusBadge = {
  pending_approval: 'warning',
  approved: 'info',
  rejected: 'error',
  deployed: 'success',
  rolled_back: 'warning',
} as const;

interface ApprovalModalProps {
  deployment: Deployment;
  onApprove: () => void;
  onReject: () => void;
  onClose: () => void;
}

function ApprovalModal({ deployment, onApprove, onReject, onClose }: ApprovalModalProps) {
  const [notes, setNotes] = useState('');
  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 w-full max-w-md shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <h3 className="text-base font-semibold text-gray-100 mb-1">Review Deployment</h3>
        <p className="text-sm text-gray-400 mb-4">{deployment.workflowName} v{deployment.version} to {deployment.environment}</p>
        <div className="space-y-3 mb-4">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Requested by</span>
            <span className="text-gray-300">{deployment.requestedBy}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Requested</span>
            <span className="text-gray-300">{formatDistanceToNow(new Date(deployment.requestedAt), { addSuffix: true })}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Target environment</span>
            <Badge variant={deployment.environment}>{deployment.environment}</Badge>
          </div>
        </div>
        <textarea
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Review notes (optional)..."
          className="w-full px-3 py-2 text-sm bg-gray-800 border border-gray-700 rounded-lg text-gray-300 placeholder-gray-600 focus:outline-none focus:border-brand-600 resize-none h-20 mb-4"
        />
        {deployment.environment === 'production' && (
          <div className="flex items-center gap-2 p-2.5 bg-yellow-950/50 border border-yellow-900 rounded-lg text-xs text-yellow-400 mb-4">
            <AlertTriangle size={13} /> This deployment targets production. Please review carefully.
          </div>
        )}
        <div className="flex items-center gap-2 justify-end">
          <Button size="sm" variant="ghost" onClick={onClose}>Cancel</Button>
          <Button size="sm" variant="danger" onClick={onReject}><XCircle size={13} /> Reject</Button>
          <Button size="sm" variant="success" onClick={onApprove}><CheckCircle size={13} /> Approve &amp; Deploy</Button>
        </div>
      </div>
    </div>
  );
}

export default function DeploymentsPage() {
  const user = useAppSelector((s) => s.auth.user);
  const [reviewing, setReviewing] = useState<Deployment | null>(null);
  const [deployments, setDeployments] = useState(MOCK_DEPLOYMENTS);
  const canApprove = user && hasPermission(user.role, 'deployment.approve');
  const canRollback = user && hasPermission(user.role, 'deployment.rollback');

  const handleApprove = () => {
    if (!reviewing) return;
    setDeployments((prev) => prev.map((d) => d.id === reviewing.id ? { ...d, status: 'deployed' as const, deployedAt: new Date().toISOString() } : d));
    setReviewing(null);
  };
  const handleReject = () => {
    if (!reviewing) return;
    setDeployments((prev) => prev.map((d) => d.id === reviewing.id ? { ...d, status: 'rejected' as const } : d));
    setReviewing(null);
  };

  const pending = deployments.filter((d) => d.status === 'pending_approval');

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Pending approvals */}
      {pending.length > 0 && (
        <Card className="border-yellow-900/50">
          <h3 className="text-sm font-semibold text-yellow-400 mb-3 flex items-center gap-2">
            <Clock size={14} /> {pending.length} Pending Approval{pending.length > 1 ? 's' : ''}
          </h3>
          <div className="space-y-3">
            {pending.map((d) => (
              <div key={d.id} className="flex items-center gap-3 p-3 bg-gray-800 rounded-lg">
                <Rocket size={14} className="text-yellow-400" />
                <div className="flex-1">
                  <p className="text-sm text-gray-200">{d.workflowName} <span className="text-gray-500">v{d.version}</span></p>
                  <p className="text-xs text-gray-500">Requested by {d.requestedBy} · {formatDistanceToNow(new Date(d.requestedAt), { addSuffix: true })}</p>
                </div>
                <Badge variant={d.environment as 'draft' | 'staging' | 'production'}>{d.environment}</Badge>
                {canApprove && (
                  <Button size="sm" variant="primary" onClick={() => setReviewing(d)}>Review</Button>
                )}
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* All deployments */}
      <Card>
        <h3 className="text-sm font-medium text-gray-300 mb-3">All Deployments</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-800">
                {['Workflow', 'Version', 'Environment', 'Status', 'Requested By', 'Date', 'Actions'].map((h) => (
                  <th key={h} className="text-left py-2 px-3 text-gray-500 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {deployments.map((d) => (
                <tr key={d.id} className="border-b border-gray-800/50 hover:bg-gray-800/30">
                  <td className="py-2.5 px-3 text-gray-300">{d.workflowName}</td>
                  <td className="py-2.5 px-3 text-gray-500 font-mono">v{d.version}</td>
                  <td className="py-2.5 px-3"><Badge variant={d.environment as 'draft' | 'staging' | 'production'}>{d.environment}</Badge></td>
                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-1.5">
                      {statusIcons[d.status]}
                      <Badge variant={statusBadge[d.status]}>{d.status.replace('_', ' ')}</Badge>
                    </div>
                  </td>
                  <td className="py-2.5 px-3 text-gray-400">{d.requestedBy}</td>
                  <td className="py-2.5 px-3 text-gray-500">{format(new Date(d.requestedAt), 'MMM d, HH:mm')}</td>
                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-1">
                      {d.status === 'pending_approval' && canApprove && (
                        <Button size="sm" variant="primary" onClick={() => setReviewing(d)}>Review</Button>
                      )}
                      {d.status === 'deployed' && canRollback && (
                        <Button size="sm" variant="ghost" onClick={() => setDeployments((prev) => prev.map((dep) => dep.id === d.id ? { ...dep, status: 'rolled_back' as const } : dep))}>
                          <RotateCcw size={11} /> Rollback
                        </Button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {reviewing && (
        <ApprovalModal deployment={reviewing} onApprove={handleApprove} onReject={handleReject} onClose={() => setReviewing(null)} />
      )}
    </div>
  );
}
