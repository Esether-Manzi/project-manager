/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Task, Milestone } from './types';
import { developers, initialTasks, initialMilestones, moduleGuides, gitGuides } from './data';
import GanttChart from './components/GanttChart';
import MilestoneTracker from './components/MilestoneTracker';
import TaskManager from './components/TaskManager';
import BeginnerGuide from './components/BeginnerGuide';
import GitWorkflow from './components/GitWorkflow';
import { 
  Calendar, 
  Users, 
  Settings, 
  GitPullRequest, 
  BookOpen, 
  Clock, 
  Flag, 
  Activity, 
  CheckCircle,
  HelpCircle
} from 'lucide-react';

export default function App() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [milestones, setMilestones] = useState<Milestone[]>([]);
  const [activeTab, setActiveTab] = useState<'gantt' | 'milestones' | 'tasks' | 'modules' | 'git'>('tasks');

  // Load from local storage or defaults on startup
  useEffect(() => {
    const savedTasks = localStorage.getItem('utamu_crop_tasks');
    const savedMilestones = localStorage.getItem('utamu_crop_milestones');

    if (savedTasks) {
      setTasks(JSON.parse(savedTasks));
    } else {
      setTasks(initialTasks);
    }

    if (savedMilestones) {
      setMilestones(JSON.parse(savedMilestones));
    } else {
      setMilestones(initialMilestones);
    }
  }, []);

  const saveState = (updatedTasks: Task[], updatedMilestones: Milestone[]) => {
    setTasks(updatedTasks);
    setMilestones(updatedMilestones);
    localStorage.setItem('utamu_crop_tasks', JSON.stringify(updatedTasks));
    localStorage.setItem('utamu_crop_milestones', JSON.stringify(updatedMilestones));
  };

  const handleUpdateTask = (updatedTask: Task) => {
    const updatedTasks = tasks.map(t => t.id === updatedTask.id ? updatedTask : t);
    
    // Auto sync milestone completed status
    const updatedMilestones = milestones.map(m => {
      let filtered: Task[] = [];
      if (m.id === 'm1') filtered = updatedTasks.filter(t => t.phase === 'Phase 1: Requirements & Data (Mar-Apr)');
      else if (m.id === 'm2') filtered = updatedTasks.filter(t => t.phase === 'Phase 2: ML Model & Design (Apr-May)');
      else if (m.id === 'm3') filtered = updatedTasks.filter(t => t.phase === 'Phase 3: Development (May-Jul)');
      else if (m.id === 'm4') filtered = updatedTasks.filter(t => t.phase === 'Phase 4: Validation & Feedback (Aug)');
      else if (m.id === 'm5') filtered = updatedTasks.filter(t => t.phase === 'Phase 5: Documentation & Submission (Sep)');

      const total = filtered.length;
      const completed = filtered.filter(t => t.status === 'Done').length;
      return {
        ...m,
        completed: total > 0 && completed === total
      };
    });

    saveState(updatedTasks, updatedMilestones);
  };

  const handleAddTask = (newTask: Task) => {
    const updatedTasks = [...tasks, newTask];
    saveState(updatedTasks, milestones);
  };

  const handleDeleteTask = (taskId: string) => {
    const updatedTasks = tasks.filter(t => t.id !== taskId);
    saveState(updatedTasks, milestones);
  };

  const handleToggleMilestone = (milestoneId: string) => {
    const updatedMilestones = milestones.map(m => 
      m.id === milestoneId ? { ...m, completed: !m.completed } : m
    );
    saveState(tasks, updatedMilestones);
  };

  const handleReset = () => {
    if (window.confirm("This will restore the original Academic Proposal schedule and reset your logs. Proceed?")) {
      setTasks(initialTasks);
      setMilestones(initialMilestones);
      localStorage.removeItem('utamu_crop_tasks');
      localStorage.removeItem('utamu_crop_milestones');
    }
  };

  // Stats Counters
  const totalTasks = tasks.length;
  const doneTasks = tasks.filter(t => t.status === 'Done').length;
  const progressPercent = totalTasks > 0 ? Math.round((doneTasks / totalTasks) * 100) : 0;

  const currentPhase = "Phase 3: Prototype development (May - July)";
  const advisorReviewDate = "July 31, 2026";

  return (
    <div id="app-root" className="min-h-screen bg-slate-50 text-slate-800 antialiased font-sans flex flex-col p-4 md:p-6 lg:p-8 max-w-7xl mx-auto w-full gap-6 selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Main Header Container styled as a Bento Header */}
      <header id="app-header" className="flex flex-col md:flex-row justify-between items-start md:items-center bg-white p-6 rounded-2xl border border-slate-200 shadow-sm gap-4 transition-all hover:border-slate-300">
        <div className="space-y-1.5 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 border border-indigo-150 px-2.5 py-0.5 rounded-full">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 animate-pulse"></span>
              Utamu Academic Project Plan
            </span>
            <span className="text-[10px] font-mono text-slate-500 bg-slate-100 border border-slate-200 px-2.5 py-0.5 rounded-full">
              Year: 2026 (Active)
            </span>
          </div>
          
          <h1 className="text-xl md:text-2xl font-display font-medium text-slate-900 tracking-tight mt-1">
            ML-Based Crop Recommendation System
          </h1>
          <p className="text-xs md:text-sm text-slate-500 font-medium">
            A Project Proposal using soil Nitrogen (N), Phosphorus (P), Potassium (K), pH, and Moisture values for Ugandan Smallholder Farms.
          </p>
        </div>

        {/* Quick Stats Panel */}
        <div className="flex items-center gap-3.5 bg-slate-50/80 p-3.5 rounded-2xl border border-slate-200/80 shadow-xs max-w-sm shrink-0 w-full md:w-auto">
          <div className="text-center bg-white px-3.5 py-2 rounded-xl border border-slate-200 shadow-xs shrink-0">
            <span className="block text-[9px] font-bold uppercase tracking-wider text-slate-400">Project status</span>
            <span className="text-xs font-bold text-indigo-600 font-mono">{progressPercent}% Done</span>
          </div>
          <div className="text-xs space-y-0.5">
            <p className="font-semibold text-slate-700">
              Current: <strong className="text-slate-900 font-bold">Prototype Code Setup</strong>
            </p>
            <p className="text-slate-500 font-medium leading-normal">
              Next Review with Supervisor: <strong className="text-slate-700 font-bold">{advisorReviewDate}</strong>
            </p>
          </div>
        </div>
      </header>

      {/* Developers Information Panel styled in Bento Boxes style */}
      <section id="developers-section" className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-4 transition-all hover:border-slate-300">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest">
          <Users size={14} className="text-slate-500" />
          <span>Assigned Project Developers</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {developers.map((dev) => {
            const devTasks = tasks.filter(t => t.assignee === dev.name.split(' ')[0] || t.assignee === 'Both');
            const devCompleted = devTasks.filter(t => t.status === 'Done').length;
            const devProgress = devTasks.length > 0 ? Math.round((devCompleted / devTasks.length) * 100) : 0;

            return (
              <div 
                key={dev.registrationNumber}
                className="bg-slate-50 hover:bg-slate-100/75 transition-colors duration-200 rounded-2xl border border-slate-200 p-4 flex items-center gap-4"
              >
                <div className={`w-11 h-11 rounded-full bg-gradient-to-br ${dev.avatarColor} text-white flex items-center justify-center font-bold text-sm shrink-0 shadow-sm font-display`}>
                  {dev.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div className="text-xs flex-1 min-w-0">
                  <h4 className="font-bold text-slate-900 text-sm truncate leading-snug">{dev.name}</h4>
                  <p className="text-slate-400 font-mono text-[9px] mt-0.5">{dev.registrationNumber}</p>
                  <p className="text-slate-500 font-semibold text-[10px] truncate mt-1">{dev.role}</p>
                </div>
                <div className="text-right pl-3 border-l border-slate-200/80 shrink-0">
                  <span className="block text-base font-bold text-indigo-600 font-mono leading-none">{devProgress}%</span>
                  <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wider mt-1 block">Progress</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tabs Menu Navigation Bar styled as a Clean Bento Ribbon */}
      <section id="navigation-tabs" className="bg-white p-2 rounded-2xl border border-slate-200 shadow-sm sticky top-4 z-20 transition-all hover:border-slate-300">
        <div className="flex flex-col sm:flex-row justify-between items-center gap-3 w-full">
          <nav className="flex space-x-1 overflow-x-auto w-full sm:w-auto p-1 scrollbar-thin shrink-0" aria-label="Tabs">
            <button
              onClick={() => setActiveTab('tasks')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'tasks'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Activity size={14} />
              <span>Progress Monitoring</span>
            </button>

            <button
              onClick={() => setActiveTab('gantt')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'gantt'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Calendar size={14} />
              <span>Gantt Schedule Chart</span>
            </button>

            <button
              onClick={() => setActiveTab('milestones')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'milestones'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Flag size={14} />
              <span>Milestone Tracking</span>
            </button>

            <button
              onClick={() => setActiveTab('modules')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'modules'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <BookOpen size={14} />
              <span>Module-by-Module Guide</span>
            </button>

            <button
              onClick={() => setActiveTab('git')}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold tracking-wide transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'git'
                  ? 'bg-slate-900 text-white shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <GitPullRequest size={14} />
              <span>Shared Git Workflows</span>
            </button>
          </nav>

          <button
            onClick={handleReset}
            className="text-[10px] font-bold text-slate-400 hover:text-red-500 px-3.5 py-2 border border-transparent hover:border-slate-200 hover:bg-slate-50 rounded-xl cursor-pointer transition-colors whitespace-nowrap mr-2"
          >
            Reset Database
          </button>
        </div>
      </section>

      {/* Main View Area Container */}
      <main id="app-main-content" className="flex-1 w-full overflow-x-hidden p-0">
        {/* Render active workspace component */}
        {activeTab === 'tasks' && (
          <TaskManager 
            tasks={tasks}
            developers={developers}
            onUpdateTask={handleUpdateTask}
          />
        )}

        {activeTab === 'gantt' && (
          <GanttChart 
            tasks={tasks}
            onUpdateTask={handleUpdateTask}
            onAddTask={handleAddTask}
            onDeleteTask={handleDeleteTask}
            onResetTasks={() => {
              if (window.confirm("Reload default list? Custom edits will be overwritten.")) {
                setTasks(initialTasks);
              }
            }}
          />
        )}

        {activeTab === 'milestones' && (
          <MilestoneTracker 
            milestones={milestones}
            tasks={tasks}
            onToggleMilestone={handleToggleMilestone}
          />
        )}

        {activeTab === 'modules' && (
          <BeginnerGuide 
            moduleGuides={moduleGuides}
            developers={developers}
          />
        )}

        {activeTab === 'git' && (
          <GitWorkflow 
            gitGuides={gitGuides}
          />
        )}
      </main>

      {/* Institutional academic proof block */}
      <footer id="app-footer" className="mt-8 bg-white border border-slate-200 py-5 text-center px-6 rounded-2xl shadow-sm shrink-0">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-[11px] font-medium text-slate-400">
          <p>© 2026 Uganda Technology and Management University (UTAMU)</p>
          <p className="font-semibold text-slate-500">
            Students: Kobumanzi Esether & Aketch Mary Mary • Supervisor: Mr. Senfuka Huzaifa
          </p>
        </div>
      </footer>
    </div>
  );
}

