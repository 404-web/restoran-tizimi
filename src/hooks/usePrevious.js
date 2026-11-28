import { useState } from "react";

// usePrevious — oldingi renderdagi qiymat.
// ref o'rniga state: React 19 da renderda ref.current o'qish taqiqlangan (lint xato beradi).
export const usePrevious = (value) => {
  const [current, setCurrent] = useState(value);
  const [previous, setPrevious] = useState(undefined);

  if (value !== current) {
    setPrevious(current);
    setCurrent(value);
  }

  return previous;
};
