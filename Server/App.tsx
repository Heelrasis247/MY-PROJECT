import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Dashboard from './components/Dashboard';
import TechStack from './components/TechStack';
import CaseStudy from './components/CaseStudy';
import ArchitectChat from './components/ArchitectChat';
import Footer from './components/Footer';

const App: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen font-sans selection:bg-steel selection:text-white">
      {/* Background Decor */}
      <div className="fixed inset-0 grid-pattern pointer-events-none opacity-40"></div>
      <div className="fixed -top-24 -left-24 w-96 h-96 blur-glow pointer-events-none"></div>
      <div className="fixed -bottom-24 -right-24 w-96 h-96 blur-glow pointer-events-none opacity-50"></div>

      <Header onChatToggle={() => setIsChatOpen(true)} />

      <main className="relative z-10">
        <Hero />

        <div id="stats" className="py-24 px-6 max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-bold font-mono text-glow mb-2">
              // THE CORE EDGE
            </h2>
            <p className="text-cloud/60 text-lg">
              Measuring ROI through performance metrics.
            </p>
          </div>
          <Dashboard />
        </div>

        <div id="stack" className="py-24 bg-oxford/30 border-y border-steel/20">
          <TechStack />
        </div>

        <div id="projects" className="py-24 px-6 max-w-7xl mx-auto">
          <CaseStudy />
        </div>
      </main>

      <Footer />

      {isChatOpen && (
        <ArchitectChat onClose={() => setIsChatOpen(false)} />
      )}

      {/* Floating CTA */}
      {!isChatOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="fixed bottom-8 right-8 bg-steel hover:bg-glow text-white p-4 rounded-full shadow-2xl transition-all duration-300 hover:scale-110 z-50 flex items-center gap-2 group"
        >
          <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>

          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 font-mono text-sm whitespace-nowrap">
            CONSULT ARCHITECT
          </span>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z"
            />
          </svg>
        </button>
      )}
    </div>
  );
};

export default App;
