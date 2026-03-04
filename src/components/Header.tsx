import React from 'react';
import { Pause, Square, Bell, HelpCircle } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="h-16 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 bg-white dark:bg-background-dark z-10">
      <div className="flex items-center gap-4">
        <h2 className="text-xl font-bold">core-api-service</h2>
        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-xs font-mono text-slate-500">main</span>
        <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-xs font-mono text-slate-500">sha: 8f2d3a1</span>
      </div>
      <div className="flex items-center gap-3">
        <button className="flex items-center gap-2 px-4 h-9 bg-primary/10 text-primary rounded-lg font-bold text-sm hover:bg-primary/20 transition-colors">
          <Pause size={18} />
          Pause Pipeline
        </button>
        <button className="flex items-center gap-2 px-4 h-9 bg-status-error/10 text-status-error rounded-lg font-bold text-sm hover:bg-status-error/20 transition-colors">
          <Square size={18} />
          Stop Execution
        </button>
        <div className="w-px h-6 bg-slate-200 dark:bg-slate-800 mx-2"></div>
        <button className="size-9 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
          <Bell size={20} />
        </button>
        <button className="size-9 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800">
          <HelpCircle size={20} />
        </button>
      </div>
    </header>
  );
};

export default Header;
