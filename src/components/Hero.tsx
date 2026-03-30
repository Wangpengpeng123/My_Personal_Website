import { motion, useScroll, useTransform } from "motion/react";
import { Sparkles, ArrowRight, TreePine, Wind, Sun } from "lucide-react";
import { LuluIcon } from "./CapybaraLulu";

export const Hero = () => {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <section className="relative h-screen flex items-center justify-center px-6 bg-white/10 backdrop-blur-[2px] overflow-hidden">
      <motion.div 
        style={{ opacity }}
        className="relative z-10 w-full max-w-5xl mx-auto flex flex-col items-center"
      >
        {/* Central Beautified Photo - Even bigger and more centered */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, type: "spring", bounce: 0.4 }}
          className="relative mb-16 group"
        >
          <div className="relative z-10">
            <div className="w-80 h-80 md:w-[38rem] md:h-[38rem] rounded-[6rem] overflow-hidden border-[20px] border-white shadow-[0_40px_80px_-15px_rgba(0,0,0,0.2)] transition-all duration-700 group-hover:rounded-[4rem]">
              <img 
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&h=800" 
                alt="Jonathan Wang"
                className="w-full h-full object-cover saturate-[1.1] brightness-[1.05] contrast-[1.05] transition-transform duration-700 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* ENFP Badge */}
            <motion.div
              initial={{ x: 30, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1, duration: 0.8 }}
              className="absolute -bottom-10 -right-10 bg-gradient-to-br from-meadow-500 to-meadow-700 text-white px-12 py-5 rounded-[2.5rem] font-bold text-xl tracking-[0.2em] shadow-2xl flex items-center gap-4 z-30 border-4 border-white"
            >
              <Sparkles className="w-6 h-6 fill-white" /> ENFP-T
            </motion.div>

            {/* Lulu Army - Using the REAL Lulu images */}
            <motion.div
              animate={{ y: [0, -20, 0], rotate: [0, 15, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -top-24 -right-20 z-20"
            >
              <LuluIcon className="w-40 h-40" mood="happy" />
            </motion.div>

            <motion.div
              animate={{ x: [0, -15, 0], y: [0, 15, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-16 -left-24 z-20"
            >
              <LuluIcon className="w-32 h-32" mood="chill" />
            </motion.div>
          </div>

          {/* Immersive Background Glows */}
          <div className="absolute -inset-20 bg-meadow-300/40 rounded-full blur-[120px] z-0 animate-pulse" />
          <div className="absolute -inset-32 bg-sky-300/30 rounded-full blur-[150px] z-0" />
        </motion.div>

        {/* Subtle Name and Info - Smaller as requested */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-center"
        >
          <h1 className="text-3xl md:text-5xl font-serif text-meadow-950 mb-4 tracking-tight">
            Jonathan <span className="italic font-light text-meadow-600">Wang.</span>
          </h1>
          
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-[1px] w-8 bg-meadow-200" />
            <span className="text-xs uppercase tracking-[0.4em] text-meadow-800/60 font-bold">
              SJTU Sophomore / Info Engineering
            </span>
            <div className="h-[1px] w-8 bg-meadow-200" />
          </div>
          
          <p className="max-w-xl mx-auto text-lg text-meadow-900/60 font-medium leading-relaxed mb-12">
            探索人工智能、医学与自然的交汇点。🌿 <br />
            在交大的草坪上，和噜噜一起寻找灵感。
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a 
              href="#interests" 
              className="nature-button bg-meadow-800 text-white hover:bg-meadow-900 px-12 py-4 text-lg shadow-xl shadow-meadow-900/20"
            >
              我的兴趣 🚀
            </a>
            <a 
              href="#contact" 
              className="nature-button bg-white text-meadow-800 border-2 border-meadow-100 hover:bg-meadow-50 px-12 py-4 text-lg"
            >
              打个招呼 👋
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Meadow Decorations */}
      <motion.div 
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute bottom-[-10%] -left-20 w-[40rem] h-[40rem] bg-meadow-200/30 organic-shape blur-3xl" 
      />
      <motion.div 
        animate={{ y: [0, 30, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 12, repeat: Infinity }}
        className="absolute top-[-10%] -right-20 w-[30rem] h-[30rem] bg-sky-100/40 organic-shape blur-3xl" 
      />
      
      <div className="absolute bottom-12 left-12 flex gap-6 opacity-10">
        <TreePine className="w-12 h-12" />
        <Wind className="w-12 h-12" />
        <Sun className="w-12 h-12" />
      </div>
    </section>
  );
};
