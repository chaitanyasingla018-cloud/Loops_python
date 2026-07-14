import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import LearnSection from './components/LearnSection';
import VisualizerSection from './components/VisualizerSection';
import PracticeSection from './components/PracticeSection';
import Playground from './components/Playground';
import { AppSection, UserStats } from './types';
import { GraduationCap, Award, Sparkles, AlertCircle, BookOpen, Volume2, Moon, Sun, Star } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const LOCAL_STORAGE_KEY = 'pyloop_user_stats';

const DEFAULT_STATS: UserStats = {
  completedChapters: [],
  completedExercises: [],
  exerciseAttempts: {},
  score: 0
};

export default function App() {
  const [currentSection, setCurrentSection] = useState<AppSection>(AppSection.Learn);
  const [userStats, setUserStats] = useState<UserStats>(DEFAULT_STATS);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [celebrationMessage, setCelebrationMessage] = useState<string | null>(null);

  // Load stats from LocalStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        setUserStats(JSON.parse(saved));
      }
    } catch (e) {
      console.error('Error loading stats from localStorage', e);
    }
  }, []);

  // Save stats helper
  const saveStats = (newStats: UserStats) => {
    setUserStats(newStats);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(newStats));
    } catch (e) {
      console.error('Error saving stats to localStorage', e);
    }
  };

  // Lesson completions
  const markChapterCompleted = (chapterId: string) => {
    if (userStats.completedChapters.includes(chapterId)) return;

    const updatedChapters = [...userStats.completedChapters, chapterId];
    const newScore = userStats.score + 50;
    
    saveStats({
      ...userStats,
      completedChapters: updatedChapters,
      score: newScore
    });

    triggerCelebration('Lesson completed! Awesome job learning the material. (+50 points)');
  };

  // Exercise completions
  const completeExercise = (exerciseId: string, points: number) => {
    if (userStats.completedExercises.includes(exerciseId)) return;

    const updatedExercises = [...userStats.completedExercises, exerciseId];
    const newScore = userStats.score + points;

    saveStats({
      ...userStats,
      completedExercises: updatedExercises,
      score: newScore
    });

    triggerCelebration(`Challenge Passed! Reward points successfully claimed (+${points} points).`);
  };

  const triggerCelebration = (msg: string) => {
    setCelebrationMessage(msg);
    setTimeout(() => {
      setCelebrationMessage(null);
    }, 4500);
  };

  // Reset progress
  const resetProgress = () => {
    saveStats(DEFAULT_STATS);
    setCurrentSection(AppSection.Learn);
    triggerCelebration('Learning progress successfully reset. Let\'s conquer loops again!');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col md:flex-row antialiased font-sans">
      
      {/* Sidebar (Navigation & Stats Tracking) */}
      <Sidebar
        currentSection={currentSection}
        setCurrentSection={setCurrentSection}
        userStats={userStats}
        resetProgress={resetProgress}
        isOpen={mobileMenuOpen}
        setIsOpen={setMobileMenuOpen}
      />

      {/* Main Content Area */}
      <main className="flex-1 md:pl-72 flex flex-col min-h-screen">
        
        {/* Top Header Section */}
        <header className="hidden md:flex items-center justify-between px-8 py-5 border-b-2 border-slate-900 bg-white">
          <div className="flex items-center gap-2.5">
            <span className="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Environment: Python 3.x Sandbox</span>
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse border border-slate-950"></span>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 px-3 py-1 bg-indigo-100 border-2 border-slate-900 rounded-lg shadow-[1.5px_1.5px_0px_0px_#000]">
              <span className="text-xs font-black text-indigo-950 uppercase tracking-wider">Self-Paced Track</span>
            </div>
            <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">
              Today's Session: <strong className="text-slate-950 font-black">PyLoop Interactive</strong>
            </div>
          </div>
        </header>

        {/* Celebrations Toast Overlay */}
        <AnimatePresence>
          {celebrationMessage && (
            <motion.div
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              className="fixed top-6 right-6 z-50 max-w-sm bg-indigo-950 text-white p-4 rounded-xl border-2 border-slate-900 shadow-[4px_4px_0px_0px_#000] flex items-start gap-3"
            >
              <div className="p-1.5 bg-indigo-800 text-indigo-200 border border-slate-800 rounded-lg">
                <Sparkles className="w-5 h-5 text-indigo-200 fill-indigo-300" />
              </div>
              <div className="space-y-0.5">
                <h4 className="font-display font-black text-xs uppercase tracking-wider">Achievement Unlocked!</h4>
                <p className="text-xs text-indigo-200 leading-normal font-sans font-semibold">{celebrationMessage}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* View Section Router */}
        <div className="flex-1 p-4 md:p-8 overflow-y-auto max-w-7xl w-full mx-auto space-y-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSection}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2 }}
            >
              {currentSection === AppSection.Learn && (
                <LearnSection userStats={userStats} markChapterCompleted={markChapterCompleted} />
              )}
              {currentSection === AppSection.Visualizer && (
                <VisualizerSection />
              )}
              {currentSection === AppSection.Practice && (
                <PracticeSection userStats={userStats} completeExercise={completeExercise} />
              )}
              {currentSection === AppSection.Playground && (
                <Playground />
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Simple Footer */}
        <footer className="px-8 py-5 border-t-2 border-slate-900 bg-white text-center text-[11px] text-slate-500 uppercase tracking-wider font-bold">
          <p>© 2026 Python Loop Interactive Guide. Built with React and Tailwind CSS. All lessons are persistent in your browser's local sandbox storage.</p>
        </footer>

      </main>
    </div>
  );
}
