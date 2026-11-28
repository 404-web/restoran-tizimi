import { useState, useCallback } from "react";

// useToggle — ochiq/yopiq holat. [value, toggle, setValue] qaytaradi.
export const useToggle = (initialValue = false) => {
  const [value, setValue] = useState(initialValue);

  const toggle = useCallback(() => {
    setValue((prev) => !prev);
  }, []);

  return [value, toggle, setValue];
};
