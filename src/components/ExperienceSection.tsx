import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Building2, MapPin, Calendar } from 'lucide-react';

const experienceData = {
  company: "Viyara Embedded Pvt. Ltd.",
  role: "Embedded Software Engineer - I",
  period: "Jul 2024 – Present",
  location: "Hyderabad, India",
  highlights: [
    "Built BSP components and Yocto-based OS images for i.MX platforms",
    "Customized U-Boot, Linux kernel builds, and device tree configurations",
    "Developed low-level C firmware and debugged complex board bring-up issues",
    "Worked across bootloader, kernel, and userspace development workflows",
    "Integrated custom meta-layers for production-ready embedded Linux distributions"
  ]
};

const ExperienceSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-24 relative" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">
            <span className="text-terminal-green font-mono">&gt;</span> Experience
          </h2>
          <p className="text-muted-foreground font-mono text-sm">// Professional journey trace</p>
        </motion.div>

        <div className="relative">
          {/* PCB Trace Timeline */}
          <div className="absolute left-4 md:left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-terminal-cyan via-terminal-green to-terminal-cyan/20">
            {/* Animated glow effect */}
            <motion.div
              className="absolute inset-0 w-full"
              style={{
                background: 'linear-gradient(180deg, transparent, hsl(var(--terminal-cyan)), transparent)',
                backgroundSize: '100% 200%'
              }}
              animate={{
                backgroundPosition: ['0% 0%', '0% 200%']
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: 'linear'
              }}
            />
          </div>

          {/* Timeline Node */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative pl-12 md:pl-20"
          >
            {/* Node indicator */}
            <div className="absolute left-2 md:left-6 top-6 w-4 h-4 rounded-full border-2 border-terminal-cyan bg-background flex items-center justify-center">
              <motion.div
                className="w-2 h-2 rounded-full bg-terminal-cyan"
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
              />
            </div>

            {/* Experience Card */}
            <div className="glow-border rounded-lg p-6 bg-card/50 backdrop-blur">
              {/* Header */}
              <div className="flex flex-wrap items-start justify-between gap-4 mb-6">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Building2 className="w-5 h-5 text-terminal-cyan" />
                    <h3 className="text-xl font-semibold text-terminal-cyan">
                      {experienceData.company}
                    </h3>
                  </div>
                  <p className="text-lg font-medium text-foreground">
                    {experienceData.role}
                  </p>
                </div>
                <div className="flex flex-col gap-1 text-sm text-muted-foreground font-mono">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{experienceData.period}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    <span>{experienceData.location}</span>
                  </div>
                </div>
              </div>

              {/* Status badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-terminal-green/30 bg-terminal-green/5 mb-6">
                <span className="w-2 h-2 rounded-full bg-terminal-green animate-led-pulse" />
                <span className="text-xs font-mono text-terminal-green">Currently Active</span>
              </div>

              {/* Highlights */}
              <div className="space-y-3">
                <h4 className="text-sm font-mono text-terminal-amber uppercase tracking-wider">
                  Key Contributions
                </h4>
                {experienceData.highlights.map((highlight, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: -10 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + idx * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-terminal-green mt-2 flex-shrink-0" />
                    <p className="text-muted-foreground leading-relaxed">
                      {highlight}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Tech stack used */}
              <div className="mt-6 pt-4 border-t border-border">
                <div className="flex flex-wrap gap-2">
                  {['Yocto', 'U-Boot', 'Linux Kernel', 'Device Tree', 'C', 'i.MX'].map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 text-xs font-mono rounded bg-muted text-muted-foreground border border-border"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;
