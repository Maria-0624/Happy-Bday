/**
 * ─────────────────────────────────────────────────────────────
 *  EVERYTHING you might want to edit lives in this one file:
 *  names, letter, photo paths, music, date options, colours and
 *  animation settings.  Components never hard-code any of it.
 *
 *  To swap a photo: just replace the file in
 *  public/assets/images/... with the SAME file name.
 * ─────────────────────────────────────────────────────────────
 */

// Works in dev, in the built site, and when hosted in a sub-folder.
const BASE = import.meta.env.BASE_URL || './';
const asset = (path) => `${BASE}assets/${path}`;

export const birthdayConfig = {
  /* ───────────── WHO ───────────── */
  person: {
    name: 'Kamran',
    nicknames: ['Kaamu', 'Hamama'],
  },

  /* ───────────── PAGE 1 ───────────── */
  heading: 'Happy Birthday, My Kaamu!',

  envelope: {
    openHint: 'Tap the seal to open ♡',
  },

  // Each string is one paragraph. Kept exactly as written.
  letter: [
    "Happy birthday, my favorite person. Today is all about celebrating you, and I'm so grateful that Allah brought us together and that I get to spend my life with you. I hope you are always happy, and that life is always on your side so much that you get everything you deserve. And I'm so proud of you and of the person you are becoming.",
    'I hope this year brings you so much happiness that your cheeks start hurting from smiling, and that you always stay healthy and become even more successful. May we make many more memories like this, and may I be by your side in all your happy moments, cherishing every moment with you. And if there are any ups and downs, may I still be by your side.',
    "I just want you to have lifetime happiness, and may all your wishes, big and small, be fulfilled this year. And I can't wait to spend another year with you and become even closer.", 
    'And once again, Happy Birthday, my Hamama.',
  ],

  /* ───────────── BUTTON / UI TEXT ───────────── */
  text: {
    next: 'Next ♡',
    page2: {
      title: 'Our Little Photo Booth',
      giftCaption: 'Click Here ♡',
      giftCaptionPlaying: 'Playing ♪ tap to pause',
      giftCaptionPaused: 'Paused – tap to play ♡',
      memeCaption: 'when the duck brings flowers and the cat pretends not to care',
    },
    page3: {
      heading: 'Where do you want us to go, my love?',
      subheading: 'Choose a gift ♡',
      chosenChip: 'You picked this one ♡',
    },
    page4: {
      heading: 'Waittt, my love! ♡',
      question: 'Do you want to see your gifts?',
      yes: 'YES PLEASE ♡',
      no: 'NO THANKS',
      noMessage: 'Awww, wrong answer, baby! Try again ♡',
      tryAgain: 'Try again ♡',
      bazinga: 'BAZINGA!!!',
      meetMe: 'Meet me to see your gifts! ♡',
    },
    page5: {
      heading: 'Thank You For Being My Favourite Person ♡',
      subtitle: 'Every memory with you is my favourite kind of happiness.',
      replay: 'See it all again ♡',
    },
  },

  /* ───────────── PHOTOS ─────────────
     Replace the files in public/assets/images/... (same names) and you're done. */
  photos: {
    page1: { main: asset('images/page1/couple-main.jpg') },
    page2: [1, 2, 3, 4, 5, 6].map((n) => asset(`images/page2/photo-${n}.jpg`)),
    page3: {
      mall: asset('images/page3/mall-date.jpg'),
      park: asset('images/page3/park-date.jpg'),
      restaurant: asset('images/page3/restaurant-date.jpg'),
    },
    // 18 tiles make the heart. Use as many as you like (1–18): missing ones re-use your other photos.
    page5: Array.from({ length: 18 }, (_, i) => asset(`images/page5/heart-photo-${i + 1}.jpg`)),
  },

  /* ───────────── MUSIC ───────────── */
  audio: {
    birthday: {
      id: 'birthday',
      label: 'Birthday song',
      src: asset('audio/cat-happy-birthday.mpeg'),
      loop: true,
      volume: 0.9,
    },
    eyes: {
      id: 'eyes',
      label: "Can't Take My Eyes Off You",
      src: asset('audio/cant-take-my-eyes-off-you.mpeg'),
      loop: true,
      volume: 0.9,
    },
  },

  /* ───────────── PAGE 3: DATE OPTIONS ───────────── */
  dateOptions: [
    {
      id: 'mall',
      label: 'Option 1', //  shown on the closed gift
      title: 'Our Little Mall Date', //  revealed when the gift is opened (and on the BAZINGA page)
      image: 'mall',
      scene: 'mall',
      box: { body: '#f7c6d3', lid: '#f4b2c4', ribbon: '#a9bf8a' },
      description:
        "A day of roaming around the mall, playing games, exploring our favourite shops and eating all the yummy food. Honestly, even the simplest mall trip becomes special when I'm with you.",
    },
    {
      id: 'park',
      label: 'Option 2', //  shown on the closed gift
      title: 'A Sunset With You', //  revealed when the gift is opened (and on the BAZINGA page)
      image: 'park',
      scene: 'park',
      box: { body: '#fff0b8', lid: '#ffe699', ribbon: '#f4a9bc' },
      description:
        'Watching the sunset together, and taking a walk around the park, talking about everything and absolutely nothing, and staying together until the sun goes down. I think even the quietest moments become my favourite when I\'m with you.',
    },
    {
      id: 'restaurant',
      label: 'Option 3', //  shown on the closed gift
      title: 'A Little Treat Day For You', //  revealed when the gift is opened (and on the BAZINGA page)
      image: 'restaurant',
      scene: 'treat',
      box: { body: '#cfe3f3', lid: '#b9d6ee', ribbon: '#f4a9bc' },
      description:
        "A relaxing lunch together followed by a little shopping for you. Eating together is honestly the best part of any day, especially when I'm sitting beside you. And of course, today is all about spoiling you!",
    },
  ],

  /* ───────────── COLOURS ─────────────
     These are pushed into CSS variables at start-up (see utils/applyTheme.js). */
  colors: {
    pink: '#f4a9bc', //        soft pastel pink
    blush: '#fbd9e1', //       blush pink
    blushDeep: '#ee8fa9', //   cheeks, hearts
    sage: '#a9bf8a', //        sage green
    olive: '#7c9440', //       light olive (headings)
    oliveDeep: '#5f7330', //   text on green
    cream: '#fff7ea', //       paper
    ivory: '#fffdf6', //       page base
    butter: '#fff3bf', //      very light yellow
    sky: '#c3dbef', //         subtle pastel blue
    ink: '#5b4a45', //         body text (warm brown, never black)
    duck: '#ffd84d', //        duck body
    duckEdge: '#f0b53a', //    duck outline
  },

  /* ───────────── ANIMATION SETTINGS ───────────── */
  animation: {
    envelope: {
      flapMs: 1100, //   flap opens
      cardMs: 1300, //   card slides out
      expandMs: 1000, // card expands into the birthday screen
    },
    pageTransitionMs: 420,
    confetti: {
      perSide: 34, //       pieces from EACH edge (mobile uses ~60% of this)
      durationMs: 5200,
    },
    floating: { hearts: 14, petals: 9 }, // ambient decorations per page
    photoBoothSeconds: 26, // time for one full vertical loop (bigger = slower)
    heartbeatSeconds: 2.4,
  },
};

export default birthdayConfig;
