export type KYCStatus = 'none' | 'pending' | 'verified';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string | null;
  photoURL: string | null;
  language: string;
  kycStatus: KYCStatus;
  balances: {
    PI: number;
    USD: number;
    EUR: number;
    DZD: number;
    [key: string]: number;
  };
  role?: 'user' | 'admin';
  createdAt: string;
}

export interface Transaction {
  id?: string;
  uid: string;
  type: 'send' | 'receive' | 'exchange' | 'stake' | 'unstake' | 'loan_request' | 'loan_repayment';
  amount: number;
  currency: string;
  targetCurrency?: string;
  status: 'pending' | 'completed' | 'failed';
  timestamp: string;
  description: string;
}

export interface Loan {
  id?: string;
  borrowerId: string;
  lenderId?: string;
  amount: number;
  currency: string;
  interestRate: number;
  status: 'pending' | 'active' | 'repaid' | 'defaulted';
  dueDate: string;
  createdAt: string;
}

export interface VirtualCard {
  id?: string;
  uid: string;
  cardNumber: string;
  expiryDate: string;
  cvv: string;
  type: 'visa' | 'mastercard';
  status: 'active' | 'frozen' | 'cancelled';
  balance: number;
}

export interface CurrencyRate {
  code: string;
  name: string;
  symbol: string;
  rate: number; // relative to USD
}
