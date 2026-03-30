import { motion } from "motion/react";
import { BookOpen, Sparkles, Microscope } from "lucide-react";
import { LuluIcon } from "./CapybaraLulu";

const research = [
  {
    period: "2025 - Present",
    title: "Polyp Relocation Research",
    organization: "SJTU PRP Project",
    description: "Contributing to medical imaging research focused on improving polyp re-identification techniques."
  },
  {
    period: "Jul 2025 - Sep 2025",
    title: "Deep Learning Intern",
    organization: "SJTU Microwave & Wireless Sensing Lab",
    description: "Explored pattern recognition and signal analysis using deep learning models."
  }
];

export const Academic = () => (
  <section id="research" className="py-40 px-6 relative">
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col items-center text-center mb-24 relative">
        <motion.div
          animate={{ x: [0, 10, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute -top-12 -right-12 hidden md:block"
        >
          <LuluIcon className="w-24 h-24" mood="happy" />
        </motion.div>
        <div className="bg-white p-4 rounded-3xl mb-6 shadow-sm">
          <Microscope className="text-meadow-600 w-10 h-10" />
        </div>
        <h2 className="text-5xl md:text-7xl mb-4 font-serif text-meadow-950">Research Experience</h2>
        <p className="text-meadow-600 font-bold uppercase tracking-widest text-xs">Scientific Exploration</p>
      </div>
      
      <div className="grid md:grid-cols-2 gap-12">
        {research.map((item, index) => (
          <motion.div 
            key={index}
            whileHover={{ y: -5 }}
            className="p-12 glass-card border-4 border-transparent hover:border-meadow-100 transition-all"
          >
            <div className="flex items-center gap-3 text-meadow-600 text-xs font-bold mb-6 tracking-widest">
              <Sparkles className="w-4 h-4" /> {item.period}
            </div>
            <h3 className="text-3xl font-serif mb-4 italic font-bold text-meadow-900">{item.title}</h3>
            <div className="text-meadow-800/50 text-[10px] font-bold bg-meadow-50 px-5 py-2 rounded-2xl w-fit mb-6 uppercase tracking-widest">
              {item.organization}
            </div>
            <p className="text-meadow-900/60 font-medium leading-relaxed">{item.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
