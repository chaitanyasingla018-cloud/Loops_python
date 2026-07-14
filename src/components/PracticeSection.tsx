import React, { useState } from 'react';
import { PRACTICE_EXERCISES } from '../data/exercises';
import { runPythonCode } from '../lib/pythonRunner';
import { CheckCircle, AlertCircle, Play, Sparkles, Award, Lightbulb, Lock, Terminal as ConsoleIcon, ArrowRight, BookOpen } from 'lucide-react';
import { Exercise, UserStats } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface PracticeSectionProps {
  userStats: UserStats;
  completeExercise: (exerciseId: string, points: number) => void;
}

export default function PracticeSection({ userStats, completeExercise }: PracticeSectionProps) {
  const [selectedExId, setSelectedExId] = useState<string | null>(null);
  
  // Quiz specific states
  const [mcSelectedIndex, setMcSelectedIndex] = useState<number | null>(null);
  const [blankAnswers, setBlankAnswers] = useState<string[]>([]);
  const [challengeCode, setChallengeCode] = useState('');
  
  // Feedback states
  const [submitted, setSubmitted] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [challengeOutput, setChallengeOutput] = useState('');
  const [challengeError, setChallengeError] = useState('');
  const [testCaseResults, setTestCaseResults] = useState<{ passed: boolean; message: string }[]>([]);

  const selectedEx = PRACTICE_EXERCISES.find(ex => ex.id === selectedExId);

  const handleSelectExercise = (ex: Exercise) => {
    setSelectedExId(ex.id);
    setSubmitted(false);
    setIsCorrect(false);
    setShowHint(false);
    setMcSelectedIndex(null);
    setBlankAnswers(new Array(ex.blanksCount || 0).fill(''));
    setChallengeCode(ex.starterCode || '');
    setChallengeOutput('');
    setChallengeError('');
    setTestCaseResults([]);
  };

  const handleMultipleChoiceSubmit = () => {
    if (mcSelectedIndex === null || !selectedEx) return;
    
    const correctIdx = selectedEx.correctOptionIndex;
    const isAnsCorrect = mcSelectedIndex === correctIdx;
    
    setIsCorrect(isAnsCorrect);
    setSubmitted(true);
    
    if (isAnsCorrect && !userStats.completedExercises.includes(selectedEx.id)) {
      completeExercise(selectedEx.id, 100);
    }
  };

  const handleBlankAnswerChange = (index: number, val: string) => {
    const updated = [...blankAnswers];
    updated[index] = val;
    setBlankAnswers(updated);
  };

  const handleFillInSubmit = () => {
    if (!selectedEx || !selectedEx.correctBlanks) return;

    // Compare each blank trimmed
    const isAnsCorrect = selectedEx.correctBlanks.every((correctVal, idx) => {
      const userVal = blankAnswers[idx] || '';
      return userVal.trim().replace(/\s+/g, '') === correctVal.trim().replace(/\s+/g, '');
    });

    setIsCorrect(isAnsCorrect);
    setSubmitted(true);

    if (isAnsCorrect && !userStats.completedExercises.includes(selectedEx.id)) {
      completeExercise(selectedEx.id, 150);
    }
  };

  const handleCodeChallengeTest = () => {
    if (!selectedEx || !selectedEx.testCases) return;

    const result = runPythonCode(challengeCode);
    setChallengeOutput(result.output);
    setChallengeError(result.error || '');

    const evaluatedTestCases = selectedEx.testCases.map((tc) => {
      const cleanUserOutput = result.output.trim().replace(/\r/g, '');
      const cleanExpectedOutput = tc.expectedOutput.trim().replace(/\r/g, '');
      
      const passed = cleanUserOutput === cleanExpectedOutput;
      return {
        passed,
        message: tc.description
      };
    });

    setTestCaseResults(evaluatedTestCases);
    const allPassed = evaluatedTestCases.every(tc => tc.passed) && !result.error;
    setIsCorrect(allPassed);
    setSubmitted(true);

    if (allPassed && !userStats.completedExercises.includes(selectedEx.id)) {
      completeExercise(selectedEx.id, 250);
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Top Banner */}
      <div className="bg-white border-2 border-slate-900 rounded-2xl p-6 shadow-[4px_4px_0px_0px_#000]">
        <h2 className="font-display font-black text-xl uppercase tracking-wider text-slate-950">Practice Challenges</h2>
        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">Validate your knowledge with multiple-choice questions, fill-in-the-blanks, and live coding exercises.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left column: Exercise Selection List */}
        <div className="lg:col-span-4 space-y-3">
          <h3 className="font-display font-black text-[10px] text-slate-500 uppercase tracking-wider pl-1">Challenge Dashboard</h3>
          <div className="space-y-2">
            {PRACTICE_EXERCISES.map((ex) => {
              const isCompleted = userStats.completedExercises.includes(ex.id);
              const isActive = selectedExId === ex.id;
              
              const diffColors = {
                Beginner: 'bg-emerald-100 text-emerald-950 border-emerald-300 font-black',
                Intermediate: 'bg-indigo-100 text-indigo-950 border-indigo-300 font-black',
                Advanced: 'bg-rose-100 text-rose-950 border-rose-300 font-black'
              }[ex.difficulty];

              return (
                <button
                  key={ex.id}
                  id={`ex-selector-${ex.id}`}
                  onClick={() => handleSelectExercise(ex)}
                  className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-150 flex items-start justify-between gap-3 ${
                    isActive
                      ? 'bg-indigo-600 text-white border-slate-900 shadow-[3px_3px_0px_0px_#000] translate-x-[-1px] translate-y-[-1px]'
                      : 'bg-white text-slate-700 hover:bg-slate-50 border-slate-200 hover:border-slate-900 hover:shadow-[2px_2px_0px_0px_#000]'
                  }`}
                >
                  <div className="space-y-1.5 flex-1">
                    <div className="flex items-center gap-2">
                      <span className={`text-[9px] uppercase tracking-wider border-2 px-2 py-0.5 rounded ${
                        isActive ? 'bg-indigo-500 border-white text-white font-black' : diffColors
                      }`}>
                        {ex.difficulty}
                      </span>
                      <span className={`text-[9px] uppercase font-mono font-bold ${isActive ? 'text-indigo-200' : 'text-slate-400'}`}>
                        {ex.type.replace('-', ' ')}
                      </span>
                    </div>
                    <h4 className={`font-display font-black text-sm uppercase tracking-wide leading-snug ${isActive ? 'text-white' : 'text-slate-900'}`}>
                      {ex.title}
                    </h4>
                  </div>
                  <div>
                    {isCompleted ? (
                      <CheckCircle className={`w-5 h-5 shrink-0 ${isActive ? 'text-white' : 'text-emerald-500'}`} />
                    ) : (
                      <div className={`w-5 h-5 rounded-full border-2 shrink-0 ${isActive ? 'border-indigo-400 bg-indigo-700' : 'border-slate-300 bg-slate-50'}`} />
                    )}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right column: Active Exercise Editor / Card */}
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait">
            {selectedEx ? (
              <motion.div
                key={selectedEx.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className="bg-white border-2 border-slate-900 rounded-2xl p-6 md:p-8 shadow-[4px_4px_0px_0px_#000] space-y-6"
              >
                {/* Exercise Header */}
                <div className="flex justify-between items-start pb-4 border-b-2 border-slate-900 gap-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-wider">
                      <span className="text-indigo-950 font-black uppercase tracking-wider">{(selectedEx.difficulty)} Challenge</span>
                      <span className="text-slate-300">•</span>
                      <span className="text-slate-500 font-mono">ID: {selectedEx.id}</span>
                    </div>
                    <h2 className="font-display font-black text-xl uppercase tracking-wider text-slate-950">{selectedEx.title}</h2>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="text-[10px] text-slate-400 font-black block uppercase tracking-wider">Reward</span>
                    <span className="font-display font-black text-amber-600 flex items-center justify-end gap-1 text-sm md:text-base uppercase tracking-wider">
                      <Award className="w-4 h-4" />
                      {selectedEx.type === 'multiple-choice' ? '100' : selectedEx.type === 'fill-in-the-blank' ? '150' : '250'} pts
                    </span>
                  </div>
                </div>

                {/* Prompt Details */}
                <div className="space-y-4">
                  <p className="text-sm md:text-base text-slate-800 leading-relaxed font-bold font-sans">{selectedEx.prompt}</p>

                  {/* MULTIPLE CHOICE UI */}
                  {selectedEx.type === 'multiple-choice' && selectedEx.options && (
                    <div className="space-y-2.5 pt-2">
                      {selectedEx.options.map((opt, idx) => {
                        const isSelected = mcSelectedIndex === idx;
                        const isAnswerCorrect = selectedEx.correctOptionIndex === idx;
                        let optionStyle = 'border-slate-200 text-slate-700 bg-white hover:bg-slate-50 hover:border-slate-900 hover:shadow-[2px_2px_0px_0px_#000]';
                        
                        if (isSelected) {
                          optionStyle = 'bg-indigo-100 border-slate-900 text-indigo-950 font-bold shadow-[2.5px_2.5px_0px_0px_#000] translate-x-[-1px] translate-y-[-1px]';
                        }
                        if (submitted) {
                          if (isAnswerCorrect) {
                            optionStyle = 'bg-emerald-100 border-slate-900 text-emerald-950 font-bold shadow-[2.5px_2.5px_0px_0px_#000] translate-x-[-1px] translate-y-[-1px]';
                          } else if (isSelected) {
                            optionStyle = 'bg-red-105 border-slate-900 text-red-950 shadow-none';
                          }
                        }

                        return (
                          <button
                            key={idx}
                            id={`option-btn-${idx}`}
                            onClick={() => !submitted && setMcSelectedIndex(idx)}
                            disabled={submitted}
                            className={`w-full text-left p-4 rounded-xl border-2 text-xs font-bold uppercase tracking-wider transition-all duration-150 flex items-start gap-3 ${optionStyle}`}
                          >
                            <span className={`w-5 h-5 rounded-full border-2 text-[10px] font-black flex items-center justify-center shrink-0 mt-0.5 ${
                              isSelected ? 'bg-indigo-600 text-white border-slate-900' : 'border-slate-400 text-slate-500 bg-slate-50'
                            }`}>
                              {String.fromCharCode(65 + idx)}
                            </span>
                            <div className="whitespace-pre-wrap font-sans font-bold text-slate-900">{opt}</div>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* FILL IN THE BLANK UI */}
                  {selectedEx.type === 'fill-in-the-blank' && selectedEx.codeTemplate && (
                    <div className="bg-slate-950 border-2 border-slate-900 rounded-xl p-6 font-mono text-sm leading-relaxed text-gray-100 shadow-[4px_4px_0px_0px_#000] mt-4">
                      <pre className="whitespace-pre-wrap overflow-x-auto text-xs md:text-sm">
                        {(() => {
                          const parts = selectedEx.codeTemplate.split(/__BLANK\d+__/);
                          return parts.map((part, index) => (
                            <React.Fragment key={index}>
                              {part}
                              {index < parts.length - 1 && (
                                <input
                                  type="text"
                                  id={`blank-input-${index}`}
                                  value={blankAnswers[index] || ''}
                                  onChange={(e) => !submitted && handleBlankAnswerChange(index, e.target.value)}
                                  disabled={submitted}
                                  placeholder={`blank #${index + 1}`}
                                  className={`px-3.5 py-0.5 mx-1 bg-slate-900 text-indigo-300 font-mono text-xs font-bold border-2 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500 ${
                                    submitted
                                      ? isCorrect
                                        ? 'border-emerald-500 text-emerald-400 bg-emerald-950/25'
                                        : 'border-red-550 text-red-400 bg-red-950/25'
                                      : 'border-slate-700 text-indigo-300'
                                  }`}
                                  style={{ width: `${Math.max(8, (blankAnswers[index] || '').length + 1) * 8}px` }}
                                />
                              )}
                            </React.Fragment>
                          ));
                        })()}
                      </pre>
                    </div>
                  )}

                  {/* CODING CHALLENGE UI */}
                  {selectedEx.type === 'coding-challenge' && (
                    <div className="space-y-4">
                      <div className="bg-slate-950 border-2 border-slate-900 rounded-xl overflow-hidden shadow-[4px_4px_0px_0px_#000] flex flex-col min-h-[300px]">
                        <div className="bg-slate-900 border-b-2 border-slate-900 px-5 py-3 flex justify-between items-center text-[10px] text-slate-400 font-black uppercase tracking-wider font-mono">
                          <span>main.py</span>
                          <span className="text-[10px] text-slate-500">Live Editor Terminal</span>
                        </div>
                        
                        <div className="flex-1 flex relative">
                          {/* Code Area */}
                          <textarea
                            id="challenge-editor-textarea"
                            value={challengeCode}
                            onChange={(e) => setChallengeCode(e.target.value)}
                            className="w-full bg-slate-950/95 text-emerald-400 font-mono text-xs md:text-sm p-6 focus:outline-none font-bold leading-relaxed resize-none h-[220px]"
                            spellCheck="false"
                          />
                        </div>
                      </div>

                      {/* Run Code Action Row */}
                      <div className="flex flex-wrap gap-3 justify-between items-center bg-slate-50 p-4 border-2 border-slate-900 rounded-xl shadow-[3px_3px_0px_0px_#000]">
                        <div className="text-xs text-slate-500 font-bold uppercase tracking-wider">
                          Click "Test Logic" to evaluate your loops output.
                        </div>
                        <button
                          id="test-challenge-code-btn"
                          onClick={handleCodeChallengeTest}
                          className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 border-2 border-slate-950 text-white rounded-lg text-xs font-black uppercase tracking-wider transition-all shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none"
                        >
                          <Play className="w-4 h-4 fill-current" />
                          <span>Test Logic</span>
                        </button>
                      </div>

                      {/* Output terminal */}
                      {(challengeOutput || challengeError || submitted) && (
                        <div className="bg-slate-950 border-2 border-slate-900 rounded-xl p-5 space-y-4 shadow-[3px_3px_0px_0px_#000]">
                          <div className="flex items-center gap-2 border-b-2 border-slate-900 pb-2">
                            <ConsoleIcon className="w-4.5 h-4.5 text-slate-500" />
                            <h4 className="text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono">Console Logs & Tests</h4>
                          </div>

                          {challengeError ? (
                            <div className="p-3 bg-red-950/40 border-2 border-red-900/60 text-red-400 rounded-lg font-mono text-xs flex gap-2">
                              <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                              <pre className="whitespace-pre-wrap font-semibold">{challengeError}</pre>
                            </div>
                          ) : challengeOutput ? (
                            <div className="p-3 bg-black/40 border-2 border-slate-900 rounded-lg font-mono text-xs text-emerald-400">
                              <p className="text-[9px] text-slate-500 font-black uppercase tracking-wider mb-2">stdout:</p>
                              <pre className="whitespace-pre-wrap font-semibold">{challengeOutput}</pre>
                            </div>
                          ) : null}

                          {/* Test Cases Checklist */}
                          {testCaseResults.length > 0 && (
                            <div className="space-y-2 pt-2 border-t-2 border-slate-900">
                              <p className="text-[9px] text-slate-500 font-black uppercase tracking-wider">Test Suite Checklist</p>
                              {testCaseResults.map((tc, idx) => (
                                <div key={idx} className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider">
                                  {tc.passed ? (
                                    <CheckCircle className="w-4.5 h-4.5 text-emerald-500 shrink-0" />
                                  ) : (
                                    <AlertCircle className="w-4.5 h-4.5 text-red-500 shrink-0" />
                                  )}
                                  <span className={tc.passed ? 'text-slate-300 font-bold' : 'text-slate-500 line-through'}>
                                    {tc.message} — <strong className={tc.passed ? 'text-emerald-400 font-black' : 'text-red-400 font-black'}>{tc.passed ? 'PASSED' : 'FAILED'}</strong>
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Question Control Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between border-t-2 border-slate-900 pt-6">
                  {/* Hint utility */}
                  <div>
                    {showHint ? (
                      <motion.div
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="p-3.5 bg-amber-50 border-2 border-slate-900 rounded-xl text-xs text-amber-950 font-bold flex items-start gap-2.5 max-w-md shadow-[2px_2px_0px_0px_#000]"
                      >
                        <Lightbulb className="w-4.5 h-4.5 text-amber-600 shrink-0 mt-0.5" />
                        <span>{selectedEx.hint}</span>
                      </motion.div>
                    ) : (
                      <button
                        id="show-hint-btn"
                        onClick={() => setShowHint(true)}
                        className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-indigo-750 hover:text-indigo-900 pl-1 py-1"
                      >
                        <Lightbulb className="w-4 h-4" />
                        <span>Need a Hint?</span>
                      </button>
                    )}
                  </div>

                  {/* Submit Action Block */}
                  {selectedEx.type !== 'coding-challenge' && (
                    <button
                      id="submit-quiz-btn"
                      onClick={selectedEx.type === 'multiple-choice' ? handleMultipleChoiceSubmit : handleFillInSubmit}
                      disabled={submitted || (selectedEx.type === 'multiple-choice' && mcSelectedIndex === null)}
                      className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 border-2 border-slate-950 text-white font-black rounded-lg text-xs uppercase tracking-wider transition-all shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none disabled:opacity-40 disabled:shadow-none"
                    >
                      Check Answer
                    </button>
                  )}
                </div>

                {/* Feedback Modal Banner */}
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`p-5 rounded-xl border-2 border-slate-900 flex items-start gap-3.5 shadow-[3px_3px_0px_0px_#000] ${
                      isCorrect
                        ? 'bg-emerald-100 text-emerald-950'
                        : 'bg-red-100 text-red-950'
                    }`}
                  >
                    {isCorrect ? (
                      <Sparkles className="w-6 h-6 text-emerald-600 shrink-0 mt-0.5" />
                    ) : (
                      <AlertCircle className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-1">
                      <h4 className="font-display font-black text-xs uppercase tracking-wider leading-none">
                        {isCorrect ? 'Outstanding Job! Correct!' : 'Keep Trying! Incorrect.'}
                      </h4>
                      <p className="text-xs leading-relaxed font-bold font-sans">
                        {isCorrect
                          ? `Fantastic! You have successfully mastered this loop structure and claimed your points (+${
                              selectedEx.type === 'multiple-choice' ? '100' : selectedEx.type === 'fill-in-the-blank' ? '150' : '250'
                            } pts).`
                          : 'Carefully review the syntax, variable initializations, bounds, or steps. Click "Need a Hint" above to assist.'}
                      </p>
                      {!isCorrect && (
                        <button
                          id="retry-challenge-btn"
                          onClick={() => {
                            setSubmitted(false);
                            setTestCaseResults([]);
                          }}
                          className="mt-2 text-xs font-black uppercase tracking-wider text-slate-800 border-2 border-slate-900 bg-white px-3.5 py-1.5 rounded-lg inline-block shadow-[1.5px_1.5px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none font-bold"
                        >
                          Retry Challenge
                        </button>
                      )}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            ) : (
              // Empty State
              <div className="bg-white border-2 border-slate-900 rounded-2xl p-12 text-center shadow-[4px_4px_0px_0px_#000] space-y-4">
                <div className="w-16 h-16 bg-indigo-100 border-2 border-slate-900 rounded-xl shadow-[3px_3px_0px_0px_#000] flex items-center justify-center mx-auto">
                  <Award className="w-8 h-8 text-indigo-700" />
                </div>
                <div className="max-w-md mx-auto space-y-2">
                  <h3 className="font-display font-black text-lg text-slate-950 uppercase tracking-wider">Choose Your First Challenge</h3>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">Pick an exercise from the left panel. Test your skills on index limits, iteration loops, skip controls, and functional accumulators.</p>
                </div>
              </div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </div>
  );
}
