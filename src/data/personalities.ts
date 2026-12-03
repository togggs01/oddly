export interface AuraQuestion {
  id: number;
  question: string;
  options: { label: string; value: string; scores: Record<string, number> }[];
}

export interface AuraResult {
  id: string;
  title: string;
  number: string;
  description: string;
  characteristics: string[];
  color: string;
  emoji: string;
}

export const auraQuestions: AuraQuestion[] = [
  {
    id: 1,
    question: 'It\'s 2am and you can\'t sleep. What are you most likely doing?',
    options: [
      { label: 'Reading something deep or watching a documentary', value: 'a', scores: { quiet_observer: 2, curious_mind: 2 } },
      { label: 'Spiraling through thoughts about the past or future', value: 'b', scores: { midnight_thinker: 3, hidden_genius: 1 } },
      { label: 'Texting people to see if anyone else is awake', value: 'c', scores: { chaos_magnet: 2, main_character: 2 } },
      { label: 'Working on something or making something', value: 'd', scores: { digital_dreamer: 3, hidden_genius: 2 } },
      { label: 'Just lying there, existing quietly', value: 'e', scores: { quiet_observer: 3, unpredictable_soul: 1 } },
    ],
  },
  {
    id: 2,
    question: 'Someone describes you to a friend who hasn\'t met you. What do they probably say?',
    options: [
      { label: '"They\'re hard to describe but once you get them, you really get them"', value: 'a', scores: { quiet_observer: 2, hidden_genius: 2 } },
      { label: '"They\'re a lot, but in a good way"', value: 'b', scores: { chaos_magnet: 3, main_character: 2 } },
      { label: '"They\'re the most interesting person I know"', value: 'c', scores: { curious_mind: 3, digital_dreamer: 2 } },
      { label: '"They\'re always thinking about something"', value: 'd', scores: { midnight_thinker: 2, hidden_genius: 2 } },
      { label: '"You never really know what they\'ll do next"', value: 'e', scores: { unpredictable_soul: 3, chaos_magnet: 1 } },
    ],
  },
  {
    id: 3,
    question: 'What is your relationship with plans?',
    options: [
      { label: 'I make them and rarely deviate', value: 'a', scores: { quiet_observer: 2, hidden_genius: 1 } },
      { label: 'I make them and immediately resent them', value: 'b', scores: { chaos_magnet: 2, unpredictable_soul: 2 } },
      { label: 'I sort of plan but leave room for detours', value: 'c', scores: { curious_mind: 2, digital_dreamer: 2 } },
      { label: 'Plans? I move through things intuitively', value: 'd', scores: { unpredictable_soul: 3, main_character: 2 } },
      { label: 'I plan in my head obsessively but tell no one', value: 'e', scores: { midnight_thinker: 3, hidden_genius: 2 } },
    ],
  },
  {
    id: 4,
    question: 'What kind of internet rabbit hole are you most likely to fall into?',
    options: [
      { label: 'Obscure history, forgotten events, unsolved mysteries', value: 'a', scores: { curious_mind: 3, midnight_thinker: 1 } },
      { label: 'Niche subcultures, weird communities, odd corners of the web', value: 'b', scores: { digital_dreamer: 3, unpredictable_soul: 2 } },
      { label: 'Psychology, personality types, human behavior', value: 'c', scores: { quiet_observer: 2, hidden_genius: 2 } },
      { label: 'Dramatic threads, unfolding stories, things that happened to strangers', value: 'd', scores: { chaos_magnet: 2, main_character: 2 } },
      { label: 'Philosophy, the nature of existence, things with no clear answer', value: 'e', scores: { midnight_thinker: 3, curious_mind: 2 } },
    ],
  },
  {
    id: 5,
    question: 'You are at a party where you do not know many people. What actually happens?',
    options: [
      { label: 'I find one person and talk to them all night', value: 'a', scores: { quiet_observer: 3, midnight_thinker: 1 } },
      { label: 'I become inexplicably loud and confident', value: 'b', scores: { chaos_magnet: 2, main_character: 3 } },
      { label: 'I observe everything and form detailed opinions about everyone', value: 'c', scores: { quiet_observer: 2, hidden_genius: 2 } },
      { label: 'I make a memorable entrance and an even more memorable exit', value: 'd', scores: { unpredictable_soul: 2, main_character: 2 } },
      { label: 'I am somewhere in between — present but slightly elsewhere', value: 'e', scores: { digital_dreamer: 2, curious_mind: 2 } },
    ],
  },
  {
    id: 6,
    question: 'What is the most honest thing you can say about how you experience time?',
    options: [
      { label: 'I am always slightly behind — time moves fast and I move slow', value: 'a', scores: { quiet_observer: 2, digital_dreamer: 1 } },
      { label: 'I live mostly in the past or the future, rarely where I am', value: 'b', scores: { midnight_thinker: 3, hidden_genius: 1 } },
      { label: 'I hyper-focus and lose hours without noticing', value: 'c', scores: { digital_dreamer: 3, curious_mind: 2 } },
      { label: 'Time feels like a suggestion I sometimes follow', value: 'd', scores: { unpredictable_soul: 3, chaos_magnet: 1 } },
      { label: 'I feel time very intensely — moments hit me harder than they should', value: 'e', scores: { midnight_thinker: 2, main_character: 2 } },
    ],
  },
  {
    id: 7,
    question: 'What do you do when something is bothering you?',
    options: [
      { label: 'Process it quietly for a long time before saying anything', value: 'a', scores: { quiet_observer: 3, hidden_genius: 1 } },
      { label: 'Tell everyone immediately and sort it out in conversation', value: 'b', scores: { chaos_magnet: 2, main_character: 2 } },
      { label: 'Make something — write, draw, build — to work through it', value: 'c', scores: { digital_dreamer: 3, midnight_thinker: 2 } },
      { label: 'Analyze it from every angle until I understand it completely', value: 'd', scores: { hidden_genius: 3, curious_mind: 2 } },
      { label: 'Distract myself with something completely unrelated', value: 'e', scores: { unpredictable_soul: 2, chaos_magnet: 2 } },
    ],
  },
  {
    id: 8,
    question: 'Which of these sentences feels most true about you?',
    options: [
      { label: 'I notice things other people miss.', value: 'a', scores: { quiet_observer: 3, curious_mind: 2 } },
      { label: 'I feel things more intensely than I let on.', value: 'b', scores: { midnight_thinker: 3, hidden_genius: 1 } },
      { label: 'I am still figuring out who I am.', value: 'c', scores: { digital_dreamer: 2, unpredictable_soul: 2 } },
      { label: 'Life happens to me more than to other people.', value: 'd', scores: { chaos_magnet: 3, main_character: 2 } },
      { label: 'I know more than I say.', value: 'e', scores: { hidden_genius: 3, quiet_observer: 2 } },
    ],
  },
  {
    id: 9,
    question: 'What is your honest relationship with the internet?',
    options: [
      { label: 'It is my second home and I have mapped it thoroughly', value: 'a', scores: { digital_dreamer: 3, curious_mind: 2 } },
      { label: 'It is exhausting but I cannot stop checking it', value: 'b', scores: { chaos_magnet: 2, main_character: 2 } },
      { label: 'I use it intensely for specific things and ignore the rest', value: 'c', scores: { hidden_genius: 2, quiet_observer: 2 } },
      { label: 'I go through phases — sometimes I disappear entirely', value: 'd', scores: { unpredictable_soul: 3, midnight_thinker: 1 } },
      { label: 'I observe a lot but put very little out there', value: 'e', scores: { quiet_observer: 3, midnight_thinker: 2 } },
    ],
  },
  {
    id: 10,
    question: 'What is the last thing you thought about before reading this question?',
    options: [
      { label: 'Something I need to do that I keep forgetting', value: 'a', scores: { chaos_magnet: 2, unpredictable_soul: 1 } },
      { label: 'A conversation I had recently and what I should have said', value: 'b', scores: { midnight_thinker: 3, quiet_observer: 1 } },
      { label: 'An idea I have been slowly developing', value: 'c', scores: { hidden_genius: 3, digital_dreamer: 2 } },
      { label: 'Nothing specific — I was just present in the moment', value: 'd', scores: { curious_mind: 2, main_character: 1 } },
      { label: 'Something I cannot fully articulate but that felt important', value: 'e', scores: { digital_dreamer: 2, midnight_thinker: 2 } },
    ],
  },
];

