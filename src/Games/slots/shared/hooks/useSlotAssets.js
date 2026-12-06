import { useEffect, useState } from "react";
export function useSlotAssets(assets) {
  const [state, setState] = useState({
      progress: 0,
      ready: false,
      failed: false,
    }),
    [attempt, setAttempt] = useState(0);
  useEffect(() => {
    let disposed = false,
      loaded = 0;
    const images = [];
    const pending = [];
    Promise.all(
      assets.map(
        (url) =>
          new Promise((resolve) => {
            const image = new Image();
            images.push(image);
            let done = false;
            const timer = setTimeout(() => finish(false), 6000);
            pending.push(() => finish(false));
            function finish(ok) {
              if (done) return;
              done = true;
              clearTimeout(timer);
              if (!disposed) {
                loaded++;
                setState((old) => ({
                  ...old,
                  progress: Math.round((loaded / assets.length) * 100),
                  failed: old.failed || !ok,
                }));
              }
              resolve();
            }
            image.onload = () => finish(true);
            image.onerror = () => finish(false);
            image.src = url;
          }),
      ),
    ).then(() => {
      if (!disposed) setState((old) => ({ ...old, ready: true }));
    });
    return () => {
      disposed = true;
      pending.forEach((cancel) => cancel());
      images.forEach((i) => {
        i.onload = null;
        i.onerror = null;
      });
    };
  }, [assets, attempt]);
  return {
    ...state,
    retry: () => {
      setState({ progress: 0, ready: false, failed: false });
      setAttempt((v) => v + 1);
    },
  };
}
