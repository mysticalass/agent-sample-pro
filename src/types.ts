export interface MarketItem {
  id: string;
  name: string;
  symbol: string;
  price: string;
  numericPrice: number;
  changePercent: string;
  isPositive: boolean;
  sparkline: number[];
  category: 'Indices' | 'Crypto' | 'Commodities' | 'Forex' | 'Stocks';
  volume: string;
  high: string;
  low: string;
}

export interface IdeaItem {
  id: string;
  symbol: string;
  timeframe: string;
  title: string;
  summary: string;
  fullAnalysis?: string;
  author: string;
  authorAvatar?: string;
  type: 'Long' | 'Short';
  image: string;
  timeAgo: string;
  likes: number;
  comments: number;
  category: 'Editors' | 'Popular' | 'Crypto' | 'Stocks' | 'Forex';
}

export interface IndicatorItem {
  id: string;
  name: string;
  description: string;
  type: 'Library' | 'Indicator' | 'Strategy';
  author: string;
  iconName: string;
  badgeColor: string;
}

export interface SearchResult {
  symbol: string;
  name: string;
  type: string;
  exchange: string;
  price: string;
  change: string;
  isPositive: boolean;
}
