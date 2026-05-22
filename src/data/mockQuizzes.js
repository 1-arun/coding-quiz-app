export const categories = ['JavaScript', 'TypeScript', 'Python', 'Go Lang'];
export const difficulties = ['Beginner', 'Intermediate', 'Advanced'];

export const quizzes = [
  // ─── JavaScript ───────────────────────────────────────────────────────────
  {
    id: 'js-beginner-1',
    title: 'JS Fundamentals',
    category: 'JavaScript',
    difficulty: 'Beginner',
    questions: [
      {
        id: 1,
        question: 'Which keyword is used to declare a variable in JavaScript that cannot be reassigned?',
        options: ['var', 'let', 'const', 'static'],
        answer: 2,
      },
      {
        id: 2,
        question: 'What does `typeof null` return?',
        options: ['null', 'undefined', 'object', 'string'],
        answer: 2,
      },
      {
        id: 3,
        question: 'Which method is used to add an element at the end of an array?',
        options: ['unshift()', 'shift()', 'push()', 'pop()'],
        answer: 2,
      },
      {
        id: 4,
        question: 'What is the output of `2 + "2"` in JavaScript?',
        options: ['4', '"22"', 'NaN', 'Error'],
        answer: 1,
      },
      {
        id: 5,
        question: 'Which symbol is used for single-line comments in JavaScript?',
        options: ['#', '//', '/* */', '--'],
        answer: 1,
      },
    ],
  },
  {
    id: 'js-intermediate-1',
    title: 'JS Closures & Scope',
    category: 'JavaScript',
    difficulty: 'Intermediate',
    questions: [
      {
        id: 1,
        question: 'What is a closure in JavaScript?',
        options: [
          'A function that has no return value',
          'A function that remembers its outer scope even after the outer function has returned',
          'A method that closes the browser window',
          'An IIFE',
        ],
        answer: 1,
      },
      {
        id: 2,
        question: 'What does the `this` keyword refer to in an arrow function?',
        options: [
          'The function itself',
          'The global object',
          'The surrounding lexical context',
          'undefined',
        ],
        answer: 2,
      },
      {
        id: 3,
        question: 'What is event delegation?',
        options: [
          'Adding event listeners to every child element',
          'Using a parent element to listen for events on its children',
          'Removing events from DOM elements',
          'Delegating events to the server',
        ],
        answer: 1,
      },
      {
        id: 4,
        question: 'What is the output of `[1,2,3].map(x => x * 2)`?',
        options: ['[1,2,3]', '[2,4,6]', '[3,6,9]', 'undefined'],
        answer: 1,
      },
      {
        id: 5,
        question: 'What is hoisting in JavaScript?',
        options: [
          'Moving code to the server',
          'JavaScript\'s behavior of moving declarations to the top of their scope',
          'Optimizing loops',
          'A CSS animation technique',
        ],
        answer: 1,
      },
      {
        id: 6,
        question: 'Which method creates a new array with elements that pass a test?',
        options: ['map()', 'reduce()', 'filter()', 'find()'],
        answer: 2,
      },
    ],
  },
  {
    id: 'js-advanced-1',
    title: 'JS Async & Promises',
    category: 'JavaScript',
    difficulty: 'Advanced',
    questions: [
      {
        id: 1,
        question: 'What does `Promise.all()` do when one promise rejects?',
        options: [
          'It resolves with partial results',
          'It immediately rejects with the reason of the first rejection',
          'It waits for all promises to settle',
          'It returns undefined',
        ],
        answer: 1,
      },
      {
        id: 2,
        question: 'What is the event loop in JavaScript?',
        options: [
          'A for loop that never ends',
          'A mechanism that handles asynchronous callbacks using a call stack and task queue',
          'A CSS animation loop',
          'A server-side loop construct',
        ],
        answer: 1,
      },
      {
        id: 3,
        question: 'What does `async/await` do?',
        options: [
          'Executes code synchronously',
          'Makes asynchronous code look and behave like synchronous code',
          'Creates a new thread',
          'Blocks the event loop',
        ],
        answer: 1,
      },
      {
        id: 4,
        question: 'What is a WeakMap in JavaScript?',
        options: [
          'A regular Map with limited memory',
          'A collection of key-value pairs where keys are weakly referenced objects',
          'A deprecated data structure',
          'A lightweight alternative to localStorage',
        ],
        answer: 1,
      },
      {
        id: 5,
        question: 'Which statement about generators is correct?',
        options: [
          'Generators run to completion when called',
          'Generators can pause execution mid-function and resume later using yield',
          'Generators are not iterable',
          'Generators replace async/await',
        ],
        answer: 1,
      },
      {
        id: 6,
        question: 'What is the Proxy object used for?',
        options: [
          'To send HTTP requests',
          'To define custom behavior for fundamental operations on an object',
          'To proxy network connections',
          'To create private class fields',
        ],
        answer: 1,
      },
      {
        id: 7,
        question: 'What does `Object.freeze()` do?',
        options: [
          'Deletes all properties of an object',
          'Prevents new properties from being added and existing ones from being modified or deleted',
          'Creates a deep copy of an object',
          'Converts an object to a string',
        ],
        answer: 1,
      },
    ],
  },

  // ─── TypeScript ────────────────────────────────────────────────────────────
  {
    id: 'ts-beginner-1',
    title: 'TS Basics',
    category: 'TypeScript',
    difficulty: 'Beginner',
    questions: [
      {
        id: 1,
        question: 'What is TypeScript?',
        options: [
          'A database language',
          'A strongly typed superset of JavaScript that compiles to plain JavaScript',
          'A CSS framework',
          'A back-end framework',
        ],
        answer: 1,
      },
      {
        id: 2,
        question: 'Which keyword is used to define an interface in TypeScript?',
        options: ['class', 'type', 'interface', 'struct'],
        answer: 2,
      },
      {
        id: 3,
        question: 'What is the `any` type in TypeScript?',
        options: [
          'A type that only accepts numbers',
          'A type that disables type checking for a variable',
          'The default return type',
          'A union type',
        ],
        answer: 1,
      },
      {
        id: 4,
        question: 'How do you define an optional property in a TypeScript interface?',
        options: [
          'Using the `optional` keyword',
          'Appending `?` after the property name',
          'Using `null` as the type',
          'Using `undefined` as the value',
        ],
        answer: 1,
      },
      {
        id: 5,
        question: 'Which command compiles a TypeScript file?',
        options: ['node file.ts', 'tsc file.ts', 'ts-run file.ts', 'compile file.ts'],
        answer: 1,
      },
    ],
  },
  {
    id: 'ts-intermediate-1',
    title: 'TS Generics & Types',
    category: 'TypeScript',
    difficulty: 'Intermediate',
    questions: [
      {
        id: 1,
        question: 'What are generics in TypeScript?',
        options: [
          'Predefined global types',
          'A way to create reusable components that work with a variety of types',
          'A shortcut for the `any` type',
          'Built-in utility functions',
        ],
        answer: 1,
      },
      {
        id: 2,
        question: 'What does the `Partial<T>` utility type do?',
        options: [
          'Makes all properties of T required',
          'Makes all properties of T optional',
          'Removes all properties of T',
          'Creates a readonly version of T',
        ],
        answer: 1,
      },
      {
        id: 3,
        question: 'What is a union type in TypeScript?',
        options: [
          'A type that can only be undefined',
          'A type that is a combination of two or more types using `|`',
          'A type created with the & operator',
          'A class that extends two interfaces',
        ],
        answer: 1,
      },
      {
        id: 4,
        question: 'What does `keyof` do in TypeScript?',
        options: [
          'Gets all values of an object',
          'Creates a union type of all keys of a given type',
          'Gets the first key of an object',
          'Deletes a key from an object',
        ],
        answer: 1,
      },
      {
        id: 5,
        question: 'What is a type guard?',
        options: [
          'A password protection mechanism',
          'A runtime check that narrows the type of a variable within a conditional block',
          'A TypeScript compiler option',
          'A way to prevent type imports',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'ts-advanced-1',
    title: 'TS Advanced Types',
    category: 'TypeScript',
    difficulty: 'Advanced',
    questions: [
      {
        id: 1,
        question: 'What are conditional types in TypeScript?',
        options: [
          'Types used only in if statements',
          'Types that select one of two possible types based on a condition: `T extends U ? X : Y`',
          'Types created from boolean expressions',
          'Nullable types',
        ],
        answer: 1,
      },
      {
        id: 2,
        question: 'What is the `infer` keyword used for in TypeScript?',
        options: [
          'Inferring function return types at runtime',
          'Declaring a type variable within a conditional type for later use',
          'Casting a variable to a different type',
          'Automatically generating type declarations',
        ],
        answer: 1,
      },
      {
        id: 3,
        question: 'What does `ReturnType<T>` do?',
        options: [
          'Gets the type of the first argument of a function',
          'Extracts the return type of a function type',
          'Converts a function to its return value',
          'Creates a function that returns type T',
        ],
        answer: 1,
      },
      {
        id: 4,
        question: 'What is a mapped type in TypeScript?',
        options: [
          'A type used with Map data structures',
          'A type created by transforming properties of an existing type using `[K in keyof T]`',
          'A type alias for arrays',
          'A special class type',
        ],
        answer: 1,
      },
      {
        id: 5,
        question: 'What is declaration merging in TypeScript?',
        options: [
          'Combining two TypeScript files',
          'TypeScript\'s ability to merge multiple declarations with the same name into a single definition',
          'Merging two classes at runtime',
          'Auto-importing type declarations',
        ],
        answer: 1,
      },
      {
        id: 6,
        question: 'What does the `satisfies` operator do (TS 4.9+)?',
        options: [
          'Casts a type unsafely',
          'Validates that an expression matches a type while preserving the most specific type',
          'Asserts a value is not null',
          'Checks interface compatibility at runtime',
        ],
        answer: 1,
      },
    ],
  },

  // ─── Python ────────────────────────────────────────────────────────────────
  {
    id: 'py-beginner-1',
    title: 'Python Basics',
    category: 'Python',
    difficulty: 'Beginner',
    questions: [
      {
        id: 1,
        question: 'How do you print "Hello World" in Python?',
        options: ['echo "Hello World"', 'console.log("Hello World")', 'print("Hello World")', 'printf("Hello World")'],
        answer: 2,
      },
      {
        id: 2,
        question: 'Which of the following is a valid Python list?',
        options: ['[1, 2, 3]', '{1, 2, 3}', '(1, 2, 3)', 'list(1, 2, 3)'],
        answer: 0,
      },
      {
        id: 3,
        question: 'Which keyword is used for a function in Python?',
        options: ['function', 'func', 'def', 'fn'],
        answer: 2,
      },
      {
        id: 4,
        question: 'What is the output of `type(3.14)` in Python?',
        options: ['int', 'float', 'double', 'number'],
        answer: 1,
      },
      {
        id: 5,
        question: 'How do you start a comment in Python?',
        options: ['//', '/*', '#', '--'],
        answer: 2,
      },
    ],
  },
  {
    id: 'py-intermediate-1',
    title: 'Python OOP',
    category: 'Python',
    difficulty: 'Intermediate',
    questions: [
      {
        id: 1,
        question: 'What is the purpose of `__init__` in Python?',
        options: [
          'It imports a module',
          'It is the constructor method called when an object is created',
          'It terminates the program',
          'It initializes modules',
        ],
        answer: 1,
      },
      {
        id: 2,
        question: 'What does list comprehension do?',
        options: [
          'Creates a list using a for loop and optional condition in a compact form',
          'Compresses a list in memory',
          'Flattens a nested list',
          'Converts a tuple to a list',
        ],
        answer: 0,
      },
      {
        id: 3,
        question: 'What is a Python decorator?',
        options: [
          'A CSS-like styling system for terminal output',
          'A function that wraps another function to extend its behavior',
          'A class attribute',
          'A way to import functions',
        ],
        answer: 1,
      },
      {
        id: 4,
        question: 'What does `*args` do in a Python function?',
        options: [
          'Multiplies arguments',
          'Allows passing a variable number of positional arguments',
          'Makes arguments optional',
          'Creates keyword arguments',
        ],
        answer: 1,
      },
      {
        id: 5,
        question: 'What is the difference between a list and a tuple?',
        options: [
          'Lists can hold strings; tuples cannot',
          'Tuples are mutable; lists are immutable',
          'Lists are mutable; tuples are immutable',
          'There is no difference',
        ],
        answer: 2,
      },
      {
        id: 6,
        question: 'What does `self` refer to in a Python class?',
        options: [
          'The class itself',
          'The parent class',
          'The current instance of the class',
          'A global variable',
        ],
        answer: 2,
      },
    ],
  },
  {
    id: 'py-advanced-1',
    title: 'Python Advanced',
    category: 'Python',
    difficulty: 'Advanced',
    questions: [
      {
        id: 1,
        question: 'What is a Python generator?',
        options: [
          'A function that generates random numbers',
          'A function that returns an iterator using yield, producing values lazily',
          'A class that creates instances',
          'A built-in module',
        ],
        answer: 1,
      },
      {
        id: 2,
        question: 'What is the GIL in Python?',
        options: [
          'Global Import Library',
          'Global Interpreter Lock – a mutex that prevents multiple native threads from running Python bytecodes simultaneously',
          'A garbage collection mechanism',
          'A type of Python loop',
        ],
        answer: 1,
      },
      {
        id: 3,
        question: 'What does `asyncio` provide in Python?',
        options: [
          'Multi-threading support',
          'A framework for writing concurrent code using the async/await syntax',
          'A database ORM',
          'A testing framework',
        ],
        answer: 1,
      },
      {
        id: 4,
        question: 'What are metaclasses in Python?',
        options: [
          'Abstract base classes',
          'Classes whose instances are classes – they define how classes behave',
          'Classes that cannot be instantiated',
          'Singleton classes',
        ],
        answer: 1,
      },
      {
        id: 5,
        question: 'What does `__slots__` do in a Python class?',
        options: [
          'Limits the number of instances',
          'Restricts attribute creation to a defined set, reducing memory usage',
          'Defines time slots for threads',
          'Creates class methods',
        ],
        answer: 1,
      },
    ],
  },

  // ─── Go Lang ───────────────────────────────────────────────────────────────
  {
    id: 'go-beginner-1',
    title: 'Go Basics',
    category: 'Go Lang',
    difficulty: 'Beginner',
    questions: [
      {
        id: 1,
        question: 'What command runs a Go program?',
        options: ['go start', 'go run', 'go execute', 'go build --run'],
        answer: 1,
      },
      {
        id: 2,
        question: 'Which keyword declares a variable in Go?',
        options: ['let', 'var', 'dim', 'val'],
        answer: 1,
      },
      {
        id: 3,
        question: 'What is the zero value for an `int` in Go?',
        options: ['null', 'nil', '0', 'undefined'],
        answer: 2,
      },
      {
        id: 4,
        question: 'How do you declare a constant in Go?',
        options: ['const', 'final', 'static', 'let const'],
        answer: 0,
      },
      {
        id: 5,
        question: 'What is a goroutine?',
        options: [
          'A type of for loop',
          'A lightweight thread managed by the Go runtime',
          'A Go package',
          'A way to handle errors',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'go-intermediate-1',
    title: 'Go Concurrency',
    category: 'Go Lang',
    difficulty: 'Intermediate',
    questions: [
      {
        id: 1,
        question: 'What are channels in Go used for?',
        options: [
          'Reading files',
          'Communication between goroutines',
          'Handling HTTP requests',
          'Database connections',
        ],
        answer: 1,
      },
      {
        id: 2,
        question: 'What does `defer` do in Go?',
        options: [
          'Skips the next statement',
          'Schedules a function call to be run after the surrounding function returns',
          'Delays a goroutine',
          'Creates a timer',
        ],
        answer: 1,
      },
      {
        id: 3,
        question: 'What is a Go interface?',
        options: [
          'A concrete struct',
          'A set of method signatures that a type must implement',
          'A type alias',
          'A package declaration',
        ],
        answer: 1,
      },
      {
        id: 4,
        question: 'How does Go handle errors?',
        options: [
          'Using try/catch blocks',
          'Using exceptions',
          'By returning error values as the last return value',
          'Using panic only',
        ],
        answer: 2,
      },
      {
        id: 5,
        question: 'What is `select` in Go?',
        options: [
          'A SQL statement',
          'A control structure that lets a goroutine wait on multiple channel operations',
          'An array selector',
          'A type assertion',
        ],
        answer: 1,
      },
      {
        id: 6,
        question: 'What is a mutex in Go?',
        options: [
          'A network protocol',
          'A synchronization primitive used to protect shared data from concurrent access',
          'A type of slice',
          'A file permission',
        ],
        answer: 1,
      },
    ],
  },
  {
    id: 'go-advanced-1',
    title: 'Go Internals',
    category: 'Go Lang',
    difficulty: 'Advanced',
    questions: [
      {
        id: 1,
        question: 'What is the Go scheduler?',
        options: [
          'A cron job manager',
          'The runtime component that multiplexes goroutines onto OS threads using the M:N threading model',
          'A package for scheduling tasks',
          'A build system feature',
        ],
        answer: 1,
      },
      {
        id: 2,
        question: 'What does `reflect` package allow in Go?',
        options: [
          'Image reflection',
          'Inspecting and manipulating types and values at runtime',
          'Logging reflections',
          'Generating code at compile time',
        ],
        answer: 1,
      },
      {
        id: 3,
        question: 'What is an escape analysis in Go?',
        options: [
          'A security feature',
          'The compiler\'s process of determining whether a variable should be allocated on the heap or stack',
          'Analyzing goroutine panics',
          'A runtime error check',
        ],
        answer: 1,
      },
      {
        id: 4,
        question: 'What does `sync.WaitGroup` do?',
        options: [
          'Pauses a goroutine for a fixed time',
          'Waits for a collection of goroutines to finish',
          'Synchronizes database writes',
          'Groups package imports',
        ],
        answer: 1,
      },
      {
        id: 5,
        question: 'What is CGo in Go?',
        options: [
          'A Go framework for cloud computing',
          'A feature that enables Go code to call C code and vice versa',
          'A C compiler written in Go',
          'A code generation tool',
        ],
        answer: 1,
      },
    ],
  },
];

export default quizzes;
