import React from 'react';
import ReactFlow, {
  Background,
  Controls,
  useNodesState,
  useEdgesState,
} from 'reactflow';
import 'reactflow/dist/style.css';
import '@/app/reactflow-theme.css';
import { Workflow } from '@/types';
import { XMarkIcon } from '@heroicons/react/24/solid';

// URLs for external tools
const TOOL_URLS: Record<string, string> = {
  // Customer Support Tools
  'Email Parser': 'https://mailparser.io',
  'JSON Formatter': 'https://jsonformatter.org',
  'Attachment Handler': 'https://www.attachmentextractor.com',
  'NLP Processor': 'https://www.nltk.org',
  'Classification Model': 'https://huggingface.co',
  'Confidence Scorer': 'https://scikit-learn.org',
  'Sentiment Analysis': 'https://www.ibm.com/watson/services/tone-analyzer',
  'Urgency Detector': 'https://www.zendesk.com',
  'Priority Scorer': 'https://www.freshworks.com',
  'Semantic Search': 'https://www.algolia.com',
  'Relevance Ranking': 'https://www.elastic.co',
  'Content Fetcher': 'https://www.contentful.com',
  'Text Analyzer': 'https://www.ibm.com/watson',
  'Summarization Engine': 'https://www.openai.com',
  'Bullet Formatter': 'https://www.grammarly.com',
  'Template Engine': 'https://www.mailchimp.com',
  'Personalization Tool': 'https://www.optimizely.com',
  'Tone Adjuster': 'https://www.grammarly.com',
  'Jira': 'https://www.atlassian.com/software/jira',
  'Zendesk': 'https://www.zendesk.com',
  'Slack': 'https://www.slack.com',
  'Mail': 'https://mail.google.com',
  
  // Legacy Tools
  'HubSpot': 'https://www.hubspot.com',
  'Zapier': 'https://www.zapier.com',
  'Looker': 'https://www.looker.com',
  'Tableau': 'https://www.tableau.com',
  'Power BI': 'https://powerbi.microsoft.com',
  'Calendly': 'https://www.calendly.com',
  'Sharepoint': 'https://www.microsoft.com/microsoft-365/sharepoint',
};

interface WorkflowVisualizerProps {
  workflow: Workflow | null;
  onClose: () => void;
}

