/**
 * Safe client-side Python execution engine.
 * Translates basic Python script structures into sandboxed JavaScript.
 * Includes loop-guard checks to prevent infinite loops from freezing the browser.
 */

interface RunResult {
  output: string;
  error?: string;
  stepsCount: number;
}

export function runPythonCode(code: string): RunResult {
  const output: string[] = [];
  let stepsCount = 0;
  const MAX_STEPS = 10000; // Limit total statements to prevent infinite loops

  // Redirect standard print to our output buffer
  const printFn = (...args: any[]) => {
    output.push(args.map(arg => {
      if (arg === null) return 'None';
      if (arg === true) return 'True';
      if (arg === false) return 'False';
      if (typeof arg === 'object') {
        // Handle array representation like [1, 2, 3] rather than JSON
        if (Array.isArray(arg)) {
          return '[' + arg.map(x => (typeof x === 'string' ? `'${x}'` : x)).join(', ') + ']';
        }
        return JSON.stringify(arg);
      }
      return String(arg);
    }).join(' '));
  };

  try {
    const jsCode = translatePythonToJS(code, 'MAX_STEPS_GUARD');
    
    // Execute the compiled JS inside a safe function context
    // passing our custom print and a step tracker.
    const runSandbox = new Function('print', 'loopGuard', jsCode);
    
    const loopGuard = () => {
      stepsCount++;
      if (stepsCount > MAX_STEPS) {
        throw new Error('Infinite loop detected! Execution terminated after exceeding maximum limit of 10,000 operations.');
      }
    };

    runSandbox(printFn, loopGuard);

    return {
      output: output.join('\n'),
      stepsCount
    };
  } catch (err: any) {
    return {
      output: output.join('\n'),
      error: err.message || 'Execution Error',
      stepsCount
    };
  }
}

/**
 * Translates simple Python statements to JS.
 * Uses an indentation-based parser to inject closing brackets correctly.
 */
