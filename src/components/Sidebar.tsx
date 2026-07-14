import React from 'react';
import { BookOpen, Eye, Award, Terminal, Trophy, Trash2, GraduationCap, Percent, Star, Menu, X } from 'lucide-react';
import { AppSection, UserStats } from '../types';

interface SidebarProps {
  currentSection: AppSection;
  setCurrentSection: (section: AppSection) => void;
  userStats: UserStats;
  resetProgress: () => void;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
}

export default function Sidebar({
  currentSection,
  setCurrentSection,
  userStats,
  resetProgress,
  isOpen,
  setIsOpen
}: SidebarProps) {
  const menuItems = [
    { id: AppSection.Learn, name: 'Learn Python Loops', icon: BookOpen, desc: 'Interactive lessons & visual examples' },
    { id: AppSection.Visualizer, name: 'Loop Visualizer', icon: Eye, desc: 'Step line-by-line through active state' },
    { id: AppSection.Practice, name: 'Practice Exercises', icon: Award, desc: 'Quizzes & coding challenges' },
    { id: AppSection.Playground, name: 'Sandbox Playground', icon: Terminal, desc: 'Write & test custom Python loops' },
  ];

  const totalChapters = 5;
  const totalExercises = 9;

  const chapterPercent = Math.round((userStats.completedChapters.length / totalChapters) * 100);
  const exercisePercent = Math.round((userStats.completedExercises.length / totalExercises) * 100);

  return (
    <>
      {/* Mobile Toggle Button (Sticky at Top) */}
      <div className="md:hidden sticky top-0 z-40 bg-white border-b-2 border-slate-900 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <GraduationCap className="w-6 h-6 text-indigo-600" />
          <span className="font-display font-black text-md tracking-tight text-slate-900 uppercase">PyLoop Interactive</span>
        </div>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="p-1.5 rounded-lg border-2 border-slate-900 text-slate-900 bg-white hover:bg-slate-100 focus:outline-none"
          id="mobile-menu-toggle"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Container */}
      <aside
        id="app-sidebar"
        className={`fixed top-[53px] md:top-0 bottom-0 left-0 z-30 w-72 bg-white border-r-2 border-slate-900 flex flex-col justify-between p-6 transform transition-transform duration-300 ease-in-out md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        } md:fixed md:h-screen`}
      >
        <div className="space-y-6">
          {/* Logo / Title */}
          <div className="hidden md:flex items-center gap-3 pb-3 border-b-2 border-slate-900">
            <div className="p-2 bg-indigo-100 border-2 border-slate-900 rounded-lg shadow-[1.5px_1.5px_0px_0px_#000]">
              <GraduationCap className="w-6 h-6 text-indigo-700" />
            </div>
            <div>
              <h1 className="font-display font-black text-xl tracking-tight text-slate-900 leading-tight uppercase">PyLoop</h1>
              <p className="text-[10px] text-indigo-600 font-extrabold uppercase tracking-wider">Interactive Guide</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentSection === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-btn-${item.id}`}
                  onClick={() => {
                    setCurrentSection(item.id);
                    setIsOpen(false); // Close drawer on mobile click
                  }}
                  className={`w-full flex items-start gap-3.5 px-4 py-3 rounded-lg border-2 transition-all duration-150 group text-left ${
                    isActive
                      ? 'bg-indigo-600 text-white border-slate-900 shadow-[3px_3px_0px_0px_#000] translate-x-[-1px] translate-y-[-1px]'
                      : 'text-slate-600 border-transparent hover:bg-slate-100 hover:text-slate-950 hover:border-slate-900 hover:shadow-[2.5px_2.5px_0px_0px_#000]'
                  }`}
                >
                  <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${isActive ? 'text-white' : 'text-slate-500 group-hover:text-indigo-600'}`} />
                  <div>
                    <p className={`font-black text-xs uppercase tracking-wider ${isActive ? 'text-white' : 'text-slate-900'}`}>{item.name}</p>
                    <p className={`text-[11px] font-medium leading-normal ${isActive ? 'text-indigo-100' : 'text-slate-500'}`}>{item.desc}</p>
                  </div>
                </button>
              );
            })}
          </nav>

          {/* Learning Progress Cards */}
          <div className="pt-4 border-t-2 border-slate-900 space-y-4">
            <div className="flex items-center justify-between text-[10px] text-slate-500 font-black uppercase tracking-wider">
              <span>Your Progress</span>
              <Trophy className="w-4 h-4 text-amber-500" />
            </div>

            {/* Score Badge */}
            <div className="bg-amber-100 border-2 border-slate-900 rounded-lg p-4 flex items-center gap-3.5 shadow-[3px_3px_0px_0px_#000]">
              <div className="p-2 bg-amber-200 border-2 border-slate-900 rounded-lg shadow-[1.5px_1.5px_0px_0px_#000]">
                <Star className="w-5 h-5 text-amber-800 fill-amber-500" />
              </div>
              <div>
                <p className="text-[10px] text-amber-900 font-extrabold uppercase tracking-wider">Accumulated Score</p>
                <p className="text-2xl font-display font-black text-slate-950 leading-none mt-0.5">{userStats.score} <span className="text-xs font-bold font-sans text-amber-800 uppercase">pts</span></p>
              </div>
            </div>

            {/* Progress Bars */}
            <div className="space-y-3 pt-1">
              {/* Chapters Progress */}
              <div>
                <div className="flex justify-between text-[10px] font-black uppercase mb-1">
                  <span className="text-slate-700">Lessons Completed</span>
                  <span className="text-indigo-700 font-mono font-extrabold">{userStats.completedChapters.length}/{totalChapters}</span>
                </div>
                <div className="w-full bg-slate-200 border-2 border-slate-900 h-4 rounded-full overflow-hidden">
                  <div
                    className="bg-indigo-600 h-full transition-all duration-500 border-r-2 border-slate-900"
                    style={{ width: `${chapterPercent}%` }}
                  />
                </div>
              </div>

              {/* Exercises Progress */}
              <div>
                <div className="flex justify-between text-[10px] font-black uppercase mb-1">
                  <span className="text-slate-700">Exercises Completed</span>
                  <span className="text-emerald-700 font-mono font-extrabold">{userStats.completedExercises.length}/{totalExercises}</span>
                </div>
                <div className="w-full bg-slate-200 border-2 border-slate-900 h-4 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-500 h-full transition-all duration-500 border-r-2 border-slate-900"
                    style={{ width: `${exercisePercent}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reset Button */}
        <div className="pt-4 border-t-2 border-slate-900">
          <button
            id="reset-progress-btn"
            onClick={() => {
              if (window.confirm('Are you sure you want to clear your learning progress, resets score and completions?')) {
                resetProgress();
              }
            }}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border-2 border-slate-900 text-slate-800 bg-white font-extrabold text-xs uppercase tracking-wider transition-all shadow-[2px_2px_0px_0px_#000] hover:bg-red-500 hover:text-white hover:border-slate-900 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Reset Progress</span>
          </button>
        </div>
      </aside>

      {/* Background Overlay for mobile drawer */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 z-20 bg-gray-900/40 md:hidden backdrop-blur-xs"
        />
      )}
    </>
  );
}
