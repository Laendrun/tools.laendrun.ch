// The list of tools. To add one, copy a block, change it and save.
//
// name         title on the card
// description  one or two sentences
// url          where the card leads
// color        card background
// ink          text colour on that background
// note         optional, small line such as the language
// art          optional picture in art/ (without one, the card shows the first letter)

const TOOLS = [
  {
    name: "Tally",
    description: "Keep score for card, board, dice and lawn games. No ads, works offline, and several games can run at once.",
    url: "https://tally.laendrun.ch",
    color: "#14171a",
    ink: "#ffffff",
    art: "art/tally.svg",
  },
  {
    name: "Hitster Companion",
    description: "Scan a Hitster card and open its song in YouTube Music or Spotify. Knows the “Tubes 100% Français” edition.",
    url: "https://hitster.laendrun.ch",
    color: "#ff5c93",
    ink: "#2a0413",
    note: "In French",
    art: "art/hitster.svg",
  },
  {
    name: "Scan & Devine",
    description: "Scan a card from the Shazam game, listen to the extract and guess. Then look the song up in YouTube Music or Spotify.",
    url: "https://shazam.laendrun.ch",
    color: "#f5c800",
    ink: "#221b00",
    note: "In French",
    art: "art/scan-devine.svg",
  },
];
