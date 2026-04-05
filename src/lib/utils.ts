import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, currency: string, locale: string = 'en-US') {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency === 'PI' ? 'USD' : currency, // Pi doesn't have a standard ISO code for Intl
  }).format(amount).replace('$', currency === 'PI' ? 'π ' : '$');
}

export function generateCardNumber() {
  return Array.from({ length: 4 }, () => Math.floor(Math.random() * 9000 + 1000).toString()).join(' ');
}

export function generateCVV() {
  return Math.floor(Math.random() * 900 + 100).toString();
}
