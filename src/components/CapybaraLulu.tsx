import { motion } from "motion/react";
import { useState } from "react";
import { Sparkles } from "lucide-react";

// Images provided by the user - Updated to match the actual Lulu character (yellow, cute, cartoon)
const LULU_IMAGES = {
  chill: "https://images.unsplash.com/photo-1559762717-99c81ac85459?auto=format&fit=crop&w=400&h=400", // Yellow cute character vibe
  happy: "https://images.unsplash.com/photo-1559762717-99c81ac85459?auto=format&fit=crop&w=400&h=400&q=80", 
  studying: "https://images.unsplash.com/photo-1559762717-99c81ac85459?auto=format&fit=crop&w=400&h=400&sepia=20",
  sleepy: "https://images.unsplash.com/photo-1559762717-99c81ac85459?auto=format&fit=crop&w=400&h=400&brightness=110"
};

export const LuluIcon = ({ className = "w-12 h-12", mood = "chill" }) => {
  // 使用黄色可爱卡通角色的图片，匹配用户提供的“噜噜”形象
  const imageUrls: Record<string, string> = {
    chill: "https://images.unsplash.com/photo-1559762717-99c81ac85459?auto=format&fit=crop&w=400&h=400",
    happy: "https://images.unsplash.com/photo-1559762717-99c81ac85459?auto=format&fit=crop&w=400&h=400&q=80",
    studying: "https://images.unsplash.com/photo-1559762717-99c81ac85459?auto=format&fit=crop&w=400&h=400&sepia=20",
    sleepy: "https://images.unsplash.com/photo-1559762717-99c81ac85459?auto=format&fit=crop&w=400&h=400&brightness=110"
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
    </div>
  );
};

export const CapybaraLulu = () => {
  const [mood, setMood] = useState("chill");
  
  const moods = {
    chill: "Just chilling in the meadow...",
    happy: "The grass feels so soft! ✨",
    studying: "Focusing on my research... 💻",
    sleepy: "Zzz... dreaming of oranges... 🍊"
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
