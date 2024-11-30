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



export const objectToFormData = (obj, form, namespace, visited = new WeakSet()) => {
  const fd = form || new FormData();
  let formKey;

  if (visited.has(obj)) {
    throw new Error('Circular reference detected');
  }
  visited.add(obj);

  for (const property in obj) {
    // eslint-disable-next-line no-prototype-builtins
    if (obj.hasOwnProperty(property)) {
      if (namespace) {
        formKey = `${namespace}[${property}]`;
      } else {
        formKey = property;
      }

      const value = obj[property];

      if (value === null || value === undefined) {
        // Skip null or undefined values
        continue;
      }

      if (typeof value === 'object' && !(value instanceof File)) {
        if (value instanceof Date) {
          fd.append(formKey, value.toISOString());
        } else {
          objectToFormData(value, fd, formKey, visited);
        }
      } else {
        fd.append(formKey, value); // Correctly append files here
      }
    }
  }

  return fd;
};
