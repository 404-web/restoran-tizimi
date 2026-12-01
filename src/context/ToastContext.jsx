import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timers = useRef(new Set());

  const toast = useCallback((text) => {
    const id = Date.now() + Math.random();
    setToasts((list) => [...list, { id, text }]);
    const timer = setTimeout(() => {
      setToasts((list) => list.filter((t) => t.id !== id));
      timers.current.delete(timer);
    }, 3000);
    timers.current.add(timer);
  }, []);

  // cleanup: Provider yopilsa qolgan taymerlar ham to'xtaydi
  useEffect(() => {
    const set = timers.current;
    return () => set.forEach(clearTimeout);
  }, []);

  return (
    <ToastContext.Provider value={toast}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="toast">
            {t.text}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components -- hook Provider bilan bitta faylda
export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast() faqat <ToastProvider> ichida ishlaydi");
  return ctx;
}
