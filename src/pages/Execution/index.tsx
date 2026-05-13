import { useEffect, useState } from 'react';
import { Play, XCircle, RefreshCw, ChevronRight, Terminal } from 'lucide-react';
import { Badge } from '../../components/ui/Badge';
import { StatusDot } from '../../components/ui/StatusDot';
import { Button } from '../../components/ui/Button';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setActiveRun, upsertRun, addLiveEvent, updateRunStatus } from '../../features/execution/executionSlice';
import { wsService } from '../../services/websocket';
import { formatDistanceToNow } from 'date-fns';
import type { Environment } from '../../types';

export default function ExecutionPage() {
  const dispatch = useAppDispatch();
  const { runs, activeRunId, liveEvents } = useAppSelector((s) => s.execution);
  const activeRun = runs.find((r) => r.id === activeRunId);
  const [logFilter, setLogFilter] = useState('');

  useEffect(() => {
    wsService.connect();
    const unsub = wsService.subscribe((event) => {
      if (event.type === 'run.started') dispatch(upsertRun(event.run));
      if (event.type === 'run.log') dispatch(addLiveEvent({ runId: event.runId, message: event.message }));
      if (event.type === 'run.completed') dispatch(updateRunStatus({ runId: event.runId, status: event.status }));
    });
    return () => { wsService.disconnect(); unsub(); };
  }, [dispatch]);

  const runEvents = liveEvents.filter((e) => !activeRunId || e.runId === activeRunId)
    .filter((e) => !logFilter || e.message.toLowerCase().includes(logFilter.toLowerCase()));

  return (
    <div className="flex h-full overflow-hidden">
      {/* Run list */}
      <div className="w-72 flex-shrink-0 border-r border-gray-800 flex flex-col">
        <div className="p-3 border-b border-gray-800">
          <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Runs</h2>
        </div>
        <div className="flex-1 overflow-y-auto divide-y divide-gray-800/50">
          {runs.slice(0, 30).map((run) => (
            <div
              key={run.id}
              className={`p-3 cursor-pointer hover:bg-gray-800/50 transition-colors ${activeRunId === run.id ? 'bg-gray-800 border-l-2 border-brand-500' : ''}`}
              onClick={() => dispatch(setActiveRun(run.id === activeRunId ? null : run.id))}
            >
              <div className="flex items-center gap-2 mb-1">
                <StatusDot status={run.status} />
                <span className="text-xs font-medium text-gray-300 flex-1 truncate">{run.workflowName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[10px] text-gray-600">{run.id}</span>
                <Badge variant={run.environment as Environment}>{run.environment}</Badge>
              </div>
              <p className="text-[10px] text-gray-600 mt-0.5">{formatDistanceToNow(new Date(run.startedAt), { addSuffix: true })}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Run detail */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {activeRun ? (
          <>
            {/* Run header */}
            <div className="px-4 py-3 border-b border-gray-800 flex items-center gap-3">
              <StatusDot status={activeRun.status} />
              <div className="flex-1">
                <h3 className="text-sm font-medium text-gray-100">{activeRun.workflowName}</h3>
                <p className="text-xs text-gray-500">{activeRun.id} · triggered by {activeRun.triggeredBy}</p>
              </div>
              {activeRun.durationMs && <span className="text-xs text-gray-500">{(activeRun.durationMs / 1000).toFixed(2)}s</span>}
              {activeRun.cost && <span className="text-xs text-gray-500">${activeRun.cost.toFixed(4)}</span>}
              <div className="flex items-center gap-2">
                {activeRun.status === 'running' && (
                  <Button size="sm" variant="danger" onClick={() => dispatch(updateRunStatus({ runId: activeRun.id, status: 'cancelled' }))}>
                    <XCircle size={12} /> Cancel
                  </Button>
                )}
                {(activeRun.status === 'failed' || activeRun.status === 'cancelled') && (
                  <Button size="sm" variant="secondary">
                    <RefreshCw size={12} /> Retry
                  </Button>
                )}
              </div>
            </div>

            {/* Steps */}
            <div className="p-4 border-b border-gray-800">
              <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Step Trace</h4>
              <div className="space-y-2">
                {activeRun.steps.map((step, i) => (
                  <div key={step.id} className="flex items-center gap-3">
                    <div className="flex items-center gap-2 flex-1">
                      <StatusDot status={step.status} />
                      <span className="text-xs text-gray-300">{step.nodeName}</span>
                      <span className="text-[10px] text-gray-600 bg-gray-800 px-1.5 py-0.5 rounded">{step.nodeType}</span>
                    </div>
                    {step.durationMs && <span className="text-[10px] text-gray-600">{step.durationMs}ms</span>}
                    {step.tokensUsed && <span className="text-[10px] text-gray-600">{step.tokensUsed} tok</span>}
                    {i < activeRun.steps.length - 1 && <ChevronRight size={10} className="text-gray-700" />}
                  </div>
                ))}
                {activeRun.steps.length === 0 && <p className="text-xs text-gray-600">No steps recorded yet...</p>}
              </div>
              {activeRun.error && (
                <div className="mt-3 p-2 bg-red-950/50 border border-red-900 rounded text-xs text-red-400">
                  {activeRun.error}
                </div>
              )}
            </div>

            {/* Live log */}
            <div className="flex-1 flex flex-col overflow-hidden p-4">
              <div className="flex items-center justify-between mb-2">
                <h4 className="text-xs font-semibold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                  <Terminal size={11} /> Live Log
                  {activeRun.status === 'running' && <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />}
                </h4>
                <input
                  value={logFilter}
                  onChange={(e) => setLogFilter(e.target.value)}
                  placeholder="Filter..."
                  className="text-xs px-2 py-1 bg-gray-800 border border-gray-700 rounded text-gray-400 focus:outline-none w-28"
                />
              </div>
              <div className="flex-1 overflow-y-auto bg-gray-900 rounded-lg p-3 font-mono text-[11px] space-y-0.5">
                {runEvents.length === 0 && <p className="text-gray-700">Waiting for events...</p>}
                {runEvents.map((e, i) => (
                  <div key={i} className="flex gap-2">
                    <span className="text-gray-700 flex-shrink-0">{new Date(e.ts).toLocaleTimeString()}</span>
                    <span className="text-gray-400">{e.message}</span>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-center">
            <div>
              <Play size={32} className="text-gray-700 mx-auto mb-3" />
              <p className="text-sm text-gray-500">Select a run to view details</p>
              <p className="text-xs text-gray-700 mt-1">New runs appear automatically via WebSocket</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
