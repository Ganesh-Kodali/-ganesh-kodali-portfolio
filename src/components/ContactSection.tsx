import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Mail, Phone, Linkedin, MapPin, Download, Cpu } from 'lucide-react';
import { Button } from '@/components/ui/button';

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "ganeshkodali346@gmail.com",
    href: "mailto:ganeshkodali346@gmail.com"
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 8341117610",
    href: "tel:+918341117610"
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: "linkedin.com/in/-ganesh-kodali",
    href: "https://linkedin.com/in/-ganesh-kodali"
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Hyderabad, India",
    href: null
  }
];

const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" className="py-24 relative" ref={ref}>
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-terminal-green/5 to-transparent pointer-events-none" />

      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-2">
            <span className="text-terminal-green font-mono">&gt;</span> Get In Touch
          </h2>
          <p className="text-muted-foreground font-mono text-sm">// Let's build something together</p>
        </motion.div>

        {/* Resume Download CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-md mx-auto mb-12"
        >
          <div className="glow-border rounded-lg p-6 bg-card/50 backdrop-blur text-center animate-glow-pulse">
            <div className="flex justify-center mb-4">
              <motion.div
                className="p-4 rounded-full bg-terminal-green/10 border border-terminal-green/30"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <Cpu className="w-8 h-8 text-terminal-green" />
              </motion.div>
            </div>
            <h3 className="text-xl font-semibold mb-2 text-terminal-green">Download My Resume</h3>
            <p className="text-sm text-muted-foreground mb-4 font-mono">2026 Edition</p>
            <Button 
              size="lg" 
              className="bg-terminal-green text-primary-foreground hover:bg-terminal-green/90 font-mono group w-full"
              asChild
            >
              <a href="/Kodali_Lakshmi_Ganesh_Resume_2026.pdf" download="Kodali_Lakshmi_Ganesh_Resume_2026.pdf">
                <Download className="w-4 h-4 mr-2 group-hover:animate-bounce" />
                Download Resume (PDF)
              </a>
            </Button>
          </div>
        </motion.div>

        {/* Contact Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto mb-12">
          {contactInfo.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
            >
              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith('http') ? '_blank' : undefined}
                  rel={item.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="block"
                >
                  <ContactCard item={item} />
                </a>
              ) : (
                <ContactCard item={item} />
              )}
            </motion.div>
          ))}
        </div>

        {/* Availability Statement */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full border border-terminal-cyan/30 bg-terminal-cyan/5">
            <span className="w-2 h-2 rounded-full bg-terminal-cyan animate-led-pulse" />
            <span className="text-sm font-mono text-terminal-cyan">
              Open to Embedded Linux, BSP, Firmware, Bare-Metal & Yocto roles in Hyderabad
            </span>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="mt-24 pt-8 border-t border-border"
      >
        <div className="section-container">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground font-mono">
            <div className="flex items-center gap-2">
              <span className="text-terminal-green">&gt;</span>
              <span>Built with passion for embedded systems</span>
            </div>
            <div className="flex items-center gap-4">
              <span>© 2026 Kodali Lakshmi Ganesh</span>
              <div className="flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-terminal-green animate-led-pulse" />
                <span className="text-terminal-green">System Online</span>
              </div>
            </div>
          </div>
        </div>
      </motion.footer>
    </section>
  );
};

const ContactCard = ({ item }: { item: typeof contactInfo[0] }) => (
  <div className="glow-border rounded-lg p-4 bg-card/30 backdrop-blur hover:bg-card/50 transition-all duration-300 text-center h-full group cursor-pointer">
    <div className="flex justify-center mb-3">
      <div className="p-2 rounded-lg bg-muted group-hover:bg-terminal-cyan/10 transition-colors">
        <item.icon className="w-5 h-5 text-terminal-cyan" />
      </div>
    </div>
    <p className="text-xs text-muted-foreground mb-1 uppercase tracking-wider">{item.label}</p>
    <p className="text-sm text-foreground font-medium break-all">{item.value}</p>
  </div>
);

export default ContactSection;
