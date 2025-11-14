export const Questions = [
  {
    id: 'react:01',
    title: 'What is React?',
    description: 'Build dynamic, component-based UIs.',
    essay:
      'React is a JavaScript library developed by Meta for building dynamic and interactive user interfaces. It’s primarily used for single-page applications because it lets developers build complex UIs from small, reusable components.\n\nIt works on a concept called the virtual DOM, which is essentially a lightweight copy of the actual DOM. When a component’s data changes, React compares the virtual DOM to the real one and updates only what’s necessary. That makes it efficient and fast.\n\nIt’s declarative, meaning developers describe what the UI should look like for a given state, and React takes care of updating the view when the state changes. It’s also component-based, so you can break down your UI into independent, reusable parts that make the code easier to maintain and test.\n\nSo, in one line: React helps developers build rich, maintainable front-end applications with better performance and cleaner code.',
    links: ['https://react.dev/'],
    relatedSkills: ['javascript'],
    relatedRoadmaps: ['frontend-101'],
    subSkills: ['react-hooks', 'react-navigation'],
  },
  {
    id: 'react:02',
    title: 'What are React Hooks?',
    description: 'Manage state and side effects in functional components.',
    essay:
      'React Hooks are functions that let developers use state and other React features in functional components, which previously could only be done in class components. Introduced in React 16.8, hooks simplify component logic and promote cleaner, reusable code.\n\nThe most commonly used hooks are `useState` for managing local state, and `useEffect` for handling side effects like data fetching or subscriptions. Other built-in hooks include `useContext`, `useReducer`, `useMemo`, and `useRef`, each serving specific purposes.\n\nHooks follow strict rules: they must be called at the top level of a component or custom hook, and only inside React functions. This ensures consistent behavior across renders.\n\nIn short, React Hooks make functional components powerful and concise, enabling developers to write modern React code without relying on classes.',
    links: ['https://react.dev/learn/hooks'],
    relatedSkills: ['javascript', 'react'],
    relatedRoadmaps: ['frontend-101'],
    subSkills: ['useState', 'useEffect', 'custom-hooks'],
  },
  {
  id: 'react:03',
  title: 'What is React Navigation?',
  description: 'Handle routing and navigation in React Native apps.',
  essay: "React Navigation is a popular library used in React Native applications to manage routing and navigation. It provides a flexible and extensible way to move between screens, pass data, and handle navigation logic.\n\nIt supports different types of navigators like stack, tab, drawer, and more, allowing developers to create complex navigation flows. React Navigation is built entirely in JavaScript, making it easy to customize and integrate with other libraries.\n\nIt also includes features like deep linking, screen transitions, and navigation guards. With hooks like `useNavigation` and `useRoute`, developers can access navigation props easily in functional components.\n\nIn short, React Navigation simplifies the process of building intuitive and structured navigation in mobile apps built with React Native.",
  links: ['https://reactnavigation.org/'],
  relatedSkills: ['react-native', 'javascript'],
  relatedRoadmaps: ['frontend-101', 'mobile-development'],
  subSkills: ['stack-navigation', 'tab-navigation', 'drawer-navigation'],
}
, 
  {
    id: 'javascript:01',
    title: 'What is the difference between shallow and deep copies in JavaScript?',
    description: 'Understand how object references and memory work in JavaScript.',
    essay:
      'In JavaScript, objects are assigned and passed by reference. A **shallow copy** creates a new object that copies the top-level properties, but nested objects or arrays still reference the same memory. Mutating a nested value in the copy will affect the original.\n\nA **deep copy** duplicates every level of the object, so the original and the copy are fully independent. You can create deep copies using structured cloning (`structuredClone()`), libraries like Lodash (`cloneDeep`), or manual recursion.\n\nUnderstanding the distinction is crucial when working with complex state in frameworks like React, where accidental mutations can cause unpredictable UI behavior.',
    links: ['https://developer.mozilla.org/en-US/docs/Glossary/Shallow_copy'],
    relatedSkills: ['javascript', 'react'],
    relatedRoadmaps: ['frontend-advanced'],
    subSkills: ['references', 'immutability', 'structured-clone'],
  },
  {
    id: 'javascript:02',
    title: 'How does the prototype chain work?',
    description: 'Explore inheritance and object lookup in JavaScript.',
    essay:
      'Every object in JavaScript has an internal link to another object called its **prototype**. When you try to access a property on an object, JavaScript first looks for it directly on that object. If it’s not found, the lookup continues along the prototype chain until it reaches `Object.prototype`.\n\nFunctions have a `prototype` property that’s used when creating new instances with `new`. This mechanism is how inheritance is implemented in JavaScript — without classical classes under the hood.\n\nSince ES6, the `class` syntax provides a cleaner abstraction, but it still relies on the same prototype chain internally.\n\nUnderstanding prototypes helps you debug property lookups, avoid unexpected shadowing, and write efficient custom inheritance patterns.',
    links: ['https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Objects/Object_prototypes'],
    relatedSkills: ['oop', 'javascript'],
    relatedRoadmaps: ['frontend-advanced'],
    subSkills: ['inheritance', 'constructor-functions', 'object-prototype'],
  },
  {
    id: 'javascript:03',
    title: 'What are closures and why are they important?',
    description: 'Capture lexical scope for data privacy and state retention.',
    essay:
      'A **closure** is formed when a function “remembers” the variables from its outer scope even after that outer function has finished executing. Closures allow you to retain access to those variables and are a cornerstone of functional JavaScript.\n\nThey’re used for data privacy (simulating private variables), event handlers, and callback-based logic. For example, React hooks like `useState` rely on closures to maintain state across re-renders.\n\nClosures can also lead to memory leaks if used carelessly, since the referenced variables stay alive as long as the closure does.\n\nIn short, closures are what make JavaScript powerful — and occasionally maddening — when it comes to managing scope and memory.',
    links: ['https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures'],
    relatedSkills: ['functional-programming', 'javascript'],
    relatedRoadmaps: ['frontend-advanced'],
    subSkills: ['scope-chain', 'lexical-scope', 'state-encapsulation'],
  },
  {
    id: 'javascript:04',
    title: 'What is the difference between synchronous and asynchronous execution?',
    description: 'Dive into concurrency, the call stack, and async control flow.',
    essay:
      'JavaScript executes synchronously by default — one line at a time on a single thread. Long-running operations block the event loop until completion. To prevent this, JavaScript supports **asynchronous** execution using callbacks, promises, and async/await.\n\nAsynchronous code runs through the event loop and task queues, allowing the main thread to keep processing other work. Async functions return promises, which resolve when the async operation finishes.\n\nThe catch: async code looks sequential but behaves concurrently. Misunderstanding this often causes race conditions or “undefined” values because developers assume immediate execution.\n\nMastering asynchronous flow is essential for network-heavy or I/O-driven applications.',
    links: ['https://developer.mozilla.org/en-US/docs/Learn/JavaScript/Asynchronous'],
    relatedSkills: ['javascript', 'async-await', 'promises'],
    relatedRoadmaps: ['frontend-advanced', 'backend-basics'],
    subSkills: ['event-loop', 'callbacks', 'concurrency'],
  },
  {
    id: 'javascript:05',
    title: 'Explain how “this” works in different contexts.',
    description: 'Understand one of JavaScript’s most misunderstood keywords.',
    essay:
      'The value of `this` in JavaScript depends on *how* a function is called, not where it’s defined.\n\nIn the global scope (in browsers), `this` refers to `window`. Inside a method, it refers to the object the method was called on. In event handlers, it’s the element that triggered the event. Inside an arrow function, `this` is lexically bound — it inherits from the parent scope.\n\nWhen using `call`, `apply`, or `bind`, you can explicitly control the value of `this`. But forgetting to bind methods (especially in class components or callbacks) often leads to errors like “cannot read property of undefined.”\n\nUnderstanding how `this` behaves helps you avoid those delightful runtime surprises that only surface when your boss is watching.',
    links: ['https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/this'],
    relatedSkills: ['javascript', 'react'],
    relatedRoadmaps: ['frontend-advanced'],
    subSkills: ['context-binding', 'arrow-functions', 'method-invocation'],
  }


];
