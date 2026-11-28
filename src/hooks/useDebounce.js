import { useState, useEffect } from "react";

// useDebounce — qiymat o'zgarishini delay ms kutib, keyin qaytaradi.
// Qidiruv har harfda emas, yozib bo'lgach ishlaydi.
export const useDebounce = (value, delay = 500) => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
};
