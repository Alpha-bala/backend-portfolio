import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { cn } from '../lib/utils';

interface ProjectCardProps {
  project: any;
  index: number;
  [key: string]: any;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const rotateX = useTransform(scrollYProgress, [0, 1], [5, -5]);

  return (
    <motion.div 
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ scale: 0.98 }}
      className="group relative block rounded-[2.5rem] overflow-hidden glass border-white/10"
      style={{ 
        transformStyle: 'preserve-3d',
        rotateX: rotateX
      }}
    >
      <Link to={`/project/${project.id}`}>
        <div className="aspect-[16/10] overflow-hidden relative">
          <motion.img 
            src={project.image} 
            alt={project.title}
            style={{ y }}
            whileHover={{ scale: 1.15, rotate: 1 }}
            className="w-full h-full object-cover transition-transform duration-1000"
            referrerPolicy="no-referrer"
          />
          {/* Darker gradient for better text contrast */}
          <div className={cn("absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100", project.color)} />
        </div>
        <div className="absolute bottom-0 left-0 p-8 md:p-10 w-full flex flex-col justify-end items-start gap-6 bg-gradient-to-t from-black/80 to-transparent">
          <div className="w-full">
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((t: string, j: number) => (
                <span key={j} className="px-4 py-1.5 bg-white/10 backdrop-blur-2xl rounded-full text-[11px] font-mono border border-white/20 uppercase tracking-widest text-white font-bold shadow-2xl">
                  {t}
                </span>
              ))}
            </div>
            <div className="flex justify-between items-end gap-6">
              <div className="flex-1">
                <h3 className="text-3xl md:text-4xl font-black mb-3 leading-tight text-white drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)]">
                  {project.title}
                </h3>
                <p className="text-base md:text-lg text-white/80 leading-relaxed max-w-lg drop-shadow-[0_2px_2px_rgba(0,0,0,0.8)] font-medium line-clamp-3">
                  {project.desc}
                </p>
              </div>
              <div className="flex-shrink-0 w-14 h-14 md:w-16 md:h-16 rounded-full bg-white/20 backdrop-blur-xl flex items-center justify-center group-hover:bg-white group-hover:text-deep-space transition-all duration-500 border border-white/20 shadow-2xl">
                <ArrowRight className="w-7 h-7 md:w-9 h-9" />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
