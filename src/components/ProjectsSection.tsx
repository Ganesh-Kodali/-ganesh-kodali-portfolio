import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Cpu, Home, Microchip, ExternalLink, ChevronRight } from 'lucide-react';

const projects = [
  {
    id: 1,
    title: "Embedded Linux BSP & Yocto Customization",
    subtitle: "i.MX6ULL Platform",
    icon: Cpu,
    color: "terminal-cyan",
    highlights: [
      "Customized U-Boot bootloader for optimized boot sequence",
      "Built and configured Linux kernel with custom device trees",
      "Created production-ready Yocto images with custom meta-layers",
      "Implemented hardware abstraction for peripheral interfaces"
    ],
    techStack: ["Yocto", "U-Boot", "Linux Kernel", "Device Tree", "i.MX6ULL"]
  },
  {
    id: 2,
    title: "Yocto-Based Smart Home Automation",
    subtitle: "IoT Platform",
    icon: Home,
    color: "terminal-green",
    highlights: [
      "MQTT-based control system using Paho C library",
      "Integration with Rightech IoT Cloud for remote monitoring",
      "Kernel and device tree customization for GPIO & UART interfaces",
      "Real-time sensor data processing and actuation"
    ],
    techStack: ["MQTT", "Paho C", "Yocto", "GPIO", "IoT Cloud"]
  },
  {
    id: 3,
    title: "Bare-metal STM32F4 Development",
    subtitle: "Firmware Development",
    icon: Microchip,
    color: "terminal-amber",
    highlights: [
      "PIR motion sensing with real-time interrupt handling",
      "I2C LCD display driver development from scratch",
      "Low-level driver development using reference manuals",
      "Optimized power management for battery operation"
    ],
    techStack: ["STM32F4", "C", "I2C", "SPI", "UART", "Bare-metal"]
  }
];

const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative group"
    >
      <div className={`
        relative overflow-hidden rounded-lg border transition-all duration-500
        ${isHovered 
          ? `border-${project.color} shadow-lg` 
          : 'border-border'
        }
        bg-gradient-to-br from-card to-background
      `}
      style={{
        boxShadow: isHovered 
          ? `0 0 30px hsl(var(--${project.color}) / 0.2), inset 0 0 30px hsl(var(--${project.color}) / 0.05)` 
          : 'none'
      }}
      >
        {/* PCB-style corner decorations */}
        <div className="absolute top-0 left-0 w-8 h-8">
          <div className={`absolute top-2 left-0 w-6 h-0.5 bg-${project.color}/30`} />
          <div className={`absolute top-0 left-2 w-0.5 h-6 bg-${project.color}/30`} />
          <div className={`absolute top-2 left-2 w-2 h-2 rounded-full border border-${project.color}/50`} />
        </div>
        <div className="absolute top-0 right-0 w-8 h-8">
          <div className={`absolute top-2 right-0 w-6 h-0.5 bg-${project.color}/30`} />
          <div className={`absolute top-0 right-2 w-0.5 h-6 bg-${project.color}/30`} />
          <div className={`absolute top-2 right-2 w-2 h-2 rounded-full border border-${project.color}/50`} />
        </div>
        <div className="absolute bottom-0 left-0 w-8 h-8">
          <div className={`absolute bottom-2 left-0 w-6 h-0.5 bg-${project.color}/30`} />
          <div className={`absolute bottom-0 left-2 w-0.5 h-6 bg-${project.color}/30`} />
          <div className={`absolute bottom-2 left-2 w-2 h-2 rounded-full border border-${project.color}/50`} />
        </div>
        <div className="absolute bottom-0 right-0 w-8 h-8">
          <div className={`absolute bottom-2 right-0 w-6 h-0.5 bg-${project.color}/30`} />
          <div className={`absolute bottom-0 right-2 w-0.5 h-6 bg-${project.color}/30`} />
          <div className={`absolute bottom-2 right-2 w-2 h-2 rounded-full border border-${project.color}/50`} />
        </div>

        <div className="p-6 relative z-10">
          {/* Header */}
          <div className="flex items-start gap-4 mb-4">
            <motion.div 
              className={`p-3 rounded-lg bg-${project.color}/10 border border-${project.color}/30`}
              animate={isHovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
              transition={{ duration: 0.3 }}
            >
              <project.icon className={`w-6 h-6 text-${project.color}`} />
            </motion.div>
            <div className="flex-1">
              <h3 className={`text-lg font-semibold text-${project.color} mb-1`}>
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground font-mono">
                {project.subtitle}
              </p>
            </div>
            <motion.div
              animate={isHovered ? { x: 5, opacity: 1 } : { x: 0, opacity: 0.5 }}
              transition={{ duration: 0.3 }}
            >
              <ExternalLink className={`w-5 h-5 text-${project.color}`} />
            </motion.div>
          </div>

          {/* Highlights */}
          <div className="space-y-2 mb-4">
            {project.highlights.map((highlight, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0.7 }}
                animate={isHovered ? { opacity: 1, x: 5 } : { opacity: 0.7, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="flex items-start gap-2 text-sm"
              >
                <ChevronRight className={`w-4 h-4 text-${project.color} flex-shrink-0 mt-0.5`} />
                <span className="text-muted-foreground">{highlight}</span>
              </motion.div>
            ))}
          </div>

          {/* Tech Stack */}
          <motion.div 
            className="flex flex-wrap gap-2 pt-4 border-t border-border"
            animate={isHovered ? { opacity: 1 } : { opacity: 0.7 }}
          >
            {project.techStack.map((tech, idx) => (
              <span
                key={idx}
                className={`px-2 py-1 text-xs font-mono rounded bg-${project.color}/5 text-${project.color} border border-${project.color}/20`}
              >
                {tech}
              </span>
            ))}
          </motion.div>
        </div>

        {/* LED indicator */}
        <motion.div
          className={`absolute top-4 right-4 w-2 h-2 rounded-full bg-${project.color}`}
          animate={isHovered ? { scale: [1, 1.5, 1], opacity: [1, 0.5, 1] } : {}}
          transition={{ duration: 1, repeat: isHovered ? Infinity : 0 }}
          style={{
            boxShadow: `0 0 8px hsl(var(--${project.color})), 0 0 16px hsl(var(--${project.color}) / 0.5)`
          }}
        />
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-24 relative" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">
            <span className="text-terminal-green font-mono">&gt;</span> Projects
          </h2>
          <p className="text-muted-foreground font-mono text-sm">// Embedded modules I've built</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
