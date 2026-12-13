/* Everything the galaxy says. Edit the words here, nothing else needs to change. */
(function () {
  "use strict";
  window.AP = window.AP || {};

  var RING = ["0", "1", "2"];

  window.AP.data = {
    sun: {
      id: "sun",
      note: "this is where the ideas start",
      title: "The star",
      orb: "radial-gradient(circle at 36% 30%, #d4667e 0%, #b23c55 18%, #8d2438 42%, #5f1423 72%, #3a0c16 100%)",
      glow: "rgba(168,52,74,.6)",
      body: [
        "Everything in here orbits one thing: <mark>I just love learning</mark>. All the time. I can't help it."
      ],
      facts: [],
      secret: "You found the hidden bit. If I'm quiet and smiling when we first meet, I'm not judging you. I just don't say much about myself until I know someone, and I'm really happy you're telling me about yourself."
    },
    planets: [
      {
        id: "code", name: "Code & Robots", saturn: true, ring: 0, phase: 0.55, size: 84,
        c: ["#c8bbbe", "#6e6164", "#211a1c"], glow: "rgba(201,187,190,.35)",
        detail: "repeating-linear-gradient(0deg, transparent 0 10px, rgba(18,13,14,.28) 10px 11px), repeating-linear-gradient(90deg, transparent 0 14px, rgba(18,13,14,.22) 14px 15px)",
        note: "my favourite subject, by far",
        body: [
          "Computing is my favourite subject by a long way. I code in Python and I build things with my Arduino R4 WiFi, which is my favourite thing I own.",
          "I like fixing things, especially old tech, and I take a lot of it apart. I'm also a bit of a robotics-parts hoarder."
        ],
        facts: ["Python", "Built an ultrasonic sensor so far, with more to come", "Takes old tech apart to see what's inside"]
      },
      {
        id: "music", name: "Music", ring: 0, phase: 2.65, size: 72,
        c: ["#a066a2", "#5a2f5c", "#190b1b"], glow: "rgba(160,102,162,.4)",
        detail: "radial-gradient(circle, rgba(18,13,14,.9) 0 6%, transparent 7%), repeating-radial-gradient(circle, transparent 0 5%, rgba(18,13,14,.3) 5% 6%)",
        note: "91,000 minutes on Spotify Wrapped",
        body: [
          "I just passed my Grade 3 piano exam, and I recently started the harmonica. I listen to a lot of music: Chase Atlantic, Artemas and Sade.",
          "My favourite album is Sade's <mark>Diamond Life</mark>."
        ],
        facts: ["Piano: Grade 3 passed", "Harmonica: just started", "91,000 minutes on Spotify Wrapped. For some people that's not much, for me it is."]
      },
      {
        id: "books", name: "Books", ring: 0, phase: 4.75, size: 72,
        c: ["#c3a898", "#80594a", "#25150f"], glow: "rgba(195,168,152,.3)",
        detail: "repeating-linear-gradient(90deg, transparent 0 9px, rgba(18,13,14,.3) 9px 11px)",
        note: "reading Crime and Punishment",
        body: [
          "I'm reading Dostoevsky's <mark>Crime and Punishment</mark> right now, and I've already read A Dream of a Ridiculous Man.",
          "My to-read list for 2027 is long: The Idiot, The Brothers Karamazov, The Master and Margarita, Dracula, 1984, Brave New World, The Stranger, No Longer Human, The Secret History and more. It will live on a bookshelf further down."
        ],
        facts: ["Now: Crime and Punishment", "Read: A Dream of a Ridiculous Man", "Next year: a lot of Dostoevsky"]
      },
      {
        id: "art", name: "Art", ring: 1, phase: 1.1, size: 100,
        c: ["#c9617a", "#7b1e2b", "#25090f"], glow: "rgba(201,86,111,.45)",
        detail: "radial-gradient(circle at 70% 68%, rgba(239,232,229,.16) 0 9%, transparent 10%), radial-gradient(circle at 28% 62%, rgba(18,13,14,.32) 0 11%, transparent 12%), radial-gradient(circle at 56% 22%, rgba(18,13,14,.26) 0 7%, transparent 8%)",
        note: "pencil, gouache, oil pastel, ink",
        body: [
          "I draw and paint all the time. Gouache is my favourite, and I love oil pastels too. I have lots of sketchbooks, and most of what is in my head ends up on paper first."
        ],
        facts: ["Art class, and a pile of sketchbooks", "Gouache, oil pastel, pencil and ink", "A sketchbook room opens further down soon"]
      },
      {
        id: "teaching", name: "Teaching", ring: 1, phase: 3.25, size: 76,
        c: ["#efe8e5", "#a59a9d", "#2b2124"], glow: "rgba(239,232,229,.3)",
        detail: "repeating-linear-gradient(165deg, transparent 0 13%, rgba(18,13,14,.1) 13% 21%)",
        note: "I'm quite a teacher",
        body: [
          "I run <mark>Word Scout</mark>, where I host sessions three times a week for children preparing for the 11+.",
          "I also host the computing club at my school every week, and about twenty people come."
        ],
        facts: ["Word Scout: three sessions a week", "Computing club: every week, about 20 people", "At my best, I'm leading"]
      },
      {
        id: "roots", name: "Roots", ring: 1, phase: 5.35, size: 74,
        c: ["#c0a2a8", "#734f59", "#1e1114"], glow: "rgba(192,162,168,.3)",
        detail: "radial-gradient(ellipse at 30% 36%, rgba(18,13,14,.3) 0 18%, transparent 19%), radial-gradient(ellipse at 66% 64%, rgba(18,13,14,.26) 0 22%, transparent 23%)",
        note: "Romanian, Moldovan, English",
        body: [
          "I was born in Romania, my family is Moldovan, and I moved to England when I was five. I speak Romanian and English.",
          "I don't remember much of Romania, but I know a lot about Moldova. I also love France and Switzerland."
        ],
        facts: ["Speaks Romanian and English", "Studies French at school", "Loves France and Switzerland"],
        letter: true
      },
      {
        id: "kickboxing", name: "Kickboxing", ring: 2, phase: 0.0, size: 72,
        c: ["#d2607a", "#8a1f31", "#1d0709"], glow: "rgba(210,96,122,.4)",
        detail: "linear-gradient(118deg, transparent 43%, rgba(10,4,6,.78) 45% 55%, transparent 57%)",
        note: "green-black belt",
        body: [
          "I do kickboxing, and I'm a <mark>green-black belt</mark>."
        ],
        facts: ["Green-black belt"]
      },
      {
        id: "anime", name: "Anime & Games", ring: 2, phase: 2.09, size: 74,
        c: ["#8a58a0", "#3d2042", "#0e0610"], glow: "rgba(138,88,160,.4)",
        detail: "radial-gradient(circle at 22% 30%, rgba(239,232,229,.8) 0 2%, transparent 3%), radial-gradient(circle at 70% 20%, rgba(239,232,229,.7) 0 1.5%, transparent 2.5%), radial-gradient(circle at 60% 72%, rgba(239,232,229,.8) 0 2%, transparent 3%), radial-gradient(circle at 30% 76%, rgba(239,232,229,.6) 0 1.5%, transparent 2.5%)",
        note: "Dandadan, mostly",
        body: [
          "I really like anime: Tokyo Ghoul, Kakegurui, Yotsuba, Death Note, and <mark>Dandadan</mark> most of all. There's a small Okarun hiding somewhere on this site.",
          "Games: Danganronpa is a favourite, and I've played Animal Crossing."
        ],
        facts: ["Favourite anime: Dandadan", "Favourite game series: Danganronpa", "One of my favourite YouTubers: Jay from Cub Scouts"]
      },
      {
        id: "ambitions", name: "Ambitions", saturn: true, ring: 2, phase: 4.19, size: 76,
        c: ["#fff3ef", "#d8b3bb", "#5a2a38"], glow: "rgba(255,243,239,.45)",
        detail: "none",
        note: "ambitious, determined, passionate, visionary",
        body: [
          "Those four words are my mum's. What I want is to be <mark>an inspirational person</mark>.",
          "When I'm at my best I'm leading, I take people's advice and build it into my own plan, and everything goes to plan. I love lists, notebooks and learning."
        ],
        facts: ["Goal: to inspire people", "Owns far too many notebooks", "Always learning something"]
      }
    ],

    sketchbook: [
      { src: "assets/art/ink-cat.jpg", medium: "ink", dd: [["pawprints", 66, -1, 22, 14], ["note", "he has opinions", 10, 1.5, -3], ["stars", 2, 60, 14, -10]], w: 924, h: 1500, title: "the ink cat", alt: "A spotty cat drawn in black ink, sitting and looking straight out of the page." },
      { src: "assets/art/eiffel.jpg", medium: "pencil", dd: [["plane", 68, -1, 22, -8], ["note", "iron lace, from underneath", 8, 1.2, 2], ["hatch", 0, 64, 16, 0]], w: 1008, h: 1327, title: "the tower", alt: "The Eiffel Tower seen from below, drawn in pencil." },
      { src: "assets/art/train-carriage.jpg", medium: "gouache", dd: [["ticket", 66, 0, 24, 8], ["arrow", 3, 60, 16, -20], ["note", "last stop?", 14, 1.5, -2]], w: 1025, h: 1500, title: "the train carriage", alt: "A painted view down the aisle of a train carriage, with blue seats and a long pale floor." },
      { src: "assets/art/night-harbour.jpg", medium: "gouache", dd: [["lighthouse", 72, -2, 18, 6], ["waves", 0, 70, 26, 0], ["note", "the light is the best bit", 8, 1.4, 1.5]], w: 1500, h: 1293, title: "night harbour", alt: "A painted harbour at night under heavy clouds, with a sailing boat and a lighthouse glowing." },
      { src: "assets/art/lilies.jpg", medium: "oil pastel", dd: [["lily", 66, -3, 26, 10], ["leaf", 0, 62, 18, -30], ["note", "blue, obviously", 10, 1.3, -2]], w: 1500, h: 1137, title: "blue lilies", alt: "Glowing blue and green lilies on a deep blue background, in oil pastel." },
      { src: "assets/art/faces-suit.jpg", medium: "pencil and gouache", dd: [["stars", 68, 0, 18, 10], ["hatch", 2, 62, 16, 0], ["note", "tongue out", 12, 1.4, 3]], w: 1087, h: 1500, title: "the loud jacket", alt: "A man in a suit jacket made of colourful faces, pulling a face with his eyes shut and tongue out." },
      { src: "assets/art/landscape.jpg", medium: "gouache", dd: [["leaf", 66, -2, 22, 15], ["pawprints", 0, 64, 18, 40], ["note", "follow the red path", 8, 1.3, -2]], w: 1144, h: 1500, title: "a garden by the sea", alt: "A bright painted landscape with a red path, green hills, a tall tree and the sea behind." },
      { src: "assets/art/mug-orange.jpg", medium: "gouache", dd: [["steam", 70, -4, 16, 0], ["orange", 2, 60, 18, -10], ["note", "snack time", 14, 1.3, 2]], w: 1500, h: 1074, title: "a mug and an orange", alt: "A painted still life of a blue striped mug and an orange on a grey table." },
      { src: "assets/art/deep-sea.jpg", medium: "pencil", dd: [["bubbles", 70, -2, 18, 0], ["fish", 2, 62, 24, -6], ["note", "very far down", 12, 1.3, -1.5]], w: 1500, h: 1102, title: "deep down", alt: "A pencil drawing of a shrimp, a whale and a small frog floating in dark water." }
    ],
    puzzle: {
      pieces: [
        { long: "Dostoevsky wrote Crime and Punishment, which I'm reading right now." },
        { long: "Kafka's The Metamorphosis is on my 2027 reading list." },
        { long: "I drew my own cover for Sade's Diamond Life, and it lives on my vinyl shelf." },
        { long: "Chase Atlantic and Artemas are the other two records on that shelf." },
        { long: "I love Pusheen. I have three of them, and I'm not sorry." },
        { long: "Okarun from Dandadan lives on my shelf, wearing a cat costume." },
        { long: "I really like France, and Switzerland too." },
        { long: "Corn the duck is my favourite plushie, and the only yellow thing I allow." },
        { long: "The Master and the Margarita is next in line after Crime and Punishment." }
      ]
    },

    ringFactors: {
      landscape: { W: 1000, H: 640, a: 470, b: 265, tilt: -12, f: [0.46, 0.72, 0.97] },
      portrait:  { W: 600,  H: 1000, a: 215, b: 460, tilt: 10,  f: [0.5, 0.76, 0.98] }
    },
    ringSpeeds: [0.075, 0.048, 0.032], // radians per second

    cornLines: [
      "quack.",
      "My birthday is on 11 February. Please remember.",
      "I'm the only yellow thing here. I'm very proud of that.",
      "Peach says hi. Peach is shy.",
      "Have you found Okarun yet?"
    ]
  };
})();
