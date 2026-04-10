export const sampleQuestions = [
    {
      id: 1,
      question: "What is JSX in React?",
      options: [
        "A JavaScript extension that allows writing HTML-like code",
        "A database query language",
        "A CSS preprocessor",
        "A backend framework"
      ],
      correctAnswer: 0,
      explanation:
        "JSX is a syntax extension for JavaScript that allows writing HTML-like code inside JavaScript, which React converts into elements."
    },
    {
      id: 2,
      question: "What is the purpose of useEffect hook in React?",
      options: [
        "To create a new component",
        "To handle side effects like API calls and subscriptions",
        "To update DOM directly",
        "To store values permanently"
      ],
      correctAnswer: 1,
      explanation:
        "useEffect is used to handle side effects such as fetching data, updating the DOM, setting up subscriptions, and timers."
    },
    {
      id: 3,
      question: "What is the default behavior of React components when state changes?",
      options: [
        "Only the state variable updates without re-render",
        "Component re-renders automatically",
        "Browser reloads the page",
        "React clears all props"
      ],
      correctAnswer: 1,
      explanation:
        "When state changes, React triggers a re-render of the component to update the UI based on the latest state."
    },
    {
      id: 4,
      question: "Which method is used to pass data from parent to child component?",
      options: [
        "Using Redux only",
        "Using Props",
        "Using useEffect",
        "Using useRef"
      ],
      correctAnswer: 1,
      explanation:
        "Props are used to pass data from parent component to child component in React."
    },
    {
      id: 5,
      question: "What is the use of key prop in React lists?",
      options: [
        "To style list items",
        "To identify elements uniquely and improve performance",
        "To remove list items automatically",
        "To store data in localStorage"
      ],
      correctAnswer: 1,
      explanation:
        "Keys help React identify which items have changed, added, or removed, improving rendering efficiency."
    },
    {
      id: 6,
      question: "What is the purpose of React Fragment?",
      options: [
        "To add animations",
        "To group multiple elements without adding extra DOM nodes",
        "To create a new hook",
        "To fetch API data"
      ],
      correctAnswer: 1,
      explanation:
        "React Fragment allows grouping multiple elements without adding unnecessary wrapper divs in the DOM."
    },
    {
      id: 7,
      question: "What does useState hook return?",
      options: [
        "Only the current state value",
        "State value and a function to update it",
        "Only a function to update state",
        "A reducer function"
      ],
      correctAnswer: 1,
      explanation:
        "useState returns an array containing the current state value and a function to update the state."
    },
    {
      id: 8,
      question: "What is the purpose of useRef hook in React?",
      options: [
        "To create a state variable",
        "To store a mutable value without causing re-render",
        "To update props",
        "To perform API calls"
      ],
      correctAnswer: 1,
      explanation:
        "useRef stores a mutable value that persists across renders without triggering re-renders when updated."
    },
    {
      id: 9,
      question: "What is the difference between controlled and uncontrolled components?",
      options: [
        "Controlled components use state, uncontrolled use DOM directly via refs",
        "Controlled components use Redux only",
        "Uncontrolled components cannot take input",
        "Controlled components cannot be reused"
      ],
      correctAnswer: 0,
      explanation:
        "Controlled components are managed by React state, while uncontrolled components store form data in the DOM using refs."
    },
    {
      id: 10,
      question: "What is the role of React Router?",
      options: [
        "To manage global state",
        "To handle routing and navigation in React apps",
        "To improve CSS styling",
        "To optimize database queries"
      ],
      correctAnswer: 1,
      explanation:
        "React Router is used for handling navigation and routing between different pages/components in a React application."
    }
  ];