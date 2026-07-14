import { Exercise } from '../types';

export const PRACTICE_EXERCISES: Exercise[] = [
  {
    id: 'mc-1',
    type: 'multiple-choice',
    difficulty: 'Beginner',
    title: 'Understanding range() Stop Bounds',
    prompt: 'What numbers will the function `range(1, 5)` generate when used in a loop?',
    options: [
      '1, 2, 3, 4, 5',
      '1, 2, 3, 4',
      '0, 1, 2, 3, 4',
      '2, 3, 4, 5'
    ],
    correctOptionIndex: 1,
    hint: 'Python range() starts at the first number (inclusive) and stops BEFORE the second number (exclusive).'
  },
  {
    id: 'mc-2',
    type: 'multiple-choice',
    difficulty: 'Beginner',
    title: 'Detecting Loop Variables',
    prompt: 'In the code `for char in "python": print(char)`, what is the loop variable, and how many times does the loop repeat?',
    options: [
      'The loop variable is "python" and it runs 1 time.',
      'The loop variable is "char" and it runs 1 time.',
      'The loop variable is "char" and it runs 6 times.',
      'The loop variable is "python" and it runs 6 times.'
    ],
    correctOptionIndex: 2,
    hint: 'The loop variable is defined right after the "for" keyword. It takes on each character in the string "python", one by one.'
  },
  {
    id: 'mc-3',
    type: 'multiple-choice',
    difficulty: 'Intermediate',
    title: 'Infinite While Loop Triggers',
    prompt: 'Which of the following code blocks will create an infinite loop that never terminates?',
    options: [
      `x = 5
while x > 0:
    x -= 1`,
      `x = 0
while x < 5:
    print(x)
    x += 1`,
      `x = 10
while x > 5:
    print(x)
    # no update to x`,
      `x = 1
while x == 0:
    print("Zero")`
    ],
    correctOptionIndex: 2,
    hint: 'If x starts at 10 and stays 10, the condition `x > 5` remains True forever.'
  },
  {
    id: 'mc-4',
    type: 'multiple-choice',
    difficulty: 'Intermediate',
    title: 'Loop Break vs Continue Behavior',
    prompt: 'What is the output of the following loop?\n\n```python\nfor i in range(1, 6):\n    if i == 3:\n        continue\n    if i == 5:\n        break\n    print(i, end=" ")\n```',
    options: [
      '1 2 4',
      '1 2 4 5',
      '1 2',
      '1 2 3 4'
    ],
    correctOptionIndex: 0,
    hint: '`continue` skips 3, and `break` stops the loop completely when it hits 5, preventing it from printing 5.'
  },
  {
    id: 'fill-1',
    type: 'fill-in-the-blank',
    difficulty: 'Beginner',
    title: 'Summing Elements in a Range',
    prompt: 'Fill in the blanks to complete this Python script that sums up the numbers from 1 to 5 (inclusive).',
    codeTemplate: `total = 0
for i in __BLANK1__:
    total += __BLANK2__
print(total)`,
    blanksCount: 2,
    correctBlanks: ['range(1, 6)', 'i'],
    hint: 'Remember that range(start, stop) excludes the stop value. We are summing up the values of the loop variable.'
  },
  {
    id: 'fill-2',
    type: 'fill-in-the-blank',
    difficulty: 'Intermediate',
    title: 'Skipping Even Numbers',
    prompt: 'Fill in the blanks to print only the odd numbers in the range 1 to 6. If the number is even, skip printing.',
    codeTemplate: `for x in range(1, 7):
    if x % 2 == 0:
        __BLANK1__
    print("Odd:", __BLANK2__)`,
    blanksCount: 2,
    correctBlanks: ['continue', 'x'],
    hint: 'We use the keyword that skips the rest of the loop block and starts the next iteration, and we want to print the current variable.'
  },
  {
    id: 'challenge-even',
    type: 'coding-challenge',
    difficulty: 'Beginner',
    title: 'Challenge 1: Print Even Numbers',
    prompt: 'Write a `for` loop that prints all even numbers from 2 to 10 (inclusive) using the `range()` function. Print each number on a new line.',
    starterCode: `# Write a for loop to print even numbers from 2 to 10
# (2, 4, 6, 8, 10)
for `,
    solutionCode: `for i in range(2, 11, 2):
    print(i)`,
    testCases: [
      {
        expectedOutput: '2\n4\n6\n8\n10',
        description: 'Verify even numbers from 2 to 10 printed on new lines'
      }
    ],
    hint: 'Use range(start, stop, step) with start=2, stop=11 (since stop is exclusive), and step=2.'
  },
  {
    id: 'challenge-factorial',
    type: 'coding-challenge',
    difficulty: 'Intermediate',
    title: 'Challenge 2: Compute Factorial',
    prompt: 'Write a `while` loop that calculates the factorial of `n = 5` and prints the final result. Factorial of 5 is 5 * 4 * 3 * 2 * 1 = 120.',
    starterCode: `n = 5
factorial = 1

# Write a while loop to multiply factorial by n, and decrement n
while n > 0:
    

print(factorial)`,
    solutionCode: `n = 5
factorial = 1
while n > 0:
    factorial *= n
    n -= 1
print(factorial)`,
    testCases: [
      {
        expectedOutput: '120',
        description: 'Calculate 5! = 120'
      }
    ],
    hint: 'Inside your while loop, multiply factorial by n, and don\'t forget to decrement n so the loop eventually ends!'
  },
  {
    id: 'challenge-break-prices',
    type: 'coding-challenge',
    difficulty: 'Advanced',
    title: 'Challenge 3: Smart Checkout Sum',
    prompt: 'Iterate through the list of `prices = [10, 25, 4, 85, 12]`. Calculate their sum under a budget limit: if the cumulative sum exceeds 100, STOP adding immediately using `break` and print the message "Budget exceeded: " followed by the sum. Otherwise, print the final sum.',
    starterCode: `prices = [10, 25, 4, 85, 12]
total = 0

for price in prices:
    total += price
    # Add your condition to break if total exceeds 100
    

print(total)`,
    solutionCode: `prices = [10, 25, 4, 85, 12]
total = 0
for price in prices:
    total += price
    if total > 100:
        print("Budget exceeded:")
        break
print(total)`,
    testCases: [
      {
        expectedOutput: 'Budget exceeded:\n124',
        description: 'Loop adds 10, 25, 4, and 85 to reach 124, triggering the limit of 100, prints the warning and breaks.'
      }
    ],
    hint: 'Check if total > 100. If so, print "Budget exceeded:" and call break.'
  }
];
