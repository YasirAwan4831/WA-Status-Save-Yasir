import { useHistoryStore } from '@popup/store/historyStore';

export function useDownloads() {
  const { history, stats, isLoading, loadHistory, loadStats, clearHistory } = useHistoryStore();
  return { history, stats, isLoading, loadHistory, loadStats, clearHistory };
}
