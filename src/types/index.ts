export type Role = 'USER' | 'ADMIN';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: Role;
  avatarUrl?: string;
}

export interface Session {
  email: string;
  role: Role;
  token: string;
  expiresAt: number;
}

export interface Bid {
  id: string;
  itemId: string;
  userId: string;
  amount: number;
  timestamp: string;
}

export interface Item {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  category: string;
  startingPrice: number;
  currentBid: number;
  endTime: string;
  sellerId: string;
  status: 'ACTIVE' | 'ENDED' | 'PENDING_APPROVAL';
  bids: Bid[];
}

export type SecurityEventType = 'XSS_ATTEMPT' | 'FAILED_LOGIN' | 'SUSPICIOUS_BID' | 'PAYMENT_TOKENIZED';

export interface SecurityLog {
  id: string;
  type: SecurityEventType;
  message: string;
  timestamp: string;
  input?: string;
  mode?: 'safe' | 'vulnerable';
  severity: 'low' | 'medium' | 'high';
  details?: any;
}
