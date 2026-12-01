import { createContext, useContext } from "react";
import { useOnlineStatus } from "../hooks";

// 7-vazifa: isOnline oldin App -> Cart props bilan uzatilardi, endi istalgan joydan useOnline()
const OnlineContext = createContext(null);

export function OnlineProvider({ children }) {
  const isOnline = useOnlineStatus();
  return <OnlineContext.Provider value={isOnline}>{children}</OnlineContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- hook Provider bilan bitta faylda
export function useOnline() {
  const ctx = useContext(OnlineContext);
  if (ctx === null) throw new Error("useOnline() faqat <OnlineProvider> ichida ishlaydi");
  return ctx;
}
