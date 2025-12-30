// Mock data for Marie life coach app

export const goals = [
  {
    id: 1,
    title: 'Run a Marathon',
    description: 'Complete my first full marathon by training consistently and building endurance over the next year.',
    category: 'health',
    targetDate: '2026-06-15',
    progress: 35,
    tasks: [
      { id: 1, text: 'Create a 6-month training plan', completed: true },
      { id: 2, text: 'Run 5K three times a week', completed: true },
      { id: 3, text: 'Complete first 10K race', completed: false },
      { id: 4, text: 'Build up to half marathon distance', completed: false },
      { id: 5, text: 'Register for marathon event', completed: false },
    ],
  },
  {
    id: 2,
    title: 'Learn Spanish',
    description: 'Achieve conversational fluency in Spanish to connect with more people and travel confidently.',
    category: 'personal',
    targetDate: '2026-12-31',
    progress: 50,
    tasks: [
      { id: 1, text: 'Complete Duolingo basics', completed: true },
      { id: 2, text: 'Practice with language partner weekly', completed: true },
      { id: 3, text: 'Watch Spanish movies without subtitles', completed: true },
      { id: 4, text: 'Read first Spanish book', completed: false },
      { id: 5, text: 'Have 30-minute conversation with native speaker', completed: false },
    ],
  },
  {
    id: 3,
    title: 'Save Emergency Fund',
    description: 'Build a 6-month emergency fund for financial security and peace of mind.',
    category: 'financial',
    targetDate: '2026-09-01',
    progress: 70,
    tasks: [
      { id: 1, text: 'Calculate monthly expenses', completed: true },
      { id: 2, text: 'Set up automatic savings transfer', completed: true },
      { id: 3, text: 'Save first month of expenses', completed: true },
      { id: 4, text: 'Reach 3-month savings milestone', completed: true },
      { id: 5, text: 'Complete 6-month fund', completed: false },
    ],
  },
  {
    id: 4,
    title: 'Start a Side Business',
    description: 'Launch a small online business selling handmade crafts and build a customer base.',
    category: 'career',
    targetDate: '2026-04-01',
    progress: 20,
    tasks: [
      { id: 1, text: 'Research market and competition', completed: true },
      { id: 2, text: 'Create initial product inventory', completed: false },
      { id: 3, text: 'Set up online store', completed: false },
      { id: 4, text: 'Launch social media presence', completed: false },
      { id: 5, text: 'Make first 10 sales', completed: false },
    ],
  },
  {
    id: 5,
    title: 'Read 24 Books',
    description: 'Develop a consistent reading habit and expand knowledge by reading 2 books per month.',
    category: 'personal',
    targetDate: '2026-12-31',
    progress: 45,
    tasks: [
      { id: 1, text: 'Create reading list', completed: true },
      { id: 2, text: 'Set daily reading time (30 min)', completed: true },
      { id: 3, text: 'Complete 6 books (Q1)', completed: true },
      { id: 4, text: 'Complete 12 books (Q2)', completed: false },
      { id: 5, text: 'Complete 24 books (full year)', completed: false },
    ],
  },
];

export const categories = [
  { value: 'health', label: 'Health & Fitness' },
  { value: 'personal', label: 'Personal Growth' },
  { value: 'financial', label: 'Financial' },
  { value: 'career', label: 'Career' },
  { value: 'relationships', label: 'Relationships' },
  { value: 'education', label: 'Education' },
];

export const getGoalById = (id) => {
  return goals.find((goal) => goal.id === parseInt(id, 10));
};

export const getNextIncompleteTask = (goal) => {
  return goal.tasks.find((task) => !task.completed);
};

export const getTodaysFocus = () => {
  // Return the goal with the nearest deadline that has incomplete tasks
  const goalsWithTasks = goals.filter((goal) =>
    goal.tasks.some((task) => !task.completed)
  );

  if (goalsWithTasks.length === 0) return null;

  return goalsWithTasks.sort((a, b) =>
    new Date(a.targetDate) - new Date(b.targetDate)
  )[0];
};
