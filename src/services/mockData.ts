import type { Workflow, AgentRun, Deployment, AuditLog, EvalRun, User } from '../types';

const now = new Date();
const ts = (offsetMs = 0) => new Date(now.getTime() - offsetMs).toISOString();

export const MOCK_ORG_ID = 'org_acme_corp';
export const MOCK_USER: User = {
  id: 'user_001',
  name: 'Alex Kim',
  email: 'alex.kim@acme.io',
  role: 'admin',
  orgId: MOCK_ORG_ID,
};

export const MOCK_WORKFLOWS: Workflow[] = [
  {
    id: 'wf_001',
    name: 'Customer Support Agent',
    description: 'Multi-step support triage with escalation logic',
    orgId: MOCK_ORG_ID,
    createdBy: 'user_001',
    createdAt: ts(7 * 86400000),
    updatedAt: ts(3600000),
    environment: 'production',
    status: 'active',
    version: 5,
    tags: ['support', 'customer-facing'],
    nodes: [
      { id: 'n1', type: 'input', label: 'User Query', config: {}, position: { x: 50, y: 150 } },
      { id: 'n2', type: 'retrieval', label: 'KB Lookup', config: { topK: 5 }, position: { x: 250, y: 150 } },
      { id: 'n3', type: 'llm', label: 'Classify Intent', config: { model: 'claude-3-5-sonnet', temperature: 0.1 }, position: { x: 450, y: 150 } },
      { id: 'n4', type: 'condition', label: 'Escalate?', config: { field: 'intent', value: 'escalate' }, position: { x: 650, y: 150 } },
      { id: 'n5', type: 'llm', label: 'Draft Response', config: { model: 'claude-3-5-sonnet', temperature: 0.7 }, position: { x: 850, y: 100 } },
      { id: 'n6', type: 'tool', label: 'Create Ticket', config: { service: 'zendesk' }, position: { x: 850, y: 250 } },
      { id: 'n7', type: 'output', label: 'Send Reply', config: {}, position: { x: 1050, y: 150 } },
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2' },
      { id: 'e2', source: 'n2', target: 'n3' },
      { id: 'e3', source: 'n3', target: 'n4' },
      { id: 'e4', source: 'n4', target: 'n5', label: 'no' },
      { id: 'e5', source: 'n4', target: 'n6', label: 'yes' },
      { id: 'e6', source: 'n5', target: 'n7' },
      { id: 'e7', source: 'n6', target: 'n7' },
    ],
  },
  {
    id: 'wf_002',
    name: 'Code Review Assistant',
    description: 'Automated PR review with security scanning',
    orgId: MOCK_ORG_ID,
    createdBy: 'user_002',
    createdAt: ts(14 * 86400000),
    updatedAt: ts(7200000),
    environment: 'staging',
    status: 'active',
    version: 2,
    tags: ['devtools', 'security'],
    nodes: [
      { id: 'n1', type: 'input', label: 'PR Diff', config: {}, position: { x: 50, y: 150 } },
      { id: 'n2', type: 'llm', label: 'Security Scan', config: { model: 'claude-opus-4' }, position: { x: 250, y: 150 } },
      { id: 'n3', type: 'llm', label: 'Quality Review', config: { model: 'claude-sonnet-4' }, position: { x: 450, y: 150 } },
      { id: 'n4', type: 'output', label: 'Post Comment', config: {}, position: { x: 650, y: 150 } },
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2' },
      { id: 'e2', source: 'n2', target: 'n3' },
      { id: 'e3', source: 'n3', target: 'n4' },
    ],
  },
  {
    id: 'wf_003',
    name: 'Data Extraction Pipeline',
    description: 'Extract structured data from unstructured documents',
    orgId: MOCK_ORG_ID,
    createdBy: 'user_001',
    createdAt: ts(3 * 86400000),
    updatedAt: ts(1800000),
    environment: 'draft',
    status: 'active',
    version: 1,
    tags: ['data', 'extraction'],
    nodes: [
      { id: 'n1', type: 'input', label: 'Document', config: {}, position: { x: 50, y: 150 } },
      { id: 'n2', type: 'tool', label: 'PDF Parser', config: {}, position: { x: 250, y: 150 } },
      { id: 'n3', type: 'llm', label: 'Extract Fields', config: { model: 'claude-sonnet-4', temperature: 0 }, position: { x: 450, y: 150 } },
      { id: 'n4', type: 'output', label: 'JSON Output', config: {}, position: { x: 650, y: 150 } },
    ],
    edges: [
      { id: 'e1', source: 'n1', target: 'n2' },
      { id: 'e2', source: 'n2', target: 'n3' },
      { id: 'e3', source: 'n3', target: 'n4' },
    ],
  },
];

