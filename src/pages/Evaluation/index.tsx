import { useState } from 'react';
import { BarChart2, TrendingUp, AlertTriangle, CheckCircle } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { MetricCard } from '../../components/ui/MetricCard';
import { MOCK_EVAL_RUNS } from '../../services/mockData';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
  ScatterChart, Scatter, ZAxis,
} from 'recharts';
import { format } from 'date-fns';

export default function EvaluationPage() {
  const [selected, setSelected] = useState<string | null>(null);

  const latestRun = MOCK_EVAL_RUNS[MOCK_EVAL_RUNS.length - 1];
  const prevRun = MOCK_EVAL_RUNS[MOCK_EVAL_RUNS.length - 2];
  const passRateDelta = ((latestRun.passRate - prevRun.passRate) / prevRun.passRate * 100);
  const latencyDelta = ((latestRun.avgLatencyMs - prevRun.avgLatencyMs) / prevRun.avgLatencyMs * 100);
  const costDelta = ((latestRun.avgCostUsd - prevRun.avgCostUsd) / prevRun.avgCostUsd * 100);

  const timelineData = MOCK_EVAL_RUNS.map((r) => ({
    date: format(new Date(r.runAt), 'MMM d'),
    passRate: (r.passRate * 100).toFixed(1),
    latency: r.avgLatencyMs,
    cost: (r.avgCostUsd * 1000).toFixed(2),
    regression: r.regressionFlag,
    model: r.modelVersion,
  }));

  const scatterData = MOCK_EVAL_RUNS.map((r) => ({
    x: r.avgLatencyMs,
    y: r.passRate * 100,
    z: r.totalCostUsd,
    name: `${r.promptVersion} / ${r.modelVersion}`,
  }));

  return (
    <div className="p-6 space-y-6 animate-fade-in">
      {/* Summary metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricCard label="Pass Rate" value={`${(latestRun.passRate * 100).toFixed(1)}%`} delta={passRateDelta} icon={<CheckCircle size={20} />} color="green" />
        <MetricCard label="Avg Latency" value={`${latestRun.avgLatencyMs}ms`} delta={latencyDelta} icon={<BarChart2 size={20} />} color="blue" />
        <MetricCard label="Avg Cost / Run" value={`$${latestRun.avgCostUsd.toFixed(4)}`} delta={costDelta} icon={<TrendingUp size={20} />} color="yellow" />
        <MetricCard label="Total Cases" value={latestRun.totalCases.toLocaleString()} icon={<CheckCircle size={20} />} color="default" />
      </div>

      {/* Pass rate trend */}
      <Card>
        <h3 className="text-sm font-medium text-gray-300 mb-4">Pass Rate Trend</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={timelineData}>
            <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#6b7280' }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 10, fill: '#6b7280' }} axisLine={false} tickLine={false} width={36} unit="%" domain={[70, 100]} />
            <Tooltip contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8, fontSize: 12 }} formatter={(v) => [`${v}%`, 'Pass Rate']} />
            <Line dataKey="passRate" name="Pass Rate" stroke="#10b981" strokeWidth={2} dot={(p) => {
              const cx = p.cx ?? 0;
              const cy = p.cy ?? 0;
              const d = timelineData[p.index];
              return d?.regression
                ? <circle key={cx} cx={cx} cy={cy} r={5} fill="#ef4444" stroke="#7f1d1d" />
                : <circle key={cx} cx={cx} cy={cy} r={3} fill="#10b981" />;
            }} />
          </LineChart>
        </ResponsiveContainer>
        <p className="text-[10px] text-gray-600 mt-1"><span className="text-red-400">●</span> Red dots indicate regression flags</p>
      </Card>

      {/* Latency vs Cost scatter */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <Card>
          <h3 className="text-sm font-medium text-gray-300 mb-4">Latency Distribution</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={timelineData}>
              <XAxis dataKey="date" tick={{ fontSize: 10, fill: '#6b7280' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: '#6b7280' }} axisLine={false} tickLine={false} unit="ms" width={40} />
              <Tooltip contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8, fontSize: 12 }} />
              <Bar dataKey="latency" fill="#5c7cfa" radius={[4, 4, 0, 0]} name="Avg Latency (ms)" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        <Card>
          <h3 className="text-sm font-medium text-gray-300 mb-4">Latency vs. Pass Rate (bubble = cost)</h3>
          <ResponsiveContainer width="100%" height={180}>
            <ScatterChart>
              <XAxis dataKey="x" name="Latency" unit="ms" tick={{ fontSize: 10, fill: '#6b7280' }} axisLine={false} />
              <YAxis dataKey="y" name="Pass Rate" unit="%" tick={{ fontSize: 10, fill: '#6b7280' }} axisLine={false} domain={[70, 100]} />
              <ZAxis dataKey="z" range={[40, 200]} name="Cost" />
              <Tooltip contentStyle={{ background: '#111827', border: '1px solid #374151', borderRadius: 8, fontSize: 12 }} cursor={{ strokeDasharray: '3 3' }} />
              <Scatter data={scatterData} fill="#5c7cfa" opacity={0.8} />
            </ScatterChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Eval runs table */}
      <Card>
        <h3 className="text-sm font-medium text-gray-300 mb-3">Evaluation Runs</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-gray-800">
                {['Date', 'Prompt', 'Model', 'Pass Rate', 'Avg Latency', 'p95', 'Avg Cost', 'Status'].map((h) => (
                  <th key={h} className="text-left py-2 px-2 text-gray-500 font-medium">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MOCK_EVAL_RUNS.slice().reverse().map((run) => (
                <tr
                  key={run.id}
                  className={`border-b border-gray-800/50 hover:bg-gray-800/50 cursor-pointer transition-colors ${selected === run.id ? 'bg-gray-800/70' : ''}`}
                  onClick={() => setSelected(run.id === selected ? null : run.id)}
                >
                  <td className="py-2 px-2 text-gray-400">{format(new Date(run.runAt), 'MMM d')}</td>
                  <td className="py-2 px-2 text-gray-300 font-mono">{run.promptVersion}</td>
                  <td className="py-2 px-2 text-gray-400">{run.modelVersion.replace('claude-', '')}</td>
                  <td className="py-2 px-2">
                    <span className={run.passRate >= 0.85 ? 'text-green-400' : 'text-yellow-400'}>
                      {(run.passRate * 100).toFixed(1)}%
                    </span>
                  </td>
                  <td className="py-2 px-2 text-gray-400">{run.avgLatencyMs}ms</td>
                  <td className="py-2 px-2 text-gray-400">{run.p95LatencyMs}ms</td>
                  <td className="py-2 px-2 text-gray-400">${run.avgCostUsd.toFixed(4)}</td>
                  <td className="py-2 px-2">
                    {run.regressionFlag
                      ? <Badge variant="error"><AlertTriangle size={9} className="inline mr-0.5" />Regression</Badge>
                      : <Badge variant="success"><CheckCircle size={9} className="inline mr-0.5" />Pass</Badge>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
