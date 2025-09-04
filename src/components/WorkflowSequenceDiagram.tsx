import React from 'react';
import { WorkflowSuggestion } from '@/types';
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  Position,
  useNodesState,
  useEdgesState,
  MarkerType,
  NodeTypes,
  NodeProps,
  Handle,
} from 'reactflow';
import 'reactflow/dist/style.css';
import '@/app/reactflow-theme.css';

interface WorkflowSequenceDiagramProps {
  workflows: WorkflowSuggestion[];
  onSelectWorkflow: (workflowId: string) => void;
  selectedWorkflowId: string | null;
}

// Custom node for workflows that extends the default node capabilities
const WorkflowNode = ({ data, isConnectable, targetPosition, sourcePosition }: NodeProps) => {
  return (
    <>
      {/* Add handles for connections */}
      {targetPosition && (
        <Handle
          type="target"
          position={targetPosition}
          isConnectable={isConnectable}
          className="w-2 h-2 bg-[#6c23e1]"
        />
      )}
      
      <div 
        className={`p-4 rounded-lg border-2 ${
          data.selected ? 'border-[#6c23e1] bg-[#f0ebfa]' : 'border-gray-200 bg-white'
        } shadow-md w-64`}
        onClick={data.onClick}
      >
        <h3 className="font-medium text-gray-900 mb-1">{data.action}</h3>
        <p className="text-sm text-gray-600 mb-2">{data.title}</p>
        <div className="flex justify-center flex-wrap gap-1">
          {data.tools.map((tool: string, idx: number) => (
            <span 
              key={idx} 
              className="inline-block text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded"
            >
              {tool}
            </span>
          ))}
        </div>
      </div>
      
      {sourcePosition && (
        <Handle
          type="source"
          position={sourcePosition}
          isConnectable={isConnectable}
          className="w-2 h-2 bg-[#6c23e1]"
        />
      )}
    </>
  );
};

