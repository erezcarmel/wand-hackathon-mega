import React, { useState } from 'react';
import { PaperAirplaneIcon } from '@heroicons/react/24/solid';

interface PromptInputProps {
  onSubmit: (prompt: string) => void;
  isLoading: boolean;
}

export default function PromptInput({ onSubmit, isLoading }: PromptInputProps) {
  const [prompt, setPrompt] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (prompt.trim() && !isLoading) {
      onSubmit(prompt);
    }
  };

  return (
    <div className="bg-white shadow rounded-lg p-6">
      <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
        <label htmlFor="prompt" className="text-lg font-medium text-gray-700">
          What would you like to accomplish?
        </label>
        <div className="flex items-start">
          <textarea
            id="prompt"
            name="prompt"
            rows={3}
            className="flex-grow shadow-sm focus:ring-[#6c23e1] outline-none focus:border-[#6c23e1] block w-full sm:text-sm border border-gray-300 rounded-md p-2 text-gray-900"
            placeholder="Describe what you want to do..."
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={isLoading}
            style={{ color: '#333333' }}
          />
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={!prompt.trim() || isLoading}
            className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white ${
              !prompt.trim() || isLoading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-[#6c23e1] hover:bg-[#5a1ec0] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#6c23e1] cursor-pointer'
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : (
              <>
                <PaperAirplaneIcon className="-ml-1 mr-2 h-4 w-4" />
                Submit
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
