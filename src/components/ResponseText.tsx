import React from 'react';
import { WorkflowSuggestion } from '@/types';

interface ResponseTextProps {
  text: string;
  workflows: WorkflowSuggestion[];
  onSelectWorkflow: (workflowId: string) => void;
}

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

export default function ResponseText({ text, workflows, onSelectWorkflow }: ResponseTextProps) {
  // Function to parse action text and make tools clickable
  const renderActionWithToolLinks = (action: string) => {
    // Split the text by tool references (format: [Tool])
    const parts = action.split(/(\[[^\]]+\])/g);
    
    return parts.map((part, idx) => {
      // Check if this part is a tool reference
      const match = part.match(/\[([^\]]+)\]/);
      
      if (match) {
        const tool = match[1];
        return (
          <a 
            key={idx}
            href={TOOL_URLS[tool] || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-1.5 py-0.5 mx-0.5 rounded bg-gray-100 text-gray-700 hover:bg-gray-200 hover:text-gray-900 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            {tool}
          </a>
        );
      }
      
      // Regular text
      return <span key={idx}>{part}</span>;
    });
  };

  // Function to replace workflow names with clickable spans
  const renderTextWithWorkflowLinks = () => {
    if (!text || !workflows.length) return text;

    // Create a copy of the text to work with
    let processedText = text;
    
    // Components to render
    const components: React.ReactNode[] = [];
    
    // Start index for slicing
    let lastIndex = 0;
    
    // Sort workflows by title length (descending) to match longer names first
    // This prevents partial matches (e.g., "Data" matching in "Data Analysis")
    const sortedWorkflows = [...workflows].sort((a, b) => 
      b.title.length - a.title.length
    );
    
    // Find all workflow names in the text
    for (let i = 0; i < text.length; i++) {
      let found = false;
      
      for (const workflow of sortedWorkflows) {
        // Check if the workflow title appears at this position
        if (text.substring(i, i + workflow.title.length) === workflow.title) {
          // Add text before the workflow name
          if (i > lastIndex) {
            components.push(
              <span key={`text-${lastIndex}-${i}`}>
                {text.substring(lastIndex, i)}
              </span>
            );
          }
          
          // Add the workflow button
          components.push(
            <button
              key={`workflow-${i}`}
              onClick={() => onSelectWorkflow(workflow.id)}
              className="inline-block leading-none px-2 py-0.5 rounded-md bg-[#f0ebfa] text-[#6c23e1] border border-[#6c23e1] hover:bg-[#e5dbf5] cursor-pointer font-medium transition-colors"
            >
              {workflow.title}
            </button>
          );
          
          // Update the last index
          lastIndex = i + workflow.title.length;
          i = lastIndex - 1; // -1 because the loop will increment i
          found = true;
          break;
        }
      }
      
      // If we've reached the end of the text, add any remaining text
      if (i === text.length - 1 && lastIndex < text.length) {
        components.push(
          <span key={`text-${lastIndex}-${text.length}`}>
            {text.substring(lastIndex)}
          </span>
        );
      }
      
      // If we found a workflow, restart the loop from the new position
      if (found) {
        i = lastIndex - 1; // -1 because the loop will increment i
      }
    }
    
    return components.length ? components : text;
  };

  return (
    <div className="bg-white shadow rounded-lg p-6 mb-6">
      <div className="prose max-w-none">
        <p className="text-gray-700 leading-relaxed">
          {renderTextWithWorkflowLinks()}
        </p>
      </div>
    </div>
  );
}
