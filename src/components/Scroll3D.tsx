import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { useScroll, useTransform, motion } from 'motion/react';

export default function Scroll3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();
  
  const rotationY = useTransform(scrollYProgress, [0, 1], [0, Math.PI * 4]);
  const positionY = useTransform(scrollYProgress, [0, 1], [2, -2]);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "high-performance" });
    
    const size = 300;
    renderer.setSize(size, size);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    containerRef.current.appendChild(renderer.domElement);

    const geometry = new THREE.OctahedronGeometry(1, 0);
    const material = new THREE.MeshStandardMaterial({
      color: 0x00d2ff,
      wireframe: true,
      emissive: 0x00d2ff,
      emissiveIntensity: 0.5,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xffffff, 2);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    camera.position.z = 3;

    const animate = () => {
      requestAnimationFrame(animate);
      
      // We'll update rotation and position from motion values in the render loop
      // but since we're using motion.div for the container, we can also just
      // let the component re-render or use a more direct approach.
      // For performance, we'll just use the motion values to drive the mesh directly.
      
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
  }, []);

  return (
    <motion.div 
      ref={containerRef} 
      className="fixed right-10 top-1/2 -translate-y-1/2 z-50 pointer-events-none hidden xl:block"
      style={{ 
        y: positionY,
        rotateY: rotationY,
      }}
    />
  );
}
