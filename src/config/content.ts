/**
 * Central configuration file for PROJECT SOUMYA.EXE
 *
 * Edit personal wording, puzzle prompts, hints, letter paragraphs, and image paths
 * here without touching any UI component code.
 */

export interface ScrapbookPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  rotation: string;
  tapeVariant: 'rose' | 'cream' | 'burgundy';
  tapePosition: 'top-center' | 'top-left' | 'top-right';
  imgClassName?: string;
}

export interface AssetConfig {
  /** Chapter 01 — Uploaded curly-haired streetwear boy sticker with Foam Runners. */
  chapter1BoySticker: string | null;

  /** Chapter 02 — Uploaded intertwined hands illustration. */
  chapter2HandsSticker: string;

  /** Chapter 05 — Uploaded couple illustration in plum and black. */
  chapter4CoupleSticker: string;

  /** Chapter 04 — Uploaded Pit Parking Area SUV couple artwork. */
  chapter4PitParkingPhoto: string | null;

  /**
   * Chapter 05 — Optional party-night photograph slot.
   * Defaults to null (displays the plum & black couple sticker).
   */
  chapter5PartyNightPhoto: string | null;

  /** Chapter 06 — Uploaded Parul University friends group sticker. */
  chapter6FriendsSticker: string;

  /** Final Birthday Page — Real couple photographs arranged as a handmade scrapbook spread. */
  scrapbookPhotos: ScrapbookPhoto[];
}

export interface ChapterMeta {
  id: number;
  code: string;
  shortLabel: string;
  title: string;
  crypticIndexTitle: string;
  subtitle: string;
  stampText: string;
}

export const ASSETS: AssetConfig = {
  chapter1BoySticker: '/assets/aistudio/Faceless_Streetwear_Foam_Runner_Sticker_91c17785.png',
  chapter2HandsSticker: '/assets/aistudio/Intertwined_Hands_Sticker_Illustration_9dd13721.png',
  chapter4CoupleSticker: '/assets/aistudio/Couple_Sticker_in_Plum_and_Black_e15d4b13.png',
  chapter4PitParkingPhoto: '/assets/aistudio/Illustrated_Couple_by_the_Parked_SUV_42d49d24.png',
  chapter5PartyNightPhoto: null,
  chapter6FriendsSticker: '/assets/aistudio/Parul_University_Friends_Sticker_Group_95fa6886.png',
  scrapbookPhotos: [
    {
      id: 'garba-green',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_8.31.41_PM_72d139da.jpeg',
      alt: 'Soumya and Palak dressed in matching green traditional outfits at Garba night',
      caption: 'Festive lights & my favorite person',
      rotation: '-rotate-2',
      tapeVariant: 'rose',
      tapePosition: 'top-center',
      imgClassName: 'object-cover object-top',
    },
    {
      id: 'bows-selfie',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_8.31.40_PM__2__9fa5d04f.jpeg',
      alt: 'Cute selfie of Palak leaning on Soumya with pink bows filter',
      caption: 'Bhalu looking extra pookie',
      rotation: 'rotate-2',
      tapeVariant: 'cream',
      tapePosition: 'top-right',
      imgClassName: 'object-cover object-center',
    },
    {
      id: 'white-burgundy',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_8.31.40_PM_542745b1.jpeg',
      alt: 'Soumya and Palak hugging in white and burgundy traditional outfits',
      caption: 'White, burgundy & holding close',
      rotation: '-rotate-1',
      tapeVariant: 'burgundy',
      tapePosition: 'top-left',
      imgClassName: 'object-cover object-center',
    },
    {
      id: 'auto-ride',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_8.31.33_PM_a1553ee2.jpeg',
      alt: 'Palak and Soumya smiling together inside an auto-rickshaw',
      caption: 'Post-Garba auto ride smiles',
      rotation: 'rotate-1',
      tapeVariant: 'rose',
      tapePosition: 'top-center',
      imgClassName: 'object-cover object-center',
    },
    {
      id: 'bouquet-night',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_8.31.33_PM__1__6b34ff06.jpeg',
      alt: 'Soumya and Palak smiling together holding a bouquet of flowers at night',
      caption: 'Flowers & late-night smiles',
      rotation: 'rotate-2',
      tapeVariant: 'cream',
      tapePosition: 'top-left',
      imgClassName: 'object-cover object-top',
    },
    {
      id: 'concert-night',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_8.31.39_PM_cb688f6b.jpeg',
      alt: 'Soumya and Palak embracing on a concert lawn under night lights',
      caption: 'Crowd full of people, still just us',
      rotation: '-rotate-2',
      tapeVariant: 'burgundy',
      tapePosition: 'top-right',
      imgClassName: 'object-cover object-[50%_30%]',
    },
    {
      id: 'daytime-hug',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_8.31.33_PM__3__5cb17056.jpeg',
      alt: 'Soumya and Palak hugging outdoors by red foliage on a sunny day',
      caption: 'Ordinary afternoons made special',
      rotation: 'rotate-1',
      tapeVariant: 'rose',
      tapePosition: 'top-center',
      imgClassName: 'object-cover object-top',
    },
    {
      id: 'navratri-laugh',
      src: '/assets/aistudio/WhatsApp_Image_2026-12-13_at_8.31.40_PM__1__3f14491b.jpeg',
      alt: 'Candid laughing photo of Soumya and Palak at Parul University Navratri',
      caption: 'Pure unfiltered laughter',
      rotation: '-rotate-2',
      tapeVariant: 'cream',
      tapePosition: 'top-center',
      imgClassName: 'object-cover object-center scale-[1.6]',
    },
  ],
};

