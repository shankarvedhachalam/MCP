import React from 'react';
import { GitBranch, ShieldCheck, FileJson, Box, Server, UserCheck, Rocket, RotateCcw, Info } from 'lucide-react';

const PipelineVisualizer: React.FC = () => {
  const steps = [
    { name: 'GitHub', status: 'Success', statusColor: 'text-status-success', icon: <GitBranch />, iconBg: 'bg-status-success' },
    { name: 'SonarQube', status: 'Passed', statusColor: 'text-status-success', icon: <ShieldCheck />, iconBg: 'bg-status-success' },
    { name: 'Swagger', status: 'Skipped', statusColor: 'text-slate-500', icon: <FileJson />, iconBg: 'bg-slate-200 dark:bg-slate-800', dashed: true, info: true },
    { name: 'Docker', status: 'Building...', statusColor: 'text-primary', icon: <Box />, iconBg: 'bg-primary', active: true },
    { name: 'Staging', status: 'Pending', statusColor: 'text-slate-500', icon: <Server />, iconBg: 'bg-slate-200 dark:bg-slate-800', opacity: 'opacity-50' },
    { name: 'Approval', status: 'AUTHORIZE', statusColor: 'text-status-warning', icon: <UserCheck />, iconBg: 'bg-status-warning/20', border: 'border-status-warning', iconColor: 'text-status-warning', button: true, opacity: 'opacity-50' },
    { name: 'Production', status: 'Waiting', statusColor: 'text-slate-500', icon: <Rocket />, iconBg: 'bg-slate-200 dark:bg-slate-800', opacity: 'opacity-50' },
    { name: 'Rollback', status: 'Ready', statusColor: 'text-slate-500', icon: <RotateCcw />, iconBg: 'bg-slate-200 dark:bg-slate-800', opacity: 'opacity-50' },
  ];

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-sm font-bold uppercase tracking-wider text-slate-500">Pipeline Execution Flow</h3>
        <div className="flex items-center gap-4 text-xs text-slate-500">
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-status-success"></span> Completed</span>
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-status-running animate-pulse"></span> Running</span>
          <span className="flex items-center gap-1.5"><span className="size-2 rounded-full bg-slate-400"></span> Pending</span>
        </div>
      </div>
      <div className="relative flex items-start justify-between">
        <div className="absolute top-6 left-10 right-10 h-0.5 bg-slate-200 dark:bg-slate-800 z-0"></div>
        {steps.map((step, index) => (
          <div key={index} className={`relative z-10 flex flex-col items-center gap-3 w-32 group ${step.opacity || ''}`}>
            <div className={`size-12 rounded-full flex items-center justify-center shadow-lg transition-all ${step.iconBg} ${step.active ? 'ring-4 ring-primary/20 animate-pulse' : ''} ${step.dashed ? 'border-2 border-dashed border-slate-300 dark:border-slate-700' : ''} ${step.border ? `border-2 ${step.border}` : ''} ${step.iconColor || 'text-white'}`}>
              {step.icon}
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1">
                <p className={`text-sm font-bold ${step.active ? 'text-primary' : ''}`}>{step.name}</p>
                {step.info && <Info size={14} className="text-slate-400 cursor-help" />}
              </div>
              {step.button ? (
                <button className="mt-1 px-2 py-0.5 bg-status-warning text-white text-[9px] font-bold rounded hover:bg-status-warning/80">AUTHORIZE</button>
              ) : (
                <p className={`text-[10px] font-medium uppercase ${step.statusColor} ${step.status === 'Skipped' ? 'italic' : ''}`}>{step.status}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PipelineVisualizer;
