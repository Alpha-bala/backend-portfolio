import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Code, Cpu, Database, Globe, Layers, Mail, MapPin, Phone, Rocket, Shield, Zap } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import HeroBackground from '../components/HeroBackground';
import Floating3D from '../components/Floating3D';
import MorphingShape from '../components/MorphingShape';
import Scroll3D from '../components/Scroll3D';
import FloatingCube from '../components/FloatingCube';
import ProjectCard from '../components/ProjectCard';
import FloatingBlobs from '../components/FloatingBlobs';
import TextReveal from '../components/TextReveal';
import GlitchText from '../components/GlitchText';
import SmoothScroll from '../components/SmoothScroll';
import { cn } from '../lib/utils';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { 
    icon: Database, 
    title: 'Backend Development', 
    desc: 'Architecting robust, high-availability server-side systems designed for massive scale and reliability.',
    features: ['FastAPI & Node.js Expert', 'Microservices Architecture', 'Serverless Functions', 'Real-time WebSockets'],
    color: 'from-neon-purple to-neon-blue',
    glow: 'rgba(157, 0, 255, 0.3)'
  },
  { 
    icon: Zap, 
    title: 'API Design & Integration', 
    desc: 'Crafting elegant, developer-friendly APIs that serve as the backbone for modern web and mobile applications.',
    features: ['RESTful & GraphQL APIs', 'JWT & OAuth2 Security', 'API Documentation (Swagger)', 'Third-party Integrations'],
    color: 'from-neon-blue to-neon-pink',
    glow: 'rgba(0, 210, 255, 0.3)'
  },
  { 
    icon: Layers, 
    title: 'Database Architecture', 
    desc: 'Designing optimized data models and storage strategies that ensure data integrity and lightning-fast retrieval.',
    features: ['MySQL & PostgreSQL', 'NoSQL (MongoDB, Redis)', 'Query Optimization', 'Database Migration'],
    color: 'from-neon-pink to-neon-purple',
    glow: 'rgba(255, 0, 193, 0.3)'
  },
  { 
    icon: Cpu, 
    title: 'System Optimization', 
    desc: 'Pushing the boundaries of performance through deep system analysis, caching strategies, and async processing.',
    features: ['Latency Reduction', 'Load Balancing', 'Redis Caching', 'Docker Containerization'],
    color: 'from-neon-blue to-neon-purple',
    glow: 'rgba(0, 210, 255, 0.3)'
  },
];

const skills = [
  // { category: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS', 'GSAP', 'Three.js', 'Framer Motion'] },
  { category: 'Backend', items: ['Python', 'FastAPI',  'RESTful APIs'] },
  { category: 'Database', items: ['MySQL', 'PostgreSQL', 'MongoDB', 'Redis', 'SQLAlchemy'] },
  // { category: 'DevOps & Tools', items: ['AWS', 'Docker', 'Git', 'CI/CD', 'Linux', 'Vercel'] },
];

const processSteps = [
  { title: 'Discovery', desc: 'Understanding business goals and user needs to define the project scope.' },
  { title: 'Strategy', desc: 'Architecting the technical stack and designing the user experience flow.' },
  { title: 'Development', desc: 'Writing clean, scalable code with continuous integration and testing.' },
  { title: 'Deployment', desc: 'Launching the product with optimized performance and monitoring.' },
];

