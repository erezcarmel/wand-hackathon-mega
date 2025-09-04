import { NextResponse } from 'next/server';
import { Workflow } from '@/types';

// Define segment config
export const dynamic = 'force-dynamic';

// Mock data for different workflows
const mockWorkflows: Record<string, Workflow> = {
  'wf-1': {
    id: 'wf-1',
    title: 'Email & Ticket Parser',
    action: 'Parse raw customer communications into [structured data] for downstream processing',
    tools: ['Email Parser', 'JSON Formatter', 'Attachment Handler'],
    nodes: [
      {
        id: 'node-1',
        type: 'input',
        data: { label: 'Raw Customer Communication' },
        position: { x: 250, y: 25 },
      },
      {
        id: 'node-2',
        type: 'default',
        data: { label: 'Extract Metadata' },
        position: { x: 250, y: 125 },
      },
      {
        id: 'node-3',
        type: 'default',
        data: { label: 'Process Attachments' },
        position: { x: 250, y: 225 },
      },
      {
        id: 'node-4',
        type: 'output',
        data: { label: 'Structured JSON Output' },
        position: { x: 250, y: 325 },
      },
    ],
    edges: [
      { id: 'edge-1-2', source: 'node-1', target: 'node-2' },
      { id: 'edge-2-3', source: 'node-2', target: 'node-3' },
      { id: 'edge-3-4', source: 'node-3', target: 'node-4' },
    ],
  },
  'wf-2': {
    id: 'wf-2',
    title: 'Intent Classifier',
    action: 'Categorize customer queries into [intent categories] for proper workflow routing',
    tools: ['NLP Processor', 'Classification Model', 'Confidence Scorer'],
    nodes: [
      {
        id: 'node-1',
        type: 'input',
        data: { label: 'Customer Query' },
        position: { x: 250, y: 25 },
      },
      {
        id: 'node-2',
        type: 'default',
        data: { label: 'Preprocess Text' },
        position: { x: 250, y: 125 },
      },
      {
        id: 'node-3',
        type: 'default',
        data: { label: 'Apply Classification Model' },
        position: { x: 250, y: 225 },
      },
      {
        id: 'node-4',
        type: 'default',
        data: { label: 'Calculate Confidence Score' },
        position: { x: 250, y: 325 },
      },
      {
        id: 'node-5',
        type: 'output',
        data: { label: 'Intent Category Output' },
        position: { x: 250, y: 425 },
      },
    ],
    edges: [
      { id: 'edge-1-2', source: 'node-1', target: 'node-2' },
      { id: 'edge-2-3', source: 'node-2', target: 'node-3' },
      { id: 'edge-3-4', source: 'node-3', target: 'node-4' },
      { id: 'edge-4-5', source: 'node-4', target: 'node-5' },
    ],
  },
  'wf-3': {
    id: 'wf-3',
    title: 'Sentiment & Urgency Analyzer',
    action: 'Determine customer [sentiment] and [urgency level] to prioritize responses',
    tools: ['Sentiment Analysis', 'Urgency Detector', 'Priority Scorer'],
    nodes: [
      {
        id: 'node-1',
        type: 'input',
        data: { label: 'Customer Text' },
        position: { x: 250, y: 25 },
      },
      {
        id: 'node-2',
        type: 'default',
        data: { label: 'Extract Key Phrases' },
        position: { x: 250, y: 125 },
      },
      {
        id: 'node-3',
        type: 'default',
        data: { label: 'Analyze Sentiment' },
        position: { x: 100, y: 225 },
      },
      {
        id: 'node-4',
        type: 'default',
        data: { label: 'Determine Urgency' },
        position: { x: 400, y: 225 },
      },
      {
        id: 'node-5',
        type: 'output',
        data: { label: 'Sentiment & Urgency Score' },
        position: { x: 250, y: 325 },
      },
    ],
    edges: [
      { id: 'edge-1-2', source: 'node-1', target: 'node-2' },
      { id: 'edge-2-3', source: 'node-2', target: 'node-3' },
      { id: 'edge-2-4', source: 'node-2', target: 'node-4' },
      { id: 'edge-3-5', source: 'node-3', target: 'node-5' },
      { id: 'edge-4-5', source: 'node-4', target: 'node-5' },
    ],
  },
  'wf-4': {
    id: 'wf-4',
    title: 'Knowledge Base Search',
    action: 'Find relevant [knowledge base articles] to answer customer queries automatically',
    tools: ['Semantic Search', 'Relevance Ranking', 'Content Fetcher'],
    nodes: [
      {
        id: 'node-1',
        type: 'input',
        data: { label: 'Customer Query' },
        position: { x: 250, y: 25 },
      },
      {
        id: 'node-2',
        type: 'default',
        data: { label: 'Extract Search Terms' },
        position: { x: 250, y: 125 },
      },
      {
        id: 'node-3',
        type: 'default',
        data: { label: 'Search Knowledge Base' },
        position: { x: 250, y: 225 },
      },
      {
        id: 'node-4',
        type: 'default',
        data: { label: 'Rank Results' },
        position: { x: 250, y: 325 },
      },
      {
        id: 'node-5',
        type: 'output',
        data: { label: 'Top 3 Relevant Articles' },
        position: { x: 250, y: 425 },
      },
    ],
    edges: [
      { id: 'edge-1-2', source: 'node-1', target: 'node-2' },
      { id: 'edge-2-3', source: 'node-2', target: 'node-3' },
      { id: 'edge-3-4', source: 'node-3', target: 'node-4' },
      { id: 'edge-4-5', source: 'node-4', target: 'node-5' },
    ],
  },
  'wf-5': {
    id: 'wf-5',
    title: 'Summarizer',
    action: 'Create concise [summaries] of long customer communications for quick understanding',
    tools: ['Text Analyzer', 'Summarization Engine', 'Bullet Formatter'],
    nodes: [
      {
        id: 'node-1',
        type: 'input',
        data: { label: 'Long Communication Thread' },
        position: { x: 250, y: 25 },
      },
      {
        id: 'node-2',
        type: 'default',
        data: { label: 'Extract Key Information' },
        position: { x: 250, y: 125 },
      },
      {
        id: 'node-3',
        type: 'default',
        data: { label: 'Generate Summary' },
        position: { x: 250, y: 225 },
      },
      {
        id: 'node-4',
        type: 'default',
        data: { label: 'Format Output' },
        position: { x: 250, y: 325 },
      },
      {
        id: 'node-5',
        type: 'output',
        data: { label: 'Concise Summary' },
        position: { x: 250, y: 425 },
      },
    ],
    edges: [
      { id: 'edge-1-2', source: 'node-1', target: 'node-2' },
      { id: 'edge-2-3', source: 'node-2', target: 'node-3' },
      { id: 'edge-3-4', source: 'node-3', target: 'node-4' },
      { id: 'edge-4-5', source: 'node-4', target: 'node-5' },
    ],
  },
  'wf-6': {
    id: 'wf-6',
    title: 'Reply Generator',
    action: 'Draft personalized [response emails] based on customer queries and knowledge base',
    tools: ['Template Engine', 'Personalization Tool', 'Tone Adjuster'],
    nodes: [
      {
        id: 'node-1',
        type: 'input',
        data: { label: 'Query + FAQ Context' },
        position: { x: 250, y: 25 },
      },
      {
        id: 'node-2',
        type: 'default',
        data: { label: 'Select Response Template' },
        position: { x: 250, y: 125 },
      },
      {
        id: 'node-3',
        type: 'default',
        data: { label: 'Personalize Content' },
        position: { x: 250, y: 225 },
      },
      {
        id: 'node-4',
        type: 'default',
        data: { label: 'Adjust Tone' },
        position: { x: 250, y: 325 },
      },
      {
        id: 'node-5',
        type: 'output',
        data: { label: 'Draft Response' },
        position: { x: 250, y: 425 },
      },
    ],
    edges: [
      { id: 'edge-1-2', source: 'node-1', target: 'node-2' },
      { id: 'edge-2-3', source: 'node-2', target: 'node-3' },
      { id: 'edge-3-4', source: 'node-3', target: 'node-4' },
      { id: 'edge-4-5', source: 'node-4', target: 'node-5' },
    ],
  },
  'wf-7': {
    id: 'wf-7',
    title: 'Escalation Workflow',
    action: 'Route high-priority issues to appropriate [human support] channels',
    tools: ['Jira', 'Zendesk', 'Slack', 'Mail'],
    nodes: [
      {
        id: 'node-1',
        type: 'input',
        data: { label: 'High Priority Ticket' },
        position: { x: 250, y: 25 },
      },
      {
        id: 'node-2',
        type: 'default',
        data: { label: 'Determine Escalation Level' },
        position: { x: 250, y: 125 },
      },
      {
        id: 'node-3',
        type: 'default',
        data: { label: 'Create Support Ticket' },
        position: { x: 100, y: 225 },
      },
      {
        id: 'node-4',
        type: 'default',
        data: { label: 'Notify Support Team' },
        position: { x: 400, y: 225 },
      },
      {
        id: 'node-5',
        type: 'output',
        data: { label: 'Assign to Support Agent' },
        position: { x: 250, y: 325 },
      },
    ],
    edges: [
      { id: 'edge-1-2', source: 'node-1', target: 'node-2' },
      { id: 'edge-2-3', source: 'node-2', target: 'node-3' },
      { id: 'edge-2-4', source: 'node-2', target: 'node-4' },
      { id: 'edge-3-5', source: 'node-3', target: 'node-5' },
      { id: 'edge-4-5', source: 'node-4', target: 'node-5' },
    ],
  },
};

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  // Delay to simulate API call
  await new Promise(resolve => setTimeout(resolve, 500));
  
  // Get workflow ID from URL
  const { id } = await params;
  
  // Find the workflow
  const workflow = mockWorkflows[id];
  
  if (!workflow) {
    return NextResponse.json({ error: `Workflow not found: ${id}` }, { status: 404 });
  }
  
  // Format the response to match the example
  const response = {
    planning: {
      title: 'Planning your workflow',
      description: `We will ${workflow.action.toLowerCase()}`,
      steps: [
        {
          id: 'step-1',
          text: `We will use ${workflow.tools.join(' and ')} to process your data`,
          tools: workflow.tools
        },
        {
          id: 'step-2',
          text: `This workflow will ${workflow.action.toLowerCase()}`,
          tools: workflow.tools
        },
        {
          id: 'step-3',
          text: 'We will analyze the results and provide insights',
          tools: ['Looker', 'HubSpot']
        }
      ]
    },
    workflow: workflow,
    additionalSteps: [
      {
        id: 'additional-1',
        text: 'Consider integrating with email marketing tools',
        selected: false
      },
      {
        id: 'additional-2',
        text: 'Set up automated reporting',
        selected: true
      }
    ],
    lastModified: new Date().toISOString(),
    owner: 'AI Assistant'
  };
  
  return NextResponse.json(response);
}