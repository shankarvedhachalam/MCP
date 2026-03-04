import React from 'react';
import { Download, Maximize2 } from 'lucide-react';

const Terminal: React.FC = () => {
  const logs = [
    { time: '09:42:01', level: 'INFO', message: 'Starting pipeline for project: core-api-service', levelColor: 'text-status-success' },
    { time: '09:42:02', level: 'INFO', message: 'Step 1/8: GitHub Pull Request... Success', levelColor: 'text-status-success' },
    { time: '09:42:15', level: 'INFO', message: 'Step 2/8: SonarQube Analysis... Gate Passed', levelColor: 'text-status-success' },
    { time: '', level: '', message: '| Quality Profile: SonarWay', color: 'text-slate-400' },
    { time: '', level: '', message: '| Bugs: 0, Vulnerabilities: 0, Code Smells: 12', color: 'text-slate-400' },
    { time: '', level: '', message: '| Coverage: 88.4%', color: 'text-slate-400' },
    { time: '09:42:16', level: 'SKIP', message: 'Step 3/8: Swagger Testing (Disabled by toggle)', levelColor: 'text-slate-500' },
    { time: '09:42:18', level: 'RUN ', message: 'Step 4/8: Docker Image Build starting...', levelColor: 'text-primary' },
    { time: '', level: '', message: '$ docker build -t core-api-service:8f2d3a1 .', color: 'text-slate-300' },
    { time: '', level: '', message: 'Step 1/12 : FROM node:18-alpine', color: 'text-slate-400' },
    { time: '', level: '', message: '---> 384c321ab9d4', color: 'text-slate-400' },
    { time: '', level: '', message: 'Step 2/12 : WORKDIR /usr/src/app', color: 'text-slate-400' },
    { time: '', level: '', message: '---> Using cache', color: 'text-slate-400' },
    { time: '', level: '', message: 'Step 3/12 : COPY package*.json ./', color: 'text-slate-400' },
    { time: '', level: '', message: '---> d2e1a3c4f5b6', color: 'text-slate-400' },
    { time: '', level: '', message: 'Step 4/12 : RUN npm install --production', color: 'text-slate-400' },
    { time: '', level: '', message: '| up to date, audited 432 packages in 1s', color: 'text-slate-400' },
    { time: '', level: '', message: 'Step 5/12 : COPY . .', color: 'text-slate-400' },
    { time: '', level: '', message: '---> building layer...', color: 'text-slate-400' },
    { time: '', level: '', message: 'Step 6/12 : RUN npm run build', color: 'text-slate-300' },
    { time: '', level: '', message: '> core-api@2.4.0 build', color: 'text-slate-400' },
    { time: '', level: '', message: '> tsc', color: 'text-slate-400' },
    { time: '', level: '', message: 'Compiling typescript files... done.', color: 'text-slate-400' },
  ];

  return (
    <div className="terminal-bg rounded-xl border border-slate-800 flex flex-col h-[500px] overflow-hidden shadow-2xl">
      <div className="flex items-center justify-between px-4 py-2 bg-slate-900 border-b border-slate-800">
        <div className="flex items-center gap-4">
          <div className="flex gap-1.5">
            <div className="size-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
            <div className="size-3 rounded-full bg-amber-500/20 border border-amber-500/50"></div>
            <div className="size-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
          </div>
          <span className="text-xs font-mono text-slate-400">bash — logs/pipeline-execution.log</span>
        </div>
        <div className="flex items-center gap-3">
          <button className="text-slate-400 hover:text-white transition-colors">
            <Download size={18} />
          </button>
          <button className="text-slate-400 hover:text-white transition-colors">
            <Maximize2 size={18} />
          </button>
        </div>
      </div>
      <div className="flex-1 overflow-y-auto p-6 font-mono text-sm leading-relaxed scrollbar-hide">
        <div className="space-y-1">
          {logs.map((log, index) => (
            <p key={index} className={log.color || 'text-slate-500'}>
              {log.time && <span>[{log.time}] </span>}
              {log.level && <span className={`${log.levelColor} font-bold`}>{log.level} </span>}
              {log.message}
            </p>
          ))}
          <p className="text-primary animate-pulse italic">_ Building in progress...</p>
        </div>
      </div>
    </div>
  );
};

export default Terminal;