const projects = [
  // {
  //   id: 'recruitment-onboarding',
  //   title: 'Recruitment Onboarding System',
  //   desc: 'A premium, automated onboarding experience for modern enterprises.',
  //   tech: ['Python', 'FastAPI', 'MySQL', 'JWT', 'AWS S3'],
  //   image: 'https://picsum.photos/seed/tech/1200/800',
  //   color: 'from-neon-purple to-neon-blue',
  // },
  // {
  //   id: 'ai-analytics-dashboard',
  //   title: 'AI Analytics Dashboard',
  //   desc: 'Real-time data visualization platform with predictive analytics.',
  //   tech: ['React', 'Node.js', 'D3.js', 'TensorFlow', 'Redis'],
  //   image: 'https://picsum.photos/seed/analytics/1200/800',
  //   color: 'from-neon-blue to-neon-pink',
  // },
  // {
  //   id: 'secure-crypto-wallet',
  //   title: 'Secure Crypto Wallet',
  //   desc: 'Multi-chain cryptocurrency wallet with advanced security features.',
  //   tech: ['Go', 'Solidity', 'PostgreSQL', 'Docker', 'Kubernetes'],
  //   image: 'https://picsum.photos/seed/crypto/1200/800',
  //   color: 'from-neon-pink to-neon-purple',
  // },
  // {
  //   id: 'ecommerce-engine',
  //   title: 'E-commerce Engine',
  //   desc: 'High-performance headless commerce API for global scale.',
  //   tech: ['FastAPI', 'MongoDB', 'GraphQL', 'Stripe', 'Elasticsearch'],
  //   image: 'https://picsum.photos/seed/shop/1200/800',
  //   color: 'from-neon-blue to-neon-purple',
  // },
];

