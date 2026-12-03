export interface Experiment {
  id: string;
  number: string;
  name: string;
  description: string;
  href: string;
  emoji: string;
  tags: string[];
}

export const experiments: Experiment[] = [
  {
    id: 'random-discovery',
    number: '01',
    name: 'Random Discovery',
    description: 'Strange facts, unexpected questions, and thoughts you didn\'t know you needed.',
    href: '/experiments/random-discovery',
    emoji: '🔮',
    tags: ['discover', 'facts', 'questions'],
  },
  {
    id: 'dont-click',
    number: '02',
    name: "Don't Click This",
    description: 'A button with instructions. You will not follow them.',
    href: '/experiments/dont-click',
    emoji: '🚫',
    tags: ['interactive', 'button', 'playful'],
  },
  {
    id: 'random-questions',
    number: '03',
    name: 'Random Questions',
    description: 'Questions for conversations you haven\'t had yet.',
    href: '/experiments/random-questions',
    emoji: '💭',
    tags: ['questions', 'conversation', 'thought'],
  },
  {
    id: 'internet-aura',
    number: '04',
    name: 'Your Internet Aura',
    description: 'Answer 10 questions. Discover which aura the internet assigned you.',
    href: '/experiments/internet-aura',
    emoji: '✨',
    tags: ['quiz', 'personality', 'aura'],
  },
  {
    id: 'digital-experiments',
    number: '05',
    name: 'Digital Experiments',
    description: 'Visual playgrounds. Particles, gravity, and generative art.',
    href: '/experiments/digital-experiments',
    emoji: '🎨',
    tags: ['visual', 'interactive', 'canvas'],
  },
  {
    id: 'message-for-you',
    number: '06',
    name: 'A Message For You',
    description: 'You didn\'t know you needed this, but here it is.',
    href: '/experiments/message-for-you',
    emoji: '💌',
    tags: ['messages', 'comfort', 'motivation'],
  },
  {
    id: 'who-are-you',
    number: '07',
    name: 'Who Are You, Really?',
    description: 'Seven unusual questions. One unexpectedly accurate result.',
    href: '/experiments/who-are-you',
    emoji: '🪞',
    tags: ['quiz', 'personality', 'identity'],
  },
];