export default function WorkflowSequenceDiagram({ 
  workflows, 
  onSelectWorkflow,
  selectedWorkflowId 
}: WorkflowSequenceDiagramProps) {
  // Define node types - memoized to prevent recreation on each render
  const nodeTypes = React.useMemo<NodeTypes>(() => ({
    workflowNode: WorkflowNode,
  }), []);
  // Create initial nodes with a more strategic positioning for better connection visibility
  const initialNodes: Node[] = workflows.map((workflow) => {
    // Define specific positions for each workflow to better show connections
    let position = { x: 0, y: 0 };
    let sourcePosition = Position.Right;
    let targetPosition = Position.Left;
    
    // Position each workflow strategically
    switch(workflow.id) {
      case 'wf-1': // Data Extraction
        position = { x: 300, y: 100 };
        sourcePosition = Position.Right;
        targetPosition = Position.Bottom;
        break;
      case 'wf-2': // Data Analysis
        position = { x: 700, y: 100 };
        sourcePosition = Position.Bottom;
        targetPosition = Position.Left;
        break;
      case 'wf-3': // Report Generation
        position = { x: 700, y: 300 };
        sourcePosition = Position.Right;
        targetPosition = Position.Top;
        break;
      case 'wf-4': // Data Visualization
        position = { x: 1100, y: 300 };
        sourcePosition = Position.Left;
        targetPosition = Position.Left;
        break;
      default:
        position = { x: 300 * (parseInt(workflow.id.split('-')[1]) - 1), y: 100 };
    }
    
    return {
      id: workflow.id,
      type: 'workflowNode',
      data: { 
        ...workflow,
        workflow_title: workflow.title,
        title: workflow.action.replace(/(\[[^\]]+\])/g, '').trim(),
        action: workflow.title,
        tools: workflow.tools || [],
        selected: workflow.id === selectedWorkflowId,
        onClick: () => onSelectWorkflow(workflow.id)
      },
      position,
      sourcePosition,
      targetPosition,
    };
  });

  // Create initial edges between nodes with more clearly defined connections
  const initialEdges: Edge[] = [
    // Connection 1: wf-1 -> wf-2 (Data Extraction to Data Analysis)
    {
      id: `edge-wf-1-wf-2`,
      source: 'wf-1',
      target: 'wf-2',
      sourceHandle: 'right',
      targetHandle: 'left',
      animated: true,
      style: { stroke: '#6c23e1', strokeWidth: 3 },
      label: 'feeds data',
      labelBgPadding: [8, 4],
      labelBgBorderRadius: 4,
      labelBgStyle: { fill: 'white', fillOpacity: 0.8 },
      labelStyle: { fill: '#6c23e1', fontWeight: 500 },
      type: 'smoothstep',
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: '#6c23e1',
      },
    },
    
    // Connection 2a: wf-2 -> wf-3 (Data Analysis to Report Generation)
    {
      id: `edge-wf-2-wf-3`,
      source: 'wf-2',
      target: 'wf-3',
      sourceHandle: 'bottom',
      targetHandle: 'top',
      animated: true,
      style: { stroke: '#6c23e1', strokeWidth: 3 },
      label: 'generates',
      labelBgPadding: [8, 4],
      labelBgBorderRadius: 4,
      labelBgStyle: { fill: 'white', fillOpacity: 0.8 },
      labelStyle: { fill: '#6c23e1', fontWeight: 500 },
      type: 'smoothstep',
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: '#6c23e1',
      },
    },
    
    // Connection 2b: wf-2 -> wf-1 (Data Analysis back to Data Extraction - feedback loop)
    {
      id: `edge-wf-2-wf-1`,
      source: 'wf-2',
      target: 'wf-1',
      sourceHandle: 'left',
      targetHandle: 'bottom',
      animated: true,
      style: { stroke: '#6c23e1', strokeWidth: 2, strokeDasharray: '5,5' },
      label: 'refines',
      labelBgPadding: [8, 4],
      labelBgBorderRadius: 4,
      labelBgStyle: { fill: 'white', fillOpacity: 0.8 },
      labelStyle: { fill: '#6c23e1', fontWeight: 500 },
      type: 'smoothstep',
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: '#6c23e1',
      },
    },
    
    // Connection 3: wf-3 -> wf-4 (Report Generation to Data Visualization)
    {
      id: `edge-wf-3-wf-4`,
      source: 'wf-3',
      target: 'wf-4',
      sourceHandle: 'right',
      targetHandle: 'left',
      animated: true,
      style: { stroke: '#6c23e1', strokeWidth: 3 },
      label: 'visualizes',
      labelBgPadding: [8, 4],
      labelBgBorderRadius: 4,
      labelBgStyle: { fill: 'white', fillOpacity: 0.8 },
      labelStyle: { fill: '#6c23e1', fontWeight: 500 },
      type: 'smoothstep',
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: '#6c23e1',
      },
    },
  ];
  
  // Use the ReactFlow hooks to manage nodes and edges state
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);
  
  // Update nodes when workflows or selected workflow changes
  React.useEffect(() => {
    // Create new nodes from workflows
    const newNodes = workflows.map((workflow) => {
      // Define specific positions for each workflow to better show connections
      let position = { x: 0, y: 0 };
      let sourcePosition = Position.Right;
      let targetPosition = Position.Left;
      
      // Position each workflow strategically
      switch(workflow.id) {
        case 'wf-1': // Data Extraction
          position = { x: 300, y: 100 };
          sourcePosition = Position.Right;
          targetPosition = Position.Bottom;
          break;
        case 'wf-2': // Data Analysis
          position = { x: 700, y: 100 };
          sourcePosition = Position.Bottom;
          targetPosition = Position.Left;
          break;
        case 'wf-3': // Report Generation
          position = { x: 700, y: 300 };
          sourcePosition = Position.Right;
          targetPosition = Position.Top;
          break;
        case 'wf-4': // Data Visualization
          position = { x: 1100, y: 300 };
          sourcePosition = Position.Left;
          targetPosition = Position.Left;
          break;
        default:
          position = { x: 300 * (parseInt(workflow.id.split('-')[1]) - 1), y: 100 };
      }
      
      return {
        id: workflow.id,
        type: 'workflowNode',
        data: { 
          ...workflow,
          title: workflow.action.replace(/(\[[^\]]+\])/g, '').trim(),
          action: workflow.title,
          tools: workflow.tools || [],
          selected: workflow.id === selectedWorkflowId,
          onClick: () => onSelectWorkflow(workflow.id)
        },
        position,
        sourcePosition,
        targetPosition,
      };
    });
    
    setNodes(newNodes);
  }, [workflows, selectedWorkflowId, onSelectWorkflow, setNodes]);
  
  // Update node selection when selected workflow changes
  React.useEffect(() => {
    setNodes(nodes => 
      nodes.map(node => ({
        ...node,
        data: {
          ...node.data,
          selected: node.id === selectedWorkflowId
        }
      }))
    );
  }, [selectedWorkflowId, setNodes]);

  return (
    <div className="bg-white shadow rounded-lg p-6 mt-6">
      <h2 className="text-lg font-medium text-gray-900 mb-4">Flow Sequence</h2>
      <div className="h-[500px]">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          fitView
        >
          <Controls />
          <Background />
        </ReactFlow>
      </div>
    </div>
  );
}
