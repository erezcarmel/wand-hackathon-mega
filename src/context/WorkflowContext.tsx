import React, { createContext, useContext, useState, useCallback, ReactNode } from 'react';
import { Workflow, WorkflowSequence, WorkflowSuggestion } from '@/types';
import { getWorkflowSuggestions, getWorkflowDetails, runWorkflowSequence } from '@/services/api';

interface WorkflowContextType {
  isLoading: boolean;
  isRunning: boolean;
  error: string | null;
  workflowSequence: WorkflowSequence | null;
  selectedWorkflow: Workflow | null;
  selectedWorkflowId: string | null;
  submitPrompt: (prompt: string) => Promise<void>;
  selectWorkflow: (workflowId: string) => Promise<void>;
  closeWorkflowDetails: () => void;
  runSequence: () => Promise<void>;
}

const WorkflowContext = createContext<WorkflowContextType | undefined>(undefined);

export function WorkflowProvider({ children }: { children: ReactNode }) {
  const [isLoading, setIsLoading] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [workflowSequence, setWorkflowSequence] = useState<WorkflowSequence | null>(null);
  const [selectedWorkflow, setSelectedWorkflow] = useState<Workflow | null>(null);
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string | null>(null);

  const submitPrompt = useCallback(async (prompt: string) => {
    setIsLoading(true);
    setError(null);
    setWorkflowSequence(null);
    setSelectedWorkflow(null);
    setSelectedWorkflowId(null);

    try {
      const sequence = await getWorkflowSuggestions(prompt);
      setWorkflowSequence(sequence);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching workflow suggestions');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const selectWorkflow = useCallback(async (workflowId: string) => {
    setSelectedWorkflowId(workflowId);
    setError(null);

    try {
      const workflow = await getWorkflowDetails(workflowId);
      setSelectedWorkflow(workflow);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while fetching workflow details');
      setSelectedWorkflow(null);
    }
  }, []);

  const closeWorkflowDetails = useCallback(() => {
    setSelectedWorkflow(null);
    setSelectedWorkflowId(null);
  }, []);

  const runSequence = useCallback(async () => {
    if (!workflowSequence) return;

    setIsRunning(true);
    setError(null);

    try {
      await runWorkflowSequence(workflowSequence.id);
      // Handle success (could show a success message or redirect)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred while running the workflow sequence');
    } finally {
      setIsRunning(false);
    }
  }, [workflowSequence]);

  const value = {
    isLoading,
    isRunning,
    error,
    workflowSequence,
    selectedWorkflow,
    selectedWorkflowId,
    submitPrompt,
    selectWorkflow,
    closeWorkflowDetails,
    runSequence,
  };

  return <WorkflowContext.Provider value={value}>{children}</WorkflowContext.Provider>;
}

export function useWorkflow() {
  const context = useContext(WorkflowContext);
  if (context === undefined) {
    throw new Error('useWorkflow must be used within a WorkflowProvider');
  }
  return context;
}
