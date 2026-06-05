import React, { useMemo } from 'react';
import { Milestone, Task } from '../types';
import { CheckCircle, Clock, AlertTriangle, Calendar, ClipboardCheck, ArrowRight, Sparkles } from 'lucide-react';

interface MilestoneTrackerProps {
  milestones: Milestone[];
  tasks: Task[];
  onToggleMilestone: (id: string) => void;
}

export default function MilestoneTracker({
  milestones,
  tasks,
  onToggleMilestone
}: MilestoneTrackerProps) {
  // Current local date (June 5, 2026)
  const TODAY = new Date('2026-06-05');

  // Dynamically calculate tasks belonging to phases to update counts
  const enrichedMilestones = useMemo(() => {
    return milestones.map(milestone => {
      let filteredTasks: Task[] = [];
      if (milestone.id === 'm1') {
        filteredTasks = tasks.filter(t => t.phase === 'Phase 1: Requirements & Data (Mar-Apr)');
      } else if (milestone.id === 'm2') {
        filteredTasks = tasks.filter(t => t.phase === 'Phase 2: ML Model & Design (Apr-May)');
      } else if (milestone.id === 'm3') {
        filteredTasks = tasks.filter(t => t.phase === 'Phase 3: Development (May-Jul)');
      } else if (milestone.id === 'm4') {
        filteredTasks = tasks.filter(t => t.phase === 'Phase 4: Validation & Feedback (Aug)');
      } else if (milestone.id === 'm5') {
        filteredTasks = tasks.filter(t => t.phase === 'Phase 5: Documentation & Submission (Sep)');
      }

      const total = filteredTasks.length;
      const completed = filteredTasks.filter(t => t.status === 'Done').length;
      const inProgress = filteredTasks.filter(t => t.status === 'In Progress' || t.status === 'Review').length;

      // Completed is true if total > 0 and completed === total, or if manually checked
      const autoCompleted = total > 0 && completed === total;

      return {
        ...milestone,
        tasksCount: total,
        completedTasksCount: completed,
        autoProgress: total > 0 ? Math.round((completed / total) * 100) : 0,
        completed: autoCompleted || milestone.completed,
        associatedTasks: filteredTasks
      };
    });
  }, [milestones, tasks]);

  // Total project completion progress
  const projectStats = useMemo(() => {
    const totalDone = tasks.filter(t => t.status === 'Done').length;
    const pct = tasks.length > 0 ? Math.round((totalDone / tasks.length) * 100) : 0;
    
    // Find next urgent milestone
    const sortedUpcoming = [...enrichedMilestones]
      .filter(m => !m.completed)
      .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

    return {
      percentComplete: pct,
      nextMilestone: sortedUpcoming[0] || null,
      completedCount: enrichedMilestones.filter(m => m.completed).length,
      totalCount: enrichedMilestones.length
    };
  }, [tasks, enrichedMilestones]);

  const getDaysDiff = (dateStr: string) => {
    const targetDate = new Date(dateStr);
    const diffTime = targetDate.getTime() - TODAY.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getUrgencyBadge = (dateStr: string, completed: boolean) => {
    if (completed) {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] bg-green-50 text-green-700 border border-green-200 px-2 py-0.5 rounded-full font-bold">
          <CheckCircle size={10} /> Fully Approved
        </span>
      );
    }
    const days = getDaysDiff(dateStr);
    if (days < 0) {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] bg-red-50 text-red-700 border border-red-200 px-2 py-0.5 rounded-full font-bold">
          <AlertTriangle size={10} /> Overdue by {Math.abs(days)} days
        </span>
      );
    } else if (days <= 14) {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full font-bold animate-pulse">
          <Clock size={10} /> Urgent: {days} days left!
        </span>
      );
    } else {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] bg-sky-50 text-sky-700 border border-sky-200 px-2 py-0.5 rounded-full font-medium">
          <Calendar size={10} /> Planned: {days} days left
        </span>
      );
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* High-level Overview Dashboard Layout themed as Bento Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Project Progress Gauge */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-xs transition-shadow duration-200">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="text-slate-400 text-[10px] font-bold uppercase tracking-widest font-mono">Total Progress</h4>
              <p className="text-2xl font-display font-semibold text-slate-900 mt-1">{projectStats.percentComplete}%</p>
            </div>
            <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100">
              <ClipboardCheck size={18} />
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-indigo-600 h-full rounded-full transition-all duration-500" 
                style={{ width: `${projectStats.percentComplete}%` }}
              />
            </div>
            <p className="text-[10px] text-slate-500 mt-2.5 font-medium">
              {tasks.filter(t => t.status === 'Done').length} of {tasks.length} tasks completed across the active cycle
            </p>
          </div>
        </div>

        {/* Milestone Count Indicator */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-xs transition-shadow duration-200">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="text-slate-400 text-[10px] font-bold uppercase tracking-widest font-mono">Milestones Passed</h4>
              <p className="text-2xl font-display font-semibold text-slate-900 mt-1">
                {projectStats.completedCount} / {projectStats.totalCount}
              </p>
            </div>
            <div className="p-2.5 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100">
              <CheckCircle size={18} />
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                style={{ width: `${(projectStats.completedCount / projectStats.totalCount) * 100}%` }}
              />
            </div>
            <p className="text-[10px] text-slate-500 mt-2.5 font-medium">
              Phase 1 and Phase 2 are fully approved by Mr. Senfuka Huzaifa (Supervisor).
            </p>
          </div>
        </div>

        {/* Next Active Milestone Check */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col justify-between hover:shadow-xs transition-shadow duration-200">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h4 className="text-slate-400 text-[10px] font-bold uppercase tracking-widest font-mono">Upcoming Goal</h4>
              {projectStats.nextMilestone ? (
                <div className="mt-1">
                  <p className="text-sm font-semibold text-slate-900 truncate max-w-[200px] font-display" title={projectStats.nextMilestone.title}>
                    {projectStats.nextMilestone.title}
                  </p>
                  <p className="text-[11px] text-amber-600 font-bold mt-0.5">
                    Due {projectStats.nextMilestone.dueDate} ({getDaysDiff(projectStats.nextMilestone.dueDate)} days left)
                  </p>
                </div>
              ) : (
                <p className="text-sm font-semibold text-slate-500 mt-1">All goals achieved! Ready to present!</p>
              )}
            </div>
            <div className="p-2.5 bg-amber-50 text-amber-600 rounded-xl border border-amber-100">
              <Sparkles size={18} />
            </div>
          </div>
          <div className="mt-4">
            <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
              <div 
                className="bg-amber-500 h-full rounded-full" 
                style={{ width: `${projectStats.nextMilestone ? (projectStats.nextMilestone as any).autoProgress : 100}%` }}
              />
            </div>
            <p className="text-[10px] text-slate-500 mt-2.5 font-medium">
              {projectStats.nextMilestone ? `${(projectStats.nextMilestone as any).autoProgress}% of milestone tasks complete` : 'Congratulations Team!'}
            </p>
          </div>
        </div>
      </div>

      {/* Main Milestone Line Items */}
      <div className="space-y-4">
        <h3 className="font-display font-medium text-slate-900 text-lg">Detailed Milestone Roadmap (UTAMU Thesis Timeline)</h3>
        
        <div className="space-y-4">
          {enrichedMilestones.map((ms, index) => {
            const daysRemaining = getDaysDiff(ms.dueDate);
            const isCompleted = ms.completed;

            return (
              <div 
                key={ms.id} 
                className={`bg-white rounded-3xl border transition-all duration-200 p-6 hover:shadow-xs relative overflow-hidden ${
                  isCompleted 
                    ? 'border-emerald-200 bg-emerald-50/10' 
                    : daysRemaining < 0 
                      ? 'border-red-200 bg-red-50/5' 
                      : 'border-slate-200 bg-white'
                }`}
              >
                {/* Horizontal progress accent on the left border */}
                <div 
                  className={`absolute left-0 top-0 bottom-0 w-1.5 ${
                    isCompleted ? 'bg-emerald-500' : daysRemaining < 0 ? 'bg-red-500' : 'bg-indigo-500'
                  }`}
                />

                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 pl-2">
                  <div className="space-y-1 md:max-w-2xl">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display font-semibold text-slate-900 text-base">{ms.title}</span>
                      {getUrgencyBadge(ms.dueDate, isCompleted)}
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-normal">
                      {ms.description}
                    </p>
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-slate-400 mt-2">
                      <span>Target Due Date:</span>
                      <strong className="text-slate-700 font-semibold">{ms.dueDate}</strong>
                    </div>
                  </div>

                  <div className="flex flex-col items-end shrink-0 gap-1.5 justify-center">
                    <span className="text-xs font-semibold text-slate-600">
                      Phase Progress: {ms.autoProgress}%
                    </span>
                    <div className="w-32 bg-slate-100 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${isCompleted ? 'bg-emerald-500' : 'bg-indigo-600'}`}
                        style={{ width: `${ms.autoProgress}%` }}
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 font-medium font-mono">
                      {ms.completedTasksCount} / {ms.tasksCount} Tasks Done
                    </span>
                  </div>
                </div>

                {/* Subtasks collapse panel */}
                <div className="mt-4 pt-4 border-t border-slate-150 pl-2">
                  <h5 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2.5 font-mono">Associated Deliverables</h5>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                    {ms.associatedTasks.map(task => (
                      <div 
                        key={task.id}
                        className="flex items-center justify-between text-xs bg-slate-50 hover:bg-slate-100/75 p-2.5 rounded-xl border border-slate-150/70"
                      >
                        <div className="flex items-center gap-2 truncate">
                          <span className={`w-2 h-2 rounded-full shrink-0 ${
                            task.status === 'Done' ? 'bg-emerald-500' : task.status === 'In Progress' ? 'bg-indigo-500' : 'bg-slate-300'
                          }`} />
                          <span className="font-medium text-slate-800 truncate" title={task.title}>{task.title}</span>
                        </div>
                        <span className="text-[10px] text-slate-550 font-bold bg-white px-2 py-0.5 rounded-lg border border-slate-200">
                          {task.assignee}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* UTAMU Supervisor Details Card styled as a beautiful dark Bento card */}
      <div className="bg-slate-900 text-white rounded-3xl p-6.5 relative overflow-hidden shadow-sm border border-slate-800">
        <div className="absolute right-0 bottom-0 opacity-10 font-bold text-8xl text-indigo-400 select-none hidden md:block">
          UTAMU
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 flex-grow">
            <span className="inline-block text-[10px] font-bold uppercase tracking-widest text-[#cfd7ff] bg-indigo-550/30 px-3 py-1 rounded-full border border-indigo-500/20 font-mono">
              Academic Supervisor Guidance
            </span>
            <h3 className="font-display font-medium text-lg md:text-xl text-white">Mr. Senfuka Huzaifa</h3>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              Lecturer and Project Supervisor, School of Computing, Technology and Engineering <br/>
              Uganda Technology and Management University — Email: <a href="mailto:hsenfuka@utamu.ac.ug" className="text-indigo-300 underline hover:text-indigo-200 font-mono">hsenfuka@utamu.ac.ug</a>
            </p>
          </div>
          <div className="bg-slate-950 border border-slate-800 p-4.5 rounded-2xl shrink-0 max-w-sm space-y-2.5">
            <h4 className="text-[9px] font-bold uppercase tracking-widest text-indigo-400 font-mono">Next Review Expectation:</h4>
            <p className="text-xs text-slate-300 font-medium leading-relaxed">
              By July 31, 2026, the supervisor expects a working implementation core (Phase 3). 
              Ensure to demo your model's <strong>accuracy logs</strong> (F1 standard metric scores) alongside database write performance.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