export const auraResults: AuraResult[] = [
  {
    id: 'quiet_observer',
    title: 'The Quiet Observer',
    number: '01',
    description: 'You move through the world with unusual attentiveness. While others are talking, you are already noticing the things they will miss. You hold space for ideas that need time to develop and you understand people more accurately than you let on. Your depth is not obvious, which is precisely what makes it yours.',
    characteristics: ['Notices everything', 'Speaks carefully', 'Remembers quietly', 'Sees through noise'],
    color: '#E8E4DC',
    emoji: '🌙',
  },
  {
    id: 'curious_mind',
    title: 'The Curious Mind',
    number: '02',
    description: 'You are driven by a genuine appetite for understanding. Not just information — you want to know how things actually work, why they work that way, and what that reveals about everything else. You ask better questions than most people. The world is interesting to you in a way that never really turns off.',
    characteristics: ['Asks better questions', 'Connects strange dots', 'Never stops learning', 'Finds the interesting layer'],
    color: '#D4E8DC',
    emoji: '🔭',
  },
  {
    id: 'midnight_thinker',
    title: 'The Midnight Thinker',
    number: '03',
    description: 'Your best hours arrive when everyone else has gone quiet. You process deeply, feel intensely, and think in ways that do not always fit neatly into daylight conversation. The gap between how you appear and what is actually happening inside you is wider than most. That gap is where your most interesting ideas live.',
    characteristics: ['Thinks in depth', 'Feels in full', 'Processes alone', 'Arrives late, stays long'],
    color: '#DCE0E8',
    emoji: '🌌',
  },
  {
    id: 'chaos_magnet',
    title: 'The Chaos Magnet',
    number: '04',
    description: 'Life has a way of becoming more interesting around you, whether you plan it that way or not. You are energetic, present, and genuinely difficult to predict. Things happen to you at a rate that baffles people who live quieter lives. You make a good story out of almost anything, mostly because you live like one.',
    characteristics: ['Always a story to tell', 'Energizes a room', 'Accidentally dramatic', 'Fully alive'],
    color: '#E8DCE0',
    emoji: '⚡',
  },
  {
    id: 'digital_dreamer',
    title: 'The Digital Dreamer',
    number: '05',
    description: 'You exist comfortably in the space between the real and the imagined. You build worlds, discover corners, and move through the digital landscape like someone who genuinely belongs there. Your creativity is native to new mediums. You are still building something, even when it is not visible yet.',
    characteristics: ['World-builder', 'Finds beauty in the obscure', 'Comfortable in the in-between', 'Always making something'],
    color: '#E0DCE8',
    emoji: '✨',
  },
  {
    id: 'main_character',
    title: 'The Main Character',
    number: '06',
    description: 'Your life is vivid and you feel it that way. Things happen, feelings are felt, scenes unfold, and you are always somehow in the middle of them. You are not trying to be dramatic — you just experience things at a higher resolution than most. People remember meeting you, and you remember everything.',
    characteristics: ['Fully present', 'Unforgettable moments', 'Intensity as a default setting', 'Feels the scene'],
    color: '#E8E4D4',
    emoji: '🎬',
  },
  {
    id: 'hidden_genius',
    title: 'The Hidden Genius',
    number: '07',
    description: 'You know things. Not in a performance way — in a quiet, structural way. You have built models of the world in your head that are more accurate than you let on, and your insights arrive fully formed because you have been thinking about the foundations for longer than anyone realized. You are the person everyone wants in the room when things get complicated.',
    characteristics: ['Thinks in systems', 'Understates everything', 'Sees the structure', 'Arrives at answers no one expected'],
    color: '#DCE8E4',
    emoji: '🧩',
  },
  {
    id: 'unpredictable_soul',
    title: 'The Unpredictable Soul',
    number: '08',
    description: 'You contain multitudes that do not quite add up on the surface. You move differently through different seasons of your life, and the person you are today is a genuinely different person than you were two years ago. You resist easy categories, not out of defiance but because none of them are entirely accurate. You are still becoming — and you have made peace with that.',
    characteristics: ['Cannot be summarized', 'Different every season', 'Refuses easy categories', 'Still becoming'],
    color: '#E8DCE8',
    emoji: '🌊',
  },
];

