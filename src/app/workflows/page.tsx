'use client';

import React, { useEffect, useState } from 'react';
import Layout from '@/components/Layout';
import { getAllWorkflows, getWorkflowDetails } from '@/services/api';
import { WorkflowSuggestion, Workflow } from '@/types';
import WorkflowVisualizer from '@/components/WorkflowVisualizer';

export default function WorkflowsPage() {
  const [workflows, setWorkflows] = useState<WorkflowSuggestion[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedWorkflow, setSelectedWorkflow] = useState<Workflow | null>(null);
  const [selectedWorkflowId, setSelectedWorkflowId] = useState<string | null>(null);

  useEffect(() => {
    async function fetchWorkflows() {
      try {
        const data = await getAllWorkflows();
        setWorkflows(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred while fetching workflows');
      } finally {
        setIsLoading(false);
      }
    }

    fetchWorkflows();
  }, []);

  const handleWorkflowClick = async (workflowId: string) => {
    setSelectedWorkflowId(workflowId);
    
    try {
      const workflowDetails = await getWorkflowDetails(workflowId);
      setSelectedWorkflow(workflowDetails);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load workflow details');
    }
  };
  
  const closeWorkflowDetails = () => {
    setSelectedWorkflow(null);
    setSelectedWorkflowId(null);
  };

  return (
    <Layout>
      <div className={`space-y-6 ${selectedWorkflow ? 'pr-[33%]' : ''}`}>
        <div className="flex justify-between items-center">
          <h2 className="text-2xl font-semibold text-gray-900">Available Workflows</h2>
        </div>

        {isLoading && (
          <div className="flex justify-center py-10">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-purple-700"></div>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border-l-4 border-red-400 p-4">
            <div className="flex">
              <div className="ml-3">
                <p className="text-sm text-red-700">{error}</p>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {workflows.map((workflow) => (
            <div 
              key={workflow.id}
              onClick={() => handleWorkflowClick(workflow.id)}
              className={`bg-white rounded-lg shadow-md p-6 cursor-pointer hover:shadow-lg transition-shadow border-2 ${
                workflow.id === selectedWorkflowId 
                  ? 'border-purple-600 bg-purple-50' 
                  : 'border-gray-200'
              }`}
            >
              <h3 className="font-bold text-lg text-gray-900 mb-2">{workflow.title}</h3>
              <p className="text-gray-600 mb-4">{workflow.action}</p>
              
              <div className="flex justify-between items-center">
                <div className="flex flex-wrap gap-1">
                  {workflow.tools.map((tool, idx) => (
                    <span 
                      key={idx} 
                      className="inline-block text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {!isLoading && workflows.length === 0 && !error && (
          <div className="text-center py-10">
            <p className="text-gray-500">No workflows available.</p>
          </div>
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