const stats = [
  { label: 'Onboarding Speed', value: '50%', suffix: '+' },
  { label: 'Response Time', value: '200', suffix: 'ms' },
  { label: 'Accuracy', value: '45%', suffix: '+' },
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll();

  const heroOpacity = useTransform(scrollYProgress, [0, 0.1], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.1], [1, 0.9]);

  const location = useLocation();

  useEffect(() => {
    // Handle scroll from other pages
    if (location.state && (location.state as any).scrollTo) {
      const target = (location.state as any).scrollTo;
      setTimeout(() => {
        if (target === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          const element = document.getElementById(target);
          if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
          }
        }
        // Clear state to prevent scrolling on every render
        window.history.replaceState({}, document.title);
      }, 100);
    }
  }, [location]);

  useEffect(() => {
    // Refresh scroll triggers if any (though we are moving to motion)
    ScrollTrigger.refresh();
  }, []);

  return (
    <SmoothScroll>
      <div ref={containerRef} className="relative z-10">
        <FloatingBlobs />
        <Scroll3D />
        <HeroBackground />

      {/* Hero Section */}
      <section className="relative h-screen flex items-center px-6 md:px-20 overflow-hidden">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            style={{ opacity: heroOpacity, scale: heroScale }}
            className="z-10"
          >
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-neon-blue font-mono text-lg mb-4 tracking-widest uppercase flex"
            >
              <TextReveal text="Full Stack Engineer & Designer" delay={0.2} stagger={0.03} />
            </motion.h2>
            <motion.h1 
              initial={{ opacity: 0, y: 30, rotateX: -20 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ delay: 0.4, duration: 1 }}
              className="text-5xl sm:text-6xl md:text-8xl font-bold mb-6 leading-tight"
              style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
            >
              Bala <motion.span 
                animate={{ 
                  color: ["#00d2ff", "#9d00ff", "#ff00d2", "#00d2ff"],
                  textShadow: [
                    "0 0 20px rgba(0, 210, 255, 0.5)",
                    "0 0 20px rgba(157, 0, 255, 0.5)",
                    "0 0 20px rgba(255, 0, 210, 0.5)",
                    "0 0 20px rgba(0, 210, 255, 0.5)"
                  ]
                }}
                transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
              >Sai Krishna</motion.span>
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-lg md:text-xl text-white/60 max-w-2xl mb-10 leading-relaxed"
            >
              Architecting the future of digital experiences through immersive design and high-performance engineering.
            </motion.p>
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap gap-6"
            >
              <button 
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 bg-neon-purple rounded-full font-bold hover:glow-purple transition-all duration-300 flex items-center gap-2 group"
              >
                View Projects <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button 
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 border border-white/20 rounded-full font-bold hover:bg-white/10 transition-all duration-300"
              >
                Contact Me
              </button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, duration: 1 }}
            className="relative block lg:block order-first lg:order-last"
          >
            <div className="relative w-full aspect-square max-w-[280px] sm:max-w-md mx-auto">
              {/* Decorative elements */}
              <div className="absolute inset-0 bg-gradient-to-tr from-neon-purple/20 to-neon-blue/20 rounded-full blur-3xl animate-pulse" />
              <div className="absolute -inset-4 border border-white/10 rounded-full animate-[spin_20s_linear_infinite]" />
              <div className="absolute -inset-8 border border-white/5 rounded-full animate-[spin_30s_linear_infinite_reverse]" />
              
              {/* Image container */}
              <div className="relative h-full w-full rounded-full overflow-hidden border-2 border-white/10 glass p-2">
                <img 
                  src="./src/img/balaaaa.png" 
                  alt="Bala Sai Krishna" 
                  className="w-full h-full object-cover rounded-full hover:scale-110 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              
              {/* 3D Floating Element Overlay */}
              <div className="absolute -top-10 -left-10 w-40 h-40 pointer-events-none">
                {/* <Floating3D /> */}
              </div>
              
              {/* Floating badges/icons */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -right-4 glass p-4 rounded-2xl border-white/10"
              >
                <Code className="text-neon-blue w-6 h-6" />
              </motion.div>
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-4 -left-4 glass p-4 rounded-2xl border-white/10"
              >
                <Zap className="text-neon-pink w-6 h-6" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 md:px-20 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -top-20 -left-20 w-64 h-64 bg-neon-blue/20 blur-[100px] rounded-full" />
            <h3 className="text-neon-blue font-mono mb-6 tracking-widest uppercase">About Me</h3>
            <h2 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">
              Bridging the gap between <span className="text-gradient">Code and Creativity</span>
            </h2>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed mb-8">
              I am a passionate Full Stack Engineer with a deep interest in building scalable systems and immersive user interfaces. With a background in both engineering and design, I bring a unique perspective to every project, ensuring that technical excellence meets aesthetic brilliance.
            </p>
            <p className="text-lg md:text-xl text-white/90 leading-relaxed">
              Currently based at SecurXpert Technologies, I focus on developing high-security enterprise solutions and recruitment automation systems that redefine how talent is acquired and onboarded.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-6">
            {skills.map((skillGroup, i) => (
              <div key={i} className="glass p-8 rounded-3xl border-white/5 hover:border-neon-blue/30 transition-colors">
                <h4 className="text-neon-blue font-mono text-sm mb-4 uppercase tracking-widest">{skillGroup.category}</h4>
                <ul className="space-y-2">
                  {skillGroup.items.map((item, j) => (
                    <li key={j} className="text-white/60 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-neon-blue rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-32 px-6 md:px-20 bg-deep-space relative overflow-hidden">
        {/* Floating Orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/10 blur-[150px] rounded-full animate-pulse pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-blue/10 blur-[150px] rounded-full animate-pulse pointer-events-none delay-1000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-pink/5 blur-[200px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="mb-24 text-center">
            <motion.h3 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-neon-pink font-mono mb-4 tracking-widest uppercase"
            >
              What I Do
            </motion.h3>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl sm:text-4xl md:text-7xl font-bold mb-6"
            >
              Crafting scalable, secure, and <br />
              <span className="text-gradient">high-performance</span> backend systems
            </motion.h2>
          </div>
          
          <div className="services-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 perspective-1000">
            {services.map((service, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: 'easeOut' }}
                whileHover={{ 
                  rotateX: 10, 
                  rotateY: 10, 
                  scale: 1.05,
                  translateZ: 50,
                  boxShadow: "0 20px 40px rgba(0,0,0,0.4)"
                }}
                className="service-card glass p-8 rounded-3xl group transition-all duration-500 flex flex-col h-full relative overflow-hidden cursor-pointer border border-white/10 hover:border-white/30"
                style={{ 
                  transformStyle: 'preserve-3d',
                }}
                onMouseMove={(e) => {
                  const card = e.currentTarget;
                  const rect = card.getBoundingClientRect();
                  const x = e.clientX - rect.left;
                  const y = e.clientY - rect.top;
                  const centerX = rect.width / 2;
                  const centerY = rect.height / 2;
                  const rotateX = (y - centerY) / 10;
                  const rotateY = (centerX - x) / 10;
                  
                  gsap.to(card, {
                    rotateX: rotateX,
                    rotateY: rotateY,
                    duration: 0.5,
                    ease: 'power2.out'
                  });
                }}
                onMouseLeave={(e) => {
                  gsap.to(e.currentTarget, {
                    rotateX: 0,
                    rotateY: 0,
                    duration: 0.5,
                    ease: 'power2.out'
                  });
                }}
              >
                {/* Glow Effect */}
                <div 
                  className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
                  style={{ background: `radial-gradient(circle at center, ${service.glow}, transparent 70%)` }}
                />

                <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-12 transition-all duration-500 relative z-10">
                  <service.icon className="text-white w-8 h-8 group-hover:text-neon-blue transition-colors" />
                </div>

                <h4 className="text-2xl font-bold mb-4 relative z-10 group-hover:text-gradient transition-all duration-500">{service.title}</h4>
                <p className="text-white/60 leading-relaxed text-base relative z-10 mb-6">{service.desc}</p>
                
                <ul className="space-y-3 relative z-10">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-white/50 group-hover:text-white/80 transition-colors">
                      <div className="w-1 h-1 rounded-full bg-neon-blue shadow-[0_0_5px_rgba(0,210,255,0.8)]" />
                      {feature}
                    </li>
                  ))}
                </ul>
                
                {/* Bottom Gradient Line */}
                <div className={cn("absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-700 bg-gradient-to-r", service.color)} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="process-section py-32 px-6 md:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 text-center">
            <h3 className="text-neon-purple font-mono mb-4 tracking-widest uppercase">Workflow</h3>
            <h2 className="text-3xl sm:text-5xl font-bold">My Creative Process</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {processSteps.map((step, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="process-step relative group"
              >
                <div className="text-8xl font-bold text-white/10 absolute -top-10 -left-6 group-hover:text-neon-purple/20 transition-colors">0{i + 1}</div>
                <div className="relative z-10">
                  <h4 className="text-2xl font-bold mb-4 flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-neon-purple/20 flex items-center justify-center text-neon-purple text-sm">0{i + 1}</span>
                    {step.title}
                  </h4>
                  <p className="text-white/90 leading-relaxed">{step.desc}</p>
                </div>
                {i < processSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-6 w-12 h-[1px] bg-white/20" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-32 px-6 md:px-20">
        <div className="max-w-7xl mx-auto">
          <div className="mb-20 flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
            <div>
              <h3 className="text-neon-purple font-mono mb-4 tracking-widest uppercase">Portfolio</h3>
              <h2 className="text-3xl sm:text-5xl font-bold">Featured Projects</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {projects.map((project, i) => (
              <ProjectCard key={i} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section py-32 px-6 md:px-20 bg-deep-space/80">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
          {stats.map((stat, i) => (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                whileHover={{ 
                  scale: 1.05, 
                  rotateY: 10, 
                  rotateX: 10,
                  boxShadow: "0 20px 50px rgba(0, 210, 255, 0.2)"
                }}
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{ 
                  delay: i * 0.1, 
                  duration: 0.5, 
                  type: "spring",
                  y: {
                    duration: 3 + i,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
                className="stat-item p-12 glass rounded-3xl relative overflow-hidden group"
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="absolute -right-20 -bottom-20 opacity-20 group-hover:opacity-40 transition-opacity">
                  <MorphingShape color={i === 0 ? 0x00d2ff : i === 1 ? 0x9d00ff : 0xff00d2} className="w-64 h-64" />
                </div>
                <div className="relative z-10">
                  <div className="text-7xl font-bold text-gradient mb-4">
                    {stat.value}{stat.suffix}
                  </div>
                  <div className="text-white/70 font-mono uppercase tracking-widest">{stat.label}</div>
                </div>
              </motion.div>
          ))}
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-32 px-6 md:px-20">
        <div className="max-w-4xl mx-auto">
          <div className="mb-20 text-center">
            <h3 className="text-neon-blue font-mono mb-4 tracking-widest uppercase flex justify-center">
              <GlitchText text="Journey" />
            </h3>
            <h2 className="text-3xl sm:text-5xl font-bold">Experience</h2>
          </div>
          <div className="space-y-12">
            <div className="relative pl-12 border-l border-white/20 pb-12">
              <div className="absolute left-[-40px] top-0 opacity-40">
                <FloatingCube />
              </div>
              <div className="absolute left-[-9px] top-0 w-4 h-4 bg-neon-blue rounded-full glow-blue" />
              <div className="text-neon-blue font-mono mb-2">2023 - Present</div>
              <h4 className="text-3xl font-bold mb-2">SecurXpert Technologies</h4>
              <p className="text-white/95 text-xl leading-relaxed">Leading the development of high-security enterprise solutions and recruitment automation systems.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-32 px-6 md:px-20 bg-deep-space relative overflow-hidden" id="contact">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[1000px] bg-neon-purple/10 blur-[150px] rounded-full -z-10" />
        
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="absolute -top-32 -left-32 opacity-10 pointer-events-none">
                <MorphingShape color={0x00d2ff} className="w-[600px] h-[600px]" />
              </div>
              <h3 className="text-neon-blue font-mono mb-4 tracking-widest uppercase">Get in Touch</h3>
              <h2 className="text-3xl sm:text-5xl md:text-7xl font-bold mb-8">Ready to <span className="text-gradient">Innovate?</span></h2>
              <p className="text-lg md:text-xl text-white/60 mb-12 max-w-lg">
                Let's build something extraordinary together. Reach out for collaborations, project inquiries, or just a friendly chat about the future of tech.
              </p>

              <div className="space-y-8">
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-neon-blue/20 transition-colors">
                    <Mail className="text-neon-blue w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-white/40 font-mono uppercase tracking-widest mb-1">Email</div>
                    <div className="text-xl font-bold">balasaikrishna458@.com</div>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-neon-purple/20 transition-colors">
                    <MapPin className="text-neon-purple w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-white/40 font-mono uppercase tracking-widest mb-1">Location</div>
                    <div className="text-xl font-bold">Hyderabad, India</div>
                  </div>
                </div>
                <div className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center group-hover:bg-neon-pink/20 transition-colors">
                    <Phone className="text-neon-pink w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-sm text-white/40 font-mono uppercase tracking-widest mb-1">Phone</div>
                    <div className="text-xl font-bold">+91 7680095091</div>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="glass p-8 md:p-12 rounded-[3rem] border-white/10"
            >
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-mono text-white/40 uppercase tracking-widest ml-4">Name</label>
                    <input 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-neon-blue transition-colors"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-mono text-white/40 uppercase tracking-widest ml-4">Email</label>
                    <input 
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-neon-blue transition-colors"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-mono text-white/40 uppercase tracking-widest ml-4">Subject</label>
                  <input 
                    type="text" 
                    placeholder="Project Inquiry" 
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-neon-blue transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-mono text-white/40 uppercase tracking-widest ml-4">Message</label>
                  <textarea 
                    rows={4}
                    placeholder="Tell me about your project..." 
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-neon-blue transition-colors resize-none"
                  />
                </div>
                <button className="w-full py-5 bg-white text-deep-space font-bold rounded-2xl hover:glow-blue transition-all duration-300 flex items-center justify-center gap-3 group">
                  Send Message
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 md:px-20 border-t border-white/5 text-center text-white/30 font-mono text-sm uppercase tracking-widest">
        © 2026 Bala Sai Krishna • Designed for the Future
      </footer>
    </div>
    </SmoothScroll>
  );
}
