import { clsx, type ClassValue } from 'clsx';

// Joins class names. Deliberately no tailwind-merge: it does not know our
// custom tokens (text-display, text-h2) and could drop them.
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}
