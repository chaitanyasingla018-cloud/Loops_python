import React, { useState } from 'react';
import { TUTORIAL_CHAPTERS } from '../data/tutorials';
import { BookOpen, Check, Play, BookOpenCheck, ArrowRight, ArrowLeft } from 'lucide-react';
import { UserStats } from '../types';

interface LearnSectionProps {
  userStats: UserStats;
  markChapterCompleted: (chapterId: string) => void;
}

export default function LearnSection({ userStats, markChapterCompleted }: LearnSectionProps) {
  const [activeChapterIndex, setActiveChapterIndex] = useState(0);
  const [activeTopicIndex, setActiveTopicIndex] = useState(0);

  // Custom interactive slider state
  const [stepValue, setStepValue] = useState(2);

  const activeChapter = TUTORIAL_CHAPTERS[activeChapterIndex];
  const activeTopic = activeChapter.topics[activeTopicIndex];

  const handleNext = () => {
    if (activeTopicIndex < activeChapter.topics.length - 1) {
      setActiveTopicIndex(activeTopicIndex + 1);
    } else if (activeChapterIndex < TUTORIAL_CHAPTERS.length - 1) {
      setActiveChapterIndex(activeChapterIndex + 1);
      setActiveTopicIndex(0);
    }
  };

  const handlePrev = () => {
    if (activeTopicIndex > 0) {
      setActiveTopicIndex(activeTopicIndex - 1);
    } else if (activeChapterIndex > 0) {
      const prevChapter = TUTORIAL_CHAPTERS[activeChapterIndex - 1];
      setActiveChapterIndex(activeChapterIndex - 1);
      setActiveTopicIndex(prevChapter.topics.length - 1);
    }
  };

  const isCompleted = userStats.completedChapters.includes(activeChapter.id);

  // A light-weight Markdown-to-HTML parser component
  const SimpleMarkdown = ({ text }: { text: string }) => {
    const blocks = text.split('\n\n');
    return (
      <div className="space-y-4 text-gray-700 leading-relaxed text-sm md:text-base">
        {blocks.map((block, bIdx) => {
          const trimmed = block.trim();
          if (!trimmed) return null;

          // Header 3: ### Title
          if (trimmed.startsWith('### ')) {
            return (
              <h3 key={bIdx} className="font-display font-black text-sm uppercase tracking-wider text-slate-900 pt-3 flex items-center gap-2">
                <span className="w-2 h-4 bg-indigo-600 border border-slate-950 rounded-xs"></span>
                {trimmed.replace('### ', '')}
              </h3>
            );
          }

          // Header 2: ## Title
          if (trimmed.startsWith('## ')) {
            return (
              <h2 key={bIdx} className="font-display font-black text-base uppercase tracking-wider text-slate-900 pt-4 pb-1.5 border-b-2 border-slate-900">
                {trimmed.replace('## ', '')}
              </h2>
            );
          }

          // Bullet List: * Item or - Item
          if (trimmed.startsWith('* ') || trimmed.startsWith('- ')) {
            const items = trimmed.split('\n').map(item => item.replace(/^[\s*-]+/, '').trim());
            return (
              <ul key={bIdx} className="list-disc pl-6 space-y-2 text-gray-600">
                {items.map((item, iIdx) => {
                  // Check for inline backticks
                  return <li key={iIdx} dangerouslySetInnerHTML={{ __html: parseInlineStyle(item) }} />;
                })}
              </ul>
            );
          }

          // Ordered List: 1. Item
          if (/^\d+\.\s/.test(trimmed)) {
            const items = trimmed.split('\n').map(item => item.replace(/^\d+\.\s/, '').trim());
            return (
              <ol key={bIdx} className="list-decimal pl-6 space-y-2 text-gray-600">
                {items.map((item, iIdx) => {
                  return <li key={iIdx} dangerouslySetInnerHTML={{ __html: parseInlineStyle(item) }} />;
                })}
              </ol>
            );
          }

          // Code block: ```python ... ```
          if (trimmed.startsWith('```')) {
            const codeLines = trimmed.split('\n').filter((_, lIdx) => lIdx > 0 && lIdx < trimmed.split('\n').length - 1);
            return (
              <div key={bIdx} className="my-5 rounded-xl overflow-hidden border-2 border-slate-900 bg-slate-950 font-mono text-sm leading-relaxed text-gray-100 shadow-[4px_4px_0px_0px_#000]">
                <div className="flex items-center justify-between px-4 py-2.5 bg-slate-900 border-b-2 border-slate-900">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-300">Python Example</span>
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-500 border border-slate-950"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500 border border-slate-950"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 border border-slate-950"></span>
                  </div>
                </div>
                <pre className="p-4 overflow-x-auto text-emerald-400 font-semibold">
                  <code>{codeLines.join('\n')}</code>
                </pre>
              </div>
            );
          }

          // Normal Paragraph with inline styling
          return (
            <p
              key={bIdx}
              className="text-gray-600 font-sans"
              dangerouslySetInnerHTML={{ __html: parseInlineStyle(trimmed) }}
            />
          );
        })}
      </div>
    );
  };

  // Parses bold **text** and backticks `code`
  const parseInlineStyle = (raw: string): string => {
    return raw
      .replace(/\*\*([^*]+)\*\*/g, '<strong class="font-semibold text-gray-950">$1</strong>')
      .replace(/`([^`]+)`/g, '<code class="px-1.5 py-0.5 rounded-md bg-gray-50 text-indigo-600 border border-gray-100 font-mono text-xs font-semibold">$1</code>');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-7xl mx-auto">
      {/* Chapter Selection Panel */}
      <div className="lg:col-span-3 space-y-3">
        <h3 className="font-display font-black text-slate-900 text-[10px] tracking-wider uppercase pl-1">Table of Contents</h3>
        <div className="space-y-2">
          {TUTORIAL_CHAPTERS.map((ch, idx) => {
            const isChCompleted = userStats.completedChapters.includes(ch.id);
            const isChActive = activeChapterIndex === idx;
            return (
              <button
                key={ch.id}
                id={`chapter-nav-${ch.id}`}
                onClick={() => {
                  setActiveChapterIndex(idx);
                  setActiveTopicIndex(0);
                }}
                className={`w-full flex items-start gap-3 p-3.5 rounded-xl border-2 transition-all duration-150 text-left ${
                  isChActive
                    ? 'bg-indigo-50 border-slate-900 text-indigo-950 font-black shadow-[2.5px_2.5px_0px_0px_#000] translate-x-[-1px] translate-y-[-1px]'
                    : 'hover:bg-slate-100 text-slate-700 hover:text-slate-900 border-transparent hover:border-slate-900 hover:shadow-[2px_2px_0px_0px_#000]'
                }`}
              >
                <div className="mt-0.5">
                  {isChCompleted ? (
                    <div className="p-0.5 bg-emerald-100 text-emerald-800 rounded-full border border-slate-900">
                      <Check className="w-3 h-3" />
                    </div>
                  ) : (
                    <div className={`w-4 h-4 rounded-full border flex items-center justify-center text-[9px] font-mono font-black ${
                      isChActive ? 'border-slate-900 text-indigo-700 bg-indigo-200' : 'border-slate-400 text-slate-500 bg-slate-55'
                    }`}>
                      {idx + 1}
                    </div>
                  )}
                </div>
                <div>
                  <h4 className={`text-xs font-extrabold tracking-tight uppercase ${isChActive ? 'text-indigo-950' : 'text-slate-900'}`}>
                    {ch.title.split('. ')[1]}
                  </h4>
                  <p className="text-[10px] text-slate-500 font-medium leading-tight mt-0.5 line-clamp-1">{ch.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Educational Lesson View */}
      <div className="lg:col-span-9 space-y-6">
        {/* Topic Header & Completion */}
        <div className="bg-white border-2 border-slate-900 rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b-2 border-slate-900">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-[10px] bg-indigo-100 border-2 border-slate-900 text-indigo-950 font-black px-2.5 py-0.5 rounded shadow-[1px_1px_0px_0px_#000] uppercase tracking-wider">
                  Lesson {activeChapterIndex + 1}.{activeTopicIndex + 1}
                </span>
                <span className="text-[10px] text-slate-500 font-extrabold uppercase tracking-wider">Chapter: {activeChapter.title.split('. ')[1]}</span>
              </div>
              <h2 className="font-display font-black text-2xl tracking-tight text-slate-900 uppercase">{activeTopic.title}</h2>
            </div>

            {/* Complete Chapter Action */}
            <button
              id={`complete-lesson-btn-${activeChapter.id}`}
              onClick={() => markChapterCompleted(activeChapter.id)}
              disabled={isCompleted}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-wider border-2 border-slate-900 transition-all ${
                isCompleted
                  ? 'bg-emerald-100 text-emerald-900 cursor-default border-slate-400 opacity-85'
                  : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none cursor-pointer'
              }`}
            >
              {isCompleted ? (
                <>
                  <BookOpenCheck className="w-4 h-4 text-emerald-800" />
                  <span>Lesson Completed (+50 pts)</span>
                </>
              ) : (
                <>
                  <Check className="w-4 h-4" />
                  <span>Mark Completed</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Summary Card */}
          <div className="p-4 bg-indigo-50 border-2 border-slate-900 rounded-xl text-sm text-indigo-950 font-bold shadow-[2px_2px_0px_0px_#000]">
            💡 <strong className="text-indigo-950 font-black uppercase tracking-wider text-xs mr-1">Key Concept:</strong> {activeTopic.summary}
          </div>

          {/* Render Lesson Content */}
          <SimpleMarkdown text={activeTopic.markdownContent} />

          {/* Interactive Live Playground Example */}
          <div className="border-2 border-slate-900 rounded-xl overflow-hidden mt-6 shadow-[4px_4px_0px_0px_#000]">
            <div className="bg-slate-100 border-b-2 border-slate-900 px-5 py-3.5 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Play className="w-4 h-4 text-indigo-600 animate-pulse" />
                <span className="font-display font-black uppercase tracking-wider text-xs text-slate-900">Interactive Concept Experimenter</span>
              </div>
              <span className="text-[10px] text-slate-500 font-mono font-bold uppercase tracking-wider">Modifies state dynamically</span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Slider Controls / Explanations */}
              <div className="p-6 space-y-4 border-r-2 border-slate-900 bg-white">
                <p className="text-xs text-slate-600 font-semibold leading-relaxed">
                  {activeTopic.exampleExplanation}
                </p>

                {/* If interactive range controls exist */}
                {activeTopic.interactiveProps ? (
                  <div className="space-y-3.5 pt-2">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] font-black text-slate-700 uppercase tracking-wider">
                        {activeTopic.interactiveProps.label}:
                      </label>
                      <span className="font-mono text-xs font-black text-indigo-950 bg-indigo-100 px-2.5 py-0.5 rounded border-2 border-slate-900 shadow-[1.5px_1.5px_0px_0px_#000]">
                        {stepValue}
                      </span>
                    </div>
                    <input
                      id="interactive-param-slider"
                      type="range"
                      min={activeTopic.interactiveProps.min}
                      max={activeTopic.interactiveProps.max}
                      value={stepValue}
                      onChange={(e) => setStepValue(parseInt(e.target.value, 10))}
                      className="w-full accent-indigo-600 h-2 bg-slate-200 border border-slate-900 rounded-lg cursor-pointer"
                    />
                    <div className="flex justify-between text-[9px] text-slate-500 font-mono font-bold">
                      <span>Min: {activeTopic.interactiveProps.min}</span>
                      <span>Max: {activeTopic.interactiveProps.max}</span>
                    </div>
                  </div>
                ) : (
                  <div className="text-xs text-indigo-900 font-bold bg-indigo-50 p-4 border-2 border-slate-900 rounded-lg shadow-[1.5px_1.5px_0px_0px_#000]">
                    🔄 This snippet features standard execution. Copy this structure to the Sandbox Playground at any time to run free-form tweaks!
                  </div>
                )}
              </div>

              {/* Dynamic Code Display and Simulated Output */}
              <div className="flex flex-col bg-slate-950 font-mono text-xs">
                {/* Simulated Code Panel */}
                <div className="p-5 border-b-2 border-slate-900 flex-1">
                  <p className="text-slate-500 text-[9px] uppercase font-bold tracking-wider mb-2">Editable Code Mockup</p>
                  <pre className="text-gray-100 leading-relaxed overflow-x-auto font-semibold">
                    <code>
                      {activeTopic.interactiveProps
                        ? activeTopic.interactiveProps.codeTemplate(stepValue)
                        : activeTopic.exampleCode}
                    </code>
                  </pre>
                </div>

                {/* Simulated Console Output */}
                <div className="p-5 bg-black flex-1">
                  <p className="text-emerald-500 text-[9px] uppercase font-bold tracking-wider mb-2">Simulated Console Output</p>
                  <pre className="text-emerald-400 overflow-x-auto leading-relaxed font-semibold">
                    <code>
                      {activeTopic.interactiveProps
                        ? activeTopic.interactiveProps.outputTemplate(stepValue)
                        : `I love apple\nI love banana\nI love cherry`}
                    </code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="flex justify-between items-center pt-2">
          <button
            id="prev-topic-btn"
            onClick={handlePrev}
            disabled={activeChapterIndex === 0 && activeTopicIndex === 0}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border-2 border-slate-900 text-xs font-black uppercase tracking-wider text-slate-800 bg-white hover:bg-slate-100 shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none disabled:opacity-40 disabled:shadow-none disabled:translate-none disabled:cursor-not-allowed transition-all"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <div className="text-[10px] text-slate-500 font-extrabold font-mono uppercase tracking-wider">
            Lesson {activeChapterIndex + 1}.{activeTopicIndex + 1} of {TUTORIAL_CHAPTERS.length}.{activeChapter.topics.length}
          </div>

          <button
            id="next-topic-btn"
            onClick={handleNext}
            disabled={activeChapterIndex === TUTORIAL_CHAPTERS.length - 1 && activeTopicIndex === activeChapter.topics.length - 1}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg border-2 border-slate-900 text-xs font-black uppercase tracking-wider text-white bg-indigo-600 hover:bg-indigo-700 shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none disabled:opacity-40 disabled:bg-gray-100 disabled:border-slate-300 disabled:text-gray-400 disabled:shadow-none disabled:translate-none disabled:cursor-not-allowed transition-all"
          >
            <span>Next</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
