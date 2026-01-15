import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Cpu, Terminal, Wrench } from 'lucide-react';

const skillClusters = [
  {
    title: "Embedded Systems",
    icon: Cpu,
    color: "terminal-green",
    skills: [
      "C / Embedded C",
      "STM32F4 Series",
      "NXP i.MX6ULL",
      "SPI, I2C, UART",
      "Schematics Reading",
      "Datasheet Analysis"
    ]
  },
  {
    title: "Embedded Linux & BSP",
    icon: Terminal,
    color: "terminal-cyan",
    skills: [
      "Yocto (Kirkstone 4.0)",
      "U-Boot Bootloader",
      "Linux Kernel 5.x",
      "Device Trees",
      "Syscalls & IPC",
      "Process Management"
    ]
  },
  {
    title: "Tools & Build Systems",
    icon: Wrench,
    color: "terminal-amber",
    skills: [
      "STM32CubeIDE",
      "Git / GitHub",
      "Docker",
      "Makefiles",
      "CMake",
      "Autotools"
    ]
  }
];

const SkillsSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-24 relative" ref={ref}>
      {/* Background PCB pattern */}
      <div className="absolute inset-0 bg-pcb-pattern bg-pcb opacity-20" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">
            <span className="text-terminal-green font-mono">&gt;</span> Skills
          </h2>
          <p className="text-muted-foreground font-mono text-sm">// Technical stack & capabilities</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {skillClusters.map((cluster, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: idx * 0.15 }}
              className="group"
            >
              <div className="chip-card rounded-lg p-6 h-full transition-all duration-300 hover:scale-[1.02] glow-border">
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-2 rounded-lg bg-${cluster.color}/10 border border-${cluster.color}/30`}>
                    <cluster.icon className={`w-5 h-5 text-${cluster.color}`} />
                  </div>
                  <h3 className={`text-lg font-semibold text-${cluster.color}`}>
                    {cluster.title}
                  </h3>
                </div>

                {/* Skills grid */}
                <div className="space-y-2">
                  {cluster.skills.map((skill, skillIdx) => (
                    <motion.div
                      key={skillIdx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: idx * 0.15 + skillIdx * 0.05 + 0.3 }}
                      className="flex items-center gap-2 group/skill"
                    >
                      <div className={`w-1.5 h-1.5 rounded-full bg-${cluster.color}/50 group-hover/skill:bg-${cluster.color} transition-colors`} />
                      <span className="text-sm text-muted-foreground group-hover/skill:text-foreground transition-colors font-mono">
                        {skill}
                      </span>
                    </motion.div>
                  ))}
                </div>

                {/* Decorative corner elements */}
                <div className="absolute top-2 left-2 w-2 h-2 border-t border-l border-muted-foreground/20" />
                <div className="absolute top-2 right-2 w-2 h-2 border-t border-r border-muted-foreground/20" />
                <div className="absolute bottom-2 left-2 w-2 h-2 border-b border-l border-muted-foreground/20" />
                <div className="absolute bottom-2 right-2 w-2 h-2 border-b border-r border-muted-foreground/20" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
