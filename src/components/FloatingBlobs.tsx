import React from 'react';
import { motion } from 'motion/react';

export default function FloatingBlobs() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Cyan Blob */}
      <motion.div
        animate={{
          x: [0, 100, -50, 0],
          y: [0, -150, 50, 0],
          scale: [1, 1.2, 0.8, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-blue/20 blur-[120px] rounded-full"
      />
      
      {/* Purple Blob */}
      <motion.div
        animate={{
          x: [0, -120, 80, 0],
          y: [0, 100, -100, 0],
          scale: [1, 0.9, 1.3, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-neon-purple/20 blur-[150px] rounded-full"
      />

      {/* Pink Blob */}
      <motion.div
        animate={{
          x: [0, 50, -100, 0],
          y: [0, 80, 120, 0],
          scale: [1, 1.1, 0.7, 1],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear"
        }}
        className="absolute top-1/2 right-1/3 w-80 h-80 bg-neon-pink/15 blur-[100px] rounded-full"
      />
    </div>
  );
}
