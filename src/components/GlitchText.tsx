import React from 'react';
import { motion } from 'motion/react';

interface GlitchTextProps {
  text: string;
  className?: string;
}

export default function GlitchText({ text, className = "" }: GlitchTextProps) {
  return (
    <div className={`relative inline-block group ${className}`}>
      <span className="relative z-10">{text}</span>
      <motion.span
        initial={{ opacity: 0 }}
        whileHover={{ 
          opacity: 0.5,
          x: [-2, 2, -1, 1, 0],
          y: [1, -1, 2, -2, 0],
        }}
        transition={{ duration: 0.2, repeat: Infinity }}
        className="absolute inset-0 text-neon-blue -z-10 select-none pointer-events-none"
      >
        {text}
      </motion.span>
      <motion.span
        initial={{ opacity: 0 }}
        whileHover={{ 
          opacity: 0.5,
          x: [2, -2, 1, -1, 0],
          y: [-1, 1, -2, 2, 0],
        }}
        transition={{ duration: 0.2, repeat: Infinity }}
        className="absolute inset-0 text-neon-purple -z-10 select-none pointer-events-none"
      >
        {text}
      </motion.span>
    </div>
  );
}
