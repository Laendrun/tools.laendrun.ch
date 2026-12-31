// The list of tools. To add one, copy a block, change it and save.
//
// name         title on the card
// description  one or two sentences
// tags         shown on the card; one that several tools share also becomes a filter button
// keywords     optional, extra words for the search only, such as synonyms or French words
// url          where the card leads
// color        card background
// ink          text colour on that background
// note         optional, small line such as the language
// by           optional, the author when it isn't mine; the card then goes under “Made by others”
// art          optional picture in art/ (without one, the card shows the first letter)

const TOOLS = [
  {
    name: "Tally",
    description: "Keep score for card, board, dice and lawn games. No ads, works offline, and several games can run at once.",
    tags: ["games", "score"],
    keywords: "points scoreboard counter jeux compter",
    url: "https://tally.laendrun.ch",
    color: "#14171a",
    ink: "#ffffff",
    art: "art/tally.svg",
  },
  {
    name: "Hitster Companion",
    description: "Scan a Hitster card and open its song in YouTube Music or Spotify. Knows the “Tubes 100% Français” edition.",
    tags: ["games", "music", "scanner"],
    keywords: "qr code song jeux musique chanson carte",
    url: "https://hitster.laendrun.ch",
    color: "#ff5c93",
    ink: "#2a0413",
    note: "In French",
    art: "art/hitster.svg",
  },
  {
    name: "Scan & Devine",
    description: "Scan a card from the Shazam game, listen to the extract and guess. Then look the song up in YouTube Music or Spotify.",
    tags: ["games", "music", "scanner"],
    keywords: "song quiz jeux musique chanson carte",
    url: "https://shazam.laendrun.ch",
    color: "#f5c800",
    ink: "#221b00",
    note: "In French",
    art: "art/scan-devine.svg",
  },
  {
    name: "Music IDs",
    description: "Look up a song and find its ID on streaming services, Hitster cards and Shazam game cards. If one is missing, propose it.",
    tags: ["music", "database"],
    keywords: "song track isrc deezer apple tidal musique chanson",
    url: "https://music.laendrun.ch",
    color: "#2456e0",
    ink: "#ffffff",
    art: "art/music-ids.svg",
  },
  {
    name: "Game Vault",
    description: "Browse my board and card games by number of players and play time, then open the rules. Many have a short summary of the key ones.",
    tags: ["games", "rules"],
    keywords: "board game boardgame library jeux de société règles ludothèque",
    url: "https://games.laendrun.ch",
    color: "#ff7a33",
    ink: "#2b1000",
    note: "In French",
    art: "art/game-vault.svg",
  },
  {
    name: "Ma bibliothèque",
    description: "Track the books you want to read, are reading or have finished. Each year gets its own bookcase that fills up as you read. You need an invite code to sign up.",
    tags: ["books", "tracker"],
    keywords: "library reading isbn storygraph livres lecture lire",
    url: "https://books.laendrun.ch",
    color: "#0f625f",
    ink: "#ffffff",
    note: "In French",
    art: "art/books.svg",
  },
  {
    name: "IT Tools",
    description: "A big collection of small tools for developers: converters, generators, formatters and more. Not one of mine, but too good to rebuild.",
    tags: ["developer", "converter"],
    keywords: "json base64 hash uuid regex qr code password dev développeur convertir",
    url: "https://it-tools.tech",
    color: "#dfe4e8",
    ink: "#14171a",
    by: "Corentin Thomasset",
    art: "art/it-tools.svg",
  },
  {
    name: "PDF24 Tools",
    description: "Merge, split, compress, convert or sign PDFs for free. Most tools upload your file to PDF24's servers, which delete it within an hour of its last use.",
    tags: ["pdf", "files", "converter"],
    keywords: "document word ocr merge fichiers fusionner convertir signer",
    url: "https://tools.pdf24.org",
    color: "#f6d5d0",
    ink: "#2b0d0a",
    by: "geek software GmbH",
    art: "art/pdf24.svg",
  },
  {
    name: "Excalidraw",
    description: "A whiteboard for quick sketches and diagrams that look hand-drawn. It saves in your browser, and you can share a link to draw together.",
    tags: ["drawing", "sharing"],
    keywords: "draw diagram flowchart mockup dessin schéma",
    url: "https://excalidraw.com",
    color: "#dcd8fa",
    ink: "#1d1743",
    by: "the Excalidraw team",
    art: "art/excalidraw.svg",
  },
  {
    name: "SwissTransfer",
    description: "Send files that are too big for an email by sharing a download link. No account needed.",
    tags: ["files", "sharing"],
    keywords: "upload send large wetransfer fichiers envoyer partager",
    url: "https://swisstransfer.laendrun.ch",
    color: "#cde3ea",
    ink: "#0c2830",
    by: "Infomaniak",
    art: "art/swisstransfer.svg",
  },
  {
    name: "kPaste",
    description: "Share a password or a private message with an encrypted link. It expires after the time you choose, or as soon as it has been read.",
    tags: ["sharing", "privacy"],
    keywords: "secret pastebin text code mot de passe partager",
    url: "https://kpaste.laendrun.ch",
    color: "#cde8d9",
    ink: "#0a2e20",
    by: "Infomaniak",
    art: "art/kpaste.svg",
  },
];
