import { motion } from 'framer-motion';
import { MapPin, Download, Linkedin, Mail, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden py-20">
      {/* Background grid pattern */}
      <div className="absolute inset-0 bg-grid-pattern bg-grid opacity-30" />
      
      {/* Animated PCB traces in background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <svg className="absolute w-full h-full" viewBox="0 0 1000 1000" preserveAspectRatio="none">
          <motion.path
            d="M0,200 Q250,200 250,400 T500,400 T750,200 T1000,200"
            fill="none"
            stroke="hsl(var(--pcb-trace))"
            strokeWidth="2"
            strokeOpacity="0.2"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2, ease: "easeInOut" }}
          />
          <motion.path
            d="M0,600 Q200,600 200,800 T400,800 T600,600 T1000,600"
            fill="none"
            stroke="hsl(var(--pcb-trace))"
            strokeWidth="2"
            strokeOpacity="0.15"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.5, delay: 0.3, ease: "easeInOut" }}
          />
        </svg>
      </div>

      {/* Floating LED indicators */}
      <motion.div
        className="absolute top-1/4 left-[10%] led-indicator"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      />
      <motion.div
        className="absolute top-1/3 right-[15%] led-indicator-amber"
        animate={{ scale: [1, 1.3, 1] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
      />
      <motion.div
        className="absolute bottom-1/3 left-[20%] led-indicator"
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, delay: 1 }}
      />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          {/* Status indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-terminal-green/30 bg-terminal-green/5 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-terminal-green animate-led-pulse" />
            <span className="text-sm font-mono text-terminal-green">System Online</span>
          </motion.div>

          {/* Name */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-4xl sm:text-5xl md:text-7xl font-bold mb-4 tracking-tight"
          >
            <span className="text-gradient-primary">Kodali Lakshmi Ganesh</span>
          </motion.h1>

          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mb-6"
          >
            <h2 className="text-xl sm:text-2xl md:text-3xl font-mono text-terminal-cyan mb-2">
              Embedded Software Engineer
            </h2>
            <div className="flex flex-wrap justify-center gap-2 text-sm font-mono text-muted-foreground">
              <span className="px-2 py-1 rounded bg-muted">Yocto</span>
              <span className="px-2 py-1 rounded bg-muted">BSP</span>
              <span className="px-2 py-1 rounded bg-muted">Linux Kernel</span>
              <span className="px-2 py-1 rounded bg-muted">Firmware</span>
            </div>
          </motion.div>

          {/* Tagline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-8 font-mono"
          >
            <span className="text-terminal-green">&gt;</span> I build reliable embedded Linux systems from bootloader to userspace.
          </motion.p>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="flex items-center justify-center gap-2 text-muted-foreground mb-10"
          >
            <MapPin className="w-4 h-4 text-terminal-amber" />
            <span className="font-mono text-sm">Hyderabad, India</span>
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Button 
              size="lg" 
              className="bg-primary text-primary-foreground hover:bg-primary/90 font-mono group"
              asChild
            >
              <a href="/Kodali_Lakshmi_Ganesh_Resume_2026.pdf" download="Kodali_Lakshmi_Ganesh_Resume_2026.pdf">
                <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                Download Resume
              </a>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-terminal-cyan text-terminal-cyan hover:bg-terminal-cyan/10 font-mono"
              asChild
            >
              <a href="https://linkedin.com/in/-ganesh-kodali" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-4 h-4 mr-2" />
                LinkedIn
              </a>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-muted-foreground text-muted-foreground hover:bg-muted font-mono"
              asChild
            >
              <a href="mailto:ganeshkodali346@gmail.com">
                <Mail className="w-4 h-4 mr-2" />
                Email
              </a>
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-muted-foreground text-muted-foreground hover:bg-muted font-mono"
              asChild
            >
              <a href="#" target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4 mr-2" />
                GitHub
              </a>
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex justify-center pt-2"
        >
          <div className="w-1 h-2 rounded-full bg-terminal-green" />
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;
