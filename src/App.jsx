import React, { Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Canvas } from '@react-three/fiber';
import Scene from './components/canvas/Scene';
import Navbar from './components/ui/Navbar';
import HeroSection from './components/ui/HeroSection';
import AboutSection from './components/ui/AboutSection';
import ServicesSection from './components/ui/ServicesSection';
import Footer from './components/ui/Footer';
import PortfolioPage from './components/ui/PortfolioPage';
import NoticiasPage from './components/ui/NoticiasPage';

/* ─── Home page (original single-page) ─── */
function HomePage() {
  return (
    <>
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
        <main>
          <HeroSection />
          <AboutSection />
          <ServicesSection />
        </main>
        <Footer />
      </div>
    </>
  );
}

/* ─── Portfolio page (no 3D bg for performance) ─── */
function PortfolioWrapper() {
  return (
    <div className="relative z-10 w-full">
      <PortfolioPage />
      <Footer />
    </div>
  );
}

/* ─── Noticias page ─── */
function NoticiasWrapper() {
  return (
    <div className="relative z-10 w-full">
      <NoticiasPage />
      <Footer />
    </div>
  );
}

/* ─── App shell with shared Navbar ─── */
function AppShell() {
  return (
    <div className="relative w-full min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-600 selection:text-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/portfolio" element={<PortfolioWrapper />} />
        <Route path="/noticias" element={<NoticiasWrapper />} />
      </Routes>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
