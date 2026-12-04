import { useEffect, useState } from 'react';

export function useIsTouchDevice(): boolean {
  const [isTouch, setIsTouch] = useState(true);

  useEffect(() => {
    const hasCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    const hasTouchPoints = navigator.maxTouchPoints > 0;
    setIsTouch(hasCoarsePointer || hasTouchPoints);
  }, []);

  return isTouch;
}
