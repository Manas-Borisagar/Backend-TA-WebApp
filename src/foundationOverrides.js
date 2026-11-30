export const foundationOverrides = {
  1: {
    summary: 'Start with JavaScript output, variables, arrays, functions, decisions, loops, browser events, and form checks.',
    lesson: 'JavaScript runs inside a web page or a JavaScript runtime. In a page, a script can write to the document, respond to a click, or read a form field. To learn each task, trace three steps: what value comes in, what your code does with it, and where the result appears. A function should do one small job and return a value when another part of the program needs it.',
    why: 'These basics power button behavior, client-side form feedback, and data changes in real web applications. Browser validation gives quick feedback; a server must validate again before saving data.',
    code: 'console.log("Hello World");\ndocument.write("Hello World");\nalert("Hello World");',
    language: 'JavaScript · Browser',
    topic: 'Output, values, functions, browser events, validation',
    real: 'JavaScript connects user actions to page behavior.',
    teach: 'For every example, ask: where does the value come from, where does the result go, and what changes if the input is empty?',
    exercises: [
      'Display Hello World using console.log(), document.write(), and alert().',
      'Show how to include JavaScript in HTML with embedded and external scripts.',
      'Create a variable and print its value.',
      'Create an array of five student names and display every element.',
      'Write a function that accepts two numbers and returns their sum.',
      'Check whether a number is odd or even using if-else.',
      'Print numbers 1–10 with both for and while loops.',
      'Use alert(), prompt(), and confirm() to ask for a name and show a welcome message.',
      'Create a student object with name, age, and enrollment number; display its properties.',
      'Change a heading and the page background when a button is clicked.',
      'Handle a mouse click and a keyboard event on an HTML element.',
      'Validate a name and mobile number with simple conditions and a regular expression.',
      'Pass a callback function to another function and invoke it.'
    ],
    hints: [
      'Open the browser console to see console.log(). document.write() writes into the page while it is being parsed; alert() opens a dialog. Use each only to compare output destinations.',
      'Place a script block in the page for embedded code; put the same JavaScript in a .js file and reference it with a script src attribute for external code.',
      'Use let score = 10; then console.log(score). The variable name identifies a value you can reuse.',
      'Create a five-name array, then use for...of or forEach() to display each name.',
      'Define function add(a, b) { return a + b; } and call add(3, 4). Keep output separate from the function.',
      'Use number % 2 === 0 for even; otherwise the number is odd. The remainder operator checks divisibility.',
      'A for loop groups initialization, condition, and update. A while loop repeats while its condition stays true; increment inside the loop.',
      'Read the name with prompt(), show confirm() and branch on its true/false result, then display a welcome with alert(). Handle Cancel as well.',
      'Create a student object with name, age, and enrollmentNumber fields, then read each property by dot notation.',
      'Give the button an id. On click, set heading.textContent and document.body.style.backgroundColor.',
      'Add click and keydown listeners with addEventListener(). For keyboard events, focus the element and inspect event.key.',
      'Trim the name and check it is not empty. For a 10-digit mobile number, test /^[0-9]{10}$/; formats vary by country.',
      'Write function runTask(callback) { callback(); } and call it with a named function. A callback is a function passed as a value.'
    ]
  },
  2: {
    summary: 'Practice ES6 features that make everyday JavaScript easier to read, pass data, and transform arrays.',
    lesson: 'ES6 added clearer ways to declare variables, write small functions, combine strings and arrays, and extract values from objects. Learn each feature by comparing its behavior and choosing the syntax that makes the data flow easiest to follow. const prevents rebinding a variable; it does not freeze an array or object.',
    why: 'These are everyday tools used in React components, Node services, and browser code. Understanding the behavior matters more than memorizing punctuation.',
    code: 'const first = "Asha";\nlet count = 1;\ncount = count + 1;\nconsole.log(first, count);',
    language: 'JavaScript',
    topic: 'Scope, functions, strings, arrays, objects',
    real: 'Modern JavaScript syntax makes data transformation more direct.',
    teach: 'Show one input and trace how each feature changes it. Ask students to explain the result in words before moving to the next syntax feature.',
    exercises: [
      'Compare var, let, and const with simple examples.',
      'Use an arrow function that accepts two numbers and returns their sum.',
      'Use a template literal to show a student name, age, and branch in one sentence.',
      'Extract values from an array and properties from an object with destructuring.',
      'Copy an array with spread and combine two arrays.',
      'Use a rest parameter to accept and display several numbers.',
      'Use a default name when a function is called without an argument.',
      'Use for...in to display each property name and value in a student object.',
      'Use for...of to display each name in a student array.',
      'Demonstrate forEach() and map() with numbers.',
      'Use filter() and find() with student marks.'
    ],
    hints: [
      'Try the same variable inside a block with var, let, and const. Explain function scope versus block scope, reassignment, and that const objects can still be edited.',
      'Write const add = (a, b) => a + b; then call add(2, 3). The expression after the arrow is returned automatically.',
      'Use a backtick-delimited string with dollar-brace expressions for the student name, age, and branch.',
      'Use const [first, second] = names and const { name, age } = student. Match each variable to its source value.',
      'Use const copy = [...firstArray] and const combined = [...firstArray, ...secondArray]. Spread makes a shallow copy.',
      'Define function showNumbers(...numbers); the rest parameter collects all arguments into an array.',
      'Use function greet(name = "Guest"). The default applies when the argument is omitted or undefined.',
      'Use for (const key in student), then print key and student[key]. This iterates enumerable property keys.',
      'Use for (const name of names) to iterate values in an array.',
      'forEach() performs an action for each item; map() returns a new array, such as marks.map(mark => mark + 5).',
      'filter() returns all matching students; find() returns only the first match or undefined. Try a condition such as mark >= 50.'
    ]
  }
};
