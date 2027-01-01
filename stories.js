// The story behind each tool, shown by story.html?tool=<key>.
// The key is the `story` value of the tool in tools.js, which also gives the name, colours and picture.
//
// intro     one or two sentences at the top of the page
// sections  a heading and its paragraphs, where [words](https://address) makes a link
// shots     screenshots in stories/: file, width, height, and a caption that also describes the picture

const STORIES = {
  tally: {
    intro: "A score keeper that lets you pause a game, go and play pétanque, and come back to it.",
    sections: [
      {
        title: "Why I built it",
        text: [
          "I play a lot of games with my friends. Sometimes we have paper and a pen, sometimes paper but no pen, and some games have no score sheet at all.",
          "I found an app that did the job well, but the free version was full of ads and kept only one game at a time. If it closed while we were playing, the scores were gone. I didn't want to pay just to keep my scores, so I built my own.",
        ],
      },
      {
        title: "The blind test",
        text: [
          "Once, we played a blind test where everyone picked songs from their own playlist. I kept the score, until it was my turn to play the songs. Someone else had to take over on their phone, and we had to read every score out loud.",
          "Now a game can move to another phone: one shows a QR code, the other scans it, and the scores come along.",
        ],
      },
      {
        title: "Keeping it small",
        text: [
          "Tally has grown since, with saved groups of players, rematches, statistics, dice and a timer. But I'd rather have several little apps that each do one thing than a single one that turns into a mess.",
        ],
      },
    ],
    shots: [
      { file: "tally-home.webp", width: 780, height: 1120, caption: "Two games running at once" },
      { file: "tally-game.webp", width: 780, height: 1120, caption: "A game scored round by round" },
      { file: "tally-share.webp", width: 780, height: 1120, caption: "Handing a game to another phone" },
    ],
  },

  hitster: {
    intro: "Hitster cards are made for Spotify. This lets you pick where the song opens.",
    sections: [
      {
        title: "Why I built it",
        text: [
          "In Hitster, you scan a card and the song plays in Spotify. I wanted to open it in YouTube Music instead, so I made a scanner that reads the same cards and gives you the choice.",
        ],
      },
      {
        title: "How it knows the song",
        text: [
          "The code on a card only holds a box and a card number, not a title. The app comes with the 308 songs of the “Tubes 100% Français” box, each with its Spotify and YouTube Music links.",
          "For other boxes, it can download a list from Music IDs or ask it at each scan. If a card is still unknown, you can propose the song.",
        ],
      },
    ],
    shots: [
      { file: "hitster.webp", width: 780, height: 1120, caption: "A scanned card, and where to open it" },
    ],
  },

  "scan-devine": {
    intro: "We were given a game whose cards could no longer be scanned. This makes them work again.",
    sections: [
      {
        title: "Why I built it",
        text: [
          "We received the Shazam board game as a gift. You're meant to scan the code on each card with the Shazam app, but the app no longer had a way to scan those codes.",
          "So I rebuilt a scanner for them. And as with Hitster Companion, you can open the song in YouTube Music or Spotify.",
        ],
      },
      {
        title: "Reading the ring",
        text: [
          "The code is a ring of 48 slots around a black disc. Some slots are the same on every card, and 29 of them, black or white, say which card it is.",
          "A camera can get one or two of them wrong, so the app reads the card several times and looks for the closest one it knows. Each code is then linked to the song on YouTube Music and Spotify.",
        ],
      },
    ],
    shots: [
      { file: "scan.webp", width: 780, height: 1400, caption: "A recognised card, here a test card" },
    ],
  },

  "music-ids": {
    intro: "It started with a playlist I wanted to copy from Spotify to YouTube Music.",
    sections: [
      {
        title: "Why I built it",
        text: [
          "Every service gives a song its own ID. To copy a playlist from one to another, you first need to know which ID matches which. I wanted a place to look that up.",
          "The two card game scanners need the same thing: a card on one side, a song on YouTube Music or Spotify on the other. So they can now use Music IDs too.",
        ],
      },
      {
        title: "Checked by hand",
        text: [
          "Nothing is filled in automatically. Anyone can propose a song or a missing ID, and I check it before it appears.",
        ],
      },
      {
        title: "Open to others",
        text: [
          "The data is there for other people's tools as well. The API is described on the site, so anyone can build on it.",
        ],
      },
    ],
    shots: [
      { file: "music-ids.webp", width: 780, height: 1520, caption: "One song and its IDs" },
    ],
  },

  "game-vault": {
    intro: "The board and card games we have at home, with their rules.",
    sections: [
      {
        title: "Why I built it",
        text: [
          "I wanted to store the rules of our games in a format that's easy to share. Cooklang does that for recipes: each one is a simple text file that anyone can read. I wanted the same for game rules, so I made a format for them, called Tabula.",
        ],
      },
      {
        title: "How it works",
        text: [
          "Each game is one text file, and the whole site is generated from those files. Tabula's specification and its tools are [on GitHub](https://github.com/Laendrun/tabula).",
          "Because the format knows about player counts, variants and extensions, a page can show only the rules that matter for the game you're about to play.",
        ],
      },
      {
        title: "From the rules to the score",
        text: [
          "Games that count points have a button that opens Tally with the scoring already set up. You only add the players.",
        ],
      },
      {
        title: "Still growing",
        text: [
          "Rewriting the rules of a game takes time, so I add them little by little. The rest of my games will follow, and maybe some that we borrow from the library.",
        ],
      },
    ],
    shots: [
      { file: "game-vault-home.webp", width: 780, height: 1520, caption: "Finding a game by players and time" },
      { file: "game-vault-skyjo.webp", width: 780, height: 1520, caption: "A game's page, with the button to Tally" },
    ],
  },

  books: {
    intro: "A reading tracker that looks like a real bookcase, with a new one for every year.",
    sections: [
      {
        title: "Why I built it",
        text: [
          "I kept track of my books in an app, and I wanted a basic version of it without the social part: what I want to read, what I'm reading, what I've read, and the page I'm on.",
          "And I wanted to see my books on a shelf. Each year has its own bookcase, which grows with every book you finish.",
        ],
      },
      {
        title: "Then came the cats",
        text: [
          "I added little cats to the shelves: on top, on the side, next to the books. You can even stroke them. Decorations appear as you read, the shelves follow the seasons, and the book you're reading sits open on a stand.",
        ],
      },
    ],
    shots: [
      { file: "books.webp", width: 1400, height: 619, caption: "A year of reading, with sample books" },
      { file: "books-night.webp", width: 585, height: 1030, caption: "The same shelves at night" },
    ],
  },
};
