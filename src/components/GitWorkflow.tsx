import React, { useState } from 'react';
import { GitGuide } from '../types';
import { Terminal, GitBranch, ShieldCheck, AlertOctagon, TerminalSquare, Info, Sparkles } from 'lucide-react';

interface GitWorkflowProps {
  gitGuides: GitGuide[];
}

export default function GitWorkflow({ gitGuides }: GitWorkflowProps) {
  const [activeGuideIndex, setActiveGuideIndex] = useState(0);
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    "UTAMU Beginner Dev Environment v1.0.0",
    "Welcome Kobumanzi & Aketch! Click commands on the left to simulate execution..."
  ]);
  const [currentBranch, setCurrentBranch] = useState('main');

  const activeGuide = gitGuides[activeGuideIndex];

  // Helper to append a simulated command and response to terminal screen
  const handleSimulateCommand = (cmd: string, explanation: string, outcome: string) => {
    // Check if branch switches in the simulated command
    if (cmd.includes("checkout -b")) {
      const parts = cmd.split(" ");
      const newB = parts[parts.length - 1];
      setCurrentBranch(newB);
    } else if (cmd.includes("checkout development")) {
      setCurrentBranch('development');
    }

    const commandLine = `$ ${cmd}`;
    const outputLines = [
      commandLine,
      `# EXPLANATION: ${explanation}`,
      `# OUTCOME: ${outcome}`,
      "------------------------------------------"
    ];

    setTerminalHistory(prev => [...prev, ...outputLines]);

    // Scroll simulated terminal down
    setTimeout(() => {
      const element = document.getElementById("mock-terminal-body");
      if (element) element.scrollTop = element.scrollHeight;
    }, 50);
  };

  const clearTerminal = () => {
    setTerminalHistory([
      "Terminal cleared. Click buttons on the left to rebuild history...",
      `Current active directory: ~/crop-recommendation-system/ (Branch: ${currentBranch})`
    ]);
  };

  return (
    <div className="space-y-6">
      {/* Topology Diagram representation styled as a premium Bento Card */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4 animate-in fade-in duration-200">
        <h3 className="font-display font-medium text-slate-900 text-lg flex items-center gap-2">
          <GitBranch className="text-indigo-600" size={18} /> Shared GitHub Repository Topology
        </h3>
        
        {/* topology graphic box */}
        <div className="bg-slate-950 text-indigo-400 p-6 rounded-3xl border border-slate-800 space-y-4 max-w-full overflow-x-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6 min-w-3xl">
            {/* Main Branch node */}
            <div className="w-64 bg-slate-900/40 p-4 rounded-2xl border border-red-500/25 text-center shrink-0">
              <span className="text-[9px] bg-red-500/10 text-red-400 border border-red-500/20 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-widest font-mono">
                Protected Branch
              </span>
              <h5 className="font-display font-semibold text-white text-sm mt-3.5">origin / main</h5>
              <p className="text-[11px] text-slate-400 mt-1.5">
                Holds production-ready code. Signed off by supervisor **Mr. Senfuka Huzaifa**.
              </p>
            </div>

            {/* Merge Arrow line */}
            <div className="text-slate-600 text-xs font-mono">
              ◀── [Pull Requests Only] ──◀
            </div>

            {/* Development Branch node */}
            <div className="w-64 bg-slate-900/40 p-4 rounded-2xl border border-indigo-500/25 text-center shrink-0">
              <span className="text-[9px] bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-widest font-mono">
                Integration Gutter
              </span>
              <h5 className="font-display font-semibold text-white text-sm mt-3.5">origin / development</h5>
              <p className="text-[11px] text-slate-400 mt-1.5">
                Both team members pull and merge here daily. Resolves test alignment.
              </p>
            </div>

            {/* Merge Arrow line */}
            <div className="text-slate-600 text-xs font-mono">
              ◀── [Daily Checkout] ──◀
            </div>

            {/* Feature Local branch node */}
            <div className="w-64 bg-slate-900/40 p-4 rounded-2xl border border-emerald-500/25 text-center shrink-0">
              <span className="text-[9px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2.5 py-0.5 rounded-full font-bold uppercase tracking-widest font-mono">
                Developer Sandboxes
              </span>
              <h5 className="font-display font-semibold text-white text-sm mt-3.5">feature / [name]</h5>
              <p className="text-[11px] text-slate-400 mt-1.5">
                feature/django-models, feature/ml-prediction, safe from override mistakes.
              </p>
            </div>
          </div>
          
          <div className="text-slate-500 text-xs text-center border-t border-slate-900 pt-3 flex flex-wrap gap-4 items-center justify-center font-mono">
            <span className="flex items-center gap-1.5"><ShieldCheck size={14} className="text-emerald-400" /> Never commit directly onto master/main</span>
            <span className="flex items-center gap-1.5"><AlertOctagon size={14} className="text-amber-400" /> Use explicit Pull Requests (PR) for integration</span>
          </div>
        </div>
      </div>

      {/* Main Terminal and Scenarios Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
        {/* Left Interactive Side command selector (Takes 2 columns) */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex flex-col gap-2 bg-white p-3 border border-slate-200 rounded-3xl shadow-sm">
            {gitGuides.map((guide, idx) => {
              const isActive = idx === activeGuideIndex;
              return (
                <button
                  key={guide.id}
                  onClick={() => setActiveGuideIndex(idx)}
                  className={`w-full text-left p-4 rounded-2xl transition-all border shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-slate-900 text-white border-transparent shadow-md'
                      : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-150'
                  }`}
                >
                  <h4 className="font-semibold text-[9px] uppercase tracking-widest text-[#818cf8] mb-0.5 font-mono">Scenario {idx + 1}</h4>
                  <h5 className="font-display font-medium text-sm leading-tight">{guide.title}</h5>
                  <p className={`text-[11px] mt-1 line-clamp-2 leading-relaxed ${isActive ? 'text-slate-305 font-normal' : 'text-slate-500 font-normal'}`}>
                    {guide.description}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Interactive Command list buttons */}
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4">
            <h5 className="font-mono font-bold text-slate-400 text-[10px] uppercase tracking-widest flex items-center gap-1">
              <TerminalSquare size={14} className="text-slate-450" /> Simulated Command Toolkit
            </h5>
            <p className="text-xs text-slate-505 font-semibold">
              Scenario: <strong className="text-slate-800">"{activeGuide.scenario}"</strong>
            </p>
            <div className="space-y-3 pt-1">
              {activeGuide.steps.map((step, idx) => (
                <div 
                  key={idx}
                  onClick={() => handleSimulateCommand(step.command, step.explanation, step.outcome)}
                  className="bg-slate-50 hover:bg-indigo-50/15 border border-slate-150 hover:border-indigo-200 p-4 rounded-2xl cursor-pointer transition-all duration-150 group space-y-2 select-none"
                >
                  <div className="flex justify-between items-center gap-2">
                    <code className="text-xs font-mono font-bold text-indigo-650 group-hover:text-indigo-700 truncate max-w-[180px]">
                      {step.command.split('\n')[0].substring(0, 30)}
                      {step.command.includes('\n') || step.command.length > 30 ? '...' : ''}
                    </code>
                    <span className="text-[9px] bg-slate-200/80 font-mono group-hover:bg-indigo-600 group-hover:text-white px-2.5 py-0.5 rounded-lg font-semibold text-slate-600 transition-all shrink-0">
                      Run + Learn
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-505 leading-normal font-normal">
                    {step.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Simulated Terminal shell (Takes 3 columns) */}
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-slate-950 rounded-3xl overflow-hidden shadow-xl border border-slate-850 flex flex-col h-[525px]">
            {/* Terminal Top bar decoration */}
            <div className="bg-slate-900 border-b border-slate-850/80 px-4 py-3.5 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-550/80 block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/80 block" />
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500/80 block" />
                </div>
                <span className="text-[11px] font-mono text-slate-400 font-bold ml-2">
                  bash: UTAMU-git-sandbox (branch: <strong className="text-indigo-300 font-semibold">{currentBranch}</strong>)
                </span>
              </div>
              <button
                onClick={clearTerminal}
                className="text-[10px] border border-slate-800 hover:bg-slate-800 text-slate-400 hover:text-white px-3 py-1.5 rounded-xl font-mono cursor-pointer transition-colors"
              >
                Clear Screen
              </button>
            </div>

            {/* Terminal Body screen logs */}
            <div 
              id="mock-terminal-body"
              className="p-5 font-mono text-xs text-indigo-400 overflow-y-auto space-y-3.5 flex-1 select-text scroll-smooth whitespace-pre-wrap-any break-all"
            >
              {terminalHistory.map((line, lIdx) => {
                if (line.startsWith("$ ")) {
                  return (
                    <div key={lIdx} className="text-white font-semibold">
                      {line}
                    </div>
                  );
                } else if (line.startsWith("# ")) {
                  return (
                    <div key={lIdx} className="text-slate-440 italic pl-4 text-[11px]">
                      {line}
                    </div>
                  );
                } else if (line.startsWith("---")) {
                  return (
                    <div key={lIdx} className="text-slate-800 pointer-events-none mb-1">
                      {line}
                    </div>
                  );
                } else {
                  return (
                    <div key={lIdx} className="text-emerald-400 leading-relaxed font-semibold">
                      {line}
                    </div>
                  );
                }
              })}
            </div>
          </div>

          {/* info bottom card */}
          <div className="bg-indigo-50/60 border border-indigo-100 p-5 rounded-3xl flex gap-3.5 text-xs text-indigo-900 leading-relaxed">
            <Info className="shrink-0 text-indigo-600 mt-0.5" size={16} />
            <div>
              <h5 className="font-display font-medium text-indigo-950 mb-0.5">Why merge conflicts happen:</h5>
              If Esether commits model lines to <code>views.py</code>, and Aketch makes localized edits to the exact same <code>views.py</code> lines without pulling first, GitHub will report a Merge Conflict. Keep communication channels open daily, and use the steps in <strong>Scenario 3</strong> to resolve overlapping lines.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
