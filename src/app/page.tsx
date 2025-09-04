'use client';

import React from 'react';
import Layout from '@/components/Layout';
import PromptInput from '@/components/PromptInput';
import WorkflowList from '@/components/WorkflowList';
import WorkflowVisualizer from '@/components/WorkflowVisualizer';
import ResponseText from '@/components/ResponseText';
import WorkflowSequenceDiagram from '@/components/WorkflowSequenceDiagram';
import { WorkflowProvider, useWorkflow } from '@/context/WorkflowContext';

function HomePage() {
  const {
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
  } = useWorkflow();
  
  // Check for workflow ID in URL parameters
  React.useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const workflowId = params.get('workflow');
    
    if (workflowId && !selectedWorkflowId) {
      selectWorkflow(workflowId);
    }
  }, [selectWorkflow, selectedWorkflowId]);

  return (
    <Layout>
      <div className="space-y-6">
        <PromptInput onSubmit={submitPrompt} isLoading={isLoading} />
        
        {error && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4">
            <div className="flex">
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}
        
        {workflowSequence && workflowSequence.responseText && (
          <ResponseText
            text={workflowSequence.responseText}
            workflows={workflowSequence.workflows}
            onSelectWorkflow={selectWorkflow}
          />
        )}
        
        {workflowSequence && (
          <>
            <WorkflowSequenceDiagram
              workflows={workflowSequence.workflows}
              onSelectWorkflow={selectWorkflow}
              selectedWorkflowId={selectedWorkflowId}
            />
          </>
        )}
        
        {selectedWorkflow && (
          <WorkflowVisualizer
            workflow={selectedWorkflow}
            onClose={closeWorkflowDetails}
          />
        )}
      </div>
    </Layout>
  );
}

export default function Home() {
  return (
    <WorkflowProvider>
      <HomePage />
    </WorkflowProvider>
  );
}