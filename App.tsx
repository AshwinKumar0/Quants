import React, { useState } from 'react';
import { View } from './types';
import Navigation from './components/Navigation';
import ReferenceTable from './components/ReferenceTable';
import Quiz from './components/Quiz';
import AITutor from './components/AITutor';

const App: React.FC = () => {
  const [currentView, setView] = useState<View>(View.LEARN);

  const renderView = () => {
    switch (currentView) {
      case View.LEARN:
        return <ReferenceTable />;
      case View.QUIZ:
        return <Quiz />;
      case View.AI_TUTOR:
        return <AITutor />;
      default:
        return <ReferenceTable />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 text-slate-900">
      <Navigation currentView={currentView} setView={setView} />
      
      <main className="flex-1 overflow-hidden relative">
        {renderView()}
      </main>

      {/* Overlay warning if API key is missing (Development helper) */}
      {!process.env.API_KEY && currentView === View.AI_TUTOR && (
        <div className="absolute top-4 right-4 bg-amber-100 border-l-4 border-amber-500 text-amber-700 p-4 rounded shadow-lg max-w-sm z-50">
          <p className="font-bold">API Key Missing</p>
          <p className="text-sm">The AI Tutor feature requires a Gemini API key. Please configure it in your environment.</p>
        </div>
      )}
    </div>
  );
};

export default App;
