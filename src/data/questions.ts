export type QuestionCategory =
  | 'Deep Thoughts'
  | 'Weird Questions'
  | 'Hypothetical Situations'
  | 'Friendship'
  | 'Life'
  | 'Random';

export interface Question {
  id: number;
  category: QuestionCategory;
  content: string;
}

export const questions: Question[] = [
  // Deep Thoughts
  { id: 1, category: 'Deep Thoughts', content: 'If your current life had a soundtrack, what song would be playing right now?' },
  { id: 2, category: 'Deep Thoughts', content: 'What belief did you once hold strongly that you have now completely reversed?' },
  { id: 3, category: 'Deep Thoughts', content: 'If you could only be known for one thing after you are gone, what would you want it to be?' },
  { id: 4, category: 'Deep Thoughts', content: 'What does it feel like to be you today, in one sentence?' },
  { id: 5, category: 'Deep Thoughts', content: 'Which version of yourself is the most real — the one you are alone, with friends, or with strangers?' },
  { id: 6, category: 'Deep Thoughts', content: 'What are you currently pretending not to know?' },
  { id: 7, category: 'Deep Thoughts', content: 'If you stripped away everything society expects of you, what would you actually want?' },
  { id: 8, category: 'Deep Thoughts', content: 'What would your life look like if you stopped doing things out of obligation?' },
  { id: 9, category: 'Deep Thoughts', content: 'Which emotion do you feel most often that you have never spoken out loud?' },
  { id: 10, category: 'Deep Thoughts', content: 'At what point did you stop being the person you thought you would become?' },
  { id: 11, category: 'Deep Thoughts', content: 'What would change about your choices if you found out the afterlife was confirmed real?' },
  { id: 12, category: 'Deep Thoughts', content: 'What part of yourself have you never shown anyone?' },
  { id: 13, category: 'Deep Thoughts', content: 'If your life was a book, what chapter are you in right now — and do you like where it is heading?' },
  { id: 14, category: 'Deep Thoughts', content: 'What do you keep almost saying but never say?' },
  { id: 15, category: 'Deep Thoughts', content: 'If the most important moment of your life is still ahead of you, do you feel ready?' },
  { id: 16, category: 'Deep Thoughts', content: 'What would your 10-year-old self think of the way you spend your time now?' },
  { id: 17, category: 'Deep Thoughts', content: 'If you had to summarize everything you have learned so far in life in one paragraph, what would it say?' },

  // Weird Questions
  { id: 18, category: 'Weird Questions', content: 'If colors had personalities, which color do you think would be the most emotionally unavailable?' },
  { id: 19, category: 'Weird Questions', content: 'If your internal monologue was a podcast, would anyone actually listen to it?' },
  { id: 20, category: 'Weird Questions', content: 'What would your pet say about you if it could talk behind your back?' },
  { id: 21, category: 'Weird Questions', content: 'If you could add one room to every house on Earth, what room would it be?' },
  { id: 22, category: 'Weird Questions', content: 'What genre of movie is your life — and is it going well by that genre\'s standards?' },
  { id: 23, category: 'Weird Questions', content: 'If your most embarrassing memory was a physical object, where would you hide it?' },
  { id: 24, category: 'Weird Questions', content: 'What completely normal thing would look terrifying if you had no context for it?' },
  { id: 25, category: 'Weird Questions', content: 'If you could only communicate in questions for a full day, would your relationships survive?' },
  { id: 26, category: 'Weird Questions', content: 'If you had to rename yourself right now based on your current energy, what name would you choose?' },
  { id: 27, category: 'Weird Questions', content: 'What would your walk-in-the-room music be if everyone had walk-in-the-room music?' },
  { id: 28, category: 'Weird Questions', content: 'If you were a font, which font would you be — and is that the font you wish you were?' },
  { id: 29, category: 'Weird Questions', content: 'What completely useless skill do you possess that you are secretly proud of?' },
  { id: 30, category: 'Weird Questions', content: 'If your personality had a texture, what would it feel like?' },

  // Hypothetical Situations
  { id: 31, category: 'Hypothetical Situations', content: 'If you could relive one week of your life exactly as it happened, which week would it be?' },
  { id: 32, category: 'Hypothetical Situations', content: 'If you could give every person on Earth access to one thing, what would it be?' },
  { id: 33, category: 'Hypothetical Situations', content: 'If your most used app was banned globally tomorrow, what would change about your day?' },
  { id: 34, category: 'Hypothetical Situations', content: 'If you found out the world was ending in exactly one year, what would you do in month one?' },
  { id: 35, category: 'Hypothetical Situations', content: 'If you could trade five years of your life for guaranteed success in one area, would you? Which area?' },
  { id: 36, category: 'Hypothetical Situations', content: 'If you could add one hour to every day but everyone else got one too, what would you do with it?' },
  { id: 37, category: 'Hypothetical Situations', content: 'If you could remove one word from every language on Earth, what word would you choose?' },
  { id: 38, category: 'Hypothetical Situations', content: 'If you could meet any version of yourself — past, future, or alternate — which would you choose and what would you say?' },
  { id: 39, category: 'Hypothetical Situations', content: 'If everyone on Earth was given a one-way ticket to anywhere, where do you think the most people would go?' },
  { id: 40, category: 'Hypothetical Situations', content: 'If you had to live in any single decade of history (but as yourself), which decade would feel most survivable?' },
  { id: 41, category: 'Hypothetical Situations', content: 'If you could only experience one season for the rest of your life, which would you choose — and what would you miss about the others?' },
  { id: 42, category: 'Hypothetical Situations', content: 'If the internet was reset every morning and nothing could be saved, what would you rebuild first every day?' },

  // Friendship
  { id: 43, category: 'Friendship', content: 'What is a question you have always wanted to ask a friend but never had the right moment?' },
  { id: 44, category: 'Friendship', content: 'Who in your life knows you in a way no one else does — and have you ever told them that?' },
  { id: 45, category: 'Friendship', content: 'What is the strangest thing you have ever bonded with someone over?' },
  { id: 46, category: 'Friendship', content: 'What is a friendship you let quietly fade that you still think about?' },
  { id: 47, category: 'Friendship', content: 'Who is a person from your past you would want to call right now if the timing was not strange?' },
  { id: 48, category: 'Friendship', content: 'What is a small thing someone did that you have never forgotten?' },
  { id: 49, category: 'Friendship', content: 'If you could only have three people at every important event in your life, who would they be?' },
  { id: 50, category: 'Friendship', content: 'What do you think people say about you when you are not in the room — the kind things?' },
  { id: 51, category: 'Friendship', content: 'What friend made you into a slightly better version of yourself without meaning to?' },
  { id: 52, category: 'Friendship', content: 'What is a conversation you had that changed the way you saw yourself?' },

  // Life
  { id: 53, category: 'Life', content: 'What do you spend time on that you would not miss if it disappeared tomorrow?' },
  { id: 54, category: 'Life', content: 'What is a small routine that holds your day together more than it deserves to?' },
  { id: 55, category: 'Life', content: 'What have you said yes to out of fear that you would not say yes to again?' },
  { id: 56, category: 'Life', content: 'What would you do with your time if you stopped measuring your worth by productivity?' },
  { id: 57, category: 'Life', content: 'When did you last feel genuinely proud of yourself — not because of what others said?' },
  { id: 58, category: 'Life', content: 'What is one thing you keep putting off that you know would make you feel better?' },
  { id: 59, category: 'Life', content: 'What age did you feel most like yourself — and what was different about it?' },
  { id: 60, category: 'Life', content: 'What habit have you built that your past self would not believe?' },
  { id: 61, category: 'Life', content: 'What decision from your past are you secretly grateful happened, even though it was hard?' },
  { id: 62, category: 'Life', content: 'If you could remove one source of pressure from your life right now, what would it be?' },
  { id: 63, category: 'Life', content: 'What would you need to stop doing to live a life that is more yours?' },
  { id: 64, category: 'Life', content: 'What does rest actually feel like for you, when you let yourself have it?' },

  // Random
  { id: 65, category: 'Random', content: 'What is a hill you would die on that most people would find absurd?' },
  { id: 66, category: 'Random', content: 'What is a movie, book, or song that explains who you are better than you can in words?' },
  { id: 67, category: 'Random', content: 'What is the most specific thing that makes you happy that is hard to explain to others?' },
  { id: 68, category: 'Random', content: 'What is a word you actively avoid using because you are not 100% sure how to use it correctly?' },
  { id: 69, category: 'Random', content: 'What is a phase you went through that you would go back to for exactly one day?' },
  { id: 70, category: 'Random', content: 'What is something you have secretly wanted to try but have never had the right excuse?' },
  { id: 71, category: 'Random', content: 'What is a food combination that is objectively wrong but you eat anyway?' },
  { id: 72, category: 'Random', content: 'What is a completely arbitrary opinion you hold very strongly?' },
  { id: 73, category: 'Random', content: 'What is a sentence you say so often it has lost all meaning to you?' },
  { id: 74, category: 'Random', content: 'What is a minor inconvenience that ruins your mood disproportionately?' },
  { id: 75, category: 'Random', content: 'What is a compliment you received years ago that you still think about sometimes?' },
  { id: 76, category: 'Random', content: 'What is something you are always slightly early or slightly late to that you cannot explain?' },
  { id: 77, category: 'Random', content: 'What is a sound that immediately takes you somewhere specific in your memory?' },
];
