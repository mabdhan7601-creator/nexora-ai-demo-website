import { motion } from "motion/react";
import { Cpu, Globe, MessageSquare, Zap } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Website Design",
      description: "High-performance, modern websites tailored to your brand identity and user experience goals.",
      icon: <Globe className="w-8 h-8 text-blue-500" />,
      tag: "UI/UX"
    },
    {
      title: "AI Chatbots",
      description: "Intelligent, multi-platform chatbots that handle customer inquiries and streamline support 24/7.",
      icon: <MessageSquare className="w-8 h-8 text-blue-500" />,
      tag: "LLM"
    },
    {
      title: "Automation",
      description: "Custom workflow automation to eliminate repetitive tasks and scale your business operations.",
      icon: <Zap className="w-8 h-8 text-blue-500" />,
      tag: "DevOps"
    },
    {
      title: "AI Consulting",
      description: "Expert guidance on integrating artificial intelligence into your existing infrastructure.",
      icon: <Cpu className="w-8 h-8 text-blue-500" />,
      tag: "Strategy"
    }
  ];

  return (
    <section id="services" className="py-24 px-6 md:px-12 bg-black/50">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-semibold uppercase tracking-widest text-blue-500 mb-3">Our Expertise</h2>
          <h3 className="text-3xl md:text-5xl font-bold gradient-text">Solutions for the AI Era</h3>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card p-8 flex flex-col items-start hover:border-blue-500/50 transition-colors"
            >
              <div className="mb-6">{service.icon}</div>
              <span className="text-[10px] font-bold uppercase tracking-tighter bg-blue-500/10 text-blue-400 px-2 py-1 rounded-md mb-4">
                {service.tag}
              </span>
              <h4 className="text-xl font-bold mb-3">{service.title}</h4>
              <p className="text-white/60 leading-relaxed text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