// Who Are You Really? quiz
export interface WhoAreYouQuestion {
  id: number;
  question: string;
  options: { label: string; value: string }[];
}

export interface WhoAreYouResult {
  id: string;
  title: string;
  description: string;
  emoji: string;
  traits: string[];
}

export const whoAreYouQuestions: WhoAreYouQuestion[] = [
  {
    id: 1,
    question: 'Pick a time of day that feels most like you:',
    options: [
      { label: '6am — before anyone else is awake', value: 'early' },
      { label: 'Midday — right in the middle of everything', value: 'midday' },
      { label: 'Golden hour — that strange warm light before dark', value: 'golden' },
      { label: '2am — when it\'s just you and the internet', value: 'late' },
    ],
  },
  {
    id: 2,
    question: 'Your ideal weekend involves:',
    options: [
      { label: 'Going somewhere you\'ve never been', value: 'explore' },
      { label: 'Being completely, blissfully alone', value: 'solo' },
      { label: 'An unplanned day that becomes something', value: 'spontaneous' },
      { label: 'People, noise, plans, and all of it', value: 'social' },
    ],
  },
  {
    id: 3,
    question: 'When you have to make a hard decision, you:',
    options: [
      { label: 'Make a list and analyze every angle', value: 'analytical' },
      { label: 'Feel it out and trust your gut', value: 'intuitive' },
      { label: 'Ask everyone you trust for their opinion', value: 'communal' },
      { label: 'Avoid it until a deadline forces your hand', value: 'avoidant' },
    ],
  },
  {
    id: 4,
    question: 'What is the most honest thing about how you communicate?',
    options: [
      { label: 'I say less than I mean', value: 'understated' },
      { label: 'I say exactly what I mean, sometimes too much', value: 'direct' },
      { label: 'I mean things differently than they come out', value: 'complex' },
      { label: 'I communicate better through things I make than words', value: 'creative' },
    ],
  },
  {
    id: 5,
    question: 'Pick the thing that secretly terrifies you:',
    options: [
      { label: 'Being ordinary', value: 'ordinary' },
      { label: 'Being forgotten', value: 'forgotten' },
      { label: 'Never figuring out who you are', value: 'identity' },
      { label: 'Missing the life you were actually supposed to have', value: 'regret' },
    ],
  },
  {
    id: 6,
    question: 'What do you do when you feel overwhelmed?',
    options: [
      { label: 'Disappear into something — a show, a book, a world', value: 'escape' },
      { label: 'Clean, organize, make order from chaos', value: 'control' },
      { label: 'Talk it through with someone who gets it', value: 'connect' },
      { label: 'Go somewhere with fresh air and space', value: 'nature' },
    ],
  },
  {
    id: 7,
    question: 'What is the most accurate description of your energy?',
    options: [
      { label: 'Quiet but intense when it matters', value: 'quiet_intense' },
      { label: 'Openly enthusiastic about specific things', value: 'selective_enthusiasm' },
      { label: 'Variable — depends entirely on the day and the people', value: 'variable' },
      { label: 'Calm on the outside, loud on the inside', value: 'hidden_loud' },
    ],
  },
];

