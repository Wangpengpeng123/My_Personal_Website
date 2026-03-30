import { Leaf } from "lucide-react";

export const Footer = () => (
  <footer className="py-24 px-8 bg-white border-t border-meadow-100">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
      <div className="flex items-center gap-3">
        <div className="bg-meadow-100 p-2 rounded-xl">
          <Leaf className="text-meadow-600 w-5 h-5" />
        </div>
        <span className="font-serif text-2xl font-bold text-meadow-950 italic">Jonathan Wang</span>
      </div>
      
      <p className="text-[10px] text-meadow-800/40 font-bold uppercase tracking-[0.4em]">
        © 2026 / Shanghai Jiao Tong University / Stay Chill 🌿
      </p>

      <div className="flex gap-12 text-[10px] font-bold uppercase tracking-widest text-meadow-800/40">
        <a href="#" className="hover:text-meadow-600 transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-meadow-600 transition-colors">Terms of Service</a>
      </div>
    </div>
  </footer>
);
