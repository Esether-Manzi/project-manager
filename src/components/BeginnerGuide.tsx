import React, { useState } from 'react';
import { ModuleGuide, DeveloperProfile } from '../types';
import { BookOpen, Code, CheckSquare, Sparkles, Copy, Check, ChevronRight } from 'lucide-react';

interface BeginnerGuideProps {
  moduleGuides: ModuleGuide[];
  developers: DeveloperProfile[];
}

export default function BeginnerGuide({ moduleGuides, developers }: BeginnerGuideProps) {
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  // Track completed checklists in local storage
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  const activeModule = moduleGuides[activeModuleIndex];

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCheckStep = (stepKey: string) => {
    setCompletedSteps(prev => ({
      ...prev,
      [stepKey]: !prev[stepKey]
    }));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Side Module Tab Selector */}
      <div className="lg:col-span-1 space-y-4">
        {/* Collaborative Syllabus Top Header Bento Block */}
        <div className="bg-slate-900 text-white rounded-3xl p-5 space-y-1.5 shadow-sm">
          <h4 className="font-mono font-bold text-[9px] uppercase tracking-widest text-indigo-400">Collaborative Syllabus</h4>
          <p className="text-lg font-display font-medium tracking-tight text-white">Beginner Guides</p>
          <p className="text-[11px] text-slate-400 leading-relaxed">
            A step-by-step development roadmap for Aketch Mary & Kobumanzi Esether.
          </p>
        </div>

        {/* Vertical Selector list styled cleanly */}
        <div className="flex flex-row overflow-x-auto lg:flex-col gap-1.5 p-1.5 bg-white border border-slate-200 rounded-3xl md:overflow-x-visible shrink-0 shadow-sm">
          {moduleGuides.map((guide, idx) => {
            const isSelected = idx === activeModuleIndex;
            return (
              <button
                key={guide.id}
                onClick={() => setActiveModuleIndex(idx)}
                className={`flex-1 lg:flex-initial text-left px-4 py-3 rounded-2xl transition-all cursor-pointer whitespace-nowrap lg:whitespace-normal ${
                  isSelected
                    ? 'bg-slate-900 text-white font-semibold shadow-xs'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border border-transparent'
                }`}
              >
                <div className="flex items-center gap-1.5 text-[9px] uppercase font-bold tracking-widest opacity-80 mb-0.5 font-mono">
                  <BookOpen size={10} />
                  <span>Module {idx + 1}</span>
                </div>
                <div className="text-xs font-semibold truncate lg:line-clamp-2 lg:whitespace-normal">
                  {guide.title.split(': ')[1] || guide.title}
                </div>
              </button>
            );
          })}
        </div>

        {/* beginner motivation tip box */}
        <div className="bg-indigo-50/60 border border-indigo-100 rounded-3xl p-5 space-y-2.5">
          <div className="flex items-center gap-1.5 text-indigo-900 font-bold text-xs uppercase tracking-wider font-display">
            <Sparkles size={13} className="text-indigo-600 animate-pulse" />
            <span>Collaboration Tip:</span>
          </div>
          <p className="text-[11px] text-indigo-950 font-medium leading-relaxed">
            Since this is your first shared project, <strong>never commit directly to main</strong>. Run other scripts locally. When you complete a step, review your partner's workspace files!
          </p>
        </div>
      </div>

      {/* Main Module Content Panel styled as a Large Bento Tile */}
      <div className="lg:col-span-3 bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
        {/* Module Header card */}
        <div className="border-b border-slate-100 pb-5 space-y-2">
          <span className="text-[9px] font-mono font-bold uppercase tracking-widest text-[10px] text-indigo-700 bg-indigo-50 border border-indigo-100 px-2.5 py-0.5 rounded-full inline-block">
            Target Span: {activeModule.duration}
          </span>
          <h3 className="font-display font-semibold text-slate-900 text-xl lg:text-2xl mt-1">
            {activeModule.title}
          </h3>
          <p className="text-xs text-slate-500 leading-relaxed font-medium">
            Objective: <strong className="text-slate-800 font-semibold">{activeModule.objective}</strong>
          </p>
        </div>

        {/* Interactive Steps list */}
        <div className="space-y-6">
          {activeModule.steps.map((step, sIdx) => {
            const stepIdKey = `${activeModule.id}_step_${sIdx}`;
            
            return (
              <div key={sIdx} className="space-y-4">
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="bg-slate-900 text-white w-5.5 h-5.5 rounded-full flex items-center justify-center text-[10px] font-bold font-mono shrink-0 shadow-xs">
                        {sIdx + 1}
                      </span>
                      <h4 className="font-display font-semibold text-slate-900 text-sm md:text-base">{step.title}</h4>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed pl-7.5">
                      {step.description}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pl-7.5 md:pl-0 shrink-0">
                    <span className="text-[9px] text-slate-400 uppercase tracking-widest font-bold">Primary Assignee:</span>
                    <span className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700">
                      {step.assignee}
                    </span>
                  </div>
                </div>

                {/* Checklist Panel styled nicely inside Bento block */}
                <div className="pl-7.5 grid grid-cols-1 md:grid-cols-2 gap-4 bg-slate-50 p-5 rounded-2xl border border-slate-200/60 shadow-inner">
                  <div className="space-y-2.5">
                    <h5 className="text-[9px] font-bold uppercase tracking-widest text-slate-400 flex items-center gap-1.5 mb-1.5">
                      <CheckSquare size={12} className="text-slate-400" /> Milestone Action Checklist (Toggle items to complete)
                    </h5>
                    <div className="space-y-2">
                      {step.checklist.map((item, cIdx) => {
                        const checkKey = `${stepIdKey}_check_${cIdx}`;
                        const isDone = !!completedSteps[checkKey];

                        return (
                          <label 
                            key={cIdx} 
                            className="flex items-start gap-2.5 text-xs text-slate-700 cursor-pointer select-none leading-relaxed hover:text-slate-900"
                          >
                            <input
                              type="checkbox"
                              checked={isDone}
                              onChange={() => handleCheckStep(checkKey)}
                              className="mt-0.5 w-3.5 h-3.5 text-slate-900 border-slate-300 rounded-sm focus:ring-slate-500 accent-slate-900 shrink-0"
                            />
                            <span className={isDone ? 'line-through text-slate-400 transition-colors' : 'text-slate-600'}>
                              {item}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Dev guidelines tip box */}
                  <div className="border-t md:border-t-0 md:border-l border-slate-200 pt-3 md:pt-0 md:pl-4 flex flex-col justify-between space-y-2">
                    <div>
                      <h5 className="text-[9px] font-bold uppercase tracking-widest text-slate-400">
                        Instructions for beginners:
                      </h5>
                      <p className="text-[11px] text-slate-650 mt-1 leading-relaxed">
                        Execute this module locally. Once your tests return healthy values, compile and upload into the Python microservice layout to expose crop parameters.
                      </p>
                    </div>
                    {step.codeSnippet && (
                      <div className="text-[10px] bg-white border border-slate-200 px-2.5 py-1.5 rounded-lg text-slate-500 font-mono flex items-center justify-between">
                        <span>Check source: {step.codeSnippet.file}</span>
                        <ChevronRight size={12} />
                      </div>
                    )}
                  </div>
                </div>

                {/* Scrollable Copyable Code Snippet Block */}
                {step.codeSnippet && (
                  <div className="pl-7.5">
                    <div className="border border-slate-200 rounded-2xl overflow-hidden bg-slate-950 shadow-sm">
                      {/* Code Header tab */}
                      <div className="bg-slate-900 px-4 py-2.5 flex justify-between items-center border-b border-slate-800">
                        <div className="flex items-center gap-2">
                          <Code size={13} className="text-violet-400" />
                          <span className="text-[10px] font-bold font-mono text-slate-300">
                            {step.codeSnippet.file} ({step.codeSnippet.language})
                          </span>
                        </div>
                        <button
                          onClick={() => handleCopyCode(step.codeSnippet!.code, stepIdKey)}
                          className="flex items-center gap-1.5 text-[10px] text-slate-400 hover:text-white border border-slate-800 hover:bg-slate-800 px-2.5 py-1 rounded-lg cursor-pointer transition-colors font-mono"
                        >
                          {copiedId === stepIdKey ? (
                            <>
                              <Check size={11} className="text-emerald-400" />
                              <span className="text-emerald-400 font-bold">Copied!</span>
                            </>
                          ) : (
                            <>
                              <Copy size={11} />
                              <span>Copy Code</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Code body block */}
                      <div className="p-4 overflow-x-auto max-h-[300px] text-[11px] font-mono leading-relaxed text-slate-300 select-all font-medium">
                        <pre>{step.codeSnippet.code}</pre>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