export const whoAreYouResults: WhoAreYouResult[] = [
  {
    id: 'the_wanderer',
    title: 'The Wanderer',
    description: 'You are drawn to what is around the corner. Not restless exactly — more like perpetually curious about what happens if you say yes to the unfamiliar thing. You experience the world at close range and you change more than most people do, mostly because you let it happen.',
    emoji: '🧭',
    traits: ['Goes toward the unknown', 'Changed by experience', 'Curious by default', 'Hard to pin down'],
  },
  {
    id: 'the_architect',
    title: 'The Architect',
    description: 'You build things — ideas, systems, plans, relationships — with unusual care. You understand structure intuitively. While other people are figuring out what they want, you are already thinking about how it would actually work. This makes you the kind of person people bring their real problems to.',
    emoji: '🏛️',
    traits: ['Thinks in structures', 'Plans carefully', 'Dependable under pressure', 'Often two steps ahead'],
  },
  {
    id: 'the_feeler',
    title: 'The Feeler',
    description: 'You experience everything at a higher volume than most people. Things land on you, stay with you, and change you in ways that are hard to explain. This is not a weakness — it is how you understand the world. You are the person who notices what everyone else walks past.',
    emoji: '🌊',
    traits: ['Feels everything fully', 'Remembers the texture', 'Deeply empathetic', 'Carries things longer'],
  },
  {
    id: 'the_ghost',
    title: 'The Ghost',
    description: 'You move through the world in a way that is felt more than seen. You are not hiding — you are selective. You give yourself fully to the things and people that earn it, and you are entirely elsewhere when they have not. People who know you well consider it a genuine privilege.',
    emoji: '🌫️',
    traits: ['Selectively present', 'Deeply loyal to few', 'Hard to know quickly', 'Worth knowing slowly'],
  },
  {
    id: 'the_catalyst',
    title: 'The Catalyst',
    description: 'Things move differently when you are involved. You do not necessarily try to change the energy in a room — you just do. People feel more like themselves around you, conversations go somewhere interesting, and the flat thing becomes a thing worth talking about. That is a rare kind of effect.',
    emoji: '⚡',
    traits: ['Changes the energy', 'Makes things interesting', 'Genuine enthusiasm', 'Hard to predict'],
  },
  {
    id: 'the_dreamer',
    title: 'The Dreamer',
    description: 'You exist in two places at once — the place you are and the place you are building in your head. This is not escapism, it is how you process. The gap between the world as it is and the world as it could be is not a source of disappointment for you. It is a source of material.',
    emoji: '☁️',
    traits: ['Lives in the possible', 'Creates inner worlds', 'Sees what isn\'t there yet', 'Finds meaning in everything'],
  },
];

