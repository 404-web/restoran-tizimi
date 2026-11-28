import { useState, useEffect, useCallback } from "react";

// useFetch — url'dan ma'lumot yuklaydi.
// Qaytaradi: { data, loading, error, refetch }
export const useFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  // refetch bosilganda shu raqam o'zgaradi va effect qayta ishlaydi
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!url) return;

    // AbortController — url o'zgarsa yoki komponent yopilsa eski so'rovni to'xtatadi
    const controller = new AbortController();

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(url, { signal: controller.signal });

        // fetch 404/500 da o'zi xato bermaydi — qo'lda tekshiramiz
        if (!response.ok) {
          throw new Error(`Server xatosi: ${response.status}`);
        }

        const json = await response.json();
        setData(json);
      } catch (err) {
        // abort qilingan so'rov — bu xato emas
        if (err.name === "AbortError") return;
        setError(err.message);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => controller.abort();
  }, [url, reloadKey]);

  const refetch = useCallback(() => {
    setReloadKey((k) => k + 1);
  }, []);

  return { data, loading, error, refetch };
};
