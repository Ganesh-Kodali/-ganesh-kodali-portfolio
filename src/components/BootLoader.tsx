import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface BootLoaderProps {
  onComplete: () => void;
}

const bootSequence = [
  { text: "U-Boot 2024.01 (Jan 15 2026)", delay: 100, type: "header" },
  { text: "CPU:   NXP i.MX6ULL rev1.1 792 MHz", delay: 200, type: "info" },
  { text: "DRAM:  512 MiB", delay: 150, type: "info" },
  { text: "Loading Environment from SPI Flash...", delay: 300, type: "action" },
  { text: "[  OK  ] Device Tree loaded", delay: 250, type: "success" },
  { text: "Starting kernel ...", delay: 200, type: "action" },
  { text: "", delay: 100, type: "blank" },
  { text: "[    0.000000] Booting Linux on physical CPU 0x0", delay: 150, type: "kernel" },
  { text: "[    0.000000] Linux version 5.15.71-yocto", delay: 100, type: "kernel" },
  { text: "[    0.523456] BSP initialization complete", delay: 200, type: "success" },
  { text: "[    1.234567] All drivers loaded successfully", delay: 250, type: "success" },
  { text: "", delay: 100, type: "blank" },
  { text: "╔═══════════════════════════════════════════╗", delay: 50, type: "box" },
  { text: "║     SYSTEM READY - PORTFOLIO LOADING      ║", delay: 50, type: "box" },
  { text: "╚═══════════════════════════════════════════╝", delay: 50, type: "box" },
];

const BootLoader = ({ onComplete }: BootLoaderProps) => {
  const [lines, setLines] = useState<typeof bootSequence>([]);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    let currentIndex = 0;
    let totalDelay = 0;

    const timers: NodeJS.Timeout[] = [];

    bootSequence.forEach((line, index) => {
      totalDelay += line.delay;
      const timer = setTimeout(() => {
        setLines(prev => [...prev, line]);
        currentIndex = index;

        if (index === bootSequence.length - 1) {
          setTimeout(() => {
            setIsComplete(true);
            setTimeout(onComplete, 500);
          }, 800);
        }
      }, totalDelay);
      timers.push(timer);
    });

    return () => timers.forEach(t => clearTimeout(t));
  }, [onComplete]);

  const getLineColor = (type: string) => {
    switch (type) {
      case "header": return "text-terminal-cyan";
      case "success": return "text-terminal-green";
      case "action": return "text-terminal-amber";
      case "kernel": return "text-muted-foreground";
      case "box": return "text-terminal-green font-bold";
      default: return "text-foreground";
    }
  };

  return (
    <AnimatePresence>
      {!isComplete && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-50 bg-background flex items-center justify-center p-4"
        >
          <div className="w-full max-w-3xl">
            <div className="bg-card border border-border rounded-lg p-4 sm:p-6 shadow-2xl">
              {/* Terminal header */}
              <div className="flex items-center gap-2 mb-4 pb-3 border-b border-border">
                <div className="w-3 h-3 rounded-full bg-destructive" />
                <div className="w-3 h-3 rounded-full bg-terminal-amber" />
                <div className="w-3 h-3 rounded-full bg-terminal-green" />
                <span className="ml-4 text-xs text-muted-foreground font-mono">
                  /dev/ttyUSB0 - 115200 baud
                </span>
              </div>

              {/* Boot log content */}
              <div className="font-mono text-xs sm:text-sm space-y-1 min-h-[300px] overflow-hidden">
                {lines.map((line, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.1 }}
                    className={getLineColor(line.type)}
                  >
                    {line.text || '\u00A0'}
                  </motion.div>
                ))}
                {lines.length < bootSequence.length && (
                  <span className="inline-block w-2 h-4 bg-terminal-green animate-pulse" />
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BootLoader;
