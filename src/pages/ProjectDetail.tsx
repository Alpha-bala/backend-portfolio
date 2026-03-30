import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowLeft, CheckCircle, Code, Cpu, Database, ExternalLink, Globe, Layers, Rocket, Shield, Zap } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

const projectData = {
  // 'recruitment-onboarding': {
  //   title: 'Recruitment Onboarding System',
  //   subtitle: 'Streamlining Enterprise Talent Acquisition',
  //   description: 'A comprehensive, automated onboarding platform designed to reduce friction in the hiring process. Built with high-performance Python backends and modern React frontends.',
  //   tech: ['Python', 'FastAPI', 'MySQL', 'SQLAlchemy', 'JWT', 'AWS S3'],
  //   experience: 'SecurXpert Technologies',
  //   problem: 'Traditional onboarding processes were manual, prone to errors, and took weeks to complete. Communication gaps between HR and candidates led to high drop-off rates.',
  //   objective: 'Create a seamless, automated workflow that handles document verification, background checks, and initial training modules in a single unified interface.',
  //   features: [
  //     { icon: Zap, title: 'Automated Workflows', desc: 'Trigger-based actions for document requests and status updates.' },
  //     { icon: Shield, title: 'Secure Verification', desc: 'Encrypted document storage and multi-factor authentication.' },
  //     { icon: Database, title: 'Centralized Data', desc: 'Unified candidate profiles with real-time status tracking.' },
  //     { icon: Layers, title: 'Scalable Architecture', desc: 'Microservices-ready design capable of handling thousands of concurrent users.' },
  //   ],
  //   metrics: [
  //     { label: 'Faster Onboarding', value: '50', suffix: '%' },
  //     { label: 'Response Time', value: '200', suffix: 'ms' },
  //     { label: 'Accuracy Improvement', value: '45', suffix: '%' },
  //   ],
  //   architecture: [
  //     { id: 'client', label: 'React Frontend', type: 'frontend', x: 50, y: 50 },
  //     { id: 'api', label: 'FastAPI Gateway', type: 'backend', x: 250, y: 50 },
  //     { id: 'auth', label: 'JWT Auth Service', type: 'service', x: 450, y: 20 },
  //     { id: 'db', label: 'MySQL Cluster', type: 'database', x: 450, y: 80 },
  //     { id: 's3', label: 'AWS S3 Storage', type: 'storage', x: 450, y: 140 },
  //   ],
  //   gallery: [
  //     'https://picsum.photos/seed/tech/1200/800',
  //     'https://picsum.photos/seed/app1/1200/800',
  //     'https://picsum.photos/seed/app2/1200/800',
  //   ]
  // },
  // 'ai-analytics-dashboard': {
  //   title: 'AI Analytics Dashboard',
  //   subtitle: 'Real-time Data Visualization & Predictive Insights',
  //   description: 'A powerful analytics platform that processes millions of data points to provide actionable business intelligence using AI-driven models.',
  //   tech: ['React', 'Node.js', 'D3.js', 'TensorFlow', 'Redis'],
  //   experience: 'DataVision Labs',
  //   problem: 'Businesses struggled to interpret raw data streams in real-time, leading to delayed decision-making and missed opportunities.',
  //   objective: 'Build a high-performance dashboard that visualizes complex datasets with sub-second latency and predicts future trends using machine learning.',
  //   features: [
  //     { icon: Zap, title: 'Real-time Streaming', desc: 'Instant data processing and visualization using WebSockets.' },
  //     { icon: Cpu, title: 'Predictive Modeling', desc: 'AI models that forecast market trends with high accuracy.' },
  //     { icon: Globe, title: 'Interactive Charts', desc: 'Deep-dive analytics with custom D3.js visualization components.' },
  //     { icon: Shield, title: 'Custom Alerts', desc: 'Smart notification system based on anomaly detection.' },
  //   ],
  //   metrics: [
  //     { label: 'Processing Speed', value: '10', suffix: 'ms' },
  //     { label: 'Prediction Accuracy', value: '92', suffix: '%' },
  //     { label: 'User Engagement', value: '65', suffix: '%' },
  //   ],
  //   architecture: [
  //     { id: 'client', label: 'React Dashboard', type: 'frontend', x: 50, y: 50 },
  //     { id: 'api', label: 'Node.js API', type: 'backend', x: 250, y: 50 },
  //     { id: 'ai', label: 'TensorFlow Service', type: 'service', x: 450, y: 20 },
  //     { id: 'cache', label: 'Redis Cache', type: 'database', x: 450, y: 80 },
  //     { id: 'stream', label: 'Kafka Stream', type: 'storage', x: 450, y: 140 },
  //   ],
  //   gallery: [
  //     'https://picsum.photos/seed/analytics/1200/800',
  //     'https://picsum.photos/seed/data1/1200/800',
  //     'https://picsum.photos/seed/data2/1200/800',
  //   ]
  // },
  // 'secure-crypto-wallet': {
  //   title: 'Secure Crypto Wallet',
  //   subtitle: 'Next-Gen Multi-Chain Asset Management',
  //   description: 'A highly secure, decentralized wallet supporting multiple blockchains with advanced encryption and intuitive user experience.',
  //   tech: ['Go', 'Solidity', 'PostgreSQL', 'Docker', 'Kubernetes'],
  //   experience: 'ChainGuard Systems',
  //   problem: 'Existing wallets were either too complex for average users or lacked the robust security required for high-value asset management.',
  //   objective: 'Develop a non-custodial wallet that balances military-grade security with a consumer-grade interface, supporting seamless cross-chain transactions.',
  //   features: [
  //     { icon: Shield, title: 'Multi-Chain Support', desc: 'Manage assets across Ethereum, Polygon, and Solana seamlessly.' },
  //     { icon: Zap, title: 'Biometric Security', desc: 'Advanced authentication using FaceID and fingerprint scanning.' },
  //     { icon: Database, title: 'Hardware Integration', desc: 'Direct connection support for Ledger and Trezor devices.' },
  //     { icon: Rocket, title: 'Instant Swaps', desc: 'Built-in decentralized exchange for low-latency asset trading.' },
  //   ],
  //   metrics: [
  //     { label: 'Success Rate', value: '99.9', suffix: '%' },
  //     { label: 'Audit Score', value: '98', suffix: '/100' },
  //     { label: 'User Retention', value: '78', suffix: '%' },
  //   ],
  //   architecture: [
  //     { id: 'client', label: 'Mobile App', type: 'frontend', x: 50, y: 50 },
  //     { id: 'api', label: 'Go Backend', type: 'backend', x: 250, y: 50 },
  //     { id: 'chain', label: 'Blockchain Node', type: 'service', x: 450, y: 20 },
  //     { id: 'db', label: 'PostgreSQL', type: 'database', x: 450, y: 80 },
  //     { id: 'vault', label: 'Secret Vault', type: 'storage', x: 450, y: 140 },
  //   ],
  //   gallery: [
  //     'https://picsum.photos/seed/crypto/1200/800',
  //     'https://picsum.photos/seed/wallet1/1200/800',
  //     'https://picsum.photos/seed/wallet2/1200/800',
  //   ]
  // },
  // 'ecommerce-engine': {
  //   title: 'E-commerce Engine',
  //   subtitle: 'High-Performance Headless Commerce API',
  //   description: 'A scalable, API-first commerce engine designed for global brands to build custom shopping experiences across any platform.',
  //   tech: ['FastAPI', 'MongoDB', 'GraphQL', 'Stripe', 'Elasticsearch'],
  //   experience: 'ShopScale Solutions',
  //   problem: 'Monolithic e-commerce platforms were slow, difficult to customize, and couldn\'t handle massive traffic spikes during sales events.',
  //   objective: 'Create a headless commerce backend that provides lightning-fast product discovery, secure checkout, and seamless inventory management at scale.',
  //   features: [
  //     { icon: Globe, title: 'Headless API', desc: 'GraphQL-first approach for complete frontend flexibility.' },
  //     { icon: Rocket, title: 'Global CDN', desc: 'Edge-cached product data for sub-100ms global response times.' },
  //     { icon: Database, title: 'Real-time Inventory', desc: 'Synchronized stock management across multiple warehouses.' },
  //     { icon: Zap, title: 'Advanced Search', desc: 'AI-powered search results using Elasticsearch integration.' },
  //   ],
  //   metrics: [
  //     { label: 'Conversion Lift', value: '25', suffix: '%' },
  //     { label: 'Search Latency', value: '45', suffix: 'ms' },
  //     { label: 'System Uptime', value: '99.99', suffix: '%' },
  //   ],
  //   architecture: [
  //     { id: 'client', label: 'PWA Frontend', type: 'frontend', x: 50, y: 50 },
  //     { id: 'api', label: 'FastAPI Engine', type: 'backend', x: 250, y: 50 },
  //     { id: 'search', label: 'Elasticsearch', type: 'service', x: 450, y: 20 },
  //     { id: 'db', label: 'MongoDB Atlas', type: 'database', x: 450, y: 80 },
  //     { id: 'pay', label: 'Stripe Gateway', type: 'storage', x: 450, y: 140 },
  //   ],
  //   gallery: [
  //     'https://picsum.photos/seed/shop/1200/800',
  //     'https://picsum.photos/seed/store1/1200/800',
  //     'https://picsum.photos/seed/store2/1200/800',
  //   ]
  // }
};

