import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import Scene from './Scene';

function getInitialState() {
  if (typeof window === 'undefined') {
    return false;
  }

  return !window.matchMedia('(max-width: 1024px), (prefers-reduced-motion: reduce)').matches;
}

export default function HomeBackground() {
  const [enabled, setEnabled] = useState(getInitialState);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(max-width: 1024px), (prefers-reduced-motion: reduce)');
    const syncState = () => setEnabled(!mediaQuery.matches);

    syncState();
    mediaQuery.addEventListener('change', syncState);

    return () => mediaQuery.removeEventListener('change', syncState);
  }, []);

  if (!enabled) {
    return null;
  }

  return (
    <Canvas
      dpr={[1, 1.25]}
      camera={{ position: [0, 0, 5], fov: 45 }}
      gl={{ antialias: false, powerPreference: 'high-performance' }}
    >
      <Suspense fallback={null}>
        <Scene />
      </Suspense>
    </Canvas>
  );
}
