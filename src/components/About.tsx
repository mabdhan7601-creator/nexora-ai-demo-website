import { motion } from "motion/react";
import { CheckCircle2 } from "lucide-react";

export default function About() {
  const features = [
    "AI-First Design Language",
    "Data-Driven User Experience",
    "Scalable Enterprise Solutions",
    "24/7 Intelligent Support Systems"
  ];

  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-[#050505]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="relative aspect-square rounded-3xl overflow-hidden glass-card">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/20 to-transparent z-10" />
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000" 
              alt="Team collaborating" 
              className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
              referrerPolicy="no-referrer"
            />
            {/* Stats Overlay */}
            <div className="absolute bottom-8 left-8 right-8 grid grid-cols-2 gap-4 z-20">
              <div className="p-4 glass-card">
                <div className="text-2xl font-bold text-white">99%</div>
                <div className="text-[10px] text-white/50 uppercase tracking-widest">Client Success</div>
              </div>
              <div className="p-4 glass-card">
                <div className="text-2xl font-bold text-white">150+</div>
                <div className="text-[10px] text-white/50 uppercase tracking-widest">AI Deployments</div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-sm font-semibold uppercase tracking-widest text-blue-500 mb-6">Who We Are</h2>
          <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            We Bridge the Gap Between <span className="text-blue-500">Vision</span> and <span className="text-white">Intelligent Reality</span>
          </h3>
          <p className="text-white/60 text-lg mb-8 leading-relaxed">
            Founded in 2024, Nexora AI has been at the forefront of the technological revolution. We don't just build websites; we create digital ecosystems that learn, adapt, and grow with your business.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
            {features.map((item, i) => (
              <div key={i} className="flex items-center gap-3">
                <CheckCircle2 className="w-5 h-5 text-blue-500" />
                <span className="text-sm font-medium text-white/80">{item}</span>
              </div>
            ))}
          </div>

          <button className="px-10 py-4 bg-white/5 border border-white/10 rounded-full font-bold hover:bg-white hover:text-black transition-all">
            Learn More About Our Mission
          </button>
        </motion.div>
      </div>
    </section>
  );
}
