import { motion } from "motion/react";
import { Heart, Brain, Stethoscope, Languages, Book, Landmark, Dumbbell, Plane } from "lucide-react";
import { LuluIcon } from "./CapybaraLulu";

const interests = [
  { name: "Artificial Intelligence", icon: Brain, color: "bg-blue-100 text-blue-600" },
  { name: "Medicine & Biology", icon: Stethoscope, color: "bg-red-100 text-red-600" },
  { name: "German Language", icon: Languages, color: "bg-yellow-100 text-yellow-600" },
  { name: "Philosophy", icon: Book, color: "bg-purple-100 text-purple-600" },
  { name: "Economics & Finance", icon: Landmark, color: "bg-green-100 text-green-600" },
  { name: "German Literature", icon: Book, color: "bg-orange-100 text-orange-600" },
  { name: "Sports", icon: Dumbbell, color: "bg-indigo-100 text-indigo-600" },
  { name: "Travel", icon: Plane, color: "bg-teal-100 text-teal-600" },
];

export const Interests = () => (
  <section id="interests" className="py-40 px-6 relative">
    <div className="max-w-6xl mx-auto">
      <div className="flex flex-col items-center text-center mb-24 relative">
        <motion.div
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute -top-20 right-0 hidden md:block"
        >
          <LuluIcon className="w-20 h-20" mood="happy" />
        </motion.div>
        <div className="bg-meadow-100 p-4 rounded-3xl mb-6">
          <Heart className="text-meadow-600 w-10 h-10" />
        </div>
        <h2 className="text-5xl md:text-7xl mb-4 font-serif text-meadow-950">Personal Interests</h2>
        <p className="text-meadow-600 font-bold uppercase tracking-widest text-xs">Beyond the Classroom</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {interests.map((interest, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -10 }}
            viewport={{ once: true }}
            className="flex flex-col items-center p-8 glass-card border-2 border-transparent hover:border-meadow-100 transition-all text-center group"
          >
            <div className={`p-5 rounded-2xl mb-6 transition-transform group-hover:rotate-12 ${interest.color}`}>
              <interest.icon className="w-8 h-8" />
            </div>
            <span className="font-serif text-xl font-bold text-meadow-900 italic">{interest.name}</span>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
