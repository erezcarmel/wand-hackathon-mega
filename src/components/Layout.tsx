import React from 'react';
import Link from 'next/link';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between w-full">
            <div className="flex items-center gap-5">
              <img src="/wand.png" alt="Wand Logo" className="h-10 w-auto rounded-full" />
              <h1 className="text-3xl font-bold text-gray-900">Wand Orchestrator</h1>
            </div>
            <nav>
              <ul className="flex space-x-6">
                <li>
                  <Link href="/" className="text-gray-600 hover:text-purple-600 transition-colors">
                    Orchestrator
                  </Link>
                </li>
                <li>
                  <Link href="/workflows" className="text-gray-600 hover:text-purple-600 transition-colors">
                    All Workflows
                  </Link>
                </li>
              </ul>
            </nav>
          </div>
        </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  );
}
