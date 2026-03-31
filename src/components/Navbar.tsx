import { motion, AnimatePresence } from "motion/react";
import { Leaf, Menu, X, GraduationCap, BookOpen, Code, PenTool, Sparkles } from "lucide-react";
import { useState } from "react";
import { LuluIcon } from "./CapybaraLulu";

export const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-6 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50 px-8 py-4 flex justify-between items-center glass-card">
        <div className="flex items-center gap-2 group cursor-pointer">
          <motion.div className="bg-meadow-100 p-2 rounded-2xl group-hover:rotate-12 transition-transform">
            <Leaf className="text-meadow-600 w-6 h-6" />
          </motion.div>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="ml-2"
          >
            <LuluIcon className="w-8 h-8" mood="happy" />
          </motion.div>
          <span className="font-serif text-xl font-bold tracking-tight text-meadow-900">Jonathan Wang</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-[10px] font-bold uppercase tracking-widest text-meadow-800/70">
          <a href="#education" className="hover:text-meadow-600 transition-colors">Education</a>
          <a href="#research" className="hover:text-meadow-600 transition-colors">Research</a>
          <a href="#interests" className="hover:text-meadow-600 transition-colors">Interests</a>
          <a href="#essays" className="hover:text-meadow-600 transition-colors">Essays</a>
        </div>

        <button 
          className="md:hidden p-2 bg-meadow-100 rounded-full"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] bg-meadow-50/95 backdrop-blur-xl pt-32 px-10 flex flex-col gap-8 text-3xl font-serif italic font-bold text-meadow-900"
          >
            <button onClick={() => setIsMenuOpen(false)} className="absolute top-10 right-10 p-4 bg-white rounded-full shadow-lg">
              <X className="w-8 h-8" />
            </button>
            <a href="#education" onClick={() => setIsMenuOpen(false)}>Education</a>
            <a href="#research" onClick={() => setIsMenuOpen(false)}>Research</a>
            <a href="#interests" onClick={() => setIsMenuOpen(false)}>Interests</a>
            <a href="#essays" onClick={() => setIsMenuOpen(false)}>Essays</a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
