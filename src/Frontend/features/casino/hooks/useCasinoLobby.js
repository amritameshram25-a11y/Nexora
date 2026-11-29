import { useEffect, useState } from "react";
import { getCasinoLobby } from "../services/casino.api.js";

export function useCasinoLobby() {
  const [state, setState] = useState({
    data: null,
    loading: true,
    error: null,
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    getCasinoLobby({ signal: controller.signal }).then(
      (data) => {
        if (!controller.signal.aborted)
          setState({ data, loading: false, error: null });
      },
      (error) => {
        if (!controller.signal.aborted)
          setState({ data: null, loading: false, error: error.message });
      },
    );
    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setState({ data: null, loading: true, error: null });
    setAttempt((value) => value + 1);
  }
  return { ...state, retry };
}
