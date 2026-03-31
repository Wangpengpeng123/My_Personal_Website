import { motion } from "motion/react";
import { GraduationCap, School, MapPin } from "lucide-react";
import { LuluIcon } from "./CapybaraLulu";

const education = [
  {
    period: "2024 - Present",
    school: "Shanghai Jiao Tong University",
    degree: "Information Engineering (Major) / Finance (Minor)",
    location: "Shanghai, China",
    description: "Sophomore student exploring the intersection of technology, information systems, and financial markets."
  },
  {
    period: "2021 - 2024",
    school: "Xi'an Gaoxin No.1 Middle School",
    degree: "Secondary Education",
    location: "Xi'an, China",
    description: "Focused on science and mathematics with a growing interest in interdisciplinary studies."
  },
  {
    period: "2018 - 2021",
    school: "Xi'an Gaoxin Tangnan Middle School",
    degree: "Junior High School",
    location: "Xi'an, China",
    description: "Early academic foundation and exploration of diverse subjects."
  }
];

export const Education = () => (
  <section id="education" className="py-40 px-6 glass-card mx-4 my-20">
    <div className="max-w-5xl mx-auto">
      <div className="flex flex-col items-center text-center mb-24 relative">
        <motion.div
          animate={{ y: [0, -10, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute -top-12 -left-12 hidden md:block"
        >
          <LuluIcon className="w-20 h-20" mood="studying" />
        </motion.div>
        <div className="bg-meadow-100 p-4 rounded-3xl mb-6">
          <GraduationCap className="text-meadow-600 w-10 h-10" />
        </div>
        <h2 className="text-5xl md:text-7xl mb-4 font-serif text-meadow-950">Education</h2>
        <p className="text-meadow-600 font-bold uppercase tracking-widest text-xs">Academic Background</p>
      </div>
      
      <div className="space-y-12">
        {education.map((edu, index) => (
          <motion.div 
            key={index}
            initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="p-10 bg-meadow-50/50 rounded-[3rem] border-2 border-transparent hover:border-meadow-100 transition-all group flex flex-col md:flex-row gap-8 items-start"
          >
            <div className="md:w-1/4">
              <div className="text-meadow-600 font-bold text-sm tracking-widest mb-2">{edu.period}</div>
              <div className="flex items-center gap-2 text-meadow-800/40 text-[10px] font-bold uppercase tracking-widest">
                <MapPin className="w-3 h-3" /> {edu.location}
              </div>
            </div>
            <div className="md:w-3/4">
              <h3 className="text-3xl font-serif mb-2 italic text-meadow-900 group-hover:text-meadow-600 transition-colors">{edu.school}</h3>
              <div className="text-meadow-800/50 font-bold mb-4 uppercase tracking-widest text-[10px] bg-white inline-block px-4 py-2 rounded-xl">
                {edu.degree}
              </div>
              <p className="text-meadow-900/60 leading-relaxed font-medium">{edu.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
