import { createContext, useContext } from "react";
export const DemoWalletContext = createContext(null);
export function useDemoWallet() {
  const wallet = useContext(DemoWalletContext);
  if (!wallet) throw new Error("Game must be rendered inside DemoGamesLayout.");
  return wallet;
}
