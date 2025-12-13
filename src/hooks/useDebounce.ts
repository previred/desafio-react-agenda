import { useState, useEffect } from 'react';

/**
 * Custom hook that returns a debounced value
 * Use this to avoid firing expensive operations on each keystroke (ex: API calls)
 * @param value - the raw input value
 * @param delay - debounce duration in milliseconds
 */
export function useDebounce<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
