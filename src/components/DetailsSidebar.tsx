import React from 'react';

const DetailsSidebar: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-white dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 font-bold uppercase mb-1">Duration</p>
          <p className="text-2xl font-black">04:12</p>
        </div>
        <div className="bg-white dark:bg-slate-800/50 p-4 rounded-xl border border-slate-200 dark:border-slate-800">
          <p className="text-xs text-slate-500 font-bold uppercase mb-1">Queue Pos</p>
          <p className="text-2xl font-black">#1</p>
        </div>
      </div>

      {/* Build Details Card */}
      <div className="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/80">
          <h4 className="text-sm font-bold">Deployment Details</h4>
        </div>
        <div className="p-5 space-y-4">
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500">Triggered By</span>
            <span className="flex items-center gap-2 font-medium">
              <img
                className="size-5 rounded-full"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCAiVl5TZduLguZREcS6NaHnb-TnuhyH2xwLglC0VjjqNtDVRSisdLqfrp8gdOqYWh8yPjgdXPXPouST9EmGRAJrK_A0bcwOOMhbyf4X3uDBMGVmz7MLFFLLvFFUzLaRcF5-wAMaGF4Jc5w245tNgDSZ_pQy9govgQ9jdJHwl5W0KbmL8fQMqgh8wNBdHRQIqyM4cTlE1agfwZFuKqoaHip_GYxfNg7-2UAmThWU2xtlh8JpS5nfIrWO6GEnDInY9ZJdtG5m2OOQQ"
                alt="marcus.eng"
              />
              marcus.eng
            </span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500">Repository</span>
            <span className="font-mono text-xs bg-slate-100 dark:bg-slate-700 px-2 py-0.5 rounded">github.com/org/core-api</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500">Environments</span>
            <div className="flex gap-2">
              <span className="size-2 rounded-full bg-status-success" title="Staging Active"></span>
              <span className="size-2 rounded-full bg-slate-400" title="Production Pending"></span>
            </div>
          </div>
        </div>
      </div>

      {/* Toggle Controls */}
      <div className="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-4">
        <h4 className="text-sm font-bold mb-2">Manual Overrides</h4>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Auto-deploy Prod</p>
            <p className="text-xs text-slate-500">Skip manual approval gate</p>
          </div>
          <div className="w-10 h-6 bg-slate-200 dark:bg-slate-700 rounded-full relative p-1 cursor-pointer">
            <div className="size-4 bg-white dark:bg-slate-400 rounded-full shadow-sm"></div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Swagger Mocking</p>
            <p className="text-xs text-slate-500">Generate virtual API docs</p>
          </div>
          <div className="w-10 h-6 bg-slate-200 dark:bg-slate-700 rounded-full relative p-1 cursor-pointer">
            <div className="size-4 bg-white dark:bg-slate-400 rounded-full shadow-sm"></div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium">Security Scan</p>
            <p className="text-xs text-slate-500">Deep inspection mode</p>
          </div>
          <div className="w-10 h-6 bg-primary rounded-full relative p-1 cursor-pointer">
            <div className="size-4 bg-white rounded-full shadow-sm translate-x-4"></div>
          </div>
        </div>
      </div>

      {/* System Health Mini-graph */}
      <div className="bg-white dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-800 p-5">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-bold uppercase tracking-tighter text-slate-500">Node Load</p>
          <span className="text-status-success text-xs font-bold">STABLE</span>
        </div>
        <div className="h-16 flex items-end gap-1">
          {[8, 10, 12, 7, 9, 14, 10, 8, 12, 16].map((height, i) => (
            <div
              key={i}
              className={`flex-1 rounded-t-sm ${i === 9 ? 'bg-primary h-16' : i === 8 ? 'bg-primary/60 h-12' : `bg-primary/20 h-${height}`}`}
              style={{ height: `${height * 4}px` }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DetailsSidebar;
