import { Activity, GitBranch, Rocket, TrendingUp, CheckCircle, Zap } from 'lucide-react';
import { MetricCard } from '../../components/ui/MetricCard';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { StatusDot } from '../../components/ui/StatusDot';
import { MOCK_RUNS, MOCK_WORKFLOWS, MOCK_DEPLOYMENTS } from '../../services/mockData';
import { useAppSelector } from '../../app/hooks';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';

const runsByHour = Array.from({ length: 12 }, (_, i) => ({
  hour: `${(new Date().getHours() - 11 + i + 24) % 24}:00`,
  runs: Math.floor(Math.random() * 40 + 10),
  success: Math.floor(Math.random() * 35 + 8),
}));

const latencyData = Array.from({ length: 14 }, (_, i) => ({
  day: `Day ${i + 1}`,
  p50: 1800 + Math.random() * 400,
  p95: 3800 + Math.random() * 800,
}));

export default function Dashboard() {
  const env = useAppSelector((s) => s.ui.activeEnvironment);
  const liveRuns = MOCK_RUNS.filter((r) => r.status === 'running').length;
  const successRate = (MOCK_RUNS.filter((r) => r.status === 'success').length / MOCK_RUNS.filter((r) => r.status !== 'running').length * 100).toFixed(1);

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Env banner */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Badge variant={env as 'draft' | 'staging' | 'production'}>{env.toUpperCase()}</Badge>
          <span className="text-sm text-gray-500">Viewing {env} environment</span>
        </div>
        {liveRuns > 0 && (
          <div className="flex items-center gap-1.5 text-sm text-blue-400">
            <span className="w-2 h-2 bg-blue-400 rounded-full animate-pulse" />
            {liveRuns} run{liveRuns > 1 ? 's' : ''} live
          </div>
        )}
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Active Workflows" value={MOCK_WORKFLOWS.length} delta={12} icon={<GitBranch size={20} />} color="blue" />
        <MetricCard label="Success Rate" value={`${successRate}%`} delta={2.3} icon={<CheckCircle size={20} />} color="green" />
        <MetricCard label="Avg Latency" value="2.4s" delta={-8.1} icon={<Zap size={20} />} color="yellow" />
        <MetricCard label="Pending Approvals" value={MOCK_DEPLOYMENTS.filter((d) => d.status === 'pending_approval').length} icon={<Rocket size={20} />} color="default" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <h3 className="text-sm font-medium text-gray-300 mb-4 flex items-center gap-2">
            <Activity size={14} className="text-brand-400" /> Run Volume (last 12h)
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={runsByHour} barGap={2}>
              <XAxis dataKey="hour" tick={{ fontSize: 10, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#6b7280' }} axisLine={false} tickLine={false} width={28} />
              <Tooltip contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="success" stackId="a" fill="#10b981" radius={[0, 0, 2, 2]} name="Success" />
              <Bar dataKey="runs" stackId="a" fill="#374151" radius={[2, 2, 0, 0]} name="Total" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-sm font-medium text-gray-300 mb-4 flex items-center gap-2">
            <TrendingUp size={14} className="text-brand-400" /> Latency Trend (14d)
          </h3>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={latencyData}>
              <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#6b7280' }} axisLine={false} tickLine={false} width={40} unit="ms" />
              <Tooltip contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8, fontSize: 12 }} formatter={(v) => [`${Number(v).toFixed(0)}ms`]} />
              <Line dataKey="p50" stroke="#5c7cfa" strokeWidth={2} dot={false} name="p50" />
              <Line dataKey="p95" stroke="#f59e0b" strokeWidth={2} dot={false} strokeDasharray="4 2" name="p95" />
            </LineChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Recent Runs */}
      <Card>
        <h3 className="text-sm font-medium text-gray-300 mb-3">Recent Runs</h3>
        <div className="space-y-1">
          {MOCK_RUNS.slice(0, 8).map((run) => (
            <div key={run.id} className="flex items-center gap-3 py-2 px-2 hover:bg-gray-800 rounded-lg transition-colors">
              <StatusDot status={run.status} />
              <span className="text-sm text-gray-300 flex-1 truncate">{run.workflowName}</span>
              <span className="text-xs text-gray-600">{run.id}</span>
              <Badge variant={run.environment as 'draft' | 'staging' | 'production'}>{run.environment}</Badge>
              {run.durationMs && <span className="text-xs text-gray-500 w-14 text-right">{(run.durationMs / 1000).toFixed(1)}s</span>}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
