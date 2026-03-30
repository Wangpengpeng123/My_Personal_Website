import { motion } from "motion/react";
import { Github, Twitter, Instagram } from "lucide-react";
import { LuluIcon } from "./CapybaraLulu";

export const Contact = () => (
  <section id="contact" className="py-60 px-6 bg-meadow-950/90 backdrop-blur-xl text-meadow-50 text-center relative overflow-hidden rounded-t-[6rem]">
    <div className="max-w-4xl mx-auto relative z-10">
      <div className="mb-12">
        <LuluIcon className="w-24 h-24 mx-auto animate-float" />
      </div>
      <h2 className="text-6xl md:text-9xl font-serif italic mb-12 tracking-tighter">Let's connect.</h2>
      <p className="text-xl text-meadow-200/60 mb-16 font-medium max-w-2xl mx-auto">
        Always open for a friendly chat about AI, philosophy, or just to share some nature vibes. 🌿
      </p>
      <a 
        href="mailto:dersalatypwang@sjtu.edu.cn" 
        className="text-2xl md:text-5xl font-light hover:text-meadow-200 transition-colors border-b-2 border-meadow-200/20 pb-6 block w-fit mx-auto"
      >
        dersalatypwang@sjtu.edu.cn
      </a>

      <div className="flex justify-center gap-12 mt-32">
        <a href="https://github.com/Wangpengpeng123" className="p-6 rounded-[2.5rem] bg-white/5 hover:bg-white/10 transition-all hover:-translate-y-2">
          <Github size={32} />
        </a>
        <a href="#" className="p-6 rounded-[2.5rem] bg-white/5 hover:bg-white/10 transition-all hover:-translate-y-2">
          <Twitter size={32} />
        </a>
        <a href="#" className="p-6 rounded-[2.5rem] bg-white/5 hover:bg-white/10 transition-all hover:-translate-y-2">
          <Instagram size={32} />
        </a>
      </div>
    </div>
    
    {/* Background Shapes */}
    <div className="absolute top-0 right-0 w-96 h-96 bg-meadow-600/10 organic-shape blur-3xl -translate-y-1/2 translate-x-1/2" />
    <div className="absolute bottom-0 left-0 w-96 h-96 bg-sky-500/10 organic-shape blur-3xl translate-y-1/2 -translate-x-1/2" />
  </section>
);
