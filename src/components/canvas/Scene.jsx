import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Environment, MeshDistortMaterial, Float, MeshTransmissionMaterial } from '@react-three/drei';

export function LiquidBackground() {
  const meshRef = useRef();

  useFrame((state, delta) => {
    meshRef.current.rotation.z += delta * 0.05;
    meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.1;
  });

  return (
    <mesh ref={meshRef} position={[0, 0, -10]} scale={[30, 20, 2]}>
      <planeGeometry args={[2, 2, 64, 64]} />
      <MeshDistortMaterial
        color="#ffffff"        
        emissive="#f1f5f9"
        emissiveIntensity={0.2}
        roughness={0.15}       
        metalness={0.8}        
        distort={0.3}          
        speed={1.5}              
      />
    </mesh>
  );
}

export function FloatingGlass() {
  const { viewport } = useThree();
  const isMobile = viewport.width < 4.5; 
  
  const scaleFactor = isMobile ? 1.0 : 1.8;
  const position = isMobile ? [0, 0.5, -3] : [3, 1.5, -3];

  return (
    <Float
      speed={2} 
      rotationIntensity={1.5} 
      floatIntensity={2}
      floatingRange={[-0.5, 0.5]}
    >
      <mesh position={position} scale={[scaleFactor, scaleFactor, scaleFactor]}>
        <icosahedronGeometry args={[1, 0]} />
        <MeshTransmissionMaterial
          backside
          samples={4}
          thickness={2}
          chromaticAberration={0.08}
          anisotropy={0.3}
          distortion={0.5}
          distortionScale={0.5}
          temporalDistortion={0.1}
          transmission={1}
          roughness={0.02}
          ior={1.5}
          color="#eff6ff"     // Very subtle icy blue refractive tint 
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>
    </Float>
  );
}

export default function Scene() {
  return (
    <>
      <ambientLight intensity={1.15} color="#ffffff" />
      {/* Intense Corporate Blue directional light casting deep sapphire reflections on the white silky liquid */}
      <directionalLight position={[10, 10, 10]} intensity={2.8} color="#3b82f6" />
      <directionalLight position={[-10, -10, -10]} intensity={1.2} color="#ffffff" />
      <directionalLight position={[0, 5, 10]} intensity={1.1} color="#60a5fa" />
      
      {/* City/studio environment map makes the white metalness look incredible */}
      <Environment preset="city" />
      
      <FloatingGlass />
      <LiquidBackground />
    </>
  );
}
