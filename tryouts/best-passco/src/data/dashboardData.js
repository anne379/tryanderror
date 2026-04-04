import {
  BarChart3,
  BookOpen,
  Briefcase,
  Calculator,
  Crown,
  ClipboardList,
  FlaskConical,
  Globe,
  History,
  Home,
  Landmark,
  Leaf,
  NotebookText,
  ScrollText,
  Sigma,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';

export const dashboardNavItems = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'mock', label: 'Mock Exams', icon: ClipboardList },
  { id: 'progress', label: 'Progress', icon: BarChart3 },
];

export const dashboardGoalOptions = [
  {
    id: 'confidence',
    label: 'Build exam confidence',
    description: 'Feel calmer and more prepared before test day.',
  },
  {
    id: 'consistency',
    label: 'Study more consistently',
    description: 'Create a steady routine and keep your streak going.',
  },
  {
    id: 'accuracy',
    label: 'Improve answer accuracy',
    description: 'Reduce avoidable mistakes and sharpen technique.',
  },
  {
    id: 'speed',
    label: 'Work faster under pressure',
    description: 'Practice pace and complete more questions with control.',
  },
  {
    id: 'weak-topics',
    label: 'Fix weak topics',
    description: 'Spend more time on the areas that need support.',
  },
  {
    id: 'top-grades',
    label: 'Aim for top grades',
    description: 'Push for stronger scores and better final performance.',
  },
];

export const dashboardGoalLabelMap = Object.fromEntries(
  dashboardGoalOptions.map((goal) => [goal.id, goal.label])
);

export const courseCatalog = [
  {
    id: 'mathematics',
    name: 'Mathematics',
    shortLabel: 'Math',
    icon: Calculator,
    description: 'Sharpen method, speed, and exam accuracy through focused drills.',
    tileClass: 'from-[#5A76FF] to-[#7D8BFF]',
  },
  {
    id: 'english-language',
    name: 'English Language',
    shortLabel: 'English',
    icon: BookOpen,
    description: 'Strengthen comprehension, grammar, and essay structure.',
    tileClass: 'from-[#5B6BFF] to-[#836BFF]',
  },
  {
    id: 'integrated-science',
    name: 'Integrated Science',
    shortLabel: 'Science',
    icon: FlaskConical,
    description: 'Review concepts and apply them with clearer step-by-step practice.',
    tileClass: 'from-[#27C889] to-[#66D39D]',
  },
  {
    id: 'social-studies',
    name: 'Social Studies',
    shortLabel: 'Social',
    icon: Globe,
    description: 'Build stronger recall across civic themes and contemporary issues.',
    tileClass: 'from-[#4F9EFF] to-[#71B7FF]',
  },
  {
    id: 'business-management',
    name: 'Business Management',
    shortLabel: 'Business',
    icon: Briefcase,
    description: 'Practice structured thinking and business decision-making questions.',
    tileClass: 'from-[#FF8C66] to-[#FFB067]',
  },
  {
    id: 'history',
    name: 'History',
    shortLabel: 'History',
    icon: History,
    description: 'Connect timelines, causes, and consequences with more confidence.',
    tileClass: 'from-[#7D6EFF] to-[#A07BFF]',
  },
  {
    id: 'biology',
    name: 'Biology',
    shortLabel: 'Biology',
    icon: Leaf,
    description: 'Master definitions, systems, and living processes with guided review.',
    tileClass: 'from-[#54C887] to-[#7DDB9D]',
  },
  {
    id: 'physics',
    name: 'Physics',
    shortLabel: 'Physics',
    icon: Zap,
    description: 'Improve formula fluency and problem-solving under timed conditions.',
    tileClass: 'from-[#F6B357] to-[#FFD36E]',
  },
  {
    id: 'government',
    name: 'Government',
    shortLabel: 'Government',
    icon: Landmark,
    description: 'Track institutions, systems, and political theory in a clearer flow.',
    tileClass: 'from-[#6F79F4] to-[#9987FF]',
  },
  {
    id: 'crs',
    name: 'CRS',
    shortLabel: 'CRS',
    icon: ScrollText,
    description: 'Review themes, teachings, and likely exam patterns efficiently.',
    tileClass: 'from-[#8C70FF] to-[#B28FFF]',
  },
  {
    id: 'elective-mathematics',
    name: 'Elective Mathematics',
    shortLabel: 'E-Math',
    icon: Sigma,
    description: 'Push into more advanced problem-solving with precise, guided practice.',
    tileClass: 'from-[#5C84FF] to-[#7AA0FF]',
  },
];

