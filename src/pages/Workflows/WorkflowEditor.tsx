import { useCallback, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ReactFlow, {
  addEdge, Background, Controls, MiniMap, useNodesState, useEdgesState,
  type Connection, type NodeTypes, BackgroundVariant,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { Save, Play, ArrowLeft, Rocket } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { MOCK_WORKFLOWS } from '../../services/mockData';
import { AgentNode } from './AgentNode';
import type { Environment } from '../../types';

const nodeTypes: NodeTypes = { agentNode: AgentNode };

const toRFNodes = (wf: (typeof MOCK_WORKFLOWS)[0]) =>
  wf.nodes.map((n) => ({
    id: n.id,
    type: 'agentNode',
    position: n.position,
    data: { label: n.label, nodeType: n.type, config: n.config },
  }));

const toRFEdges = (wf: (typeof MOCK_WORKFLOWS)[0]) =>
  wf.edges.map((e) => ({
    id: e.id,
    source: e.source,
    target: e.target,
    label: e.label,
    animated: true,
    style: { stroke: '#4c6ef5', strokeWidth: 2 },
  }));

export default function WorkflowEditor() {
  const { id } = useParams();
  const navigate = useNavigate();
  const wf = id === 'new' ? null : MOCK_WORKFLOWS.find((w) => w.id === id);
  const [saved, setSaved] = useState(false);

  const [nodes, , onNodesChange] = useNodesState(wf ? toRFNodes(wf) : []);
  const [edges, setEdges, onEdgesChange] = useEdgesState(wf ? toRFEdges(wf) : []);

  const onConnect = useCallback((c: Connection) => {
    setEdges((eds) => addEdge({ ...c, animated: true, style: { stroke: '#4c6ef5', strokeWidth: 2 } }, eds));
  }, [setEdges]);

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };

  return (
    <div className="flex flex-col h-full">
      {/* Toolbar */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-gray-800 bg-gray-900">
        <button onClick={() => navigate('/workflows')} className="p-1.5 rounded text-gray-500 hover:text-gray-300 hover:bg-gray-800">
          <ArrowLeft size={16} />
        </button>
        <div>
          <h2 className="text-sm font-medium text-gray-100">{wf?.name ?? 'New Workflow'}</h2>
          {wf && <p className="text-xs text-gray-500">v{wf.version} · {wf.nodes.length} nodes</p>}
        </div>
        {wf && <Badge variant={wf.environment as Environment}>{wf.environment}</Badge>}
        <div className="flex-1" />
        <Button size="sm" variant="ghost" onClick={handleSave}>
          <Play size={13} /> Test Run
        </Button>
        <Button size="sm" variant="secondary" onClick={handleSave}>
          <Save size={13} /> {saved ? 'Saved!' : 'Save'}
        </Button>
        <Button size="sm" variant="primary">
          <Rocket size={13} /> Deploy
        </Button>
      </div>

      {/* Canvas */}
      <div className="flex-1 bg-gray-950">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          fitView
          proOptions={{ hideAttribution: true }}
        >
          <Background variant={BackgroundVariant.Dots} color="#374151" gap={20} />
          <Controls className="!bg-gray-800 !border-gray-700" />
          <MiniMap className="!bg-gray-800 !border-gray-700" nodeColor="#4c6ef5" />
        </ReactFlow>
      </div>
    </div>
  );
}
