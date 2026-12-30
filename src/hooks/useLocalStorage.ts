import { useEffect, useState } from 'react';

export function useLocalStorage<T>(
  key: string,
  initial: T,
  isValid: (data: unknown) => boolean = () => true,
) {
  // lazy: read the saved copy once, on the first render
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key);
      if (saved === null) return initial;
      const data: unknown = JSON.parse(saved);
      // valid JSON is not enough: it must have the right shape
      return isValid(data) ? (data as T) : initial;
    } catch {
      return initial;   // bad JSON or blocked storage: start fresh
    }
  });

  // save after every change
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage full or blocked: keep working without saving
    }
  }, [key, value]);

  return [value, setValue] as const;
}
