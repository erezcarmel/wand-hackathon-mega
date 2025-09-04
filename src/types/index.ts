export interface Workflow {
  id: string;
  title: string; // Short title for the workflow
  action: string;
  tools: string[];
  nodes: WorkflowNode[];
  edges: WorkflowEdge[];
}

export interface WorkflowNode {
  id: string;
  type: string;
  data: {
    label: string;
    [key: string]: any;
  };
  position: {
    x: number;
    y: number;
  };
}

export interface WorkflowEdge {
  id: string;
  source: string;
  target: string;
  type?: string;
  label?: string;
}

export interface WorkflowSuggestion {
  id: string;
  title: string; // Short title for the workflow
  action: string;
  confidence: number;
  tools: string[];
}

export interface PlanningStep {
  id: string;
  text: string;
  tools: string[];
}

export interface Planning {
  title: string;
  description: string;
  steps: PlanningStep[];
}

export interface AdditionalStep {
  id: string;
  text: string;
  selected: boolean;
}

export interface WorkflowSequence {
  id: string;
  planning?: Planning;
  responseText?: string;
  workflows: WorkflowSuggestion[];
  additionalSteps?: AdditionalStep[];
  lastModified?: string;
  owner?: string;
}

export interface WorkflowResponse {
  planning: Planning;
  workflow: Workflow;
  additionalSteps: AdditionalStep[];
  lastModified: string;
  owner: string;
}