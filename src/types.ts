export enum AppSection {
  Learn = 'learn',
  Visualizer = 'visualizer',
  Practice = 'practice',
  Playground = 'playground'
}

export interface Topic {
  id: string;
  title: string;
  summary: string;
  markdownContent: string;
  exampleCode: string;
  exampleExplanation: string;
  interactiveProps?: {
    variableName: string;
    label: string;
    min: number;
    max: number;
    defaultValue: number;
    codeTemplate: (val: number) => string;
    outputTemplate: (val: number) => string;
  };
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  topics: Topic[];
}

export interface VariableState {
  [key: string]: string | number | boolean | number[] | string[];
}

export interface VisualizerStep {
  lineIndex: number; // 0-indexed line number in the code array
  variables: VariableState;
  explanation: string;
  output: string[];
}

export interface VisualizerExample {
  id: string;
  name: string;
  description: string;
  codeLines: string[];
  initialVariables: VariableState;
  steps: VisualizerStep[];
}

export type ExerciseType = 'multiple-choice' | 'fill-in-the-blank' | 'coding-challenge';

export interface ExerciseTestCase {
  input?: string;
  expectedOutput: string;
  description: string;
}

export interface Exercise {
  id: string;
  type: ExerciseType;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  title: string;
  prompt: string;
  hint: string;
  // For multiple-choice
  options?: string[];
  correctOptionIndex?: number;
  // For fill-in-the-blank
  codeTemplate?: string; // e.g. "for i in __BLANK1__:\n    if i % 2 == 0:\n        __BLANK2__"
  blanksCount?: number;
  correctBlanks?: string[]; // e.g. ["range(10)", "continue"]
  // For coding-challenge
  starterCode?: string;
  testCases?: ExerciseTestCase[];
  solutionCode?: string;
}

export interface UserStats {
  completedChapters: string[];
  completedExercises: string[];
  exerciseAttempts: { [exerciseId: string]: number };
  score: number;
}
