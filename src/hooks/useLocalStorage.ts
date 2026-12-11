import { useCallback } from 'react';

function useLocalStorage<T>(key: string, isValid: (value: unknown) => value is T) {
  const read = useCallback((): T | null => {
    try {
      const storedValue = window.localStorage.getItem(key);

      if (storedValue === null) {
        return null;
      }

      const parsedValue: unknown = JSON.parse(storedValue);

      return isValid(parsedValue) ? parsedValue : null;
    } catch {
      return null;
    }
  }, [key, isValid]);

  const write = useCallback(
    (value: T): boolean => {
      try {
        window.localStorage.setItem(key, JSON.stringify(value));
        return true;
      } catch {
        return false;
      }
    },
    [key],
  );

  return { read, write };
}

export { useLocalStorage };
