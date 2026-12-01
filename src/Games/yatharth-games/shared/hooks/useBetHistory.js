import { useCallback, useEffect, useState } from "react";
import { HISTORY_LIMIT, loadHistory, saveHistory } from "../bet-history.js";
export function useBetHistory(gameId) {
  const [records, setRecords] = useState(() => loadHistory(gameId));
  const updateHistory = useCallback((update) => {
    const now = Date.now();
    setRecords((previous) => {
      const next = typeof update === "function" ? update(previous) : update;
      return next
        .slice(0, HISTORY_LIMIT)
        .map((record) => ({ ...record, placedAt: record.placedAt ?? now }));
    });
  }, []);
  useEffect(() => saveHistory(gameId, records), [gameId, records]);
  return [records, updateHistory];
}
