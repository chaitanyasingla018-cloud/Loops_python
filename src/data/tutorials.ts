import { Chapter } from '../types';

export const TUTORIAL_CHAPTERS: Chapter[] = [
  {
    id: 'intro',
    title: '1. Introduction to Iteration',
    description: 'Learn why programs need loops, the concept of iteration, and how loops save time and lines of code.',
    topics: [
      {
        id: 'what-is-a-loop',
        title: 'What is a Loop?',
        summary: 'A loop is a programming construct that repeats a block of code as long as a specified condition is met or for a set number of times.',
        markdownContent: `
In programming, we often need to repeat a specific action multiple times. 

For example, if you wanted to print the word **"Hello"** five times, you could write:
\`\`\`python
print("Hello")
print("Hello")
print("Hello")
print("Hello")
print("Hello")
\`\`\`

But what if you wanted to print it **1,000 times**? Copying and pasting that line would be exhausting and make your code unreadable.

This is where **loops** come in. Loops allow you to write the instruction *once* and tell Python to repeat it as many times as you need.

### The Two Types of Loops in Python:
1. **\`for\` Loop**: Used when you know in advance how many times you want to repeat a block of code (e.g., repeating 10 times, or once for each item in a list).
2. **\`while\` Loop**: Used when you want to repeat a block of code until a certain condition changes (e.g., keep asking for a password *until* the user enters the correct one).
`,
        exampleCode: `for i in range(5):
    print("Hello")`,
        exampleExplanation: 'This compact 2-line code replaces 5 separate print statements, printing "Hello" exactly 5 times. The variable `i` keeps track of the current iteration (from 0 to 4).'
      }
    ]
  },
  {
    id: 'for-loops',
    title: '2. The For Loop & Range()',
    description: 'Master Python For Loops, traversing sequences like lists or strings, and generating custom numerical sequences using range().',
    topics: [
      {
        id: 'for-basics',
        title: 'Basic For Loop Syntax',
        summary: 'A For Loop iterates over a sequence (such as a list, tuple, dictionary, set, or string) and executes code for each item.',
        markdownContent: `
The **\`for\` loop** in Python is extremely readable. It reads almost like plain English: "For each item in this collection, do this action."

### Syntax:
\`\`\`python
for item in sequence:
    # Code to run for each item
\`\`\`

Note the **colon (\`:\`)** at the end of the \`for\` line and the **indentation (usually 4 spaces)** of the code block underneath. In Python, indentation defines the body of the loop!

### Looping Over Collections:
You can loop through lists, strings, or even dictionaries! Let's see list iteration:
\`\`\`python
fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print("I love", fruit)
\`\`\`
`,
        exampleCode: `fruits = ["apple", "banana", "cherry"]
for fruit in fruits:
    print("I love " + fruit)`,
        exampleExplanation: 'The loop variable `fruit` automatically takes the value of each element in the `fruits` list, one by one, executing the indented print block for each.'
      },
      {
        id: 'range-function',
        title: 'The range() Function',
        summary: 'The range() function returns a sequence of numbers, starting from 0 by default, incrementing by 1 (by default), and stops before a specified number.',
        markdownContent: `
To loop a specific number of times, Python uses the **\`range()\`** function. It is incredibly powerful and supports up to three arguments:

### 1. \`range(stop)\`
Starts at \`0\` and increments by \`1\`, stopping **before** the \`stop\` value.
* \`range(5)\` produces: \`0, 1, 2, 3, 4\`

### 2. \`range(start, stop)\`
Starts at \`start\` and increments by \`1\`, stopping **before** \`stop\`.
* \`range(2, 6)\` produces: \`2, 3, 4, 5\`

### 3. \`range(start, stop, step)\`
Starts at \`start\`, increments by \`step\`, stopping **before** \`stop\`.
* \`range(1, 10, 2)\` produces: \`1, 3, 5, 7, 9\` (perfect for odd numbers!)
* \`range(10, 0, -2)\` produces: \`10, 8, 6, 4, 2\` (counting down!)
`,
        exampleCode: `for i in range(1, 10, 2):
    print("Number:", i)`,
        exampleExplanation: 'This loop starts at 1, increments by 2 on each step, and stops before reaching 10. Adjust the sliders below to see how start, stop, and step parameters shape the loop!',
        interactiveProps: {
          variableName: 'step',
          label: 'Step Value',
          min: 1,
          max: 4,
          defaultValue: 2,
          codeTemplate: (step) => `for i in range(1, 10, ${step}):\n    print("Number:", i)`,
          outputTemplate: (step) => {
            const arr = [];
            for (let i = 1; i < 10; i += step) {
              arr.push(`Number: ${i}`);
            }
            return arr.join('\n');
          }
        }
      }
    ]
  },
  {
    id: 'while-loops',
    title: '3. The While Loop & Conditionals',
    description: 'Understand how While Loops run indefinitely based on boolean conditions, and learn how to avoid the dangerous infinite loop trap.',
    topics: [
      {
        id: 'while-basics',
        title: 'While Loop Basics',
        summary: 'A While Loop executes a block of code as long as a specified conditional statement remains True.',
        markdownContent: `
Unlike a \`for\` loop which iterates over a fixed sequence, a **\`while\` loop** acts like an active guard. It evaluates a conditional statement. If the statement is **True**, it runs the loop body. Then, it checks the condition again.

### Syntax:
\`\`\`python
while condition:
    # Code to repeat
\`\`\`

### Example of counting up:
\`\`\`python
count = 1
while count <= 5:
    print("Count is", count)
    count = count + 1  # Crucial! Increment the counter
\`\`\`

### The Danger: Infinite Loops!
If the condition of a \`while\` loop never becomes \`False\`, the loop will run **forever**, freezing your program and consuming 100% of your computer's CPU. 
Always ensure that the loop body contains code that eventually makes the condition evaluate to \`False\` (like incrementing a counter or checking user inputs)!
`,
        exampleCode: `count = 1
while count <= 5:
    print("Count is", count)
    count += 1`,
        exampleExplanation: 'At the start of each iteration, Python checks if `count <= 5`. Inside the loop, `count` increases by 1. Once `count` becomes 6, the condition is False, and the loop terminates.'
      }
    ]
  },
  {
    id: 'loop-control',
    title: '4. Loop Control: Break & Continue',
    description: 'Take full control of loop execution using Break to escape loops early, Continue to skip iterations, and Pass as a placeholder.',
    topics: [
      {
        id: 'break-statement',
        title: 'The break Statement',
        summary: 'The break statement immediately terminates the current loop, transferring program control to the next statement outside the loop.',
        markdownContent: `
Sometimes, you need to exit a loop early before its natural completion. The **\`break\`** statement lets you stop the loop immediately.

It is commonly used inside an \`if\` statement to stop looping when a specific criteria is met.

### Example: Searching for a specific number
Imagine searching a list of numbers. Once you find what you need, there is no reason to waste computer power checking the rest!

\`\`\`python
numbers = [1, 5, 8, 12, 15, 22]
for num in numbers:
    if num > 10:
        print("Found first number greater than 10:", num)
        break  # Stops the loop immediately!
\`\`\`
`,
        exampleCode: `for num in [1, 5, 8, 12, 15, 22]:
    if num > 10:
        print("Found:", num)
        break`,
        exampleExplanation: 'The loop inspects 1, 5, and 8. When it hits 12, the condition `num > 10` is True, it prints "Found: 12", executes `break`, and terminates. 15 and 22 are never inspected!'
      },
      {
        id: 'continue-statement',
        title: 'The continue Statement',
        summary: 'The continue statement skips the remaining code inside the current loop iteration and jumps directly to the next iteration.',
        markdownContent: `
The **\`continue\`** statement is the counterpart to \`break\`. Instead of stopping the entire loop, it skips the *rest of the current step* and jumps straight to the next round of the loop.

This is perfect when you want to filter out certain items but keep processing the rest of the collection.

### Example: Printing only odd numbers
\`\`\`python
for num in range(1, 6):
    if num % 2 == 0:
        continue  # Skip even numbers!
    print("Odd number:", num)
\`\`\`
`,
        exampleCode: `for num in range(1, 6):
    if num % 2 == 0:
        continue
    print("Odd:", num)`,
        exampleExplanation: 'When `num` is 2 or 4, `num % 2 == 0` is True, so `continue` runs. Python immediately jumps back to the top of the loop for the next number, skipping the print statement below.'
      }
    ]
  },
  {
    id: 'nested-loops',
    title: '5. Nested Loops & Patterns',
    description: 'Learn how to write loops inside other loops, commonly used for working with multi-dimensional data grid layouts and visual patterns.',
    topics: [
      {
        id: 'nested-basics',
        title: 'Nested Loop Structure',
        summary: 'A nested loop is a loop inside the body of another loop. The inner loop executes fully for every single iteration of the outer loop.',
        markdownContent: `
In Python, you can put loops inside of loops! This is known as **nesting**.

### How Nested Loops Behave:
* The **outer loop** starts.
* For its first iteration, the **inner loop** begins and runs to completion (all of its steps).
* The **outer loop** moves to its second iteration.
* The **inner loop** begins again and runs to completion.
* This repeats until the outer loop completes.

### Syntax:
\`\`\`python
for x in outer_sequence:
    for y in inner_sequence:
        # Code that runs for every combination of x and y
\`\`\`

### Multi-Dimensional Grids:
Nested loops are excellent for processing rows and columns (like pixels on a screen, chess boards, or tables of data).
`,
        exampleCode: `for row in range(3):
    for col in range(2):
        print(f"Row {row}, Col {col}")`,
        exampleExplanation: 'Notice that for each of the 3 rows (0, 1, 2), the column loop runs completely for Col 0 and Col 1. The inner block executes a total of 3 × 2 = 6 times.'
      }
    ]
  }
];
