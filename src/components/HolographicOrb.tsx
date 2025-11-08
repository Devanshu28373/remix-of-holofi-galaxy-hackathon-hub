"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HolographicOrb() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      75,
      1,
      0.1,
      1000
    );
    const renderer = new THREE.WebGLRenderer({ 
      alpha: true, 
      antialias: true 
    });
    
    renderer.setSize(400, 400);
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);

    // Create icosahedron
    const geometry = new THREE.IcosahedronGeometry(2, 0);
    const material = new THREE.MeshBasicMaterial({
      color: 0x00ffff,
      wireframe: true,
      transparent: true,
      opacity: 0.8,
    });
    const icosahedron = new THREE.Mesh(geometry, material);
    scene.add(icosahedron);

    camera.position.z = 5;

    // Animation
    const animate = () => {
      requestAnimationFrame(animate);
      icosahedron.rotation.x += 0.005;
      icosahedron.rotation.y += 0.008;
      renderer.render(scene, camera);
    };
    animate();

    // Cleanup
    return () => {
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative flex items-center justify-center">
      {/* Concentric rings */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="absolute w-[300px] h-[300px] rounded-full border-2 border-cyan-500/30 animate-ping-slow" />
        <div className="absolute w-[350px] h-[350px] rounded-full border border-cyan-500/20 animate-pulse-slow" />
        <div className="absolute w-[400px] h-[400px] rounded-full border border-purple-500/10" />
      </div>
      {/* Three.js canvas */}
      <div ref={mountRef} className="z-10" />
    </div>
  );
}
