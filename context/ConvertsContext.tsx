import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { Convert, ConvertFormData, FollowUpStatus } from '@/types/convert';
import { loadConverts, saveConverts } from '@/services/storage';
import { calculateStats } from '@/utils/stats';

interface ConvertsContextValue {
  converts: Convert[];
  loading: boolean;
  error: string | null;
  stats: ReturnType<typeof calculateStats>;
  addConvert: (data: ConvertFormData) => Promise<void>;
  updateConvert: (id: string, data: Partial<ConvertFormData>) => Promise<void>;
  updateStatus: (id: string, status: FollowUpStatus) => Promise<void>;
  deleteConvert: (id: string) => Promise<void>;
  getConvert: (id: string) => Convert | undefined;
  refresh: () => Promise<void>;
}

const ConvertsContext = createContext<ConvertsContextValue | null>(null);

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

export function ConvertsProvider({ children }: { children: React.ReactNode }) {
  const [converts, setConverts] = useState<Convert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const persist = useCallback(async (updated: Convert[]) => {
    try {
      await saveConverts(updated);
      setConverts(updated);
      setError(null);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to save';
      setError(message);
      throw err;
    }
  }, []);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const data = await loadConverts();
      setConverts(data);
      setError(null);
    } catch {
      setError('Failed to load converts');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const addConvert = useCallback(
    async (data: ConvertFormData) => {
      const newConvert: Convert = {
        id: generateId(),
        name: data.name.trim(),
        phone: data.phone.trim(),
        followUpLeader: data.followUpLeader.trim(),
        notes: data.notes.trim(),
        status: 'pending',
        createdAt: new Date().toISOString(),
      };
      await persist([newConvert, ...converts]);
    },
    [converts, persist]
  );

  const updateConvert = useCallback(
    async (id: string, data: Partial<ConvertFormData>) => {
      const updated = converts.map((c) =>
        c.id === id
          ? {
              ...c,
              ...(data.name !== undefined && { name: data.name.trim() }),
              ...(data.phone !== undefined && { phone: data.phone.trim() }),
              ...(data.followUpLeader !== undefined && {
                followUpLeader: data.followUpLeader.trim(),
              }),
              ...(data.notes !== undefined && { notes: data.notes.trim() }),
            }
          : c
      );
      await persist(updated);
    },
    [converts, persist]
  );

  const updateStatus = useCallback(
    async (id: string, status: FollowUpStatus) => {
      const updated = converts.map((c) => (c.id === id ? { ...c, status } : c));
      await persist(updated);
    },
    [converts, persist]
  );

  const deleteConvert = useCallback(
    async (id: string) => {
      const updated = converts.filter((c) => c.id !== id);
      await persist(updated);
    },
    [converts, persist]
  );

  const getConvert = useCallback(
    (id: string) => converts.find((c) => c.id === id),
    [converts]
  );

  const stats = useMemo(() => calculateStats(converts), [converts]);

  const value = useMemo(
    () => ({
      converts,
      loading,
      error,
      stats,
      addConvert,
      updateConvert,
      updateStatus,
      deleteConvert,
      getConvert,
      refresh,
    }),
    [
      converts,
      loading,
      error,
      stats,
      addConvert,
      updateConvert,
      updateStatus,
      deleteConvert,
      getConvert,
      refresh,
    ]
  );

  return <ConvertsContext.Provider value={value}>{children}</ConvertsContext.Provider>;
}

export function useConverts(): ConvertsContextValue {
  const context = useContext(ConvertsContext);
  if (!context) {
    throw new Error('useConverts must be used within ConvertsProvider');
  }
  return context;
}
