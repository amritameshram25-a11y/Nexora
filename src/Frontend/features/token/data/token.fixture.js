export const tokenFixture = {
  name: "Nexora Token",
  symbol: "NEX",
  quote: 0.03687274,
  change: 2.41,
  volume: 837031,
  holders: 5330,
  sale: {
    collected: 3250000,
    target: 3900000,
    participants: 1248,
    supply: 130000000,
  },
  buybacks: [
    { tokens: 120000, amount: 4424.73, date: "2026-12-03" },
    { tokens: 98000, amount: 3613.53, date: "2026-11-26" },
  ],
  burns: [
    { tokens: 25000, amount: 921.82, date: "2026-12-03" },
    { tokens: 18000, amount: 663.71, date: "2026-12-02" },
  ],
  allocation: [
    { name: "Game ecosystem", percent: 25, color: "#2587f4" },
    { name: "Liquidity", percent: 20, color: "#65c7e4" },
    { name: "Community rewards", percent: 18, color: "#966bf1" },
    { name: "Token sale", percent: 13, color: "#efb861" },
    { name: "Treasury", percent: 10, color: "#55bba2" },
    { name: "Community distribution", percent: 8, color: "#e97b9b" },
    { name: "Marketing", percent: 6, color: "#7b98b7" },
  ],
  participants: Array.from({ length: 12 }, (_, i) => ({
    id: i + 1,
    name: `Demo member ${String(i + 1).padStart(2, "0")}`,
    amount: Math.round(280000 / (i + 1)),
  })),
  faqs: [
    [
      "What is Nexora Token?",
      "This page previews the NEX token experience. Market figures, token allocation and sale progress are illustrative until the Nexora backend supplies verified data.",
    ],
    [
      "How does this demo wallet work?",
      "Start with 2,500 virtual NEX and 100 virtual USDT. Deposit adds test NEX, withdraw removes test NEX, and swap exchanges these virtual balances at the displayed sample quote.",
    ],
    [
      "Can I send or withdraw real cryptocurrency?",
      "No. No blockchain, contract, private key or real payment network is connected. Withdrawals are local demo records only.",
    ],
    [
      "Where is my wallet saved?",
      "The demo balances and latest 50 transactions are stored in this browser. Clearing browser data removes them. Do not treat browser storage as a production wallet.",
    ],
    [
      "Can I use this balance in the games?",
      "The token wallet is separate from the games’ virtual-credit wallet. Linking currencies and authoritative settlement requires the backend.",
    ],
    [
      "Where are the contract and LitePaper?",
      "Project-specific links have not been configured yet. They can be supplied through the token data service when the project publishes them.",
    ],
  ],
};
