import React, { useState, useEffect } from 'react';
import { VISUALIZER_EXAMPLES } from '../data/visualizerData';
import { Play, Pause, ChevronLeft, ChevronRight, RotateCcw, ListCollapse, Table, Terminal as ConsoleIcon, ShieldQuestion } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function VisualizerSection() {
  const [selectedExampleId, setSelectedExampleId] = useState(VISUALIZER_EXAMPLES[0].id);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1500); // ms per step

  const example = VISUALIZER_EXAMPLES.find(ex => ex.id === selectedExampleId) || VISUALIZER_EXAMPLES[0];
  const step = example.steps[currentStepIndex];

  // Auto playback effect
  useEffect(() => {
    let timer: any;
    if (isPlaying) {
      timer = setInterval(() => {
        if (currentStepIndex < example.steps.length - 1) {
          setCurrentStepIndex(prev => prev + 1);
        } else {
          setIsPlaying(false); // Stop when reached the end
        }
      }, playbackSpeed);
    }
    return () => clearInterval(timer);
  }, [isPlaying, currentStepIndex, example, playbackSpeed]);

  // Handle resetting step when example changes
  const handleExampleChange = (id: string) => {
    setSelectedExampleId(id);
    setCurrentStepIndex(0);
    setIsPlaying(false);
  };

  const handleNext = () => {
    if (currentStepIndex < example.steps.length - 1) {
      setCurrentStepIndex(currentStepIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1);
    }
  };

  const handleReset = () => {
    setCurrentStepIndex(0);
    setIsPlaying(false);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Selector and Controller header */}
      <div className="bg-white border-2 border-slate-900 rounded-2xl p-6 shadow-[4px_4px_0px_0px_#000] flex flex-col md:flex-row md:items-center md:justify-between gap-6">
        <div className="space-y-1.5">
          <h2 className="font-display font-black text-xl uppercase tracking-wider text-slate-950">Step-by-Step Loop Visualizer</h2>
          <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Deconstruct Python loop execution statement-by-statement to observe variable transitions.</p>
        </div>

        {/* Dropdown Selector */}
        <div className="flex flex-wrap items-center gap-3">
          <label className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Choose Loop:</label>
          <select
            id="visualizer-example-selector"
            value={selectedExampleId}
            onChange={(e) => handleExampleChange(e.target.value)}
            className="px-4 py-2 bg-white border-2 border-slate-900 rounded-lg text-xs font-black uppercase tracking-wider text-slate-800 focus:outline-none focus:ring-1 focus:ring-indigo-500 shadow-[2px_2px_0px_0px_#000]"
          >
            {VISUALIZER_EXAMPLES.map((ex) => (
              <option key={ex.id} value={ex.id}>{ex.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Side: Code block and controls */}
        <div className="lg:col-span-7 flex flex-col gap-6">
          <div className="bg-slate-950 border-2 border-slate-900 rounded-2xl overflow-hidden shadow-[4px_4px_0px_0px_#000] flex-1 flex flex-col min-h-[350px]">
            {/* Header tab */}
            <div className="bg-slate-900 border-b-2 border-slate-900 px-6 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 border border-slate-950"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 border border-slate-950"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 border border-slate-950"></span>
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono ml-2">visualizer.py</span>
              </div>
              <span className="text-[10px] font-black uppercase tracking-wider text-indigo-400 font-mono bg-indigo-500/10 px-2.5 py-0.5 rounded border border-indigo-500/20">
                Step {currentStepIndex + 1} of {example.steps.length}
              </span>
            </div>

            {/* Code Lines with highlights */}
            <div className="p-6 font-mono text-sm leading-relaxed overflow-y-auto flex-1 bg-slate-950/95 relative">
              <div className="space-y-1">
                {example.codeLines.map((line, idx) => {
                  const isActive = step.lineIndex === idx;
                  return (
                    <div
                      key={idx}
                      className={`flex rounded transition-all duration-150 py-1.5 ${
                        isActive 
                          ? 'bg-indigo-600/20 text-indigo-200 border-l-4 border-indigo-500 pl-2' 
                          : 'text-gray-300 pl-3'
                      }`}
                    >
                      <span className="w-6 text-gray-600 select-none text-right mr-4 text-xs mt-0.5">{idx + 1}</span>
                      <pre className="whitespace-pre overflow-x-auto text-xs md:text-sm font-semibold">{line}</pre>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Visualizer Step Navigation bar */}
            <div className="bg-slate-900 border-t-2 border-slate-900 px-6 py-4 flex flex-wrap items-center justify-between gap-4 shrink-0">
              {/* Micro Player Controls */}
              <div className="flex items-center gap-2">
                <button
                  id="vis-prev-btn"
                  onClick={handlePrev}
                  disabled={currentStepIndex === 0}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg border border-transparent hover:border-slate-700 disabled:opacity-30 disabled:hover:text-slate-400 disabled:hover:bg-transparent disabled:hover:border-transparent transition-colors"
                  title="Previous Step"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  id="vis-play-pause-btn"
                  onClick={() => setIsPlaying(!isPlaying)}
                  className={`p-2.5 rounded-lg border-2 border-slate-950 transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none ${
                    isPlaying 
                      ? 'bg-amber-500 text-amber-950 hover:bg-amber-600 shadow-none' 
                      : 'bg-indigo-600 text-white hover:bg-indigo-500'
                  }`}
                  title={isPlaying ? 'Pause' : 'Play Auto-run'}
                >
                  {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                </button>

                <button
                  id="vis-next-btn"
                  onClick={handleNext}
                  disabled={currentStepIndex === example.steps.length - 1}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg border border-transparent hover:border-slate-700 disabled:opacity-30 disabled:hover:text-slate-400 disabled:hover:bg-transparent disabled:hover:border-transparent transition-colors"
                  title="Next Step"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>

                <button
                  id="vis-reset-btn"
                  onClick={handleReset}
                  className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors ml-1"
                  title="Reset to Start"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              </div>

              {/* Speed Controller */}
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-slate-400 uppercase font-black tracking-wider">Speed:</span>
                <select
                  id="vis-speed-selector"
                  value={playbackSpeed}
                  onChange={(e) => setPlaybackSpeed(parseInt(e.target.value, 10))}
                  className="px-2.5 py-1 bg-slate-800 border-2 border-slate-900 text-slate-300 rounded-lg text-xs font-black uppercase tracking-wider focus:outline-none"
                >
                  <option value={2500}>Slower (2.5s)</option>
                  <option value={1500}>Normal (1.5s)</option>
                  <option value={750}>Faster (0.7s)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Explanation Narratives */}
          <div className="bg-indigo-50 border-2 border-slate-900 rounded-2xl p-6 shadow-[3px_3px_0px_0px_#000] flex items-start gap-4">
            <div className="p-3 bg-indigo-100 border-2 border-slate-900 rounded-xl shrink-0 text-indigo-900 shadow-[1.5px_1.5px_0px_0px_#000]">
              <ShieldQuestion className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <p className="text-[10px] text-indigo-500 font-black uppercase tracking-wider">Active Execution Narrative</p>
              <AnimatePresence mode="wait">
                <motion.p
                  key={currentStepIndex}
                  initial={{ opacity: 0, y: 3 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -3 }}
                  transition={{ duration: 0.15 }}
                  className="text-slate-955 text-sm md:text-base leading-relaxed font-bold"
                >
                  {step.explanation}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Right Side: Variables and Outputs */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Variables state table */}
          <div className="bg-white border-2 border-slate-900 rounded-2xl p-6 shadow-[4px_4px_0px_0px_#000] flex flex-col">
            <div className="flex items-center gap-2 pb-4 border-b-2 border-slate-900 mb-4 shrink-0">
              <Table className="w-4.5 h-4.5 text-slate-500" />
              <h3 className="font-display font-black text-sm uppercase tracking-wider text-slate-900">Variables State Inspector</h3>
            </div>
            <div className="flex-1 overflow-x-auto">
              <table className="w-full text-left text-xs border-collapse">
                <thead>
                  <tr className="border-b-2 border-slate-900">
                    <th className="py-2.5 text-slate-400 font-black uppercase tracking-wider text-[10px]">Variable</th>
                    <th className="py-2.5 text-slate-400 font-black uppercase tracking-wider text-[10px]">Type</th>
                    <th className="py-2.5 text-slate-400 font-black uppercase tracking-wider text-[10px] text-right">Value</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(step.variables).map(([name, val]) => {
                    const isUndefined = val === 'undefined';
                    const isFinished = val === 'Finished';
                    let typeLabel = 'integer';
                    if (Array.isArray(val)) typeLabel = 'list';
                    else if (typeof val === 'string') {
                      if (isNaN(Number(val))) typeLabel = 'string';
                    } else if (typeof val === 'boolean') typeLabel = 'boolean';

                    return (
                      <tr key={name} className="border-b border-slate-100 last:border-0">
                        <td className="py-3 font-mono font-black text-sm text-slate-900">{name}</td>
                        <td className="py-3 text-slate-500 italic text-[11px] font-bold">{isUndefined ? '—' : typeLabel}</td>
                        <td className="py-3 text-right">
                          <span
                            className={`font-mono text-[11px] px-2.5 py-1 rounded-lg border-2 font-black shadow-[1.5px_1.5px_0px_0px_#000] ${
                              isUndefined
                                ? 'bg-slate-50 text-slate-400 border-slate-300 italic shadow-none'
                                : isFinished
                                ? 'bg-indigo-100 text-indigo-900 border-slate-900'
                                : 'bg-emerald-100 text-emerald-900 border-slate-900'
                            }`}
                          >
                            {isUndefined ? 'not initialized' : String(val)}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>

          {/* Terminal output */}
          <div className="bg-slate-950 border-2 border-slate-900 rounded-2xl p-6 shadow-[4px_4px_0px_0px_#000] flex flex-col flex-1 min-h-[220px]">
            <div className="flex items-center gap-2 pb-4 border-b-2 border-slate-900 mb-4 shrink-0">
              <ConsoleIcon className="w-4.5 h-4.5 text-slate-500" />
              <h3 className="font-display font-black text-sm uppercase tracking-wider text-slate-400">Terminal Console</h3>
            </div>
            
            {/* Terminal Line Logs */}
            <div className="flex-1 bg-black/40 rounded-xl p-4 font-mono text-xs overflow-y-auto space-y-2 text-emerald-400">
              {step.output.length === 0 ? (
                <div className="text-slate-600 italic text-center py-8 font-bold">
                  Console is empty. Step into print statements to view logs.
                </div>
              ) : (
                step.output.map((outLine, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -5 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.1 }}
                    className="flex items-start gap-1.5"
                  >
                    <span className="text-slate-700 shrink-0 select-none font-bold">&gt;</span>
                    <span className="font-semibold">{outLine}</span>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
