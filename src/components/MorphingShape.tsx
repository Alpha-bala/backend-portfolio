import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

interface MorphingShapeProps {
  color?: number;
  className?: string;
}

export default function MorphingShape({ color = 0x00d2ff, className = "" }: MorphingShapeProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "high-performance" });
    
    const size = 400;
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    containerRef.current.appendChild(renderer.domElement);

    const geometry = new THREE.IcosahedronGeometry(1, 6);
    const material = new THREE.MeshStandardMaterial({
      color: color,
      wireframe: true,
      transparent: true,
      opacity: 0.8,
      emissive: color,
      emissiveIntensity: 0.5,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 2);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    camera.position.z = 2.5;

    const initialPositions = geometry.attributes.position.array.slice();

    const animate = () => {
      requestAnimationFrame(animate);
      
      const time = Date.now() * 0.001;
      const positions = geometry.attributes.position.array as Float32Array;

      for (let i = 0; i < positions.length; i += 3) {
        const x = initialPositions[i];
        const y = initialPositions[i + 1];
        const z = initialPositions[i + 2];

        const noise = Math.sin(x * 2 + time) * 0.1 + 
                      Math.cos(y * 2 + time) * 0.1 + 
                      Math.sin(z * 2 + time) * 0.1;

        positions[i] = x * (1 + noise);
        positions[i + 1] = y * (1 + noise);
        positions[i + 2] = z * (1 + noise);
      }

      geometry.attributes.position.needsUpdate = true;
      mesh.rotation.y += 0.01;
      mesh.rotation.x += 0.005;
      
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      renderer.dispose();
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, [color]);

  return <div ref={containerRef} className={`relative ${className}`} />;
}
