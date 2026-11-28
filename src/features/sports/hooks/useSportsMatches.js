import { useEffect, useState } from "react";
import { getSportsMatches } from "../services/sports.api.js";

export function useSportsMatches() {
  const [state, setState] = useState({
    data: [],
    loading: true,
    error: null,
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    getSportsMatches({ signal: controller.signal }).then(
      (data) => {
        if (!controller.signal.aborted)
          setState({ data, loading: false, error: null });
      },
      (error) => {
        if (!controller.signal.aborted)
          setState({ data: [], loading: false, error: error.message });
      },
    );
    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setState({ data: [], loading: true, error: null });
    setAttempt((value) => value + 1);
  }

  return { ...state, retry };
}
