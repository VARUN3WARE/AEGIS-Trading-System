export interface Stock {
  symbol: string
  name: string
  price: number
  change: number
  changePercent: number
  volume: number
  marketCap: string
  pe: number
  sparklineData?: number[]
}

export interface Decision {
  id: string
  stock: string
  action: "BUY" | "SELL" | "HOLD"
  confidence: number
  positivePoints: string[]
  negativePoints: string[]
  timestamp: string
}

export interface Trade {
  id: string
  symbol: string
  name: string
  action: "BUY" | "SELL"
  shares: number
  price: number
  total: number
  date: string
  time: string
  aiDecision: string
  confidence: number
  profitLoss?: number
}

export interface PortfolioData {
  totalValue: number
  dailyGain: number
  holdings: Array<{
    symbol: string
    name: string
    shares: number
    avgCost: number
    currentPrice: number
    change: number
    value: number
    sparklineData?: number[]
  }>
}

const STOCK_SYMBOLS = [
  "AAPL",
  "MSFT",
  "GOOGL",
  "AMZN",
  "NVDA",
  "META",
  "TSLA",
  "JPM",
  "V",
  "JNJ",
  "WMT",
  "PG",
  "MA",
  "HD",
  "MCD",
  "BA",
  "DIS",
  "AXP",
  "NFLX",
  "ADBE",
  "CSCO",
  "CRM",
  "INTC",
  "AMD",
  "PYPL",
  "IBN",
  "BABA",
  "PDD",
  "TCEHY",
  "NIO",
]

const STOCK_NAMES: Record<string, string> = {
  AAPL: "Apple Inc.",
  MSFT: "Microsoft Corporation",
  GOOGL: "Alphabet Inc.",
  AMZN: "Amazon.com Inc.",
  NVDA: "NVIDIA Corporation",
  META: "Meta Platforms",
  TSLA: "Tesla Inc.",
  JPM: "JPMorgan Chase",
  V: "Visa Inc.",
  JNJ: "Johnson & Johnson",
  WMT: "Walmart Inc.",
  PG: "Procter & Gamble",
  MA: "Mastercard Inc.",
  HD: "The Home Depot",
  MCD: "McDonald's Corp",
  BA: "Boeing Company",
  DIS: "The Walt Disney Company",
  AXP: "American Express",
  NFLX: "Netflix Inc.",
  ADBE: "Adobe Inc.",
  CSCO: "Cisco Systems",
  CRM: "Salesforce Inc.",
  INTC: "Intel Corporation",
  AMD: "Advanced Micro Devices",
  PYPL: "PayPal Holdings",
  IBN: "ICICI Bank Limited",
  BABA: "Alibaba Group",
  PDD: "Pinduoduo Inc.",
  TCEHY: "Tencent Holdings",
  NIO: "NIO Inc.",
}

export function generateDummyStocks(): Stock[] {
  return STOCK_SYMBOLS.map((symbol) => {
    const basePrice = Math.random() * 300 + 50
    const changePercent = (Math.random() - 0.45) * 10
    const change = basePrice * (changePercent / 100)

    const sparklineData = Array.from({ length: 15 }, () => {
      return basePrice * (1 + (Math.random() - 0.5) * 0.05)
    })

    return {
      symbol,
      name: STOCK_NAMES[symbol],
      price: basePrice,
      change,
      changePercent,
      volume: Math.floor(Math.random() * 100) + 10,
      marketCap: `$${Math.floor(Math.random() * 3000)}B`,
      pe: Math.random() * 40 + 10,
      sparklineData,
    }
  })
}

export function generateDummyPortfolioData(): PortfolioData {
  const holdingsData = [
    { symbol: "AAPL", name: "Apple Inc.", shares: 25, avgCost: 145, currentPrice: 158 },
    { symbol: "MSFT", name: "Microsoft Corporation", shares: 15, avgCost: 320, currentPrice: 345 },
    { symbol: "GOOGL", name: "Alphabet Inc.", shares: 8, avgCost: 115, currentPrice: 128 },
    { symbol: "AMZN", name: "Amazon.com Inc.", shares: 12, avgCost: 150, currentPrice: 168 },
    { symbol: "NVDA", name: "NVIDIA Corporation", shares: 18, avgCost: 75, currentPrice: 92 },
    { symbol: "META", name: "Meta Platforms", shares: 20, avgCost: 120, currentPrice: 145 },
    { symbol: "TSLA", name: "Tesla Inc.", shares: 10, avgCost: 220, currentPrice: 248 },
    { symbol: "JPM", name: "JPMorgan Chase", shares: 30, avgCost: 150, currentPrice: 165 },
    { symbol: "V", name: "Visa Inc.", shares: 22, avgCost: 220, currentPrice: 245 },
    { symbol: "JNJ", name: "Johnson & Johnson", shares: 18, avgCost: 155, currentPrice: 168 },
    { symbol: "WMT", name: "Walmart Inc.", shares: 25, avgCost: 80, currentPrice: 88 },
    { symbol: "PG", name: "Procter & Gamble", shares: 20, avgCost: 140, currentPrice: 155 },
  ].map((h) => {
    const change = ((h.currentPrice - h.avgCost) / h.avgCost) * 100
    const value = h.shares * h.currentPrice

    const sparklineData = Array.from({ length: 15 }, () => {
      return h.currentPrice * (1 + (Math.random() - 0.5) * 0.04)
    })

    return {
      ...h,
      change,
      value,
      sparklineData,
    }
  })

  const totalValue = holdingsData.reduce((sum, h) => sum + h.value, 0)
  const dailyGain = totalValue * 0.025

  return {
    totalValue,
    dailyGain,
    holdings: holdingsData,
  }
}

