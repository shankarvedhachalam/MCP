import React from 'react';
import { LayoutGrid, Database, Globe, Activity, Settings, Package } from 'lucide-react';

const Sidebar: React.FC = () => {
  const projects = [
    { name: 'core-api-service', icon: <Package size={20} />, active: true },
    { name: 'auth-middleware', icon: <LayoutGrid size={20} />, active: false },
    { name: 'data-indexer', icon: <Database size={20} />, active: false },
    { name: 'frontend-portal', icon: <Globe size={20} />, active: false },
  ];

  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 flex flex-col bg-white dark:bg-background-dark">
      <div className="p-6 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3">
        <div className="size-8 bg-primary rounded-lg flex items-center justify-center text-white">
          <Activity size={20} />
        </div>
        <h1 className="font-bold text-lg tracking-tight">OpsEngine</h1>
      </div>
      <nav className="flex-1 overflow-y-auto p-4 space-y-1">
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 mb-2">Projects</div>
        {projects.map((project) => (
          <a
            key={project.name}
            href="#"
            className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-colors ${
              project.active
                ? 'bg-primary/10 text-primary font-medium'
                : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
            }`}
          >
            {project.icon}
            {project.name}
          </a>
        ))}
        <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider px-3 mt-8 mb-2">System</div>
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" href="#">
          <Activity size={20} />
          Global Health
        </a>
        <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400" href="#">
          <Settings size={20} />
          Infrastructure
        </a>
      </nav>
      <div className="p-4 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center gap-3 p-2 bg-slate-50 dark:bg-slate-800/50 rounded-xl">
          <div className="size-8 rounded-full bg-slate-300 dark:bg-slate-700 overflow-hidden">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCfZatw40ynR4ICbXaL0X3T5JySFQ4CDEfLuTh09H20o7VfubwB1qchAkGMRGARd-SBMtaJxhehcOvVW-5_LhHdTwD87irROLpQFP3yogdWyxYdCMDUDAwiFqdbR7LuUVP7qDjimp__8ID2u74gJEn4IGTMvy4tN-W-PRzGIGGwSRJ2UEbMWxDpJA1iWH9N7y9zofTAFTy4xeKvKn1nBCcwLwvtGKAkXbCJL143oQldWZ-XcGVr4Bev4wAKGlOxnmGe-V7wfsA1JA"
              alt="User avatar"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold truncate">Alex Rivera</p>
            <p className="text-xs text-slate-500 truncate">DevOps Lead</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
