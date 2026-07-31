import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { uid } from '../utils/helpers';
import { SEED_DATA } from '../constants/seedData';

const DataContext = createContext(null);
const STORAGE_KEY = 'erp_data_store_v1';

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    /* ignore corrupted storage */
  }
  return { ...SEED_DATA };
}

export function DataProvider({ children }) {
  const [store, setStore] = useState(loadStore);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  }, [store]);

  const list = useCallback((moduleKey) => store[moduleKey] || [], [store]);

  const create = useCallback((moduleKey, record) => {
    const newRecord = { id: uid(), createdAt: new Date().toISOString(), ...record };
    setStore((prev) => ({ ...prev, [moduleKey]: [newRecord, ...(prev[moduleKey] || [])] }));
    return newRecord;
  }, []);

  const update = useCallback((moduleKey, id, patch) => {
    setStore((prev) => ({
      ...prev,
      [moduleKey]: (prev[moduleKey] || []).map((r) => (r.id === id ? { ...r, ...patch, updatedAt: new Date().toISOString() } : r)),
    }));
  }, []);

  const remove = useCallback((moduleKey, id) => {
    setStore((prev) => ({ ...prev, [moduleKey]: (prev[moduleKey] || []).filter((r) => r.id !== id) }));
  }, []);

  const bulkRemove = useCallback((moduleKey, ids) => {
    setStore((prev) => ({ ...prev, [moduleKey]: (prev[moduleKey] || []).filter((r) => !ids.includes(r.id)) }));
  }, []);

  const resetModule = useCallback((moduleKey) => {
    setStore((prev) => ({ ...prev, [moduleKey]: SEED_DATA[moduleKey] || [] }));
  }, []);

  return (
    <DataContext.Provider value={{ list, create, update, remove, bulkRemove, resetModule, store }}>
      {children}
    </DataContext.Provider>
  );
}

export const useData = () => useContext(DataContext);
