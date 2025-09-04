import { Workflow, WorkflowSequence, WorkflowSuggestion } from '@/types';

// Use relative API paths for Next.js API routes
const API_BASE = '/api';

export async function getWorkflowSuggestions(prompt: string): Promise<WorkflowSequence> {
  const response = await fetch(`${API_BASE}/suggest`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ prompt }),
  });

  if (!response.ok) {
    throw new Error('Failed to get workflow suggestions');
  }

  return response.json();
}

export async function getWorkflowDetails(workflowId: string): Promise<Workflow> {
  const response = await fetch(`${API_BASE}/workflows/${workflowId}`);

  if (!response.ok) {
    throw new Error(`Failed to get workflow details for ${workflowId}`);
  }

  // Get the full response and extract just the workflow object
  const data = await response.json();
  if (data.workflow) {
    return data.workflow;
  } else {
    throw new Error(`Invalid workflow data structure for ${workflowId}`);
  }
}

export async function runWorkflowSequence(sequenceId: string): Promise<{ success: boolean; result: any }> {
  const response = await fetch(`${API_BASE}/run`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ sequenceId }),
  });

  if (!response.ok) {
    throw new Error('Failed to run workflow sequence');
  }

  return response.json();
}

export async function getAllWorkflows(): Promise<WorkflowSuggestion[]> {
  const response = await fetch(`${API_BASE}/workflows`);

  if (!response.ok) {
    throw new Error('Failed to get all workflows');
  }

  const data = await response.json();
  return data.workflows;
}
