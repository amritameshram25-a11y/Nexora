import { useCallback, useRef, useState } from "react";
import {
  applyWalletAction,
  initialWallet,
  loadWallet,
  WALLET_KEY,
} from "../services/demo-wallet.js";
export function useTokenWallet() {
  const [wallet, setWallet] = useState(() => {
    try {
      return loadWallet(localStorage);
    } catch {
      return initialWallet();
    }
  });
  const current = useRef(wallet);
  const [notice, setNotice] = useState("");
  const transact = useCallback((action) => {
    const next = applyWalletAction(current.current, action, {
      id: crypto.randomUUID(),
      time: Date.now(),
    });
    current.current = next;
    setWallet(next);
    try {
      localStorage.setItem(WALLET_KEY, JSON.stringify(next));
    } catch {
      setNotice(
        "Browser storage is unavailable. This demo session will not persist.",
      );
    }
    return next.transactions[0];
  }, []);
  function reset() {
    const next = initialWallet();
    current.current = next;
    setWallet(next);
    try {
      localStorage.setItem(WALLET_KEY, JSON.stringify(next));
    } catch {
      setNotice("Browser storage is unavailable.");
    }
  }
  return { wallet, transact, reset, notice };
}
