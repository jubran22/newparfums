import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number, currency: string = 'USD'): string {
  const symbol = currency === 'SAR' ? 'ر.س' : '$';
  const rate = currency === 'SAR' ? 3.75 : 1;
  const value = (price * rate).toFixed(0);
  return currency === 'SAR' ? `${value} ${symbol}` : `${symbol}${value}`;
}

export function formatDate(date: string, language: string = 'en'): string {
  const options: Intl.DateTimeFormatOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  };
  return new Date(date).toLocaleDateString(language === 'ar' ? 'ar-SA' : 'en-US', options);
}

export function generateOrderNumber(): string {
  const date = new Date();
  const year = date.getFullYear();
  const random = Math.floor(Math.random() * 10000).toString().padStart(4, '0');
  return `ORD-${year}-${random}`;
}