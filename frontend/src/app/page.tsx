'use client';

import ChatInterface from '@/components/ChatInterface';

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-100">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        <div className="mb-7 animate-fadeIn">
          <div className="mb-3 inline-flex items-center rounded-full border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-600">
            UIUC Hoeft T&M
          </div>
          <h1 className="mb-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Hoeft T&M Chatbot
          </h1>
          <p className="max-w-2xl text-sm text-slate-600 sm:text-base">
            Get quick answers about admissions, academics, internships, and career paths in the
            Technology &amp; Management program.
          </p>
        </div>
        <ChatInterface />
      </div>
    </main>
  );
}

