
const accents = [
  "#7048e8",
  "#cc32d7",
  "#ed8b25",
  "#9c420d",
  "#087df6",
  "#087a6e",
  "#00b3d7",
  "#143e91",
];
function createGames(names, provider, prefix, symbols) {
  return names.map((name, index) => ({
    id: `${prefix}-${index}`,
    name,
    provider,
    imageUrl: null,
    accent: accents[index % accents.length],
    symbol: symbols[index % symbols.length],
  }));
}

export const casinoFixture = {
  banners: [
    {
      id: "season",
      eyebrow: "CRYPTO SEASON",
      title: "200,000 USDT in\nthe Crypto Season: Mix\ntournament",
      description: "A new season. A whole new level.",
      imageUrl: null,
      theme: "season",
    },
    {
      id: "weekly",
      eyebrow: "GAME OF THE WEEK",
      title: "Best game\nof the week",
      description: "100HP Gaming",
      imageUrl: null,
      theme: "weekly",
    },
  ],
  sections: [
    {
      id: "originals",
      title: "Nexora games",
      icon: "N",
      games: createGames(
        [
          "Lucky Jet",
          "Rocket Queen",
          "Coinflip",
          "Limbo",
          "Crash",
          "Lucky Road",
          "Mines",
          "Blackjack",
        ],
        "Nexora Games",
        "original",
        ["✦", "♛", "◉", "★", "ϟ", "◆", "✹", "♠"],
      ),
    },
    {
      id: "live",
      title: "Live casino",
      icon: "♧",
      games: createGames(
        [
          "Crazy Time",
          "Hindi Blackjack",
          "Ice Fishing",
          "Lightning Roulette",
          "Funky Time",
          "Lightning Storm",
          "VIP Blackjack",
          "Roulette",
        ],
        "Evolution",
        "live",
        ["◉", "♠", "❄", "♜", "✦", "ϟ"],
      ),
    },
    {
      id: "india",
      title: "Top 20 in India",
      icon: "★",
      games: createGames(
        [
          "Aviator",
          "Fortune Gems 2",
          "JetX",
          "777 Coins",
          "Wild Bounty",
          "House of Sins",
          "Gates of Olympus",
          "Tower Rush",
        ],
        "Featured Studios",
        "india",
        ["✈", "◆", "★", "777", "♜", "♠", "ϟ", "▥"],
      ),
    },
    {
      id: "popular",
      title: "Popular",
      icon: "♛",
      games: createGames(
        [
          "Sweet Bonanza",
          "Book of Gold",
          "Golden Empire",
          "Sugar Rush",
          "Wild West",
          "Fruit Party",
          "Dragon Fortune",
          "Royal Coins",
        ],
        "Pragmatic Play",
        "popular",
        ["♥", "▣", "♛", "✦", "★", "♣", "◆", "◉"],
      ),
    },
    {
      id: "new",
      title: "New games",
      icon: "✧",
      games: createGames(
        [
          "Neon Nights",
          "Ocean Treasure",
          "Moon Quest",
          "Lucky Clover",
          "Crystal Falls",
          "Space Run",
          "Sun Kingdom",
          "Diamond Rush",
        ],
        "Featured Studios",
        "new",
        ["✧", "◆", "☾", "♣", "✦", "★", "☀", "◆"],
      ),
    },
  ],
};