export const SITE_CONTENT = {
  recipientName: 'Soumya',
  senderName: 'Palak',
  archiveTitle: 'PROJECT SOUMYA.EXE',

  landing: {
    heading: 'Hieee Soumya!!!',
    subheading: 'Here is something Palak has created for you.',
    supportingText:
      'Some memories deserve more than just remembering. Some deserve to be relived, one little mystery at a time.',
    ctaLabel: 'Move Ahead →',
    continueCtaLabel: 'Continue Archive →',
    psNote: 'P.S. You might need your detective skills for this one.',
    terminalCommand: '$ npm run memories',
    terminalLines: [
      "> Initializing Soumya's memory archive...",
      '> Loading 6 encrypted files...',
      "> Access granted: Palak thinks you're special.",
    ],
  },

  chapters: [
    {
      id: 1,
      code: 'Chapter 01',
      shortLabel: '01',
      title: 'The First Glance',
      crypticIndexTitle: 'Signal in a Crowded Room',
      subtitle: 'Where a crowded room went quiet for a second',
      stampText: 'ARCHIVE · 01',
    },
    {
      id: 2,
      code: 'Chapter 02',
      shortLabel: '02',
      title: 'The Canteen Memory',
      crypticIndexTitle: 'Two Sleeves & a Cipher',
      subtitle: 'An old photograph tucked inside a memory box',
      stampText: 'ARCHIVE · 02',
    },
    {
      id: 3,
      code: 'Chapter 03',
      shortLabel: '03',
      title: 'Fatehgunj & Tradition',
      crypticIndexTitle: 'The Yearly Ritual',
      subtitle: 'Celebrating in Fatehgunj with the gifts I never skip',
      stampText: 'ARCHIVE · 03',
    },
    {
      id: 4,
      code: 'Chapter 04',
      shortLabel: '04',
      title: 'The Pit Parking Incident',
      crypticIndexTitle: 'Afternoon Shade // Log #04',
      subtitle: 'Recovered from an old computer archive',
      stampText: 'ARCHIVE · 04',
    },
    {
      id: 5,
      code: 'Chapter 05',
      shortLabel: '05',
      title: 'The First Party That Never Happened',
      crypticIndexTitle: 'The Unattended Invite',
      subtitle: 'Running late, missing the doors, and a quiz all about you',
      stampText: 'ARCHIVE · 05',
    },
    {
      id: 6,
      code: 'Chapter 06',
      shortLabel: '06',
      title: 'Our Little World',
      crypticIndexTitle: 'Across & Down: Us',
      subtitle: 'The daily campus crossword of our favorite moments',
      stampText: 'ARCHIVE · 06',
    },
  ] as ChapterMeta[],

  chapter1: {
    memoryParagraphs: [
      'Remember the first time we met? In a room full of people, I had come there for some work, and you were there too.',
      'And then... that eye interaction.',
    ],
    polaroidCaption: 'A room full of people, and one glance.',
    puzzleTitle: 'The Secret Nickname Riddle',
    puzzlePrompt:
      'Before this archive lets you in, prove it is really you: what is that one special nickname I love calling you?',
    answerLength: 5,
    acceptedAnswers: ['BHALU'],
    hints: [
      'It is not your real name — it is the cute, slightly furry nickname I call you.',
      '5 letters: starts with B and ends with U (think of a bear in Hindi).',
    ],
    wrongFeedback: 'Hmm, nice try — think of what I affectionately call you!',
    successMessage: 'Well, looks like you remember more than you admit.',
    nextButtonLabel: 'Unlock Chapter 02 →',
  },

  chapter2: {
    memoryParagraphs: [
      'You might not remember this one...',
      'Those two hands sitting together in white and grey, in the canteen.',
    ],
    photoCaption: 'White sleeve, grey sleeve — canteen table.',
    dateStamp: 'CANTEEN · MEMORY BOX',
    puzzleTitle: 'The Canteen Cipher Note',
    puzzlePrompt:
      'A secret favorite food phrase was scribbled on the back of this photograph using a Caesar shift (+3). Turn the decoder dial below to shift the letters back and reveal what is hidden.',
    encodedText: 'GDO EKDIIOH',
    correctShift: 3,
    acceptedAnswers: ['DAL BHAFFLE', 'DALBHAFFLE', 'DAL BAFFLE', 'DALBAFFLE'],
    hints: [
      'In a Caesar cipher (+3), every letter moved 3 steps forward (A became D). Slide the decoder dial to Shift -3 to reverse it.',
      'At Shift -3, G → D, D → A, O → L... and the second word is a classic comfort dish that goes right with dal!',
    ],
    wrongFeedback: 'Still scrambled — adjust the decoder dial until it reads a delicious two-word dish.',
    successMessage: "Maybe you don't remember every little detail, but I do.",
    nextButtonLabel: 'Unlock Chapter 03 →',
  },

  chapter3: {
    introHeading: 'Fatehgunj & My Unbroken Gift Streak',
    memoryParagraphs: [
      'Remember celebrating together in Fatehgunj?',
      'And of course, that one tradition I have kept on every single celebration — gifting you phone covers as always, along with perfumes.',
    ],
    introText:
      'Flip and pair all six keepsakes from Fatehgunj and my favorite yearly gift ritual to unlock the next chapter.',
    cards: [
      { id: 'cover', label: 'Phone Cover' },
      { id: 'perfume', label: 'Perfume' },
      { id: 'fatehgunj', label: 'Fatehgunj' },
      { id: 'gift', label: 'Gift Box' },
      { id: 'polaroid', label: 'Polaroid' },
      { id: 'heart', label: 'Memory Note' },
    ],
    hints: [
      'Tap "Peek a Pair" whenever you want a quick glimpse of two matching keepsakes.',
    ],
    successClue:
      'Every keepsake matched — phone covers, perfumes, and Fatehgunj memories intact! Next stop: an old archive file from the parking lot...',
    nextButtonLabel: 'Unlock Chapter 04 →',
  },

  chapter4: {
    memoryPhrase: 'Remember the pit parking area?',
    memorySubnote: 'Filed inside /archive/pit_parking_log.txt — requires SDE clearance to open.',
    photoCaption: 'Pit Parking Area · Sunny afternoon by the car.',
    photoPlaceholderTitle: 'Pit Parking Area Photograph',
    photoPlaceholderCaption: 'Photo slot reserved — drop image path in src/config/content.ts',
    puzzleTitle: 'Output Prediction Challenge',
    puzzlePrompt:
      'Read the archive script carefully and predict what console.log(favorite) prints when executed.',
    codeSnippet: `const spots = [
  { name: "canteen", visits: 4 },
  { name: "new food court", visits: 6 },
  { name: "pit parking", visits: 9 },
  { name: "main campus", visits: 7 },
];

const favorite = spots
  .filter((s) => s.visits > 6)
  .sort((a, b) => b.visits - a.visits)[0]
  .name.replace(" ", "_");

console.log(favorite);`,
    options: [
      { id: 'a', label: 'pit_parking' },
      { id: 'b', label: 'main campus' },
      { id: 'c', label: 'canteen' },
      { id: 'd', label: 'new food court' },
    ],
    correctOptionId: 'a',
    expectedStdout: 'pit_parking',
    explanation:
      'filter() keeps "pit parking" (9) and "main campus" (7). sort() orders them descending so index [0] is "pit parking", and .replace(" ", "_") turns it into "pit_parking".',
    hints: [
      'First check which spots have `visits > 6`, then notice `b.visits - a.visits` sorts highest first.',
      'Index `[0]` picks the highest visits count ("pit parking"), and `.replace(" ", "_")` swaps the space for an underscore.',
    ],
    wrongFeedback: 'Compiler disagrees — trace `.filter()`, `.sort()`, and `.replace()` one more time.',
    successMessage: 'Debugging skills: approved. Memory skills: still under evaluation.',
    nextButtonLabel: 'Unlock Chapter 05 →',
  },

  chapter5: {
    memoryParagraphs: [
      'Our first party together...',
      "I was late, and we couldn't even attend it.",
      'So instead, we just ended up hanging around in the campus.',
    ],
    photoCaption: 'The party we missed — and the walk we kept.',
    puzzleTitle: 'Late for the Party — Campus Night Catch',
    puzzlePrompt:
      'We missed the party gates — so catch 10 special memory keepsakes falling under the campus night sky while dodging the ticking late clocks!',
    targetScore: 10,
    hints: [
      'Slide your mouse or finger across the night sky (or use Left / Right arrow keys) to move your catcher.',
      'Catch glowing stars, hearts, gifts, and cold coffee (+1). Dodge the red ticking clocks so you do not lose a heart!',
    ],
    successMessage: "Maybe missing the party wasn't such a bad thing after all.",
    nextButtonLabel: 'Unlock Chapter 06 →',
  },

  chapter6: {
    newspaperTitle: 'THE CAMPUS CHRONICLE',
    newspaperSubtitle: 'Special Edition · Our Little World Crossword',
    introText:
      'Just like a Sunday newspaper crossword — read the Across and Down clues about our favorite campus memories and fill in every empty box to unlock the final envelope.',
    friendsCaption: 'Our close gang & endless laughter.',
    annotations: [
      { title: 'Our close gang', note: 'Parul University days & inside jokes' },
      { title: 'Thepla', note: 'The ultimate comfort snack' },
      { title: 'Santushti', note: 'Our go-to sweet stop' },
      { title: "Ajay's cold coffee", note: 'Non-negotiable campus ritual' },
      { title: 'Pasta', note: 'Always worth ordering one more plate' },
      { title: 'Our laughter', note: 'The things Soumya used to have & every campus moment' },
    ],
    successMessage: "Congratulations! You've successfully navigated through our little world.",
    lockedEnvelopeNote: 'One last envelope has been unlocked inside your archive.',
    finalButtonLabel: 'Open Your Last Memory →',
  },

  finalBirthday: {
    heading: 'Happy Birthday, Soumya!!! ❤️',
    supportingParagraphs: [
      'You made it through every little mystery, every memory and every challenge.',
      'But the best part was never the puzzles.',
      'It was all the little moments hidden behind them.',
    ],
    envelopePrompt: 'Sealed with all my favorite memories — click to open your letter from Palak',
    letterSalutation: 'Dear Soumya,',
    letterParagraphs: [
      'If you made it all the way here, first of all — good job, Bhalu (and yes, your SDE debugging skills definitely came in handy along the way).',
      'I wanted to make something that truly felt like us instead of an ordinary wish, because when I look back, the things I hold closest to my heart are all the quiet, unplanned moments that somehow turned into my favorite memories.',
      'I still remember that very first time in a room full of people — I had just walked in for some work, and then there was that one eye interaction I never really forgot. I remember those two hands sitting together in white and grey in the canteen, our dal bhaffle cravings, and celebrating your birthday together in Fatehgunj with my forever tradition of gifting you phone covers and perfumes.',
      'I still smile every time I think about the pit parking area, or our first party together where I was late and we could not even attend it — and yet just wandering around campus with you ended up meaning more to me than any party ever could.',
      'And our little world — our close gang, our endless laughter, thepla, Santushti, Ajay’s cold coffee, pasta, all the little things you used to have, and every go-to campus food stop — I genuinely miss how effortless and warm those days felt just having you right there.',
      "Also, I know you might be a little mad at me for spending so much time making this instead of doing my office work or studying something productive. But listen, I won't be there with you on your birthday, so I have the entire day to put all this together. So please, for once, don't be mad at me, okay? Let me have this one. ❤️",
      "And honestly, I have asked you at least a hundred times what you wanted for your birthday because, for the first time, I genuinely had no idea what to get you. You somehow managed to keep me confused every single time, and you still haven't told me what you actually need! I tried, okay? 😂",
      "Maybe it's not the perfect gift, and maybe it's not something you would have asked for, but I wanted to give you something that couldn't just be bought from a store. Something I could make myself, with little pieces of memories, silly moments and things that are special to us.",
      "So, even though I can't be there in person to celebrate with you, I hope this makes you feel a little bit like I'm there. ❤️",
      'Thank you for being my safe place, my favorite person to laugh with, and someone who makes even ordinary days feel worth remembering. I am so proud of the person you are becoming, and I hope this year brings you peace, happiness, zero production bugs, and so many more memories for us to keep.',
    ],
    letterSignOff: 'Yours lovely,',
    letterSignature: 'Palak ❤️',
    oneLastThingButton: 'One Last Thing...',
    oneLastThingTitle: 'Before you close this archive...',
    oneLastThingMessage:
      'No matter how far apart we are on a birthday or how busy life gets, you will always have the warmest corner of my heart — right next to cold coffee, phone covers, missed parties, and every little memory we built together. Happy Birthday, my Bhalu. ❤️ — Palak',
  },
};
