import { useCallback, useEffect, useState } from 'react';

// Acts as the local persistence layer while the Spring Boot REST API is wired in.
// Swapping this for services/api.js calls later requires no change to consumers,
// since both expose the same [value, setValue] contract.
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? JSON.parse(raw) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable - fail silently, data stays in-memory */
    }
  }, [key, value]);

  const reset = useCallback(() => setValue(initialValue), [initialValue]);

  return [value, setValue, reset];
}
