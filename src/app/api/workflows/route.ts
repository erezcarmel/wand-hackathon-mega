import { NextRequest, NextResponse } from 'next/server';
import { WorkflowSuggestion } from '@/types';

// Mock data for available workflows
const availableWorkflows: WorkflowSuggestion[] = [
  {
    id: 'wf-1',
    title: 'Email & Ticket Parser',
    action: 'Parse raw customer communications into [structured data]',
    confidence: 0.95,
    tools: ['Email Parser', 'JSON Formatter', 'Attachment Handler']
  },
  {
    id: 'wf-2',
    title: 'Intent Classifier',
    action: 'Categorize customer queries into [intent categories]',
    confidence: 0.92,
    tools: ['NLP Processor', 'Classification Model', 'Confidence Scorer']
  },
  {
    id: 'wf-3',
    title: 'Sentiment & Urgency Analyzer',
    action: 'Determine customer [sentiment] and [urgency level]',
    confidence: 0.88,
    tools: ['Sentiment Analysis', 'Urgency Detector', 'Priority Scorer']
  },
  {
    id: 'wf-4',
    title: 'Knowledge Base Search',
    action: 'Find relevant [knowledge base articles]',
    confidence: 0.90,
    tools: ['Semantic Search', 'Relevance Ranking', 'Content Fetcher']
  },
  {
    id: 'wf-5',
    title: 'Summarizer',
    action: 'Create concise [summaries] of long communications',
    confidence: 0.87,
    tools: ['Text Analyzer', 'Summarization Engine', 'Bullet Formatter']
  },
  {
    id: 'wf-6',
    title: 'Reply Generator',
    action: 'Draft personalized [response emails]',
    confidence: 0.85,
    tools: ['Template Engine', 'Personalization Tool', 'Tone Adjuster']
  },
  {
    id: 'wf-7',
    title: 'Escalation Workflow',
    action: 'Route high-priority issues to [human support]',
    confidence: 0.89,
    tools: ['Jira', 'Zendesk', 'Slack', 'Mail']
  }
];

export async function GET(request: NextRequest) {
  // In a real app, you would fetch this from a database or API
  return NextResponse.json({ workflows: availableWorkflows });
}
