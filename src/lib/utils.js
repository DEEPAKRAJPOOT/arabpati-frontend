import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}


export function isEmpty(value) {
  // Check for null or undefined
  // eslint-disable-next-line eqeqeq
  if (value == null) return true;

  // Check for boolean false
  if (typeof value === 'boolean') return !value;

  // Check for empty string
  if (typeof value === 'string' && value.trim() === '') return true;

  // Check for empty array
  if (Array.isArray(value) && value.length === 0) return true;

  // Check for empty object
  if (typeof value === 'object' && Object.keys(value).length === 0) return true;

  // Check for numbers (NaN is considered empty)
  if (typeof value === 'number' && isNaN(value)) return true;

  // For other cases (e.g., valid numbers, non-empty strings, etc.), return false
  return false;
}