export default function ProjectDetail() {
  const { id } = useParams();
  const project = projectData[id as keyof typeof projectData];
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll();

  const heroScale = useTransform(scrollYProgress, [0, 0.1], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0.5]);

  useEffect(() => {
    // Staggered reveal for features (removed GSAP, using motion instead)
    
    // Animate architecture lines
    gsap.from('.arch-line', {
      scrollTrigger: {
        trigger: '.arch-svg',
        start: 'top 70%',
      },
      strokeDashoffset: 1000,
      duration: 2,
      ease: 'power2.inOut',
    });
  }, []);

  if (!project) return <div>Project not found</div>;

  return (
    <div ref={containerRef} className="relative bg-deep-space">
      {/* Back Button */}
      <Link 
        to="/" 
        state={{ scrollTo: 'projects' }}
        className="fixed top-8 left-8 z-50 glass px-6 py-3 rounded-full flex items-center gap-2 hover:bg-white/10 transition-all group"
      >
        <ArrowLeft className="group-hover:-translate-x-1 transition-transform" /> Back to Projects
      </Link>

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="absolute inset-0 z-0"
        >
          <img 
            src={project.gallery[0]} 
            alt={project.title} 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deep-space/20 via-deep-space/60 to-deep-space" />
        </motion.div>
        
        <div className="relative z-10 text-center px-6 max-w-5xl">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex justify-center gap-3 mb-8"
          >
            {project.tech.map((t, i) => (
              <span key={i} className="px-4 py-1 bg-neon-purple/20 backdrop-blur-md rounded-full text-xs font-mono border border-neon-purple/30 text-neon-purple uppercase tracking-widest">
                {t}
              </span>
            ))}
          </motion.div>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-6xl md:text-8xl font-bold mb-6 leading-tight"
          >
            {project.title}
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-2xl text-white/80 max-w-3xl mx-auto"
          >
            {project.subtitle}
          </motion.p>
        </div>
        
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-white rounded-full" />
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="py-32 px-6 md:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h3 className="text-neon-blue font-mono mb-6 tracking-widest uppercase">The Challenge</h3>
            <p className="text-2xl text-white/80 leading-relaxed mb-12">
              {project.problem}
            </p>
            <div className="glass p-8 rounded-3xl border-neon-blue/20">
              <h4 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Rocket className="text-neon-blue" /> Project Objective
              </h4>
              <p className="text-white/80 leading-relaxed">
                {project.objective}
              </p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 features-grid">
            {project.features.map((feature, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: "easeOut" }}
                className="feature-card glass p-8 rounded-3xl hover:glow-blue transition-all duration-500 group"
              >
                <feature.icon className="text-neon-blue w-10 h-10 mb-6 group-hover:scale-110 transition-transform duration-300" />
                <h4 className="text-xl font-bold mb-2">{feature.title}</h4>
                <p className="text-white/70">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Architecture Section */}
      <section className="py-32 px-6 md:px-20 bg-white/5 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto text-center mb-20">
          <h3 className="text-neon-purple font-mono mb-4 tracking-widest uppercase">System Design</h3>
          <h2 className="text-5xl font-bold">Tech Architecture</h2>
        </div>
        
        <div className="max-w-4xl mx-auto glass p-12 rounded-[3rem] relative overflow-hidden">
          <svg viewBox="0 0 600 200" className="w-full h-auto arch-svg">
            {/* Connection Lines */}
            <path d="M120 50 L200 50" stroke="white" strokeWidth="2" fill="none" strokeDasharray="1000" className="arch-line opacity-20" />
            <path d="M300 50 L400 20" stroke="white" strokeWidth="2" fill="none" strokeDasharray="1000" className="arch-line opacity-20" />
            <path d="M300 50 L400 80" stroke="white" strokeWidth="2" fill="none" strokeDasharray="1000" className="arch-line opacity-20" />
            <path d="M300 50 L400 140" stroke="white" strokeWidth="2" fill="none" strokeDasharray="1000" className="arch-line opacity-20" />
            
            {/* Nodes */}
            {project.architecture.map((node) => (
              <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
                <rect x="-50" y="-20" width="100" height="40" rx="10" className="fill-deep-space stroke-white/20" />
                <text x="0" y="5" textAnchor="middle" fill="white" fontSize="10" className="font-mono uppercase tracking-tighter">
                  {node.label}
                </text>
                <circle cx="-50" cy="0" r="4" className="fill-neon-blue glow-blue" />
              </g>
            ))}
          </svg>
          <div className="mt-12 text-center">
            <p className="text-white/70 max-w-2xl mx-auto">
              A distributed architecture designed for high availability and low latency, leveraging FastAPI's asynchronous capabilities and AWS's scalable storage.
            </p>
          </div>
        </div>
      </section>

      {/* Metrics Section */}
      <section className="py-32 px-6 md:px-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
          {project.metrics.map((metric, i) => (
            <div key={i} className="text-center p-12 glass rounded-3xl border-neon-pink/20">
              <div className="text-7xl font-bold text-gradient mb-4">{metric.value}{metric.suffix}</div>
              <div className="text-white/70 font-mono uppercase tracking-widest">{metric.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-32 px-6 md:px-20 bg-deep-space/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="rounded-3xl overflow-hidden glass h-[600px]">
              <img src={project.gallery[1]} alt="Gallery 1" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
            </div>
            <div className="flex flex-col gap-8">
              <div className="rounded-3xl overflow-hidden glass h-[284px]">
                <img src={project.gallery[2]} alt="Gallery 2" className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" />
              </div>
              <div className="rounded-3xl overflow-hidden glass h-[284px] bg-neon-purple/10 flex items-center justify-center p-12 text-center">
                <div>
                  <h4 className="text-3xl font-bold mb-4">Optimized for Performance</h4>
                  <p className="text-white/80">Every pixel and line of code is tuned for the ultimate user experience.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 md:px-20 text-center">
        <div className="max-w-4xl mx-auto glass p-20 rounded-[3rem] border-neon-blue/20">
          <h2 className="text-5xl font-bold mb-8">Next Level <span className="text-gradient">Onboarding</span></h2>
          <p className="text-xl text-white/80 mb-12">Experience the recruitment system in action or explore more projects from my portfolio.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <button className="px-10 py-4 bg-neon-blue text-deep-space font-bold rounded-full flex items-center gap-2 hover:glow-blue transition-all">
              View Live Project <ExternalLink size={20} />
            </button>
            <Link to="/" state={{ scrollTo: 'top' }} className="px-10 py-4 border border-white/20 rounded-full font-bold hover:bg-white/10 transition-all">
              Back to Portfolio
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
