import { useState, useEffect } from "react";

// useLocalStorage — useState kabi, lekin qiymat F5 dan keyin ham saqlanadi.
// Boshqa tabda o'zgarsa ham yangilanadi (storage hodisasi).
export const useLocalStorage = (key, initialValue) => {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      // buzilgan JSON bo'lsa ilova yiqilmasin
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // xotira to'lgan yoki bloklangan — jim o'tamiz, state baribir ishlaydi
    }
  }, [key, value]);

  // ofitsiant ikki tabda ishlasa — ikkinchi tabdagi o'zgarish shu yerga keladi
  useEffect(() => {
    const onStorage = (e) => {
      if (e.key !== key) return;
      try {
        setValue(e.newValue !== null ? JSON.parse(e.newValue) : initialValue);
      } catch {
        setValue(initialValue);
      }
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
    // initialValue ataylab qo'shilmagan: massiv har renderda yangi bo'ladi
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return [value, setValue];
};
