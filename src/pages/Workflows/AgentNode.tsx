import { Handle, Position } from 'reactflow';
import type { NodeProps } from 'reactflow';
import { clsx } from 'clsx';
import { Brain, Wrench, GitFork, ArrowRight, ArrowLeft, Database } from 'lucide-react';

const nodeTypeConfig = {
  llm: { icon: Brain, color: 'border-brand-700 bg-brand-950', iconColor: 'text-brand-400', label: 'LLM' },
  tool: { icon: Wrench, color: 'border-orange-800 bg-orange-950', iconColor: 'text-orange-400', label: 'Tool' },
  condition: { icon: GitFork, color: 'border-yellow-800 bg-yellow-950', iconColor: 'text-yellow-400', label: 'Condition' },
  input: { icon: ArrowRight, color: 'border-green-800 bg-green-950', iconColor: 'text-green-400', label: 'Input' },
  output: { icon: ArrowLeft, color: 'border-purple-800 bg-purple-950', iconColor: 'text-purple-400', label: 'Output' },
  retrieval: { icon: Database, color: 'border-cyan-800 bg-cyan-950', iconColor: 'text-cyan-400', label: 'Retrieval' },
};

export function AgentNode({ data }: NodeProps<{ label: string; nodeType: string; config: Record<string, unknown> }>) {
  const cfg = nodeTypeConfig[data.nodeType as keyof typeof nodeTypeConfig] ?? nodeTypeConfig.tool;
  const Icon = cfg.icon;

  return (
    <div className={clsx('px-3 py-2.5 rounded-xl border shadow-lg min-w-32 max-w-48', cfg.color)}>
      <Handle type="target" position={Position.Left} className="!w-2.5 !h-2.5 !bg-gray-600 !border-gray-500" />
      <div className="flex items-center gap-2">
        <Icon size={14} className={cfg.iconColor} />
        <div>
          <p className="text-xs font-medium text-gray-200 leading-tight">{data.label}</p>
          <p className="text-[10px] text-gray-500">{cfg.label}{data.config.model ? ` · ${String(data.config.model).replace('claude-', '')}` : ''}</p>
        </div>
      </div>
      <Handle type="source" position={Position.Right} className="!w-2.5 !h-2.5 !bg-gray-600 !border-gray-500" />
    </div>
  );
}
