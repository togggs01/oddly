export type DiscoveryCategory =
  | 'Strange Fact'
  | 'Unexpected Question'
  | 'Interesting Observation'
  | 'Random Thought'
  | 'Weird Scenario';

export interface Discovery {
  id: number;
  category: DiscoveryCategory;
  content: string;
}

export const discoveries: Discovery[] = [
  // Strange Facts
  { id: 1, category: 'Strange Fact', content: 'A group of flamingos is called a flamboyance. They are literally named for existing dramatically.' },
  { id: 2, category: 'Strange Fact', content: 'Honey found in ancient Egyptian tombs is still edible. Some things age better than relationships.' },
  { id: 3, category: 'Strange Fact', content: 'The human brain can hold roughly 2.5 petabytes of information. You are mostly using it to remember song lyrics.' },
  { id: 4, category: 'Strange Fact', content: 'Cleopatra lived closer in time to the Moon landing than to the construction of the Great Pyramid of Giza.' },
  { id: 5, category: 'Strange Fact', content: 'A day on Venus is longer than a year on Venus. Even the planets have scheduling problems.' },
  { id: 6, category: 'Strange Fact', content: 'The shortest war in history lasted 38 to 45 minutes. Some meetings last longer.' },
  { id: 7, category: 'Strange Fact', content: 'Octopuses have three hearts. Two pump blood to the gills, and one pumps it to the rest of the body — and all three stop when they swim.' },
  { id: 8, category: 'Strange Fact', content: 'Scotland\'s national animal is the unicorn. This is an official thing that happened.' },
  { id: 9, category: 'Strange Fact', content: 'There are more possible iterations of a chess game than there are atoms in the observable universe.' },
  { id: 10, category: 'Strange Fact', content: 'The original name for the butterfly was "flutterby." Someone changed it and no one asked why.' },
  { id: 11, category: 'Strange Fact', content: 'A snail can sleep for three years. Imagine the dreams.' },
  { id: 12, category: 'Strange Fact', content: 'Hot water freezes faster than cold water under certain conditions. Physics does what it wants.' },
  { id: 13, category: 'Strange Fact', content: 'Bananas are technically berries. Strawberries are not. Everything you knew was a lie.' },
  { id: 14, category: 'Strange Fact', content: 'The word "set" has the most definitions in the English language. 430 and counting.' },
  { id: 15, category: 'Strange Fact', content: 'Crows remember human faces and hold grudges. Consider your actions carefully.' },

  // Unexpected Questions
  { id: 16, category: 'Unexpected Question', content: 'If you discovered a new color, what would you name it and what would it look like?' },
  { id: 17, category: 'Unexpected Question', content: 'At what point does a pile of sand become a beach?' },
  { id: 18, category: 'Unexpected Question', content: 'If your personality was a weather pattern, what would it be right now?' },
  { id: 19, category: 'Unexpected Question', content: 'What is the sound of a question that has never been asked?' },
  { id: 20, category: 'Unexpected Question', content: 'If you could only save one memory from your entire life, which would it be — and would you even want to?' },
  { id: 21, category: 'Unexpected Question', content: 'Is a door that is always open still a door, or just a hole in a wall?' },
  { id: 22, category: 'Unexpected Question', content: 'What would your life feel like if you subtracted all the noise from it?' },
  { id: 23, category: 'Unexpected Question', content: 'If the internet disappeared tomorrow, what would you actually miss?' },
  { id: 24, category: 'Unexpected Question', content: 'What emotion does not have a name yet but should?' },
  { id: 25, category: 'Unexpected Question', content: 'If you could ask a question that always gets a truthful answer, what would you ask first?' },

  // Interesting Observations
  { id: 26, category: 'Interesting Observation', content: 'The word "noon" used to refer to 3pm. Time is a social construct and always has been.' },
  { id: 27, category: 'Interesting Observation', content: 'Every person you have ever seen in a dream is a face your brain already encountered in real life.' },
  { id: 28, category: 'Interesting Observation', content: 'The age of the universe is roughly three times the age of the Earth. The Earth is not new — it is just not ancient enough.' },
  { id: 29, category: 'Interesting Observation', content: 'Most people cannot accurately remember the sound of silence. We always fill it.' },
  { id: 30, category: 'Interesting Observation', content: 'The feeling of running out of things to say to someone you once talked to for hours is one of the strangest losses.' },
  { id: 31, category: 'Interesting Observation', content: 'You have already lived through what future historians will call a pivotal period of human history.' },
  { id: 32, category: 'Interesting Observation', content: 'Languages that have no word for time are spoken by communities that do not experience time anxiety. The word shapes the feeling.' },
  { id: 33, category: 'Interesting Observation', content: 'The fact that you are reading this means you are, at minimum, literate and connected. That is not ordinary.' },
  { id: 34, category: 'Interesting Observation', content: 'Most decisions you are most proud of were made in a few seconds.' },
  { id: 35, category: 'Interesting Observation', content: 'Cities at night look like fallen constellations from above. The pattern-seeking brain works in both directions.' },

  // Random Thoughts
  { id: 36, category: 'Random Thought', content: 'Somewhere, a museum curator is quietly furious about something no one else has noticed.' },
  { id: 37, category: 'Random Thought', content: 'The word "almost" contains the word "most." Nothing is accidental.' },
  { id: 38, category: 'Random Thought', content: 'There is a version of your life happening in a parallel timeline where you chose differently at every fork. That person is also very tired.' },
  { id: 39, category: 'Random Thought', content: 'Nothing has ever happened in the future. Everything that ever happened, happened now.' },
  { id: 40, category: 'Random Thought', content: 'Somewhere on the internet is a photo you forgot existed. It still exists.' },
  { id: 41, category: 'Random Thought', content: 'The smell of rain has a name — petrichor — but the feeling of rain has never been officially named.' },
  { id: 42, category: 'Random Thought', content: 'Every map has an edge. Every concept of everything has an edge. Some things just hide theirs better.' },
  { id: 43, category: 'Random Thought', content: 'The last wild animal that has never encountered a human is statistically unlikely to still exist.' },
  { id: 44, category: 'Random Thought', content: 'You have never seen your own face in real life. Only reflections and photographs, which are both reversed or delayed versions.' },
  { id: 45, category: 'Random Thought', content: 'If you whisper something into a canyon, it echoes. If you think something loud enough, sometimes it echoes too.' },

  // Weird Scenarios
  { id: 46, category: 'Weird Scenario', content: 'You wake up and discover you have been mispronouncing your own name your entire life and everyone was too polite to say so.' },
  { id: 47, category: 'Weird Scenario', content: 'You find a door in your house that was not there yesterday. It is locked from the outside.' },
  { id: 48, category: 'Weird Scenario', content: 'You receive a letter from yourself, written 10 years from now. The handwriting is familiar but slightly worse.' },
  { id: 49, category: 'Weird Scenario', content: 'Everyone on Earth simultaneously forgets one specific word. The word is "the." Communication becomes immediately chaotic.' },
  { id: 50, category: 'Weird Scenario', content: 'You discover a bookshelf in an antique shop containing every book ever written about you. You did not know any of them existed.' },
  { id: 51, category: 'Weird Scenario', content: 'The sun rises and sets twice tomorrow. Scientists say it is fine. Everyone goes back to their day.' },
  { id: 52, category: 'Weird Scenario', content: 'You can hear every person\'s internal monologue for exactly three seconds per day. You learn more than you wanted to.' },
  { id: 53, category: 'Weird Scenario', content: 'A stranger approaches and says they know exactly how your story ends. They seem kind, not threatening. Do you ask?' },
  { id: 54, category: 'Weird Scenario', content: 'Every lie you have ever told becomes visible — not to anyone else, just to you, written on your palm in temporary ink.' },
  { id: 55, category: 'Weird Scenario', content: 'You discover that the background music in every shop you have entered for the past year was chosen specifically for you, by someone who knows you deeply. The choices are embarrassingly accurate.' },
  { id: 56, category: 'Weird Scenario', content: 'You are given the opportunity to send one single sentence back in time to your eight-year-old self. You have three minutes to decide what to say.' },
  { id: 57, category: 'Weird Scenario', content: 'The stars rearrange themselves overnight into a constellation only you can identify. No one else sees a shape.' },
  { id: 58, category: 'Strange Fact', content: 'The hashtag symbol (#) is officially called an octothorpe. Almost no one uses that name.' },
  { id: 59, category: 'Interesting Observation', content: 'The last time you did something for the first time is already in the past, and you likely did not notice it happening.' },
  { id: 60, category: 'Random Thought', content: 'Every language has a word that cannot be directly translated. That word contains a feeling that only exists for certain people.' },
  { id: 61, category: 'Strange Fact', content: 'The founder of match.com lost his girlfriend to someone she met on match.com shortly after launch.' },
  { id: 62, category: 'Unexpected Question', content: 'If your subconscious could leave you a note while you were sleeping, what do you think it would say?' },
];