export const defaultDashboardProfile = {
  goals: ['confidence', 'weak-topics', 'top-grades'],
  courses: [
    'Mathematics',
    'English Language',
    'Integrated Science',
    'History',
    'Government',
    'CRS',
  ],
};

export const defaultDashboardUser = {
  firstName: 'Michelle',
  lastName: 'Owusu',
  level: 'SHS 2',
  subscription: 'Lumi Basic',
};

export const dashboardMetrics = {
  streakCount: 2,
  progressPercent: 84,
  streakDays: [
    { label: 'T', active: true },
    { label: 'W', active: false },
    { label: 'Th', active: false },
    { label: 'F', active: false },
    { label: 'S', active: false },
  ],
};

export const dashboardShortcutItems = [
  {
    id: 'daily-practice',
    label: 'Daily Practice',
    icon: ClipboardList,
    tileClass: 'from-[#F6B357] to-[#FFD36E]',
    isActive: true,
  },
  {
    id: 'mock-hub',
    label: 'Mock Hub',
    icon: Trophy,
    tileClass: 'from-[#5A76FF] to-[#7D8BFF]',
  },
  {
    id: 'revision-notes',
    label: 'Revision Notes',
    icon: NotebookText,
    tileClass: 'from-[#8C70FF] to-[#B28FFF]',
  },
  {
    id: 'focus-goals',
    label: 'Focus Goals',
    icon: Target,
    tileClass: 'from-[#27C889] to-[#66D39D]',
  },
  {
    id: 'premium-tools',
    label: 'Premium',
    icon: Crown,
    tileClass: 'from-[#F6B357] to-[#FFBF6D]',
  },
];

export const dashboardHeroViews = {
  home: {
    badge: 'Recommended Track',
    title: 'Daily exam practice',
    level: 'SHS 2',
    description:
      'Stay consistent with short, high-value sessions across the courses you are currently studying.',
    metadata: ['Personalized course mix', 'Timed warmups', 'Clarity-first revision'],
    ctaLabel: 'Start practicing',
  },
  mock: {
    badge: 'Mock Hub',
    title: 'Timed mock readiness',
    level: 'Exam mode',
    description:
      'Warm up with structured simulations, track pressure points, and practice like the real exam is close.',
    metadata: ['Paper structure', 'Review summaries', 'Pacing support'],
    ctaLabel: 'Open mock hub',
  },
  progress: {
    badge: 'Progress View',
    title: 'See your momentum clearly',
    level: 'Weekly snapshot',
    description:
      'Track where you are improving, where to focus next, and how your consistency is shaping performance.',
    metadata: ['Score trend', 'Weak topic signals', 'Study consistency'],
    ctaLabel: 'View progress',
  },
};

export const dashboardMockCards = [
  {
    id: 'timed-paper',
    title: 'Timed Paper',
    description: 'Run through a full exam-style session with guided pacing.',
    icon: ClipboardList,
    tileClass: 'from-[#F6B357] to-[#FFD36E]',
  },
  {
    id: 'mistake-review',
    title: 'Mistake Review',
    description: 'Revisit the questions that are most likely to slow you down.',
    icon: Target,
    tileClass: 'from-[#8C70FF] to-[#B28FFF]',
  },
  {
    id: 'score-goal',
    title: 'Score Goal',
    description: 'Set a weekly mock target and watch your readiness improve.',
    icon: Trophy,
    tileClass: 'from-[#5A76FF] to-[#7D8BFF]',
  },
];

export const dashboardProgressCards = [
  {
    id: 'accuracy',
    title: 'Accuracy',
    description: 'Your recent sessions show steadier answer quality across selected courses.',
    value: '84%',
    icon: Target,
    tileClass: 'from-[#8C70FF] to-[#B28FFF]',
  },
  {
    id: 'consistency',
    title: 'Consistency',
    description: 'Small regular sessions are helping your confidence stay stable.',
    value: '2 day streak',
    icon: Sparkles,
    tileClass: 'from-[#27C889] to-[#66D39D]',
  },
  {
    id: 'best-score',
    title: 'Best Score',
    description: 'Your strongest recent result came from a focused revision block.',
    value: '91%',
    icon: Trophy,
    tileClass: 'from-[#F6B357] to-[#FFD36E]',
  },
];

export const dashboardRecentActivities = [
  {
    id: 'activity-math',
    title: 'Mathematics practice',
    date: 'Today',
    score: '88%',
  },
  {
    id: 'activity-english',
    title: 'English Language drill',
    date: 'Yesterday',
    score: '82%',
  },
  {
    id: 'activity-science',
    title: 'Integrated Science review',
    date: '2 days ago',
    score: '79%',
  },
];