// Scoring logic for who are you
export function calculateWhoAreYouResult(answers: string[]): WhoAreYouResult {
  const scoreMap: Record<string, number> = {
    the_wanderer: 0,
    the_architect: 0,
    the_feeler: 0,
    the_ghost: 0,
    the_catalyst: 0,
    the_dreamer: 0,
  };

  const mappings: Record<string, Record<string, string[]>> = {
    q1: {
      early: ['the_architect', 'the_ghost'],
      midday: ['the_catalyst', 'the_wanderer'],
      golden: ['the_dreamer', 'the_feeler'],
      late: ['the_dreamer', 'the_ghost'],
    },
    q2: {
      explore: ['the_wanderer', 'the_catalyst'],
      solo: ['the_ghost', 'the_dreamer'],
      spontaneous: ['the_wanderer', 'the_catalyst'],
      social: ['the_catalyst', 'the_feeler'],
    },
    q3: {
      analytical: ['the_architect', 'the_ghost'],
      intuitive: ['the_feeler', 'the_dreamer'],
      communal: ['the_catalyst', 'the_feeler'],
      avoidant: ['the_dreamer', 'the_wanderer'],
    },
    q4: {
      understated: ['the_ghost', 'the_architect'],
      direct: ['the_catalyst', 'the_architect'],
      complex: ['the_feeler', 'the_dreamer'],
      creative: ['the_dreamer', 'the_wanderer'],
    },
    q5: {
      ordinary: ['the_catalyst', 'the_wanderer'],
      forgotten: ['the_feeler', 'the_dreamer'],
      identity: ['the_dreamer', 'the_wanderer'],
      regret: ['the_feeler', 'the_ghost'],
    },
    q6: {
      escape: ['the_dreamer', 'the_ghost'],
      control: ['the_architect', 'the_ghost'],
      connect: ['the_feeler', 'the_catalyst'],
      nature: ['the_wanderer', 'the_feeler'],
    },
    q7: {
      quiet_intense: ['the_ghost', 'the_architect'],
      selective_enthusiasm: ['the_catalyst', 'the_wanderer'],
      variable: ['the_dreamer', 'the_wanderer'],
      hidden_loud: ['the_feeler', 'the_ghost'],
    },
  };

  answers.forEach((answer, index) => {
    const key = `q${index + 1}`;
    const scores = mappings[key]?.[answer] || [];
    scores.forEach(id => { scoreMap[id] = (scoreMap[id] || 0) + 1; });
  });

  const topId = Object.entries(scoreMap).sort((a, b) => b[1] - a[1])[0][0];
  return whoAreYouResults.find(r => r.id === topId) || whoAreYouResults[0];
}

export function calculateAuraResult(answers: Record<number, string>): AuraResult {
  const scores: Record<string, number> = {
    quiet_observer: 0,
    curious_mind: 0,
    midnight_thinker: 0,
    chaos_magnet: 0,
    digital_dreamer: 0,
    main_character: 0,
    hidden_genius: 0,
    unpredictable_soul: 0,
  };

  auraQuestions.forEach(q => {
    const selectedValue = answers[q.id];
    if (!selectedValue) return;
    const selectedOption = q.options.find(o => o.value === selectedValue);
    if (!selectedOption) return;
    Object.entries(selectedOption.scores).forEach(([key, val]) => {
      scores[key] = (scores[key] || 0) + val;
    });
  });

  const topId = Object.entries(scores).sort((a, b) => b[1] - a[1])[0][0];
  return auraResults.find(r => r.id === topId) || auraResults[0];
}
