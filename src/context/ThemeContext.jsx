import { createContext, useContext, useEffect } from "react";
import { useLocalStorage } from "../hooks";

// Tema: "dark" (oshxona ekrani uchun, standart) yoki "light".
// useLocalStorage tufayli F5 dan keyin ham saqlanadi.
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useLocalStorage("restoran-theme", "dark");

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- hook Provider bilan bitta faylda turishi kerak
export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme() faqat <ThemeProvider> ichida ishlaydi — main.jsx ni tekshiring");
  return ctx;
}
