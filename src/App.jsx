import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import Scene from './components/canvas/Scene';
import Navbar from './components/ui/Navbar';
import HeroSection from './components/ui/HeroSection';
import AboutSection from './components/ui/AboutSection';
import ServicesSection from './components/ui/ServicesSection';
import Footer from './components/ui/Footer';

function App() {
  return (
    <div className="relative w-full min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">

      {/* 3D White Liquid Background - Fixed globally behind all z-indexes */}
      <div className="fixed inset-0 w-full h-full z-0 overflow-hidden bg-slate-50">
        <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* Glass UI Layer */}
      <div className="relative z-10 w-full">
        <Navbar />
        
        <main>
          <HeroSection />
          <AboutSection />
          <ServicesSection />
        </main>

        <Footer />
      </div>
    </div>
  );
}

export default App;