const makeSteps = (_workflowId: string) => [
  { id: 's1', nodeId: 'n1', nodeName: 'Input', nodeType: 'input', status: 'success' as const, startedAt: ts(120000), endedAt: ts(118000), durationMs: 23 },
  { id: 's2', nodeId: 'n2', nodeName: 'KB Lookup', nodeType: 'retrieval', status: 'success' as const, startedAt: ts(118000), endedAt: ts(115000), durationMs: 312, tokensUsed: 0 },
  { id: 's3', nodeId: 'n3', nodeName: 'Classify Intent', nodeType: 'llm', status: 'success' as const, startedAt: ts(115000), endedAt: ts(112000), durationMs: 1840, tokensUsed: 420, model: 'claude-3-5-sonnet' },
  { id: 's4', nodeId: 'n4', nodeName: 'Escalate?', nodeType: 'condition', status: 'success' as const, startedAt: ts(112000), endedAt: ts(111950), durationMs: 2 },
  { id: 's5', nodeId: 'n5', nodeName: 'Draft Response', nodeType: 'llm', status: 'success' as const, startedAt: ts(111950), endedAt: ts(109000), durationMs: 2340, tokensUsed: 880, model: 'claude-3-5-sonnet' },
  { id: 's6', nodeId: 'n7', nodeName: 'Send Reply', nodeType: 'output', status: 'success' as const, startedAt: ts(109000), endedAt: ts(108800), durationMs: 156 },
];

export const MOCK_RUNS: AgentRun[] = Array.from({ length: 20 }, (_, i) => {
  const statuses = ['success', 'success', 'success', 'failed', 'running', 'success', 'cancelled'] as const;
  const status = statuses[i % statuses.length];
  const wf = MOCK_WORKFLOWS[i % MOCK_WORKFLOWS.length];
  return {
    id: `run_${String(i + 1).padStart(3, '0')}`,
    workflowId: wf.id,
    workflowName: wf.name,
    status,
    startedAt: ts((i + 1) * 600000),
    endedAt: status !== 'running' ? ts((i + 1) * 600000 - 4500) : undefined,
    durationMs: status !== 'running' ? 4200 + i * 150 : undefined,
    triggeredBy: i % 3 === 0 ? 'user_001' : 'scheduler',
    environment: wf.environment,
    steps: makeSteps(wf.id),
    cost: status === 'success' ? 0.0024 + i * 0.0003 : undefined,
    tokensUsed: status === 'success' ? 1300 + i * 50 : undefined,
    error: status === 'failed' ? 'LLM timeout after 30s' : undefined,
  };
});

export const MOCK_DEPLOYMENTS: Deployment[] = [
  { id: 'd_001', workflowId: 'wf_001', workflowName: 'Customer Support Agent', version: 5, environment: 'production', status: 'deployed', requestedBy: 'user_001', requestedAt: ts(86400000), reviewedBy: 'user_003', reviewedAt: ts(80000000), deployedAt: ts(79000000) },
  { id: 'd_002', workflowId: 'wf_002', workflowName: 'Code Review Assistant', version: 2, environment: 'staging', status: 'pending_approval', requestedBy: 'user_002', requestedAt: ts(3600000) },
  { id: 'd_003', workflowId: 'wf_001', workflowName: 'Customer Support Agent', version: 4, environment: 'production', status: 'rolled_back', requestedBy: 'user_001', requestedAt: ts(10 * 86400000), deployedAt: ts(9 * 86400000) },
];

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  { id: 'al_001', orgId: MOCK_ORG_ID, userId: 'user_001', userName: 'Alex Kim', action: 'workflow.update', resource: 'workflow', resourceId: 'wf_001', timestamp: ts(3600000), metadata: { version: 5 }, ipAddress: '10.0.0.1' },
  { id: 'al_002', orgId: MOCK_ORG_ID, userId: 'user_002', userName: 'Sam Lee', action: 'deployment.request', resource: 'deployment', resourceId: 'd_002', timestamp: ts(7200000), ipAddress: '10.0.0.2' },
  { id: 'al_003', orgId: MOCK_ORG_ID, userId: 'user_003', userName: 'Jordan Park', action: 'deployment.approve', resource: 'deployment', resourceId: 'd_001', timestamp: ts(80000000), ipAddress: '10.0.0.3' },
  { id: 'al_004', orgId: MOCK_ORG_ID, userId: 'user_001', userName: 'Alex Kim', action: 'run.cancel', resource: 'run', resourceId: 'run_005', timestamp: ts(1800000), ipAddress: '10.0.0.1' },
  { id: 'al_005', orgId: MOCK_ORG_ID, userId: 'user_001', userName: 'Alex Kim', action: 'workflow.create', resource: 'workflow', resourceId: 'wf_003', timestamp: ts(3 * 86400000), ipAddress: '10.0.0.1' },
];

export const MOCK_EVAL_RUNS: EvalRun[] = Array.from({ length: 10 }, (_, i) => ({
  id: `er_${String(i + 1).padStart(3, '0')}`,
  workflowId: 'wf_001',
  workflowName: 'Customer Support Agent',
  promptVersion: `v${Math.floor(i / 2) + 1}.${i % 2}`,
  modelVersion: i < 5 ? 'claude-3-5-sonnet' : 'claude-sonnet-4',
  runAt: ts((10 - i) * 86400000),
  totalCases: 500,
  passCount: 380 + i * 8,
  failCount: 120 - i * 8,
  passRate: (380 + i * 8) / 500,
  avgLatencyMs: 2400 - i * 45,
  p95LatencyMs: 4800 - i * 80,
  avgCostUsd: 0.0032 - i * 0.0001,
  totalCostUsd: (0.0032 - i * 0.0001) * 500,
  regressionFlag: i === 3,
}));