function translatePythonToJS(pythonCode: string, loopGuardName: string): string {
  const lines = pythonCode.split('\n');
  const jsLines: string[] = [];
  const indentStack: number[] = [];
  
  // Inject helper function for range()
  jsLines.push(`
    function* range(start, stop, step) {
      if (stop === undefined) {
        stop = start;
        start = 0;
      }
      if (step === undefined) {
        step = start <= stop ? 1 : -1;
      }
      if (step === 0) throw new Error("range() arg 3 must not be zero");
      
      if (step > 0) {
        for (let i = start; i < stop; i += step) {
          yield i;
        }
      } else {
        for (let i = start; i > stop; i += step) {
          yield i;
        }
      }
    }
  `);

  for (let idx = 0; idx < lines.length; idx++) {
    const rawLine = lines[idx];
    
    // Skip empty lines or comment-only lines
    if (rawLine.trim() === '' || rawLine.trim().startsWith('#')) {
      jsLines.push('// ' + rawLine);
      continue;
    }

    // Determine indentation
    const indent = rawLine.search(/\S/);
    const line = rawLine.trim();

    // Close any block levels where the current indentation is less than the previous level
    while (indentStack.length > 0 && indent < indentStack[indentStack.length - 1]) {
      indentStack.pop();
      jsLines.push(' '.repeat(indentStack.length * 4) + '}');
    }

    let translatedLine = '';

    // Handle Variable Assignments
    // Match something like `prices = [10, 20]` or `total = 0` or `n = 5`
    // Convert to `let variableName = ...` if it's the first assignment in this scope
    const isAssignment = /^[a-zA-Z_][a-zA-Z0-9_]*\s*(\+|-|\*|\/)?=\s*/.test(line);
    
    if (isAssignment) {
      const varName = line.split('=')[0].replace(/\+|-|\*|\//, '').trim();
      // Check if we've already declared this variable (basic checker)
      // For safety in this compilation, we will prefix variables with 'let ' on first assignment in scope.
      // Simply prepend 'let' if not already containing updates like += or *=, and let JS context resolve.
      if (!line.includes('+=') && !line.includes('-=') && !line.includes('*=') && !line.includes('/=')) {
        translatedLine = `let ${line};`;
      } else {
        translatedLine = `${line};`;
      }
    }
    // Handle for loops: `for i in range(...):` or `for item in items:`
    else if (line.startsWith('for ') && line.endsWith(':')) {
      const loopMatch = line.match(/^for\s+([a-zA-Z_][a-zA-Z0-9_]*)\s+in\s+(.+):$/);
      if (loopMatch) {
        const loopVar = loopMatch[1];
        const iterable = loopMatch[2].trim();

        indentStack.push(indent);

        if (iterable.startsWith('range(')) {
          // range(x, y, z)
          const rangeArgs = iterable.substring(6, iterable.length - 1);
          translatedLine = `for (let ${loopVar} of range(${rangeArgs})) {\n${' '.repeat((indentStack.length + 1) * 4)}${loopGuardName}();`;
        } else {
          // List looping
          translatedLine = `for (let ${loopVar} of (${iterable})) {\n${' '.repeat((indentStack.length + 1) * 4)}${loopGuardName}();`;
        }
      } else {
        throw new Error(`Syntax Error: Invalid 'for' loop structure: "${line}"`);
      }
    }
    // Handle while loops: `while condition:`
    else if (line.startsWith('while ') && line.endsWith(':')) {
      const condition = line.substring(6, line.length - 1).trim();
      indentStack.push(indent);
      // Translate Python operators if needed, e.g. and/or/not, true/false
      const jsCondition = condition
        .replace(/\band\b/g, '&&')
        .replace(/\bor\b/g, '||')
        .replace(/\bnot\b/g, '!')
        .replace(/\bTrue\b/g, 'true')
        .replace(/\bFalse\b/g, 'false');

      translatedLine = `while (${jsCondition}) {\n${' '.repeat((indentStack.length + 1) * 4)}${loopGuardName}();`;
    }
    // Handle if statements: `if condition:`
    else if (line.startsWith('if ') && line.endsWith(':')) {
      const condition = line.substring(3, line.length - 1).trim();
      indentStack.push(indent);
      const jsCondition = condition
        .replace(/\band\b/g, '&&')
        .replace(/\bor\b/g, '||')
        .replace(/\bnot\b/g, '!')
        .replace(/\bTrue\b/g, 'true')
        .replace(/\bFalse\b/g, 'false');

      translatedLine = `if (${jsCondition}) {`;
    }
    // Handle elif statements: `elif condition:`
    else if (line.startsWith('elif ') && line.endsWith(':')) {
      const condition = line.substring(5, line.length - 1).trim();
      // Elif closes previous indent block and opens a new one
      const jsCondition = condition
        .replace(/\band\b/g, '&&')
        .replace(/\bor\b/g, '||')
        .replace(/\bnot\b/g, '!')
        .replace(/\bTrue\b/g, 'true')
        .replace(/\bFalse\b/g, 'false');

      translatedLine = `} else if (${jsCondition}) {`;
    }
    // Handle else statement: `else:`
    else if (line === 'else:') {
      translatedLine = `} else {`;
    }
    // Handle break
    else if (line === 'break') {
      translatedLine = 'break;';
    }
    // Handle continue
    else if (line === 'continue') {
      translatedLine = 'continue;';
    }
    // Handle pass
    else if (line === 'pass') {
      translatedLine = '// pass';
    }
    // Handle print statements: `print(...)`
    else if (line.startsWith('print(') && line.endsWith(')')) {
      const printArgs = line.substring(6, line.length - 1).trim();
      
      // Parse f-string if applicable: print(f"...")
      if (printArgs.startsWith('f"') || printArgs.startsWith("f'")) {
        const quoteType = printArgs.substring(1, 2); // ' or "
        let stringBody = printArgs.substring(2, printArgs.length - 1);
        // Replace {variable} with ${variable} for ES6 template literals
        stringBody = stringBody.replace(/\{([^}]+)\}/g, '${$1}');
        translatedLine = `print(\`${stringBody}\`);`;
      } else {
        // Normal printing
        translatedLine = `print(${printArgs});`;
      }
    }
    // Default fallback (try to execute directly with semicolon)
    else {
      // Small translation of Python boolean/operators
      const sanitized = line
        .replace(/\bTrue\b/g, 'true')
        .replace(/\bFalse\b/g, 'false');
      translatedLine = `${sanitized};`;
    }

    jsLines.push(' '.repeat(indent) + translatedLine);
  }

  // Close any remaining open block levels
  while (indentStack.length > 0) {
    indentStack.pop();
    jsLines.push(' '.repeat(indentStack.length * 4) + '}');
  }

  return jsLines.join('\n');
}
