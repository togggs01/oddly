export type MessageCategory =
  | 'When You Feel Lost'
  | 'When You Need Motivation'
  | 'When You Feel Lonely'
  | 'When You Need a Smile'
  | 'A Random Reminder';

export interface Message {
  id: number;
  category: MessageCategory;
  content: string;
}

export const messages: Message[] = [
  // When You Feel Lost
  { id: 1, category: 'When You Feel Lost', content: 'Not knowing where you are going is not the same as being nowhere. You are somewhere. That counts.' },
  { id: 2, category: 'When You Feel Lost', content: 'The fact that you feel lost means you care about being found. That is not a small thing.' },
  { id: 3, category: 'When You Feel Lost', content: 'Some of the best arrivals start with someone who had no idea where they were headed.' },
  { id: 4, category: 'When You Feel Lost', content: 'You do not need to have everything figured out to take the next small step. The step is enough.' },
  { id: 5, category: 'When You Feel Lost', content: 'Being in between things is not the same as being stuck. Some things are still becoming.' },
  { id: 6, category: 'When You Feel Lost', content: 'You have navigated your way through every hard thing that has happened to you so far. The percentage is 100.' },
  { id: 7, category: 'When You Feel Lost', content: 'It is okay to not know yet. Sometimes the clearest direction comes from letting go of the map for a while.' },
  { id: 8, category: 'When You Feel Lost', content: 'Confusion is often what it feels like right before something shifts. You might be closer than you think.' },
  { id: 9, category: 'When You Feel Lost', content: 'The version of you who figures it out is still you. You do not need to become someone else.' },
  { id: 10, category: 'When You Feel Lost', content: 'Even when you feel formless, you are made of things that took years to build. None of that is gone.' },

  // When You Need Motivation
  { id: 11, category: 'When You Need Motivation', content: 'You do not have to feel ready. You have never needed to feel ready before.' },
  { id: 12, category: 'When You Need Motivation', content: 'The version of you that started over before is the same version that can do it again.' },
  { id: 13, category: 'When You Need Motivation', content: 'Small and consistent beats large and exhausted. Every time.' },
  { id: 14, category: 'When You Need Motivation', content: 'You are not behind. You are on a schedule that has not been printed yet.' },
  { id: 15, category: 'When You Need Motivation', content: 'The gap between who you are and who you want to be is crossed one unglamorous day at a time.' },
  { id: 16, category: 'When You Need Motivation', content: 'Start before you are good at it. That is the only way to become good at it.' },
  { id: 17, category: 'When You Need Motivation', content: 'No one is watching you as closely as you think. That is terrifying and also very freeing.' },
  { id: 18, category: 'When You Need Motivation', content: 'The thing you keep almost starting is the thing. It has been trying to get your attention for a while.' },
  { id: 19, category: 'When You Need Motivation', content: 'Your best days were not planned out the morning of. They arrived anyway.' },
  { id: 20, category: 'When You Need Motivation', content: 'Doing one real thing today is worth more than a perfect list you do not start.' },

  // When You Feel Lonely
  { id: 21, category: 'When You Feel Lonely', content: 'Right now, someone else is awake at the same hour, feeling the same thing, with no idea you exist. You are parallel, not alone.' },
  { id: 22, category: 'When You Feel Lonely', content: 'Some of the people who understand you best have not met you yet.' },
  { id: 23, category: 'When You Feel Lonely', content: 'Loneliness is not evidence that you are unlovable. It is evidence that you are capable of deep connection.' },
  { id: 24, category: 'When You Feel Lonely', content: 'Even quiet evenings have a texture. You are allowed to be in this one without it meaning something is wrong.' },
  { id: 25, category: 'When You Feel Lonely', content: 'You have been company for yourself through every single moment of your life. That is a form of loyalty most people overlook.' },
  { id: 26, category: 'When You Feel Lonely', content: 'Some doors close in a season and that is ordinary and sad and also just part of time passing.' },
  { id: 27, category: 'When You Feel Lonely', content: 'The feeling passes. Not because it was meaningless, but because feelings are temporary by design.' },
  { id: 28, category: 'When You Feel Lonely', content: 'Your presence in a room, even a quiet one, changes something. That is real whether anyone says it out loud.' },

  // When You Need a Smile
  { id: 29, category: 'When You Need a Smile', content: 'Somewhere, right now, a dog is running toward something with its whole entire body. That dog is very happy.' },
  { id: 30, category: 'When You Need a Smile', content: 'You have survived 100% of your worst days. The batting average is perfect.' },
  { id: 31, category: 'When You Need a Smile', content: 'Baby elephants sometimes trip over their own trunks. They are fine. So are you.' },
  { id: 32, category: 'When You Need a Smile', content: 'Otters hold hands while they sleep so they do not drift apart. That exists in the world.' },
  { id: 33, category: 'When You Need a Smile', content: 'Somewhere on the internet, there is a photo you will discover tomorrow that will make you laugh more than you expected. It is waiting.' },
  { id: 34, category: 'When You Need a Smile', content: 'The person who invented the high-five was just delighted and sharing it. That\'s all it was.' },
  { id: 35, category: 'When You Need a Smile', content: 'You have done something kind recently that you have already forgotten about. Someone else has not.' },
  { id: 36, category: 'When You Need a Smile', content: 'Crows have been observed gifting objects to humans who fed them. Someone somewhere has a crow friend who gave them a bottlecap.' },
  { id: 37, category: 'When You Need a Smile', content: 'Your laugh sounds exactly the same as it did when you were a child. It kept going.' },

  // A Random Reminder
  { id: 38, category: 'A Random Reminder', content: 'You are allowed to change your mind. It is not inconstancy. It is information.' },
  { id: 39, category: 'A Random Reminder', content: 'Rest is not a reward you have to earn. It is part of being a person.' },
  { id: 40, category: 'A Random Reminder', content: 'You do not owe anyone an explanation for who you are becoming.' },
  { id: 41, category: 'A Random Reminder', content: 'Your pace is not the wrong pace. It is your pace.' },
  { id: 42, category: 'A Random Reminder', content: 'The things you are good at were once things you had never tried. That is a useful thing to remember.' },
  { id: 43, category: 'A Random Reminder', content: 'You are not obligated to have your whole life figured out before you are allowed to enjoy it.' },
  { id: 44, category: 'A Random Reminder', content: 'Other people\'s highlight reels are not an accurate measure of your behind-the-scenes.' },
  { id: 45, category: 'A Random Reminder', content: 'Something that felt impossible five years ago is now either done or no longer relevant. Progress hides itself well.' },
  { id: 46, category: 'A Random Reminder', content: 'You can hold a lot at once and still be okay. You have been doing that for a while.' },
  { id: 47, category: 'A Random Reminder', content: 'The ordinary things — the coffee, the morning light, the familiar corner — are not small. They are the texture of your life.' },
  { id: 48, category: 'A Random Reminder', content: 'You do not need to perform being fine. Some days you are just getting through, and that is enough.' },
  { id: 49, category: 'A Random Reminder', content: 'The things worth having are rarely the ones that arrive with fanfare. Watch for the quiet arrivals.' },
  { id: 50, category: 'A Random Reminder', content: 'You are more than what you produce, more than what you remember, more than what you get right.' },
  { id: 51, category: 'A Random Reminder', content: 'Everything you are worried about right now will one day be a thing that happened. This is oddly helpful.' },
  { id: 52, category: 'When You Feel Lost', content: 'The story is not over. You are not at the end. You are somewhere in the middle where it always feels the least clear.' },
];
