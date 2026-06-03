// ============================================================
// useStorage hook
// ============================================================
import { useEffect, useState, useCallback } from 'react';
import { chromeStorage } from '@shared/storage/chromeStorage';

export function useStorage<T>(key: string, defaultValue: T) {
  const [value, setValue] = useState<T>(defaultValue);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let active = true;
    chromeStorage.get<T>(key).then((v) => {
      if (active) {
        setValue(v ?? defaultValue);
        setIsLoading(false);
      }
    });
    const unsub = chromeStorage.onChanged((changes) => {
      const change = (changes as Record<string, chrome.storage.StorageChange>)[key];
      if (change && active) setValue((change.newValue as T) ?? defaultValue);
    });
    return () => {
      active = false;
      unsub();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const set = useCallback(
    async (v: T) => {
      setValue(v);
      await chromeStorage.set(key, v);
    },
    [key]
  );
  const remove = useCallback(async () => {
    setValue(defaultValue);
    await chromeStorage.remove(key);
  }, [key, defaultValue]);
  return { value, set, remove, isLoading };
}
