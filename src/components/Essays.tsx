import { motion } from "motion/react";
import { PenTool, Calendar, Heart } from "lucide-react";

const essays = [
  {
    date: "March 15, 2026",
    title: "The Silence of the Minhang Woods",
    excerpt: "Reflecting on the relationship between academic rigor and the quietude of nature on campus. 🌲",
    category: "Reflection"
  },
  {
    date: "February 20, 2026",
    title: "Why Code Should Breathe",
    excerpt: "Applying biological principles to software architecture and clean code practices. 🍃",
    category: "Tech & Nature"
  }
];

export const Essays = () => (
  <section id="essays" className="py-40 px-6 relative">
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col items-center text-center mb-24">
        <div className="bg-white p-4 rounded-3xl mb-6 shadow-sm">
          <PenTool className="text-meadow-600 w-10 h-10" />
        </div>
        <h2 className="text-5xl md:text-7xl mb-4 font-serif text-meadow-950">Daily Thoughts</h2>
        <p className="text-meadow-600 font-bold uppercase tracking-widest text-xs">Essays & Reflections</p>
      </div>

      <div className="space-y-12">
        {essays.map((essay, index) => (
          <motion.div 
            key={index}
            whileHover={{ x: 10 }}
            className="group p-12 glass-card border-4 border-transparent hover:border-meadow-100 transition-all cursor-pointer"
          >
            <div className="flex flex-wrap justify-between items-start mb-8 gap-4">
              <div className="flex items-center gap-3 text-meadow-600 text-xs font-bold bg-meadow-50 px-5 py-2 rounded-2xl">
                <Calendar className="w-4 h-4" />
                {essay.date}
              </div>
              <span className="text-[10px] px-5 py-2 bg-meadow-600/10 rounded-full text-meadow-600 font-bold uppercase tracking-widest">
                {essay.category}
              </span>
            </div>
            <h3 className="text-4xl font-serif mb-6 group-hover:text-meadow-600 transition-colors italic font-bold text-meadow-900 leading-tight">{essay.title}</h3>
            <p className="text-meadow-900/60 text-lg leading-relaxed font-medium">
              {essay.excerpt}
            </p>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-24 text-center">
        <a href="#" className="nature-button bg-white text-meadow-800 border-4 border-meadow-100 inline-flex items-center gap-3 mx-auto">
          Read More Thoughts <Heart className="w-5 h-5 text-red-400" />
        </a>
      </div>
    </div>
  </section>
);
