'use client';

import { useEffect, useRef, useState } from 'react';

export default function ConfettiCelebration() {
  const [Confetti, setConfetti] = useState(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [recycle, setRecycle] = useState(true);
  const [done, setDone] = useState(false);
  const dimensionsRef = useRef(dimensions);

  useEffect(() => {
    dimensionsRef.current = dimensions;
  }, [dimensions]);

  useEffect(() => {
    let cancelled = false;
    let recycleTimer;
    let doneTimer;

    const updateDimensions = () => {
      const next = {
        width: window.innerWidth,
        height: window.innerHeight,
      };
      const prev = dimensionsRef.current;
      if (prev.width === next.width && prev.height === next.height) return;
      setDimensions(next);
    };

    const start = () => {
      if (cancelled) return;

      updateDimensions();
      window.addEventListener('resize', updateDimensions, { passive: true });

      import('react-confetti')
        .then((mod) => {
          if (cancelled) return;
          setConfetti(() => mod.default);
        })
        .catch(() => {
          if (!cancelled) setDone(true);
        });

      recycleTimer = setTimeout(() => {
        if (!cancelled) setRecycle(false);
      }, 4000);

      // Tempo extra para as peças caírem antes de desmontar
      doneTimer = setTimeout(() => {
        if (!cancelled) setDone(true);
      }, 9000);
    };

    const supportsIdle = typeof window.requestIdleCallback === 'function';
    const idleId = supportsIdle
      ? window.requestIdleCallback(start, { timeout: 1500 })
      : window.setTimeout(start, 1);

    return () => {
      cancelled = true;
      if (supportsIdle) {
        window.cancelIdleCallback(idleId);
      } else {
        clearTimeout(idleId);
      }
      window.removeEventListener('resize', updateDimensions);
      clearTimeout(recycleTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (done || !Confetti || dimensions.width === 0) {
    return null;
  }

  return (
    <Confetti
      width={dimensions.width}
      height={dimensions.height}
      recycle={recycle}
      numberOfPieces={80}
      gravity={0.16}
      colors={['#0f7a45', '#12151a', '#6b7380', '#e5f4eb', '#3d4654']}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 9999,
      }}
    />
  );
}
