import { motion } from "motion/react";
import { ExternalLink } from "lucide-react";

export default function Portfolio() {
  const projects = [
    {
      title: "Lumina E-Commerce",
      category: "Web Design / UI UX",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800",
      description: "A high-conversion headless e-commerce store with integrated AI search."
    },
    {
      title: "Synthetix Analytics",
      category: "AI Dashboard",
      image: "https://images.unsplash.com/photo-1551288049-bbbda5366391?auto=format&fit=crop&q=80&w=800",
      description: "Real-time predictive analytics dashboard for supply chain optimization."
    },
    {
      title: "Nova CRM Mobile",
      category: "App Development",
      image: "https://images.unsplash.com/photo-1481487196290-c152efe083f5?auto=format&fit=crop&q=80&w=800",
      description: "Salesforce alternative focused on automation and voice-driven commands."
    }
  ];

  return (
    <section id="portfolio" className="py-24 px-6 md:px-12 bg-black">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 px-4">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-blue-500 mb-3">Case Studies</h2>
            <h3 className="text-3xl md:text-6xl font-bold">Featured Projects</h3>
          </div>
          <button className="mt-8 md:mt-0 text-white/50 hover:text-blue-400 font-medium flex items-center gap-2 group transition-colors">
            View All Work
            <div className="w-8 h-px bg-white/20 group-hover:bg-blue-400 group-hover:w-12 transition-all" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden mb-6">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-black">
                    <ExternalLink className="w-6 h-6" />
                  </div>
                </div>
              </div>
              <div className="px-2">
                <span className="text-xs font-bold text-blue-500 uppercase tracking-widest mb-2 block">{project.category}</span>
                <h4 className="text-2xl font-bold mb-3 group-hover:text-blue-400 transition-colors">{project.title}</h4>
                <p className="text-white/40 line-clamp-2">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