export default function WorkflowVisualizer({ workflow, onClose }: WorkflowVisualizerProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  const [error, setError] = React.useState<string | null>(null);

  // Create a custom node layout based on the workflow data
  const createCustomLayout = (workflow: Workflow) => {
    try {
      // Extract node labels from the workflow
      const nodeLabels = workflow.nodes.map(node => node.data.label);
      
      // Create a vertical flow layout
      const customNodes = [];
      const customEdges = [];
      const centerX = 300; // Center position X
      let currentY = 50; // Starting Y position
      const ySpacing = 100; // Vertical spacing between nodes
      
      // Create nodes with vertical layout
      for (let i = 0; i < nodeLabels.length; i++) {
        const nodeId = `node-${i+1}`;
        const nodeType = i === 0 ? 'input' : i === nodeLabels.length - 1 ? 'output' : 'default';
        
        // Add node
        customNodes.push({
          id: nodeId,
          type: nodeType,
          data: { label: nodeLabels[i] },
          position: { x: centerX, y: currentY },
          sourcePosition: 'bottom',
          targetPosition: 'top',
          style: { 
            border: '1px solid #6c23e1',
            borderRadius: '4px',
            padding: '10px',
            width: 180,
            backgroundColor: 'white',
          }
        });
        
        // Add edge to connect to previous node
        if (i > 0) {
          customEdges.push({
            id: `edge-${i}`,
            source: `node-${i}`,
            target: nodeId,
            type: 'smoothstep',
            animated: true,
            style: { stroke: '#6c23e1', strokeWidth: 2 }
          });
        }
        
        // Special handling for branching (like in the example image)
        if (nodeLabels[i] === 'Format Data') {
          // Create branches for PDF and Excel generation
          const leftBranchX = centerX - 150;
          const rightBranchX = centerX + 150;
          const branchY = currentY + ySpacing;
          
          // Add PDF generation node (left branch)
          customNodes.push({
            id: 'node-pdf',
            type: 'default',
            data: { label: 'Generate PDF' },
            position: { x: leftBranchX, y: branchY },
            sourcePosition: 'bottom',
            targetPosition: 'top',
            style: { 
              border: '1px solid #6c23e1',
              borderRadius: '4px',
              padding: '10px',
              width: 180,
              backgroundColor: 'white',
            }
          });
          
          // Add Excel generation node (right branch)
          customNodes.push({
            id: 'node-excel',
            type: 'default',
            data: { label: 'Generate Excel' },
            position: { x: rightBranchX, y: branchY },
            sourcePosition: 'bottom',
            targetPosition: 'top',
            style: { 
              border: '1px solid #6c23e1',
              borderRadius: '4px',
              padding: '10px',
              width: 180,
              backgroundColor: 'white',
            }
          });
          
          // Connect Format Data to both branches
          customEdges.push({
            id: 'edge-to-pdf',
            source: nodeId,
            target: 'node-pdf',
            type: 'smoothstep',
            animated: true,
            style: { stroke: '#6c23e1', strokeWidth: 2 }
          });
          
          customEdges.push({
            id: 'edge-to-excel',
            source: nodeId,
            target: 'node-excel',
            type: 'smoothstep',
            animated: true,
            style: { stroke: '#6c23e1', strokeWidth: 2 }
          });
          
          // Add Email Reports node (merge point)
          const mergeY = branchY + ySpacing;
          customNodes.push({
            id: 'node-email',
            type: 'output',
            data: { label: 'Email Reports' },
            position: { x: centerX, y: mergeY },
            targetPosition: 'top',
            style: { 
              border: '1px solid #6c23e1',
              borderRadius: '4px',
              padding: '10px',
              width: 180,
              backgroundColor: 'white',
            }
          });
          
          // Connect both branches to Email Reports
          customEdges.push({
            id: 'edge-pdf-to-email',
            source: 'node-pdf',
            target: 'node-email',
            type: 'smoothstep',
            animated: true,
            style: { stroke: '#6c23e1', strokeWidth: 2 }
          });
          
          customEdges.push({
            id: 'edge-excel-to-email',
            source: 'node-excel',
            target: 'node-email',
            type: 'smoothstep',
            animated: true,
            style: { stroke: '#6c23e1', strokeWidth: 2 }
          });
          
          // Skip the rest of the original nodes since we've created a custom flow
          break;
        }
        
        currentY += ySpacing;
      }
      
      return { customNodes, customEdges };
    } catch (err) {
      console.error('Error creating custom layout:', err);
      throw new Error('Failed to create workflow visualization layout');
    }
  };

  // Update nodes and edges when workflow changes
  React.useEffect(() => {
    if (workflow) {
      try {
        if (!workflow.nodes || !Array.isArray(workflow.nodes)) {
          throw new Error('Invalid workflow nodes data');
        }
        if (!workflow.edges || !Array.isArray(workflow.edges)) {
          throw new Error('Invalid workflow edges data');
        }
        
        // Use custom layout for Report Generation workflow
        if (workflow.title === 'Report Generation') {
          const { customNodes, customEdges } = createCustomLayout(workflow);
          setNodes(customNodes);
          setEdges(customEdges);
        } else {
          // For other workflows, use a simple vertical layout
          const verticalNodes = workflow.nodes.map((node, index) => ({
            ...node,
            position: { x: 300, y: 100 * (index + 1) },
            sourcePosition: 'bottom',
            targetPosition: 'top',
            style: { 
              border: '1px solid #6c23e1',
              borderRadius: '4px',
              padding: '10px',
              width: 180,
              backgroundColor: 'white',
            }
          }));
          
          const verticalEdges = workflow.edges.map(edge => ({
            ...edge,
            type: 'smoothstep',
            animated: true,
            style: { stroke: '#6c23e1', strokeWidth: 2 }
          }));
          
          setNodes(verticalNodes);
          setEdges(verticalEdges);
        }
        
        setError(null);
      } catch (err) {
        console.error('Error setting workflow data:', err);
        setError(err instanceof Error ? err.message : 'Failed to load workflow visualization');
      }
    }
  }, [workflow, setNodes, setEdges]);

  if (!workflow) {
    return null;
  }

  return (
    <div className="fixed inset-y-0 right-0 w-1/3 bg-white shadow-xl z-10 flex flex-col">
      <div className="flex items-center justify-between p-4 border-b">
        <h3 className="text-lg font-medium text-gray-900">{workflow.title}</h3>
        <button
          onClick={onClose}
          className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-[#6c23e1]"
        >
          <XMarkIcon className="h-6 w-6 cursor-pointer" />
        </button>
      </div>
      <div className="flex-1 overflow-hidden">
        {error ? (
          <div className="h-full flex items-center justify-center p-6">
            <div className="bg-red-50 border-l-4 border-red-400 p-4 w-full">
              <div className="flex">
                <div className="ml-3">
                  <p className="text-sm text-red-700">
                    Error loading workflow visualization: {error}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <ReactFlow
            nodes={nodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            fitView
          >
            <Controls />
            <Background />
          </ReactFlow>
        )}
      </div>
      <div className="p-4 border-t">
        <p className="text-sm text-gray-500">{workflow.action}</p>
        <div className="mt-2 flex flex-wrap gap-1">
          {workflow.tools.map((tool, idx) => (
            <a 
              key={idx} 
              href={TOOL_URLS[tool] || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block text-xs bg-gray-100 text-gray-600 hover:bg-gray-200 hover:text-gray-800 px-2 py-0.5 rounded transition-colors"
            >
              {tool}
            </a>
          ))}
        </div>
      </div>
    </div>
  );
}
