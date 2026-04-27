export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-white/5 bg-black">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <a href="#" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center font-bold text-white text-xl">
                N
              </div>
              <span className="text-2xl font-black tracking-tighter text-white">NEXORA</span>
            </a>
            <p className="max-w-md text-white/40 leading-relaxed">
              We empower startups and enterprises with high-end digital solutions and future-ready artificial intelligence tools. Our mission is to accelerate the transition to an AI-augmented world.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-blue-500">Navigation</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="text-white/40 hover:text-white transition-colors text-sm">Services</a></li>
              <li><a href="#about" className="text-white/40 hover:text-white transition-colors text-sm">About Us</a></li>
              <li><a href="#portfolio" className="text-white/40 hover:text-white transition-colors text-sm">Portfolio</a></li>
              <li><a href="#contact" className="text-white/40 hover:text-white transition-colors text-sm">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase text-xs tracking-widest text-blue-500">Legal</h4>
            <ul className="space-y-4">
              <li><a href="#" className="text-white/40 hover:text-white transition-colors text-sm">Privacy Policy</a></li>
              <li><a href="#" className="text-white/40 hover:text-white transition-colors text-sm">Terms of Service</a></li>
              <li><a href="#" className="text-white/40 hover:text-white transition-colors text-sm">Cookie Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5">
          <div className="text-white/30 text-xs mb-4 md:mb-0">
            &copy; {currentYear} Nexora AI Agency. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/30 hover:text-blue-400 transition-colors">Twitter</a>
            <a href="#" className="text-white/30 hover:text-blue-400 transition-colors">LinkedIn</a>
            <a href="#" className="text-white/30 hover:text-blue-400 transition-colors">GitHub</a>
            <a href="https://wa.me/1555000000" className="text-green-500/50 hover:text-green-500 transition-colors">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
