import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import Scene from './Scene';

function getInitialState() {
  if (typeof window === 'undefined') {
    return false;
  }

  return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Tamanho do canvas, estável durante a rolagem.
 *
 * No celular a barra de endereço some/volta ao rolar e `window.innerHeight` muda
 * (~56-90px) a cada vez. Se o canvas acompanha isso, o WebGL realoca o buffer e o
 * fundo pisca. Em tela de toque o canvas usa a altura da TELA (`screen.height`, que é
 * o maior viewport possível) e só é recalculado quando a LARGURA muda (rotação).
 * No desktop segue a janela normalmente.
 */
function readSize() {
  const coarse = window.matchMedia('(pointer: coarse)').matches;
  const w = window.innerWidth;
  const h = coarse ? Math.max(window.innerHeight, window.screen.height) : window.innerHeight;
  return { w, h, coarse };
}

function useStableSize() {
  const [size, setSize] = useState(readSize);

  useEffect(() => {
    let timer;
    const onResize = () => {
      clearTimeout(timer);
      timer = setTimeout(() => {
        const next = readSize();
        setSize((cur) => {
          // toque: altura sozinha mudando = barra de endereço, ignora
          if (next.coarse && next.w === cur.w) return cur;
          return next.w === cur.w && next.h === cur.h ? cur : next;
        });
      }, 150);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('orientationchange', onResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('orientationchange', onResize);
    };
  }, []);

  return size;
}

export default function HomeBackground() {
  const [enabled, setEnabled] = useState(getInitialState);
  const { w, h } = useStableSize();

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncState = () => setEnabled(!mediaQuery.matches);

    syncState();
    mediaQuery.addEventListener('change', syncState);

    return () => mediaQuery.removeEventListener('change', syncState);
  }, []);

  if (!enabled) {
    return null;
  }

  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: w, height: h, pointerEvents: 'none' }}>
      <Canvas
        dpr={[1, 1.2]}
        camera={{ position: [0, 0, 5], fov: 45 }}
        gl={{ antialias: false, powerPreference: 'high-performance' }}
        // sem re-medir a cada scroll; redimensiona só quando a janela de fato muda
        resize={{ scroll: false, debounce: { scroll: 0, resize: 200 } }}
      >
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
    </div>
  );
}
