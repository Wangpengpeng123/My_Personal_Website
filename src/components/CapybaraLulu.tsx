import { motion } from "motion/react";
import { useState } from "react";
import { Sparkles } from "lucide-react";

// Lulu images - 使用用户提供的真实噜噜图片
const LULU_IMAGES = {
  chill: "/lulu/lulu_chill.png", // 放松状态的噜噜
  happy: "/lulu/lulu_happy.png", // 开心的噜噜
  studying: "/lulu/lulu_studying.png", // 学习的噜噜
  sleepy: "/lulu/lulu_sleepy.png", // 困倦的噜噜
  dancing: "/lulu/lulu_dancing.png", // 跳舞的噜噜
  excited: "/lulu/lulu_excited.png" // 兴奋的噜噜
};

export const LuluIcon = ({ className = "w-12 h-12", mood = "chill" }) => {
  // 使用用户提供的真实噜噜图片
  const imageUrls: Record<string, string> = {
    chill: "/lulu/lulu_chill.png",
    happy: "/lulu/lulu_happy.png",
    studying: "/lulu/lulu_studying.png",
    sleepy: "/lulu/lulu_sleepy.png",
    dancing: "/lulu/lulu_dancing.png",
    excited: "/lulu/lulu_excited.png"
  };

  return (
    <div className={`${className} relative rounded-[2rem] overflow-hidden border-4 border-white shadow-lg bg-yellow-100 flex items-center justify-center`}>
      <img 
        src={imageUrls[mood as keyof typeof imageUrls] || imageUrls.chill} 
        alt={`Lulu ${mood}`}
        className="w-full h-full object-cover"
        referrerPolicy="no-referrer"
        onError={(e) => {
          // Fallback to a very stable placeholder if Unsplash fails
          (e.target as HTMLImageElement).src = `https://api.dicebear.com/7.x/bottts/svg?seed=Lulu&backgroundColor=fcd34d&radius=50`;
        }}
      />
      
      {/* Mood Overlays */}
      {mood === 'happy' && (
        <motion.div 
          animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute top-2 right-2 text-2xl z-10"
        >
          ✨
        </motion.div>
      )}
      {mood === 'studying' && (
        <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm p-1.5 rounded-lg shadow-sm text-xs border border-yellow-100 z-10">
          📚
        </div>
      )}
      {mood === 'sleepy' && (
        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="absolute top-2 left-2 text-lg z-10"
        >
          💤
        </motion.div>
      )}
      {mood === 'dancing' && (
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          className="absolute -top-2 -right-2 text-xl z-10"
        >
          🎵
        </motion.div>
      )}
      {mood === 'excited' && (
        <motion.div
          animate={{ scale: [1, 1.3, 1], y: [0, -5, 0] }}
          transition={{ duration: 1, repeat: Infinity }}
          className="absolute -top-3 -right-3 text-2xl z-10"
        >
          🎉
        </motion.div>
      )}
    </div>
  );
};

export const CapybaraLulu = () => {
  const [mood, setMood] = useState("chill");
  
  const moods = {
    chill: "Just chilling in the meadow...",
    happy: "The grass feels so soft! ✨",
    studying: "Focusing on my research... 💻",
    sleepy: "Zzz... dreaming of oranges... 🍊",
    dancing: "Dancing with the wind! 🎵",
    excited: "So excited to see you! 🎉"
  };

  return (
    <motion.div 
      drag
      dragConstraints={{ left: -100, right: 100, top: -100, bottom: 100 }}
      whileHover={{ scale: 1.1 }}
      onClick={() => {
        const moodKeys = Object.keys(moods);
        const nextMood = moodKeys[(moodKeys.indexOf(mood) + 1) % moodKeys.length];
        setMood(nextMood);
      }}
      className="fixed bottom-8 right-8 z-[100] cursor-grab active:cursor-grabbing bg-white/90 backdrop-blur-md p-5 rounded-[2.5rem] shadow-2xl border-4 border-meadow-100 flex flex-col items-center gap-3"
    >
      <div className="relative">
        <LuluIcon className="w-24 h-24" mood={mood} />
        {mood === 'happy' && <Sparkles className="absolute -top-2 -right-2 text-yellow-400 animate-pulse" />}
        {mood === 'studying' && <div className="absolute -bottom-1 -right-1 bg-white p-1 rounded-lg shadow-sm text-[10px]">📚</div>}
      </div>
      <div className="flex flex-col items-center">
        <span className="text-[10px] font-bold text-meadow-600 uppercase tracking-widest mb-1">Lulu</span>
        <span className="text-[11px] font-medium text-meadow-800/60 italic text-center max-w-[120px]">
          "{moods[mood as keyof typeof moods]}"
        </span>
      </div>
    </motion.div>
  );
};