export function generateDummyExplanations(): Decision[] {
  const decisions: Decision[] = [
    {
      id: "1",
      stock: "AAPL",
      action: "BUY",
      confidence: 4.5,
      positivePoints: [
        "Strong Q4 earnings forecast",
        "Positive market sentiment",
        "Technical breakout above 200-day MA",
        "Institutional buying pressure",
      ],
      negativePoints: ["Valuation at 52-week high", "Trade tensions may impact supply chain"],
      timestamp: "Today, 10:30 AM",
    },
    {
      id: "2",
      stock: "MSFT",
      action: "HOLD",
      confidence: 3.8,
      positivePoints: [
        "Cloud business showing strong growth",
        "AI integration driving future value",
        "Stable cash flows",
      ],
      negativePoints: ["Already at fair value", "Regulatory scrutiny on market dominance"],
      timestamp: "Today, 9:45 AM",
    },
    {
      id: "3",
      stock: "TSLA",
      action: "SELL",
      confidence: 3.2,
      positivePoints: ["Battery technology improvements", "New model launches planned"],
      negativePoints: [
        "Increased competition from traditional manufacturers",
        "Declining profit margins",
        "High debt levels",
        "Negative social sentiment on CEO actions",
      ],
      timestamp: "Yesterday, 2:15 PM",
    },
    {
      id: "4",
      stock: "NVDA",
      action: "BUY",
      confidence: 4.8,
      positivePoints: [
        "AI chip demand soaring",
        "Data center revenue accelerating",
        "Strong competitive moat",
        "Market leadership in GPUs",
      ],
      negativePoints: ["Supply constraints easing competition", "China restrictions may impact sales"],
      timestamp: "Yesterday, 11:20 AM",
    },
    {
      id: "5",
      stock: "META",
      action: "HOLD",
      confidence: 3.5,
      positivePoints: ["AI investments showing ROI", "Advertising market recovery"],
      negativePoints: [
        "Regulatory risks from government",
        "User growth plateau in mature markets",
        "High capex requirements for metaverse",
      ],
      timestamp: "Yesterday, 8:00 AM",
    },
  ]

  return decisions
}

export function generateDummyTradeHistory(): Trade[] {
  const trades: Trade[] = [
    {
      id: "1",
      symbol: "AAPL",
      name: "Apple Inc.",
      action: "BUY",
      shares: 10,
      price: 145.5,
      total: 1455,
      date: "2024-11-08",
      time: "10:30 AM",
      aiDecision: "Strong earnings momentum and technical breakout",
      confidence: 4.5,
      profitLoss: 8.6,
    },
    {
      id: "2",
      symbol: "TSLA",
      name: "Tesla Inc.",
      action: "SELL",
      shares: 5,
      price: 245.0,
      total: 1225,
      date: "2024-11-07",
      time: "2:15 PM",
      aiDecision: "Profit taking on high valuation",
      confidence: 3.8,
      profitLoss: 5.2,
    },
    {
      id: "3",
      symbol: "NVDA",
      name: "NVIDIA Corporation",
      action: "BUY",
      shares: 8,
      price: 88.75,
      total: 710,
      date: "2024-11-06",
      time: "9:15 AM",
      aiDecision: "AI boom continuation, strong data center demand",
      confidence: 4.7,
      profitLoss: 3.4,
    },
    {
      id: "4",
      symbol: "MSFT",
      name: "Microsoft Corporation",
      action: "BUY",
      shares: 6,
      price: 320.3,
      total: 1921.8,
      date: "2024-11-05",
      time: "11:45 AM",
      aiDecision: "Cloud growth trajectory and AI integration",
      confidence: 4.2,
      profitLoss: 7.8,
    },
    {
      id: "5",
      symbol: "GOOGL",
      name: "Alphabet Inc.",
      action: "BUY",
      shares: 4,
      price: 115.2,
      total: 460.8,
      date: "2024-11-04",
      time: "1:30 PM",
      aiDecision: "Search business remains strong",
      confidence: 3.9,
      profitLoss: 11.2,
    },
    {
      id: "6",
      symbol: "AMZN",
      name: "Amazon.com Inc.",
      action: "BUY",
      shares: 7,
      price: 150.5,
      total: 1053.5,
      date: "2024-11-03",
      time: "10:00 AM",
      aiDecision: "AWS business acceleration",
      confidence: 4.1,
      profitLoss: 11.6,
    },
    {
      id: "7",
      symbol: "META",
      name: "Meta Platforms",
      action: "SELL",
      shares: 8,
      price: 135.4,
      total: 1083.2,
      date: "2024-11-02",
      time: "3:00 PM",
      aiDecision: "Regulatory uncertainty weighs on outlook",
      confidence: 3.3,
      profitLoss: -2.1,
    },
    {
      id: "8",
      symbol: "JPM",
      name: "JPMorgan Chase",
      action: "BUY",
      shares: 12,
      price: 158.75,
      total: 1905,
      date: "2024-10-31",
      time: "9:30 AM",
      aiDecision: "Banking sector stabilization",
      confidence: 3.6,
      profitLoss: 4.0,
    },
    {
      id: "9",
      symbol: "V",
      name: "Visa Inc.",
      action: "BUY",
      shares: 9,
      price: 225.5,
      total: 2029.5,
      date: "2024-10-29",
      time: "2:45 PM",
      aiDecision: "Payment volume growth recovery",
      confidence: 4.0,
      profitLoss: 8.6,
    },
    {
      id: "10",
      symbol: "WMT",
      name: "Walmart Inc.",
      action: "BUY",
      shares: 15,
      price: 82.4,
      total: 1236,
      date: "2024-10-28",
      time: "10:15 AM",
      aiDecision: "Consumer resilience signals",
      confidence: 3.7,
      profitLoss: 6.8,
    },
  ]

  return trades
}
