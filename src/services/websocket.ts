import type { AgentRun, RunStep } from '../types';

type WSHandler = (event: WSEvent) => void;

export type WSEvent =
  | { type: 'run.started'; run: AgentRun }
  | { type: 'run.step.started'; runId: string; step: RunStep }
  | { type: 'run.step.completed'; runId: string; step: RunStep }
  | { type: 'run.completed'; runId: string; status: 'success' | 'failed' | 'cancelled' }
  | { type: 'run.log'; runId: string; stepId: string; message: string };

class MockWebSocketService {
  private handlers: WSHandler[] = [];
  private intervalId?: ReturnType<typeof setInterval>;

  connect() {
    // Simulate receiving live events every few seconds
    this.intervalId = setInterval(() => {
      const runId = `run_live_${Date.now()}`;
      this.emit({ type: 'run.started', run: this.makeLiveRun(runId) });
      setTimeout(() => {
        this.emit({ type: 'run.log', runId, stepId: 's1', message: '[input] Received user query' });
      }, 800);
      setTimeout(() => {
        this.emit({ type: 'run.step.completed', runId, step: { id: 's1', nodeId: 'n1', nodeName: 'Input', nodeType: 'input', status: 'success', startedAt: new Date().toISOString(), durationMs: 12 } });
      }, 1200);
      setTimeout(() => {
        this.emit({ type: 'run.log', runId, stepId: 's3', message: '[llm] Calling claude-3-5-sonnet...' });
      }, 1800);
      setTimeout(() => {
        this.emit({ type: 'run.completed', runId, status: Math.random() > 0.15 ? 'success' : 'failed' });
      }, 4000);
    }, 8000);
  }

  disconnect() {
    if (this.intervalId) clearInterval(this.intervalId);
  }

  subscribe(handler: WSHandler) {
    this.handlers.push(handler);
    return () => {
      this.handlers = this.handlers.filter((h) => h !== handler);
    };
  }

  private emit(event: WSEvent) {
    this.handlers.forEach((h) => h(event));
  }

  private makeLiveRun(id: string): AgentRun {
    return {
      id,
      workflowId: 'wf_001',
      workflowName: 'Customer Support Agent',
      status: 'running',
      startedAt: new Date().toISOString(),
      triggeredBy: 'api',
      environment: 'production',
      steps: [],
    };
  }
}

export const wsService = new MockWebSocketService();
