import React, { useState, useMemo } from 'react';
import { Task, DeveloperProfile } from '../types';
import { Search, User2, Filter, AlertCircle, MessageSquare, ClipboardCheck, Play, CheckCircle2, RefreshCcw } from 'lucide-react';

interface TaskManagerProps {
  tasks: Task[];
  developers: DeveloperProfile[];
  onUpdateTask: (task: Task) => void;
}

export default function TaskManager({
  tasks,
  developers,
  onUpdateTask
}: TaskManagerProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | 'Todo' | 'In Progress' | 'Review' | 'Done'>('All');
  const [assigneeFilter, setAssigneeFilter] = useState<'All' | 'Aketch' | 'Esether' | 'Both'>('All');
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [newNote, setNewNote] = useState('');

  // Filtering implementation
  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                            task.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
      const matchesAssignee = assigneeFilter === 'All' || task.assignee === assigneeFilter;
      return matchesSearch && matchesStatus && matchesAssignee;
    });
  }, [tasks, searchTerm, statusFilter, assigneeFilter]);

  const handleStatusChange = (task: Task, newStatus: Task['status']) => {
    let newProgress = task.progress;
    if (newStatus === 'Done') {
      newProgress = 100;
    } else if (newStatus === 'Todo') {
      newProgress = 0;
    } else if (newStatus === 'In Progress' && task.progress === 0) {
      newProgress = 15;
    }

    onUpdateTask({
      ...task,
      status: newStatus,
      progress: newProgress
    });
  };

  const handleProgressChange = (task: Task, newProgress: number) => {
    let newStatus = task.status;
    if (newProgress === 100) {
      newStatus = 'Done';
    } else if (newProgress > 0 && task.status === 'Todo') {
      newStatus = 'In Progress';
    } else if (newProgress === 0) {
      newStatus = 'Todo';
    }

    onUpdateTask({
      ...task,
      progress: newProgress,
      status: newStatus
    });
  };

  const handleAddNote = (task: Task) => {
    if (!newNote.trim()) return;
    const dateStamp = new Date().toISOString().slice(0, 10);
    const updatedNotes = task.notes 
      ? `${task.notes}\n[${dateStamp}]: ${newNote}` 
      : `[${dateStamp}]: ${newNote}`;
    
    // Update active task view as well
    const updatedTask = { ...task, notes: updatedNotes };
    setSelectedTask(updatedTask);
    onUpdateTask(updatedTask);
    setNewNote('');
  };

  const currentDev = (name: string) => {
    return developers.find(d => d.name.includes(name));
  };

  return (
    <div className="space-y-6">
      {/* Filtering Bar styled as a Bento Box */}
      <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-4 animate-in fade-in duration-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <h3 className="font-display font-medium text-slate-900 text-lg">Lifecycle Progress & Monitoring Board</h3>
          
          <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
            {/* Search */}
            <div className="relative flex-1 md:flex-initial min-w-[200px]">
              <Search size={14} className="absolute left-3 top-3.5 text-slate-400" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-9 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-hidden focus:ring-2 focus:ring-slate-200 transition-all font-sans text-slate-800 placeholder-slate-400"
              />
            </div>

            {/* Assignee Selection */}
            <select
              value={assigneeFilter}
              onChange={(e) => setAssigneeFilter(e.target.value as any)}
              className="px-3 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer focus:outline-hidden"
            >
              <option value="All">All Assignees</option>
              <option value="Aketch">Aketch Mary</option>
              <option value="Esether">Kobumanzi Esether</option>
              <option value="Both">Joint Allocation</option>
            </select>

            {/* Status Selection */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="px-3 py-2.5 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 bg-slate-50 hover:bg-slate-100 transition-colors cursor-pointer focus:outline-hidden"
            >
              <option value="All">All statuses</option>
              <option value="Todo">To Do</option>
              <option value="In Progress">In Progress</option>
              <option value="Review">In Review</option>
              <option value="Done">Completed</option>
            </select>
          </div>
        </div>

        {/* Dynamic overview counts */}
        <div className="flex flex-wrap gap-4 text-[11px] font-bold text-slate-500 pt-3 border-t border-slate-150">
          <span className="flex items-center gap-1.5 px-2 py-1 bg-slate-50 border border-slate-200 rounded-lg">
            <ClipboardCheck size={13} className="text-slate-400" /> Total Selected: <strong className="text-slate-900">{filteredTasks.length}</strong>
          </span>
          <span className="flex items-center gap-1.5 px-2 py-1 bg-orange-50 border border-orange-200/50 rounded-lg text-orange-700">
            <AlertCircle size={13} /> To Do: <strong className="text-orange-900">{tasks.filter(t => t.status === 'Todo').length}</strong>
          </span>
          <span className="flex items-center gap-1.5 px-2 py-1 bg-indigo-50 border border-indigo-200/50 rounded-lg text-indigo-700">
            <Play size={13} /> In Progress: <strong className="text-indigo-900">{tasks.filter(t => t.status === 'In Progress').length}</strong>
          </span>
          <span className="flex items-center gap-1.5 px-2 py-1 bg-purple-50 border border-purple-200/50 rounded-lg text-purple-700">
            <RefreshCcw size={13} /> Review: <strong className="text-purple-900">{tasks.filter(t => t.status === 'Review').length}</strong>
          </span>
          <span className="flex items-center gap-1.5 px-2 py-1 bg-emerald-50 border border-emerald-200/50 rounded-lg text-emerald-700">
            <CheckCircle2 size={13} /> Done: <strong className="text-emerald-900">{tasks.filter(t => t.status === 'Done').length}</strong>
          </span>
        </div>
      </div>

      {/* Workspace Board Splitting List & Detail Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        {/* Task cards List (Takes 2 columns if window is big) */}
        <div className="lg:col-span-2 space-y-4 max-h-[600px] overflow-y-auto pr-1">
          {filteredTasks.length === 0 ? (
            <div className="bg-white rounded-3xl border border-slate-200 p-12 text-center text-slate-400 font-medium">
              No tasks matched those search filters. Use the search bar above or click "All" filters.
            </div>
          ) : (
            filteredTasks.map(task => {
              const isActive = selectedTask?.id === task.id;
              
              return (
                <div 
                  key={task.id}
                  onClick={() => setSelectedTask(task)}
                  className={`bg-white rounded-2xl border p-5 cursor-pointer hover:border-slate-400 hover:shadow-xs transition-all duration-200 ${
                    isActive 
                      ? 'border-indigo-600 ring-2 ring-indigo-50/50 shadow-xs' 
                      : task.status === 'Done'
                        ? 'border-slate-200/60 opacity-80' 
                        : 'border-slate-250'
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block font-mono">
                        {task.phase}
                      </span>
                      <h4 className="font-display font-semibold text-slate-900 text-sm leading-snug">
                        {task.title}
                      </h4>
                      <p className="text-xs text-slate-500 line-clamp-2 mt-1 leading-relaxed">
                        {task.description}
                      </p>
                    </div>

                    {/* Progress Badge */}
                    <div className="shrink-0 text-right">
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                        task.status === 'Done' 
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-250' 
                          : task.status === 'In Progress' 
                            ? 'bg-indigo-50 text-indigo-700 border-indigo-250'
                            : task.status === 'Review'
                              ? 'bg-purple-50 text-purple-700 border-purple-250'
                              : 'bg-orange-50 text-orange-700 border-orange-250'
                      }`}>
                        {task.status}
                      </span>
                      <p className="text-xs font-mono font-bold text-slate-600 mt-1.5">{task.progress}%</p>
                    </div>
                  </div>

                  {/* Task footer: Assignee & Progress indicator slider */}
                  <div className="flex items-center justify-between mt-4 pt-3.5 border-t border-slate-100">
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-1">
                        {task.assignee === 'Mary' || task.assignee === 'Aketch' || task.assignee === 'Both' ? (
                          <div 
                            title="Aketch Mary (ML specialist)"
                            className="w-6 h-6 rounded-full bg-amber-500 border border-white flex items-center justify-center text-[10px] text-white font-extrabold"
                          >
                            AM
                          </div>
                        ) : null}
                        {task.assignee === 'Esether' || task.assignee === 'Both' ? (
                          <div 
                            title="Kobumanzi Esether (Backend)"
                            className="w-6 h-6 rounded-full bg-emerald-500 border border-white flex items-center justify-center text-[10px] text-white font-extrabold"
                          >
                            KE
                          </div>
                        ) : null}
                      </div>
                      <span className="text-xs text-slate-500 font-medium">
                        {task.assignee === 'Both' ? 'Aketch & Esether (Joint)' : `${task.assignee}`}
                      </span>
                    </div>

                    <span className="text-[10px] text-slate-400 font-mono">
                      Due: <strong className="text-slate-650">{task.endDate}</strong>
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Task Detail / Active Update Panel (Takes 1 column) styled as a Bento Card */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h4 className="font-display font-medium text-slate-900 text-xs uppercase tracking-widest text-center">
              Task Details & Updates
            </h4>
          </div>

          {selectedTask ? (
            <div className="space-y-5 animate-in fade-in duration-200">
              {/* Core Info */}
              <div>
                <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest font-mono">{selectedTask.phase}</span>
                <h4 className="font-display font-semibold text-slate-900 text-sm mt-0.5">{selectedTask.title}</h4>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  {selectedTask.description}
                </p>
              </div>

              {/* Status Selectors */}
              <div className="space-y-2 pt-3 border-t border-slate-150">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-450">Change Status</label>
                <div className="grid grid-cols-4 gap-1">
                  {(['Todo', 'In Progress', 'Review', 'Done'] as const).map(st => (
                    <button
                      key={st}
                      onClick={() => handleStatusChange(selectedTask, st)}
                      className={`text-[9px] font-bold py-2 px-1 border rounded-lg transition-all cursor-pointer ${
                        selectedTask.status === st 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-800' 
                          : 'border-slate-200 hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      {st === 'Todo' ? 'To Do' : st === 'In Progress' ? 'In Dev' : st === 'Review' ? 'Review' : 'Done'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Progress Slider */}
              <div className="space-y-2">
                <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider text-slate-450">
                  <span>Task Progress</span>
                  <span className="text-indigo-600 font-mono">{selectedTask.progress}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={selectedTask.progress}
                  onChange={(e) => handleProgressChange(selectedTask, Number(e.target.value))}
                  className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>

              {/* Assignee Display */}
              <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs text-slate-700">
                <span className="font-semibold text-slate-500">Assigned To:</span>
                <span className="font-semibold text-slate-900 font-display">
                  {selectedTask.assignee === 'Both' ? 'Aketch & Esether (Joint)' : selectedTask.assignee}
                </span>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="bg-slate-50 p-2.5 rounded-xl text-center border border-slate-200">
                  <span className="block text-[9px] font-bold uppercase text-slate-400 font-mono tracking-wider">Start Date</span>
                  <strong className="text-slate-800 font-semibold font-mono">{selectedTask.startDate}</strong>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-xl text-center border border-slate-200">
                  <span className="block text-[9px] font-bold uppercase text-slate-400 font-mono tracking-wider">Target End</span>
                  <strong className="text-slate-800 font-semibold font-mono">{selectedTask.endDate}</strong>
                </div>
              </div>

              {/* Developer Notes Log */}
              <div className="space-y-2 pt-3 border-t border-slate-150">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-450 flex items-center gap-1.5">
                  <MessageSquare size={12} className="text-slate-400" /> Collaboration Logs & Notes
                </label>
                <div className="bg-slate-900 text-slate-350 p-3.5 rounded-xl text-[11px] font-mono whitespace-pre-wrap max-h-36 overflow-y-auto leading-relaxed max-w-full break-words border border-slate-800 shadow-inner">
                  {selectedTask.notes || "No development progress logs entered yet for this task."}
                </div>
                
                {/* Save message */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Log a progress note or update..."
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    className="flex-1 text-xs border border-slate-200 rounded-xl px-3 py-2 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 bg-white"
                  />
                  <button
                    onClick={() => handleAddNote(selectedTask)}
                    className="px-3.5 py-2 bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white rounded-xl text-xs font-semibold shrink-0 cursor-pointer transition-colors"
                  >
                    Log
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center py-16 text-slate-400 text-xs font-semibold">
              <User2 className="mx-auto text-slate-300 mb-2.5" size={24} />
              Click any dashboard task card on the left to view active progress options, manage assignees, and post logs.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
