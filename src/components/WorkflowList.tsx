import React from 'react';
import { WorkflowSuggestion } from '@/types';
import { ChevronRightIcon } from '@heroicons/react/24/solid';

// URLs for external tools
const TOOL_URLS: Record<string, string> = {
  'HubSpot': 'https://www.hubspot.com',
  'Zapier': 'https://www.zapier.com',
  'Looker': 'https://www.looker.com',
  'Tableau': 'https://www.tableau.com',
  'Power BI': 'https://powerbi.microsoft.com',
  'Mail': 'https://mail.google.com',
  'Calendly': 'https://www.calendly.com',
  'Zap': 'https://www.zapier.com',
};

interface WorkflowListProps {
  workflows: WorkflowSuggestion[];
  onSelectWorkflow: (workflowId: string) => void;
  selectedWorkflowId: string | null;
  onRunSequence: () => void;
  isRunning: boolean;
}

export default function WorkflowList({
  workflows,
  onSelectWorkflow,
  selectedWorkflowId,
  onRunSequence,
  isRunning,
}: WorkflowListProps) {
  if (!workflows.length) {
    return null;
  }

  return (
    <div className="bg-white shadow rounded-lg p-6 mt-6">
      <h2 className="text-lg font-medium text-gray-900 mb-4">I will run the following workflows:</h2>
      <div className="space-y-4">
        {workflows.map((workflow) => (
          <div
            key={workflow.id}
            className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-colors ${
              selectedWorkflowId === workflow.id
                ? 'border-[#6c23e1] bg-[#f0ebfa]'
                : 'border-gray-200 hover:bg-gray-50'
            }`}
            onClick={() => onSelectWorkflow(workflow.id)}
          >
            <div className="flex-1">
              <h3 className="font-medium text-gray-900">{workflow.title}</h3>
              <p className="text-sm text-gray-600">{workflow.action}</p>
              <div className="mt-1 flex flex-wrap gap-1">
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
            <div className="flex items-center">
              <ChevronRightIcon className="h-5 w-5 text-gray-400" />
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex justify-center">
        <button
          onClick={onRunSequence}
          disabled={isRunning}
          className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${
            isRunning
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-[#6c23e1] hover:bg-[#5a1ec0] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#6c23e1] cursor-pointer'
          }`}
        >
          {isRunning ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Running Workflows...
            </>
          ) : (
            'Run Workflows'
          )}
        </button>
      </div>
    </div>
  );
}
