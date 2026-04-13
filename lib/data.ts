export const featuredSignals = [
  {
    symbol: "BTCUSD",
    state: "Bullish pullback",
    direction: "Buy",
    zone: "84,250–84,600",
    invalidation: "83,780",
    targets: "85,300 / 86,150",
    score: 88,
    note: "Scanner passed, structure held, ARYA alignment confirmed."
  },
  {
    symbol: "SPX500",
    state: "Range to bullish",
    direction: "Buy",
    zone: "5,196–5,210",
    invalidation: "5,178",
    targets: "5,242 / 5,268",
    score: 74,
    note: "Needs cleaner trigger from support before size increases."
  },
  {
    symbol: "XAUUSD",
    state: "Fade watch",
    direction: "Sell",
    zone: "3360–3365",
    invalidation: "3374",
    targets: "3342 / 3328",
    score: 69,
    note: "Only valid with reversal confirmation, avoid chasing."
  }
];

export const plans = [
  { name: "Free", price: "€0", access: ["Delayed signals", "Featured markets only", "Weekly market note"] },
  { name: "Standard", price: "€19/mo", access: ["Live major market signals", "Crypto majors + indices + gold", "Basic chart notes"] },
  { name: "Premium", price: "€49/mo", access: ["Full market list", "Confidence scores", "Performance archive", "Education hub"] },
  { name: "Edge Pro", price: "€99/mo", access: ["Intraday updates", "Priority alerts", "Deeper market notes", "Best-of-day focus"] }
];

export const instruments = {
  indices: ["NASDAQ 100", "S&P 500", "Dow 30", "Russell 2000", "UK 100", "Germany 40"],
  commodities: ["Gold", "Silver", "WTI", "Brent"],
  fx: ["USDJPY", "Dollar Index"],
  crypto: ["Bitcoin", "Ethereum", "Solana", "XRP", "Cardano", "Chainlink", "Dogecoin", "Avalanche", "Polkadot", "Litecoin", "Near", "Aave", "Aptos", "Algorand", "Theta"]
};

export const adminStats = [
  { label: "Active signals", value: "8", sub: "+2 vs earlier session" },
  { label: "Draft signals", value: "5", sub: "Need review before publish" },
  { label: "Uploads today", value: "11", sub: "Scan + chart inputs" },
  { label: "Members", value: "126", sub: "Across all plans" }
];
