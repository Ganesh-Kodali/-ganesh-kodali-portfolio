import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';

const terminalCommands = [
  { cmd: "whoami", response: "ganesh@embedded-dev" },
  { cmd: "cat /etc/profile", response: null },
];

const profileData = [
  { label: "Experience", value: "1+ Year Professional" },
  { label: "Focus", value: "Embedded Linux & BSP Development" },
  { label: "Platform", value: "NXP i.MX6ULL, STM32F4" },
  { label: "OS Build", value: "Yocto Project (Kirkstone)" },
  { label: "Bootloader", value: "U-Boot Customization" },
  { label: "IoT Stack", value: "MQTT / Paho C / Rightech Cloud" },
];

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [typedIndex, setTypedIndex] = useState(-1);
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    if (isInView) {
      const timer1 = setTimeout(() => setTypedIndex(0), 300);
      const timer2 = setTimeout(() => setTypedIndex(1), 1200);
      const timer3 = setTimeout(() => setShowProfile(true), 2000);
      return () => {
        clearTimeout(timer1);
        clearTimeout(timer2);
        clearTimeout(timer3);
      };
    }
  }, [isInView]);

  return (
    <section id="about" className="py-24 relative" ref={ref}>
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">
            <span className="text-terminal-green font-mono">&gt;</span> About
          </h2>
          <p className="text-muted-foreground font-mono text-sm">// Debugging my own journey</p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Terminal Window */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="bg-card border border-border rounded-lg overflow-hidden"
          >
            {/* Terminal header */}
            <div className="flex items-center gap-2 px-4 py-3 bg-muted border-b border-border">
              <div className="w-3 h-3 rounded-full bg-destructive/80" />
              <div className="w-3 h-3 rounded-full bg-terminal-amber/80" />
              <div className="w-3 h-3 rounded-full bg-terminal-green/80" />
              <span className="ml-4 text-xs text-muted-foreground font-mono">bash</span>
            </div>

            {/* Terminal content */}
            <div className="p-4 sm:p-6 font-mono text-sm space-y-4 min-h-[300px]">
              {terminalCommands.map((item, idx) => (
                <div key={idx} className={typedIndex >= idx ? "block" : "hidden"}>
                  <div className="flex items-center gap-2">
                    <span className="text-terminal-green">ganesh@dev</span>
                    <span className="text-muted-foreground">:</span>
                    <span className="text-terminal-cyan">~</span>
                    <span className="text-muted-foreground">$</span>
                    <span className="text-foreground ml-2">{item.cmd}</span>
                  </div>
                  {item.response && (
                    <div className="text-muted-foreground mt-1 pl-4">
                      {item.response}
                    </div>
                  )}
                </div>
              ))}

              {showProfile && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-4 space-y-2"
                >
                  {profileData.map((item, idx) => (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.1 }}
                      className="flex"
                    >
                      <span className="text-terminal-cyan w-32 flex-shrink-0">{item.label}:</span>
                      <span className="text-foreground">{item.value}</span>
                    </motion.div>
                  ))}
                </motion.div>
              )}

              {typedIndex >= 1 && !showProfile && (
                <span className="inline-block w-2 h-4 bg-terminal-green animate-pulse" />
              )}
            </div>
          </motion.div>

          {/* Story Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <div className="glow-border rounded-lg p-6 bg-card/50 backdrop-blur">
              <h3 className="text-xl font-semibold mb-4 text-terminal-cyan">The Journey</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  With <span className="text-foreground font-medium">1+ year of professional experience</span>, 
                  I specialize in bringing embedded Linux systems to life—from the first bootloader prompt 
                  to a fully functional userspace.
                </p>
                <p>
                  My work spans <span className="text-terminal-green">BSP bring-up on NXP i.MX6ULL</span> platforms, 
                  building production-ready <span className="text-terminal-green">Yocto images</span> with custom 
                  meta-layers, and fine-tuning <span className="text-terminal-green">U-Boot</span> configurations 
                  for reliable boot sequences.
                </p>
                <p>
                  Beyond Linux, I develop <span className="text-terminal-amber">bare-metal firmware for STM32</span> 
                  and have hands-on experience with <span className="text-terminal-amber">IoT protocols</span> like 
                  MQTT using Paho C and Rightech IoT Cloud.
                </p>
              </div>
            </div>

            <div className="glow-border rounded-lg p-6 bg-card/50 backdrop-blur">
              <h3 className="text-xl font-semibold mb-4 text-terminal-amber">Core Traits</h3>
              <div className="flex flex-wrap gap-3">
                {[
                  "Disciplined",
                  "Detail-Focused",
                  "Hardware-Aligned",
                  "Curious",
                  "Debugger Mindset",
                  "System Thinker"
                ].map((trait, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={isInView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ delay: 0.6 + idx * 0.1 }}
                    className="px-3 py-1 rounded-full text-sm font-mono border border-terminal-amber/30 text-terminal-amber bg-terminal-amber/5"
                  >
                    {trait}
                  </motion.span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
