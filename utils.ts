import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(amount);
};

export const generateRandomWinner = (participants: any[]) => {
  // Fisher-Yates shuffle
  const shuffled = [...participants].sort(() => 0.5 - Math.random());
  // Select 50 winners
  return shuffled.slice(0, 50);
};
