import React, { useState, useMemo } from 'react';
import { Task, ProjectPhase } from '../types';
import { Calendar, User2, Plus, RefreshCw, Layers, Edit3, Trash2 } from 'lucide-react';

interface GanttChartProps {
  tasks: Task[];
  onUpdateTask: (task: Task) => void;
  onAddTask: (task: Task) => void;
  onDeleteTask: (id: string) => void;
  onResetTasks: () => void;
}

export default function GanttChart({
  tasks,
  onUpdateTask,
  onAddTask,
  onDeleteTask,
  onResetTasks
}: GanttChartProps) {
  const [assigneeFilter, setAssigneeFilter] = useState<'All' | 'Aketch' | 'Esether' | 'Both'>('All');
  const [phaseFilter, setPhaseFilter] = useState<string>('All');
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [isAddingMode, setIsAddingMode] = useState(false);

  // New task form state
  const [newTitle, setNewTitle] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newAssignee, setNewAssignee] = useState<'Aketch' | 'Esether' | 'Both'>('Both');
  const [newStart, setNewStart] = useState('2026-06-01');
  const [newEnd, setNewEnd] = useState('2026-06-30');
  const [newPhase, setNewPhase] = useState<ProjectPhase>('Phase 3: Development (May-Jul)');

  // Selected task state for editing
  const [editTitle, setEditTitle] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editStart, setEditStart] = useState('');
  const [editEnd, setEditEnd] = useState('');
  const [editProgress, setEditProgress] = useState(0);
  const [editStatus, setEditStatus] = useState<Task['status']>('Todo');
  const [editAssignee, setEditAssignee] = useState<Task['assignee']>('Both');

  // Timeline Constants (Project starts March 1, 2026 and ends Oct 31, 2026)
  const START_DATE = new Date('2026-03-01').getTime();
  const END_DATE = new Date('2026-10-31').getTime();
  const TOTAL_DURATION = END_DATE - START_DATE;
  const CURRENT_DATE = new Date('2026-06-05').getTime(); // From system metadata

  const months = [
    { name: 'Mar', days: 31, year: '26' },
    { name: 'Apr', days: 30, year: '26' },
    { name: 'May', days: 31, year: '26' },
    { name: 'Jun', days: 30, year: '26' },
    { name: 'Jul', days: 31, year: '26' },
    { name: 'Aug', days: 31, year: '26' },
    { name: 'Sep', days: 30, year: '26' },
    { name: 'Oct', days: 31, year: '26' }
  ];

  // Calculate percentage offset and width for drawing the bar
  const getBarPosition = (startStr: string, endStr: string) => {
    const taskStart = new Date(startStr).getTime();
    const taskEnd = new Date(endStr).getTime();

    // Safely clip to bounding dates
    const clampedStart = Math.max(START_DATE, Math.min(END_DATE, taskStart));
    const clampedEnd = Math.max(START_DATE, Math.min(END_DATE, taskEnd));

    const leftPercent = ((clampedStart - START_DATE) / TOTAL_DURATION) * 100;
    const widthPercent = ((clampedEnd - clampedStart) / TOTAL_DURATION) * 100;

    return {
      left: `${Math.max(0, Math.min(100, leftPercent))}%`,
      width: `${Math.max(1, Math.min(100, widthPercent))}%`
    };
  };

  // Convert current metadata date (June 5, 2026) to timeline percentage
  const currentMarkerPercent = useMemo(() => {
    const percent = ((CURRENT_DATE - START_DATE) / TOTAL_DURATION) * 100;
    return `${Math.max(0, Math.min(100, percent))}%`;
  }, [CURRENT_DATE, START_DATE, TOTAL_DURATION]);

  // Filter tasks
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchAssignee = assigneeFilter === 'All' || task.assignee === assigneeFilter;
      const matchPhase = phaseFilter === 'All' || task.phase === phaseFilter;
      return matchAssignee && matchPhase;
    });
  }, [tasks, assigneeFilter, phaseFilter]);

  const uniquePhases = useMemo(() => {
    const allPhases = tasks.map(t => t.phase);
    return Array.from(new Set(allPhases));
  }, [tasks]);

  const handleStartEdit = (task: Task) => {
    setEditingTaskId(task.id);
    setEditTitle(task.title);
    setEditDesc(task.description);
    setEditStart(task.startDate);
    setEditEnd(task.endDate);
    setEditProgress(task.progress);
    setEditStatus(task.status);
    setEditAssignee(task.assignee);
  };

  const handleSaveEdit = (task: Task) => {
    onUpdateTask({
      ...task,
      title: editTitle,
      description: editDesc,
      startDate: editStart,
      endDate: editEnd,
      progress: editProgress,
      status: editStatus,
      assignee: editAssignee
    });
    setEditingTaskId(null);
  };

  const handleAddNewTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newTask: Task = {
      id: `custom_${Date.now()}`,
      title: newTitle,
      description: newDesc,
      assignee: newAssignee,
      startDate: newStart,
      endDate: newEnd,
      progress: 0,
      status: 'Todo',
      phase: newPhase,
      notes: 'Added via Project Planner'
    };

    onAddTask(newTask);
    setNewTitle('');
    setNewDesc('');
    setIsAddingMode(false);
  };

  // Assignee color badges for the list
  const getAssigneeStyle = (assignee: Task['assignee']) => {
    switch (assignee) {
      case 'Aketch':
        return 'bg-amber-100 text-amber-800 border-amber-300';
      case 'Esether':
        return 'bg-emerald-100 text-emerald-800 border-emerald-300';
      default:
        return 'bg-blue-100 text-blue-800 border-blue-300';
    }
  };

  const getStatusColor = (status: Task['status']) => {
    switch (status) {
      case 'Done':
        return 'bg-gray-100 text-gray-800 border-gray-300';
      case 'Review':
        return 'bg-purple-100 text-purple-800 border-purple-300';
      case 'In Progress':
        return 'bg-blue-100 text-blue-800 border-blue-300';
      default:
        return 'bg-orange-100 text-orange-800 border-orange-200';
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters and Action Bar styled as a Bento Card */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between bg-white p-6 rounded-3xl border border-slate-200 shadow-sm animate-in fade-in duration-200">
        <div className="flex flex-wrap items-center gap-3">
          {/* Assignee Filter */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 hover:bg-slate-100 transition-colors">
            <User2 size={14} className="text-slate-550" />
            <select
              value={assigneeFilter}
              onChange={(e) => setAssigneeFilter(e.target.value as any)}
              className="text-xs font-semibold text-slate-700 bg-transparent border-none focus:outline-hidden cursor-pointer"
            >
              <option value="All">All Assignees</option>
              <option value="Aketch">Aketch Mary</option>
              <option value="Esether">Kobumanzi Esether</option>
              <option value="Both">Joint Tasks</option>
            </select>
          </div>

          {/* Phase Filter */}
          <div className="flex items-center gap-1.5 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 hover:bg-slate-100 transition-colors">
            <Layers size={14} className="text-slate-550" />
            <select
              value={phaseFilter}
              onChange={(e) => setPhaseFilter(e.target.value)}
              className="text-xs font-semibold text-slate-700 bg-transparent border-none focus:outline-hidden cursor-pointer"
            >
              <option value="All">All Project Phases</option>
              {uniquePhases.map((phase) => (
                <option key={phase} value={phase}>
                  {phase}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsAddingMode(true)}
            className="flex items-center gap-1.5 bg-slate-900 border border-slate-900 text-white rounded-xl text-xs font-semibold px-4.5 py-2.5 hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Plus size={14} />
            <span>Add Custom Task</span>
          </button>

          <button
            onClick={onResetTasks}
            title="Reset to original proposal database"
            className="flex items-center justify-center p-2.5 text-slate-500 hover:text-slate-905 bg-white hover:bg-slate-50 border border-slate-200 rounded-xl cursor-pointer transition-colors"
          >
            <RefreshCw size={14} />
          </button>
        </div>
      </div>

      {/* Task Creation Modal Overlap */}
      {isAddingMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-xl max-w-lg w-full overflow-hidden animate-in fade-in zoom-in-95 duration-150">
            <div className="bg-slate-900 text-white p-5 flex justify-between items-center">
              <div>
                <h3 className="font-display font-medium text-lg">Add New Project Task</h3>
                <p className="text-xs text-slate-400 font-medium">Expand the academic plan with sub-tasks or feedback reviews</p>
              </div>
              <button
                onClick={() => setIsAddingMode(false)}
                className="text-slate-300 hover:text-white font-bold text-lg cursor-pointer"
              >
                ×
              </button>
            </div>
            <form onSubmit={handleAddNewTask} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-widest mb-1.5 font-mono">Task Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Test model robustness on synthetic outliers"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-slate-200"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-600 uppercase tracking-widest mb-1.5 font-mono">Description</label>
                <textarea
                  placeholder="Detailed objectives of the task..."
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs h-20 focus:outline-hidden focus:ring-2 focus:ring-slate-200 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-widest mb-1.5 font-mono">Assignee</label>
                  <select
                    value={newAssignee}
                    onChange={(e) => setNewAssignee(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-slate-200"
                  >
                    <option value="Both">Joint (Both)</option>
                    <option value="Aketch">Aketch Mary</option>
                    <option value="Esether">Kobumanzi Esether</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-widest mb-1.5 font-mono">Project Phase</label>
                  <select
                    value={newPhase}
                    onChange={(e) => setNewPhase(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-slate-200"
                  >
                    <option value="Phase 1: Requirements & Data (Mar-Apr)">Phase 1 (Mar-Apr)</option>
                    <option value="Phase 2: ML Model & Design (Apr-May)">Phase 2 (Apr-May)</option>
                    <option value="Phase 3: Development (May-Jul)">Phase 3 (May-Jul)</option>
                    <option value="Phase 4: Validation & Feedback (Aug)">Phase 4 (Aug)</option>
                    <option value="Phase 5: Documentation & Submission (Sep)">Phase 5 (Sep)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-widest mb-1.5 font-mono">Start Date</label>
                  <input
                    type="date"
                    required
                    value={newStart}
                    onChange={(e) => setNewStart(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-slate-200 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-600 uppercase tracking-widest mb-1.5 font-mono">End Date</label>
                  <input
                    type="date"
                    required
                    value={newEnd}
                    onChange={(e) => setNewEnd(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-slate-200 font-mono"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setIsAddingMode(false)}
                  className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 border border-slate-200 rounded-xl cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-semibold text-white bg-slate-900 border border-slate-900 hover:bg-slate-800 rounded-xl cursor-pointer"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Gantt Matrix Visualization Board styled as a Large Bento Plate */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
        {/* Gantt Header - Months Indicator */}
        <div className="flex border-b border-slate-200 bg-slate-50/80 text-xs font-bold text-slate-500 uppercase tracking-wider">
          <div className="w-1/3 min-w-[200px] p-4.5 border-r border-slate-200 truncate font-display font-medium text-slate-800">
            Task Description / Execution Plan
          </div>
          <div className="w-2/3 relative flex h-14 items-end">
            {/* The individual months boxes */}
            <div className="absolute top-0 inset-x-0 bottom-0 flex">
              {months.map((m, i) => (
                <div
                  key={i}
                  className="flex-1 border-r border-slate-200/60 p-2 flex flex-col justify-center items-center text-center"
                >
                  <span className="font-semibold text-slate-900 font-display text-xs">{m.name}</span>
                  <span className="text-[9px] font-mono font-medium text-slate-400">20{m.year}</span>
                </div>
              ))}
            </div>

            {/* Current local date marker (June 5, 2026) */}
            <div
              className="absolute top-0 bottom-0 w-0.5 bg-red-400 z-10 opacity-80 flex flex-col items-center"
              style={{ left: currentMarkerPercent }}
            >
              <div className="bg-red-500 text-white text-[9px] px-2 py-0.5 rounded-full absolute top-[-5px] left-[-32px] whitespace-nowrap font-bold shadow-xs">
                June 5 (Today)
              </div>
            </div>
          </div>
        </div>

        {/* Task Rows Body */}
        <div className="divide-y divide-slate-150 max-h-[500px] overflow-y-auto">
          {filteredTasks.length === 0 ? (
            <div className="py-12 text-center text-slate-400 text-xs font-semibold">
              No tasks found matches active selection filters.
            </div>
          ) : (
            filteredTasks.map((task) => {
              const isEditing = editingTaskId === task.id;
              const { left, width } = getBarPosition(task.startDate, task.endDate);

              // Select visual theme based on assignee
              let barBg = 'from-indigo-500 to-indigo-600';
              if (task.assignee === 'Aketch' || task.assignee === 'Mary') barBg = 'from-amber-400 to-orange-500';
              if (task.assignee === 'Esether') barBg = 'from-emerald-450 to-teal-500';

              return (
                <div key={task.id} className="flex hover:bg-slate-50/50 transition-colors group">
                  {/* Left Metadata Form Container */}
                  <div className="w-1/3 min-w-[200px] p-4.5 border-r border-slate-200 space-y-1.5 flex flex-col justify-between">
                    {isEditing ? (
                      <div className="space-y-2">
                        <input
                          type="text"
                          value={editTitle}
                          onChange={(e) => setEditTitle(e.target.value)}
                          className="w-full text-xs font-semibold p-2 bg-slate-5 border border-indigo-400 rounded-lg focus:outline-hidden"
                        />
                        <textarea
                          value={editDesc}
                          onChange={(e) => setEditDesc(e.target.value)}
                          className="w-full text-[11px] p-2 bg-slate-5 border border-indigo-400 rounded-lg h-12 focus:outline-hidden resize-none"
                        />
                        <div className="grid grid-cols-2 gap-1.5">
                          <div className="flex flex-col">
                            <span className="text-[8px] font-bold font-mono text-slate-400 uppercase">Start</span>
                            <input
                              type="date"
                              value={editStart}
                              onChange={(e) => setEditStart(e.target.value)}
                              className="text-[10px] p-1 border rounded-md font-mono"
                            />
                          </div>
                          <div className="flex flex-col">
                            <span className="text-[8px] font-bold font-mono text-slate-400 uppercase">End</span>
                            <input
                              type="date"
                              value={editEnd}
                              onChange={(e) => setEditEnd(e.target.value)}
                              className="text-[10px] p-1 border rounded-md font-mono"
                            />
                          </div>
                        </div>
                        <div className="flex justify-between items-center gap-1.5">
                          <div className="flex items-center gap-1">
                            <span className="text-[8px] font-bold text-slate-400 uppercase">Progress</span>
                            <input
                              type="number"
                              min="0"
                              max="100"
                              value={editProgress}
                              onChange={(e) => setEditProgress(Number(e.target.value))}
                              className="w-10 text-[10px] p-1 border text-center rounded-md font-mono"
                            />
                            <span className="text-[9px] text-slate-400 font-mono">%</span>
                          </div>
                          <select
                            value={editStatus}
                            onChange={(e) => setEditStatus(e.target.value as any)}
                            className="text-[10px] p-1 border rounded-md"
                          >
                            <option value="Todo">Todo</option>
                            <option value="In Progress">In Progress</option>
                            <option value="Review">Review</option>
                            <option value="Done">Done</option>
                          </select>
                        </div>
                        <div className="flex justify-between items-center gap-1">
                          <select
                            value={editAssignee}
                            onChange={(e) => setEditAssignee(e.target.value as any)}
                            className="text-[10px] p-1 border rounded-md"
                          >
                            <option value="Aketch">Aketch</option>
                            <option value="Esether">Esether</option>
                            <option value="Both">Both Joint</option>
                          </select>
                          <div className="flex gap-1">
                            <button
                              onClick={() => setEditingTaskId(null)}
                              className="px-2 py-0.5 bg-slate-200 hover:bg-slate-300 text-slate-700 text-[10px] font-bold rounded-md cursor-pointer"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => handleSaveEdit(task)}
                              className="px-2 py-0.5 bg-slate-900 text-white text-[10px] font-bold rounded-md cursor-pointer"
                            >
                              Save
                            </button>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="space-y-1">
                          <div className="flex items-start justify-between gap-1">
                            <h4 className="text-xs font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors font-display">
                              {task.title}
                            </h4>
                            <div className="flex opacity-0 group-hover:opacity-100 transition-opacity gap-0.5 shrink-0">
                              <button
                                onClick={() => handleStartEdit(task)}
                                className="p-0.5 text-slate-400 hover:text-indigo-500 rounded-md cursor-pointer"
                                title="Edit Dates / Progress"
                              >
                                <Edit3 size={11} />
                              </button>
                              <button
                                onClick={() => onDeleteTask(task.id)}
                                className="p-0.5 text-slate-400 hover:text-red-500 rounded-md cursor-pointer"
                                title="Delete task"
                              >
                                <Trash2 size={11} />
                              </button>
                            </div>
                          </div>
                          <p className="text-[10px] text-slate-500 line-clamp-2">
                            {task.description}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-1.5 pt-2 border-t border-slate-100">
                          <div className="flex items-center gap-1.5">
                            <span className={`text-[9px] font-bold uppercase px-1.5 py-0.5 rounded-full border ${getAssigneeStyle(task.assignee)}`}>
                              {task.assignee === 'Both' ? 'Joint' : task.assignee}
                            </span>
                            <span className={`text-[9px] font-medium px-1.5 py-0.5 rounded-full border ${getStatusColor(task.status)}`}>
                              {task.status}
                            </span>
                          </div>
                          <span className="text-[10px] font-mono font-bold text-slate-600 bg-slate-50 border border-slate-150 px-1.5 rounded">
                            {task.progress}%
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Right Timeline Gutter displaying Horizonal bars */}
                  <div className="w-2/3 relative flex items-center min-h-[90px] bg-slate-50/15 py-2">
                    {/* Vertical guideline separators mapped to months */}
                    <div className="absolute inset-y-0 inset-x-0 flex pointer-events-none">
                      {months.map((_, index) => (
                        <div key={index} className="flex-1 border-r border-slate-200/55 bg-transparent" />
                      ))}
                    </div>

                    {/* Today line boundary */}
                    <div
                      className="absolute inset-y-0 w-0.5 bg-red-100 pointer-events-none"
                      style={{ left: currentMarkerPercent }}
                    />

                    {/* Task Bar Indicator */}
                    <div
                      className="absolute h-8 rounded-full shadow-xs flex items-center justify-between p-1 select-none overflow-hidden"
                      style={{ left, width }}
                    >
                      {/* Gradient filled bar tracking progress */}
                      <div
                        className={`absolute left-0 top-0 bottom-0 bg-gradient-to-r ${barBg} rounded-full flex items-center px-3.5 text-[10px] text-white font-bold transition-all shadow-sm`}
                        style={{ width: `${task.progress}%` }}
                      />

                      {/* Ghost spacer to hold container width representing total estimated length */}
                      <div
                        className="absolute inset-0 bg-slate-200/40 border border-slate-200/30 rounded-full hover:bg-slate-200/60 transition-colors pointer-events-none -z-10"
                      />

                      {/* Overlay tracking text inside bar */}
                      <div className="absolute inset-x-3.5 flex justify-between items-center pointer-events-none whitespace-nowrap text-[9px] font-medium mix-blend-difference text-white">
                        <span className="truncate">{task.title}</span>
                        <span className="text-slate-250 shrink-0 font-mono">
                          {task.progress}% complete ({task.startDate === task.endDate ? '1 day' : `${task.startDate.slice(5)} to ${task.endDate.slice(5)}`})
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>

      <div className="bg-indigo-50/60 border border-indigo-100 p-5 rounded-3xl flex items-start gap-3.5">
        <div className="bg-indigo-100 text-indigo-850 p-2.5 rounded-xl font-bold text-sm">ℹ️</div>
        <div>
          <h4 className="font-display font-medium text-indigo-950 text-sm">Gantt Guidance for Aketch & Esether:</h4>
          <p className="text-xs text-indigo-900 leading-relaxed mt-1">
            The reference vertical red marker points to your current local academic timeline date (<strong>June 5, 2026</strong>).
            This demonstrates you are in the peak period of <strong>Phase 3: Prototype development</strong>. Ensure your Python core models
            and XGBoost pickles are merged into GitHub today so you can transition into validation smoothly!
          </p>
        </div>
      </div>
    </div>
  );
}
