export type Environment = 'draft' | 'staging' | 'production';
export type Role = 'viewer' | 'developer' | 'approver' | 'admin';
export type RunStatus = 'pending' | 'running' | 'success' | 'failed' | 'cancelled';
export type DeploymentStatus = 'pending_approval' | 'approved' | 'rejected' | 'deployed' | 'rolled_back';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
  orgId: string;
  avatar?: string;
}

export interface Organization {
  id: string;
  name: string;
  plan: 'starter' | 'pro' | 'enterprise';
}

export interface WorkflowNode {
  id: string;
  type: 'llm' | 'tool' | 'condition' | 'input' | 'output' | 'retrieval';
  label: string;
  config: Record<string, unknown>;
  position: { x: number; y: number };
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  label?: string;
}

export interface Workflow {
  id: string;
  name: string;
  description: string;
  orgId: string;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
  environment: Environment;
  status: 'active' | 'archived';
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
  version: number;
  tags: string[];
}

export interface AgentRun {
  id: string;
  workflowId: string;
  workflowName: string;
  status: RunStatus;
  startedAt: string;
  endedAt?: string;
  durationMs?: number;
  triggeredBy: string;
  environment: Environment;
  steps: RunStep[];
  cost?: number;
  tokensUsed?: number;
  error?: string;
}

export interface RunStep {
  id: string;
  nodeId: string;
  nodeName: string;
  nodeType: string;
  status: RunStatus;
  startedAt: string;
  endedAt?: string;
  durationMs?: number;
  input?: unknown;
  output?: unknown;
  error?: string;
  tokensUsed?: number;
  model?: string;
}

export interface Deployment {
  id: string;
  workflowId: string;
  workflowName: string;
  version: number;
  environment: Environment;
  status: DeploymentStatus;
  requestedBy: string;
  requestedAt: string;
  reviewedBy?: string;
  reviewedAt?: string;
  deployedAt?: string;
  notes?: string;
  previousDeploymentId?: string;
}

export interface AuditLog {
  id: string;
  orgId: string;
  userId: string;
  userName: string;
  action: string;
  resource: string;
  resourceId: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
  ipAddress?: string;
}

export interface EvalRun {
  id: string;
  workflowId: string;
  workflowName: string;
  promptVersion: string;
  modelVersion: string;
  runAt: string;
  totalCases: number;
  passCount: number;
  failCount: number;
  passRate: number;
  avgLatencyMs: number;
  p95LatencyMs: number;
  avgCostUsd: number;
  totalCostUsd: number;
  regressionFlag: boolean;
}

export interface EvalCase {
  id: string;
  evalRunId: string;
  input: string;
  expectedOutput: string;
  actualOutput: string;
  passed: boolean;
  latencyMs: number;
  costUsd: number;
  score?: number;
}

export interface Notification {
  id: string;
  type: 'info' | 'success' | 'warning' | 'error';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}
