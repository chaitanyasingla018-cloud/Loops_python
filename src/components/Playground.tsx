import React, { useState } from 'react';
import { runPythonCode } from '../lib/pythonRunner';
import { Play, RotateCcw, Terminal, Trash2, Code, Lightbulb } from 'lucide-react';
import { motion } from 'motion/react';

export default function Playground() {
  const templates = [
    {
      name: 'Basic range() loop',
      code: `# Prints 0, 1, 2, 3, 4
for i in range(5):
    print("Number:", i)`
    },
    {
      name: 'List traversal',
      code: `# Iterates over shopping list items
fruits = ["mango", "blueberry", "kiwi"]
for index in range(len(fruits)):
    # Note: len() isn't compiled, let's write list traversal directly:
    pass

# Direct List traversal is fully supported:
shopping_items = ["apple", "bread", "milk"]
for item in shopping_items:
    print("Buy:", item)`
    },
    {
      name: 'Break condition',
      code: `# Sum elements but break early if we hit a threshold
numbers = [10, 20, 30, 40, 50]
threshold = 50
cumulative_sum = 0

for val in numbers:
    cumulative_sum += val
    print("Adding:", val, "Sum:", cumulative_sum)
    if cumulative_sum >= threshold:
        print("Threshold reached! Breaking loop.")
        break`
    },
    {
      name: 'While Counter',
      code: `# Count up to 3 using a while loop
x = 1
while x <= 3:
    print("Value:", x)
    x += 1 # crucial increment!`
    }
  ];

  const [code, setCode] = useState(templates[0].code);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');
  const [isRunning, setIsRunning] = useState(false);

  const handleRun = () => {
    setIsRunning(true);
    // Tiny delay to let loader flash
    setTimeout(() => {
      const res = runPythonCode(code);
      setOutput(res.output);
      setError(res.error || '');
      setIsRunning(false);
    }, 150);
  };

  const handleReset = () => {
    setCode(templates[0].code);
    setOutput('');
    setError('');
  };

  const handleClearOutput = () => {
    setOutput('');
    setError('');
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Banner */}
      <div className="bg-white border-2 border-slate-900 rounded-2xl p-6 shadow-[4px_4px_0px_0px_#000]">
        <h2 className="font-display font-black text-xl uppercase tracking-wider text-slate-950">Python Loop Playground</h2>
        <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">Write free-form Python code, test custom conditions, and experiment with nested loops inside a real-time compilation console.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Editor Workspace */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="bg-white border-2 border-slate-900 rounded-2xl p-4 md:p-6 shadow-[4px_4px_0px_0px_#000] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b-2 border-slate-900">
              <div className="flex items-center gap-2">
                <Code className="w-4.5 h-4.5 text-indigo-500" />
                <h3 className="font-display font-black text-[10px] tracking-wider uppercase text-slate-900">Script Templates</h3>
              </div>
              <span className="text-[10px] text-slate-500 font-black uppercase tracking-wider">Instantly pre-load a snippet</span>
            </div>

            {/* Template Buttons */}
            <div className="flex flex-wrap gap-2">
              {templates.map((tpl, idx) => (
                <button
                  key={idx}
                  id={`playground-tpl-btn-${idx}`}
                  onClick={() => {
                    setCode(tpl.code);
                    setOutput('');
                    setError('');
                  }}
                  className="px-3 py-1.5 bg-slate-50 hover:bg-indigo-50 hover:text-indigo-955 border-2 border-slate-900 rounded-lg text-xs font-black uppercase tracking-wider text-slate-800 shadow-[1.5px_1.5px_0px_0px_#000] active:translate-x-[0.5px] active:translate-y-[0.5px] active:shadow-none transition-all cursor-pointer"
                >
                  {tpl.name}
                </button>
              ))}
            </div>
          </div>

          {/* Code Editor Panel */}
          <div className="bg-gray-950 border-2 border-slate-900 rounded-2xl overflow-hidden shadow-[4px_4px_0px_0px_#000] flex-1 flex flex-col min-h-[400px]">
            <div className="bg-gray-900 border-b-2 border-slate-900 px-6 py-4 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 border border-slate-950"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-500 border border-slate-950"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 border border-slate-950"></span>
                </div>
                <span className="text-[10px] font-black uppercase tracking-wider text-slate-400 font-mono ml-2">sandbox.py</span>
              </div>
              <span className="text-[10px] text-indigo-400 font-mono font-bold uppercase tracking-wider">Indented Block Guard Active</span>
            </div>

            {/* Code Textarea Area */}
            <div className="flex-1 p-6 relative bg-gray-950/95">
              <textarea
                id="playground-editor-textarea"
                value={code}
                onChange={(e) => setCode(e.target.value)}
                className="w-full h-full bg-transparent text-emerald-400 font-mono text-xs md:text-sm font-bold leading-relaxed focus:outline-none resize-none absolute inset-0 p-6 overflow-auto"
                spellCheck="false"
                placeholder="# Write your custom Python code here..."
              />
            </div>

            {/* Editor Action footer */}
            <div className="bg-gray-900 border-t-2 border-slate-900 px-6 py-4 flex justify-between items-center shrink-0">
              <button
                id="playground-reset-btn"
                onClick={handleReset}
                className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white font-black uppercase tracking-wider transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Reset Draft</span>
              </button>

              <button
                id="playground-run-btn"
                onClick={handleRun}
                disabled={isRunning}
                className="flex items-center gap-2 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-800 text-white font-black rounded-lg text-xs uppercase tracking-wider border-2 border-slate-950 shadow-[2px_2px_0px_0px_#000] active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>{isRunning ? 'Compiling...' : 'Run Code'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Console terminal outputs */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-white border-2 border-slate-900 rounded-2xl p-5 shadow-[4px_4px_0px_0px_#000] space-y-4">
            <div className="flex items-center gap-2 text-indigo-700">
              <Lightbulb className="w-5 h-5" />
              <h4 className="font-display font-black text-[10px] tracking-wider uppercase text-slate-950">Supported Commands</h4>
            </div>
            <ul className="text-[11px] text-slate-700 space-y-2 list-disc pl-5 leading-relaxed font-sans font-bold uppercase tracking-wide">
              <li>Variables assignment: <code className="font-mono text-[10px] bg-indigo-50 text-indigo-950 px-1.5 py-0.5 rounded border border-indigo-200">x = 10</code></li>
              <li>Lists: <code className="font-mono text-[10px] bg-indigo-50 text-indigo-950 px-1.5 py-0.5 rounded border border-indigo-200">fruits = ["apple", "grape"]</code></li>
              <li>For Loops: <code className="font-mono text-[10px] bg-indigo-50 text-indigo-950 px-1.5 py-0.5 rounded border border-indigo-200">for i in range(1, 5, 2):</code></li>
              <li>While Loops: <code className="font-mono text-[10px] bg-indigo-50 text-indigo-950 px-1.5 py-0.5 rounded border border-indigo-200">while x &gt; 0:</code></li>
              <li>Loops Controls: <code className="font-mono text-[10px] bg-indigo-50 text-indigo-950 px-1.5 py-0.5 rounded border border-indigo-200">break</code>, <code className="font-mono text-[10px] bg-indigo-50 text-indigo-950 px-1.5 py-0.5 rounded border border-indigo-200">continue</code>, <code className="font-mono text-[10px] bg-indigo-50 text-indigo-950 px-1.5 py-0.5 rounded border border-indigo-200">pass</code></li>
              <li>Decisions: <code className="font-mono text-[10px] bg-indigo-50 text-indigo-950 px-1.5 py-0.5 rounded border border-indigo-200">if</code>, <code className="font-mono text-[10px] bg-indigo-50 text-indigo-950 px-1.5 py-0.5 rounded border border-indigo-200">elif</code>, <code className="font-mono text-[10px] bg-indigo-50 text-indigo-950 px-1.5 py-0.5 rounded border border-indigo-200">else:</code></li>
              <li>Output printing: <code className="font-mono text-[10px] bg-indigo-50 text-indigo-950 px-1.5 py-0.5 rounded border border-indigo-200">print("Result:", total)</code></li>
            </ul>
          </div>

          {/* Running Terminal Console */}
          <div className="bg-gray-950 border-2 border-slate-900 rounded-2xl p-6 shadow-[4px_4px_0px_0px_#000] flex-1 flex flex-col min-h-[300px]">
            <div className="flex items-center justify-between pb-4 border-b-2 border-slate-900 mb-4 shrink-0">
              <div className="flex items-center gap-2">
                <Terminal className="w-4.5 h-4.5 text-gray-500" />
                <h3 className="font-display font-black text-sm uppercase tracking-wider text-slate-400">Standard Output Terminal</h3>
              </div>
              <button
                id="playground-clear-console-btn"
                onClick={handleClearOutput}
                className="text-gray-500 hover:text-white transition-colors p-1 cursor-pointer"
                title="Clear terminal"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Terminal screen */}
            <div className="flex-1 bg-black/40 rounded-xl p-5 font-mono text-xs overflow-y-auto space-y-2 text-emerald-400">
              {error ? (
                <div className="text-red-400 leading-relaxed whitespace-pre-wrap bg-red-950/25 p-3 border-2 border-red-900/40 rounded-xl font-bold">
                  🚨 <strong>CompileError:</strong> {error}
                </div>
              ) : output ? (
                <div className="whitespace-pre-wrap font-semibold leading-relaxed">{output}</div>
              ) : (
                <div className="text-slate-600 italic text-center py-12 font-bold uppercase tracking-wide text-[10px]">
                  No output yet. Write loops in python and click "Run Code" above.
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
