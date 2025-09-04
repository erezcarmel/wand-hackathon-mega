# Workflow Assistant

A Next.js application that allows users to input prompts, receive workflow suggestions from an AI orchestrator, visualize workflows, and run workflow sequences.

## Features

- Input prompts to request AI assistance
- Receive suggested workflows from the backend
- Visualize workflows in an interactive diagram
- Run workflow sequences

## Tech Stack

- Next.js 14 with App Router
- React 19
- TypeScript
- Tailwind CSS
- ReactFlow for workflow visualization

## Getting Started

### Prerequisites

- Node.js 18.17 or later

### Installation

1. Clone the repository
2. Install dependencies:

```bash
npm install
```

3. Run the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
src/
├── app/
│   ├── api/            # Mock API endpoints
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Main page
├── components/         # React components
│   ├── Layout.tsx
│   ├── PromptInput.tsx
│   ├── WorkflowList.tsx
│   └── WorkflowVisualizer.tsx
├── context/           # React context for state management
│   └── WorkflowContext.tsx
├── services/          # API services
│   └── api.ts
└── types/             # TypeScript type definitions
    └── index.ts
```

## Backend Integration

This frontend application is designed to work with a backend AI orchestrator that:

1. Receives prompts from users
2. Suggests workflows based on the prompt
3. Provides workflow details for visualization
4. Executes workflow sequences

The application includes mock API endpoints for development and testing purposes.

## License

MIT